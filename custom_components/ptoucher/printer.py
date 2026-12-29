"""Brother PT-P710BT: Label rendern und per Bluetooth (RFCOMM) drucken."""
from __future__ import annotations

import socket
import time

import segno
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps, ImageFont

# Pin-Tabellen und Modelle stehen in models.py
from .models import WIDTHS_128 as TAB  # noqa: E402
from .transport import TransportError, open_transport  # noqa: E402

ERR1 = {
    0x01: "kein Band eingelegt",
    0x04: "Abschneiden fehlgeschlagen",
    0x08: "Akku schwach",
    0x10: "Band falsch eingelegt",
    0x20: "Drucker belegt",
    0x80: "Ueberhitzt",
}
TAPE_ERRORS = ("kein Band eingelegt", "Band falsch eingelegt", "falsche Bandbreite",
               "Bandende", "Abdeckung offen")

ERR2 = {
    0x01: "falsche Bandbreite",
    0x04: "Bandende",
    0x10: "Abdeckung offen",
    0x20: "Ueberhitzt",
}

FONT_DIR = Path(__file__).parent / "fonts"
FONT_FILES = {
    "dejavu_condensed": "dejavu_condensed.ttf",
    "arimo": "arimo.ttf",
    "inter": "inter.otf",
    "roboto_condensed": "roboto_condensed.ttf",
    "oswald": "oswald.ttf",
    "bebas_neue": "bebas_neue.ttf",
    "comic_neue": "comic_neue.ttf",
    "caveat": "caveat.ttf",
    "courier_prime": "courier_prime.ttf",
}
# Eigene Schriften (vom Nutzer hochgeladen), Schrift-ID "user:<Dateiname>"
USER_FONT_DIR: Path | None = None
FONT_PATHS = [
    "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


class PrinterError(Exception):
    """Fehler am Drucker."""


def _font(size: int, font: str | None = None):
    if font == "system":
        # "Schmal (Standard)": die in Pillow eingebaute Schrift, die schon vor der
        # Schriftauswahl benutzt wurde. Aeltere Pillow-Versionen ohne Groessenangabe
        # bekommen ersatzweise die mitgelieferte schmale DejaVu.
        try:
            return ImageFont.load_default(size=size)
        except TypeError:
            paths = [str(FONT_DIR / "dejavu_condensed.ttf")]
    else:
        paths = []
        if font and font.startswith("user:") and USER_FONT_DIR is not None:
            name = Path(font[5:]).name
            paths.append(str(USER_FONT_DIR / name))
        paths += [str(FONT_DIR / FONT_FILES.get(font or "", "dejavu_condensed.ttf")),
                  str(FONT_DIR / "dejavu_condensed.ttf")] + FONT_PATHS
    for path in paths:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


# Ersatz fuer Zeichen, die eine Schrift nicht hat (sonst bleibt an der Stelle eine Luecke)
GLYPH_FALLBACK = {"→": "->", "←": "<-", "↔": "<->", "⇒": "=>", "⇐": "<=", "–": "-", "—": "-", "…": "...",
                  "„": '"', "“": '"', "”": '"', "‚": "'", "‘": "'", "’": "'", "•": "·", "×": "x", "°": "o"}


def _safe_text(text, f):
    """Zeichen ohne Glyphe in der Schrift durch einfache Ersatzzeichen ersetzen."""
    out = []
    for ch in text:
        if ch.isspace() or ch.isascii():
            out.append(ch)
            continue
        try:
            bb = f.getbbox(ch)
            missing = bb[3] - bb[1] <= 0
        except Exception:
            missing = False
        out.append(GLYPH_FALLBACK.get(ch, "?") if missing else ch)
    return "".join(out)


def _fit(draw, text, size, max_w, font=None):
    """Schrift verkleinern bzw. Text kuerzen, bis er in max_w passt.
    Gekuerzt (mit „...“) wird nur, wenn der Text auch in der kleinsten Schrift nicht passt."""
    size = max(1, int(size))
    floor = min(10, size)
    text = _safe_text(text, _font(size, font))
    while True:
        f = _font(size, font)
        if draw.textlength(text, font=f) <= max_w:
            return text, f
        if size <= floor:
            break
        size -= 1
    while len(text) > 1 and draw.textlength(text + "...", font=f) > max_w:
        text = text[:-1]
    return text + "...", f


def _qr_image(url, size):
    """QR-Code so gross wie moeglich in size x size Punkten.
    Passen ganze Punkte je Modul gut (mindestens 85 % der Flaeche), werden ganze genommen (am schaerfsten);
    sonst werden die Module gleichmaessig auf die volle Groesse verteilt (manche einen Punkt breiter)."""
    qr = segno.make(url, error="l", micro=False)
    n = qr.symbol_size(scale=1, border=0)[0]
    scale = max(1, size // n)
    if n * scale >= 0.85 * size or size < n:
        qs = n * scale
        edge = [i * scale for i in range(n + 1)]
    else:
        qs = size
        edge = [round(i * size / n) for i in range(n + 1)]
    img = Image.new("L", (qs, qs), 255)
    d = ImageDraw.Draw(img)
    for r, row in enumerate(qr.matrix):
        for c, dark in enumerate(row):
            if dark:
                d.rectangle((edge[c], edge[r], edge[c + 1] - 1, edge[r + 1] - 1), fill=0)
    return img


def render_vertical(lines, url, height=70, font=None):
    """Vertikal: Text laeuft quer zum Band (Zeilen untereinander, QR oben)."""
    lines = [l for l in lines if l][:MAX_LINES]
    width = height
    tmp = ImageDraw.Draw(Image.new("L", (10, 10), 255))
    parts = []
    if url:
        parts.append(("img", _qr_image(url, width)))
    for t in lines:
        tt, f = _fit(tmp, t, int(height * 0.34), width - 4, font)
        parts.append(("txt", (tt, f, tmp.textbbox((0, 0), tt, font=f))))
    if not parts:
        parts.append(("img", Image.new("L", (width, 10), 255)))
    gap, margin = 8, 4

    def ph(p):
        return p[1].height if p[0] == "img" else p[1][2][3] - p[1][2][1]

    total = margin * 2 + sum(ph(p) for p in parts) + gap * (len(parts) - 1)
    img = Image.new("L", (width, total), 255)
    d = ImageDraw.Draw(img)
    y = margin
    for kind, val in parts:
        if kind == "img":
            img.paste(val, ((width - val.width) // 2, y))
            y += val.height + gap
        else:
            tt, f, box = val
            w = box[2] - box[0]
            d.text(((width - w) // 2 - box[0], y - box[1]), tt, font=f, fill=0)
            y += (box[3] - box[1]) + gap
    img = img.rotate(90, expand=True)
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


def render_stacked(lines, url, height=70, font=None):
    """Senkrecht: Buchstaben aufrecht untereinander (Band hochkant gelesen).
    Mehrere Zeilen werden als Spalten nebeneinander gesetzt, QR oben."""
    lines = [l.strip() for l in lines if l and l.strip()][:MAX_LINES]
    width = height
    tmp = ImageDraw.Draw(Image.new("L", (10, 10), 255))
    parts = []
    if url:
        parts.append(_qr_image(url, width))
    if lines:
        n = len(lines)
        colw = (width - 4) // n
        size = max(6, colw)
        while size > 6:
            f = _font(size, font)
            widest = max(tmp.textbbox((0, 0), ch, font=f)[2] - tmp.textbbox((0, 0), ch, font=f)[0]
                         for t in lines for ch in t if not ch.isspace())
            if widest <= colw - 2:
                break
            size -= 1
        f = _font(size, font)
        lines = [_safe_text(t, f) for t in lines]
        asc, desc = f.getmetrics()
        step = asc + desc
        sp = step // 2
        cols = []
        for t in lines:
            hgt = sum(sp if ch.isspace() else step for ch in t)
            cols.append((t, hgt))
        colh = max(h for _t, h in cols)
        block = Image.new("L", (width, colh), 255)
        d = ImageDraw.Draw(block)
        x0 = (width - colw * n) // 2
        for i, (t, _h) in enumerate(cols):
            y = 0
            cx = x0 + i * colw + colw // 2
            for ch in t:
                if ch.isspace():
                    y += sp
                    continue
                bb = d.textbbox((0, 0), ch, font=f)
                d.text((cx - (bb[2] - bb[0]) // 2 - bb[0], y), ch, font=f, fill=0)
                y += step
        parts.append(block)
    if not parts:
        parts.append(Image.new("L", (width, 10), 255))
    gap, margin = 8, 4
    total = margin * 2 + sum(p.height for p in parts) + gap * (len(parts) - 1)
    img = Image.new("L", (width, total), 255)
    y = margin
    for p in parts:
        img.paste(p, ((width - p.width) // 2, y))
        y += p.height + gap
    img = img.rotate(90, expand=True)
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


DOTS_MM = 180 / 25.4


def render_cable(text, height=70, font=None, diameter_mm=6.0, kind="flag", qr=None,
                 pic=None, image_pos="left", qr_pos="auto", invert=False):
    """Kabellabel. flag: Text | Wickelzone (Umfang) | Text, zum Fahne-Kleben.
    wrap: Text wiederholt ueber Umfang + 10 mm, zum Umwickeln.
    qr: optional kleiner QR-Code neben jedem Text (passend zur Bandbreite)."""
    import math

    # Mehrere Zeilen (z. B. Geraet oben, Port darunter): wie beim eigenen Label setzen
    # Werte absichern (die Vorschau bekommt sie ungeprueft): Durchmesser 1–60 mm wie beim Drucken
    try:
        diameter_mm = max(1.0, min(60.0, float(diameter_mm or 6)))
    except (TypeError, ValueError):
        diameter_mm = 6.0
    if diameter_mm != diameter_mm:  # NaN
        diameter_mm = 6.0
    kind = kind if kind in ("flag", "wrap") else "flag"
    qr = qr if isinstance(qr, str) and qr.strip() else None
    rows = [r.strip() for r in str(text or "").replace("\r", "").split("\n") if r.strip()]
    multi = len(rows) > 1
    blank = not rows
    text = " ".join(rows) if rows else " "
    tmp = ImageDraw.Draw(Image.new("L", (10, 10), 255))
    t, f = _fit(tmp, text, int(height * 0.62), 1500, font)
    box = tmp.textbbox((0, 0), t, font=f)
    tw, th = box[2] - box[0], box[3] - box[1]
    if blank:
        tw = 0  # ohne Text: nur QR-Code (und Bild)
    qimg = _qr_image(qr, height - 8) if qr else None
    qs = qimg.width if qimg else 0
    gap = 8 if qimg and not blank else 0
    unit = qs + gap + tw  # QR + Text als ein Block
    circ = max(1, round(math.pi * max(1.0, float(diameter_mm)) * DOTS_MM))
    m = 6
    ty = (height - th) // 2 - box[1]

    def block(img, x, qr_first=True):
        d = ImageDraw.Draw(img)
        if qr_first:
            if qimg:
                img.paste(qimg, (x, (height - qs) // 2))
            d.text((x + qs + gap - box[0], ty), t, font=f, fill=0)
        else:
            d.text((x - box[0], ty), t, font=f, fill=0)
            if qimg:
                img.paste(qimg, (x + tw + gap, (height - qs) // 2))

    if pic is not None or multi or invert:
        # Mit Bild, mehreren Zeilen oder invertiert: Text, QR-Code und Bild als ein Block (wie beim eigenen Label); am zweiten Fahnenende gespiegelt angeordnet
        # Beim Kabellabel steht ohnehin an jedem Ende alles: "beidseitig" heisst hier links
        ip = image_pos if image_pos in POSITIONS and image_pos != "both" else "left"
        qp = qr_pos if qr_pos in POSITIONS and qr_pos != "both" else "left"
        flip = {"left": "right", "right": "left"}
        txt = [] if blank else (rows if multi else [text])
        b1 = _compose(txt, qr, height, font, "horizontal", None, invert, pic, ip, qp).convert("L")
        b2 = _compose(txt, qr, height, font, "horizontal", None, invert, pic, flip.get(ip, ip), flip.get(qp, qp)).convert("L")
        unit = max(b1.width, b2.width)
        spans = {}
        if invert and qr:
            # Wo liegt der QR-Code im Block? Dort sind normale und invertierte Fassung gleich
            nmod = segno.make(qr, error="l", micro=False).symbol_size(scale=1, border=0)[0]
            for key, pos_i, pos_q, blk in ((1, ip, qp, b1), (2, flip.get(ip, ip), flip.get(qp, qp), b2)):
                ref = _compose(txt, qr, height, font, "horizontal", None, False, pic, pos_i, pos_q).convert("L")
                if ref.size != blk.size:
                    continue
                a, b = ref.load(), blk.load()
                cols = [x for x in range(blk.width)
                        if all(a[x, y] == b[x, y] for y in range(0, blk.height, 3)) and any(b[x, y] < 128 for y in range(blk.height))]
                if cols:
                    q0, q1 = cols[0], cols[-1] + 1
                    spans[key] = (q0, q1, max(4, -(-3 * (q1 - q0) // nmod)))

        def block(img, x, qr_first=True):  # noqa: F811
            img.paste(b1 if qr_first else b2, (x, 0))
            sp = spans.get(1 if qr_first else 2)
            if sp:
                # Invertiert: weisse Ruhezone links und rechts vom QR-Code, sonst lesen ihn viele Handys nicht
                q0, q1, qz = sp
                d = ImageDraw.Draw(img)
                for x0, x1 in ((max(0, x + q0 - qz), min(img.width - 1, x + q0 - 1)),
                               (max(0, x + q1), min(img.width - 1, x + q1 + qz - 1))):
                    if x1 >= x0:  # am Bandende kann die Ruhezone ganz ausserhalb liegen
                        d.rectangle((x0, 0, x1, height - 1), fill=255)

    # Invertiert: schwarzer Grund, weisse Striche; der QR-Code bleibt schwarz auf weiss (wie beim eigenen Label)
    bg, ink = (0, 255) if invert else (255, 0)
    if kind == "wrap":
        width = max(unit + 2 * m, circ + round(10 * DOTS_MM))
        img = Image.new("L", (width, height), bg)
        x = m
        while x < width:
            if (pic is not None or multi or invert) and x > m and x + unit > width:
                break  # mit Bild nur ganze Bloecke, kein abgeschnittenes Bild am Ende
            block(img, x)
            x += unit + round(4 * DOTS_MM)
    else:
        width = m + unit + m + circ + m + unit + m
        img = Image.new("L", (width, height), bg)
        d = ImageDraw.Draw(img)
        block(img, m, qr_first=True)
        block(img, width - m - unit, qr_first=False)
        a, b = 2 * m + unit, 2 * m + unit + circ
        for x in (a, b):
            d.line((x, 0, x, height // 6), fill=ink)
            d.line((x, height - height // 6, x, height), fill=ink)
        # Mittelstrich: gestrichelte Knicklinie, hier liegt das Kabel – so treffen sich die Enden genau
        mx = (a + b) // 2
        dash = max(3, height // 14)
        for y in range(0, height, dash * 2):
            d.line((mx, y, mx, min(height - 1, y + dash - 1)), fill=ink)
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


def fit_length(img, max_dots: int, height: int, qr_box=None, pic_box=None):
    """Inhalt verkleinern, bis er in max_dots passt (0 = aus).
    qr_box/pic_box=(x0, y0, x1, y1): Lage von QR-Code und Bild. Der QR-Code bleibt immer vollstaendig
    in voller Groesse. Verkleinert wird zuerst der Text, erst wenn das nicht reicht auch das Bild –
    alles im eigenen Seitenverhaeltnis, nichts wird vergroessert."""
    if max_dots <= 0 or img.width <= max_dots:
        return img
    if qr_box and isinstance(qr_box[0], int):
        qr_box = [qr_box]
    if pic_box and isinstance(pic_box[0], int):
        pic_box = [pic_box]
    if qr_box or pic_box:
        out = _fit_parts(img, max_dots, height, qr_box, pic_box)
        if out is not None:
            return out
        if qr_box:
            return img  # QR-Code teilt sich die Spalten mit anderem: lieber laenger als unlesbar
    f = max_dots / img.width
    nw, nh = max(1, int(img.width * f)), max(1, int(img.height * f))
    small = img.convert("L").resize((nw, nh), Image.LANCZOS)
    out = Image.new("L", (nw, height), 255)
    out.paste(small, (0, (height - nh) // 2))
    return out.point(lambda v: 0 if v < 140 else 255).convert("1")


def _span(g, box, pad=3):
    """Spaltenbereich eines Kastens; None, wenn in denselben Spalten noch anderes steht."""
    x0, y0, x1, y1 = box
    x0, x1 = max(0, x0 - pad), min(g.width, x1 + pad)
    band = g.crop((x0, 0, x1, g.height))
    for (a, b) in ((0, max(0, y0 - pad)), (min(g.height, y1 + pad), g.height)):
        if b > a and band.crop((0, a, band.width, b)).getextrema()[0] < 128:
            return None
    return (x0, x1)


def _fit_parts(img, max_dots, height, qr_box, pic_box):
    g = img.convert("L")
    spans = []
    for bx in qr_box or []:
        sp = _span(g, bx)
        if sp is None:
            return None
        spans.append((sp[0], sp[1], "qr"))
    for bx in pic_box or []:
        sp = _span(g, bx)
        if sp is not None and not any(a < sp[1] and sp[0] < b for a, b, _k in spans):
            spans.append((sp[0], sp[1], "pic"))
    spans.sort()
    merged = []
    for a_, b_, k_ in spans:
        if merged and a_ <= merged[-1][1]:
            pa, pb, pk = merged[-1]
            merged[-1] = (pa, max(pb, b_), "qr" if "qr" in (pk, k_) else pk)
        else:
            merged.append((a_, b_, k_))
    spans = merged
    parts, x = [], 0
    for a, b, k in spans:
        if a > x:
            parts.append((x, a, "text"))
        parts.append((a, b, k))
        x = b
    if x < g.width:
        parts.append((x, g.width, "text"))
    W = {k: sum(b - a for a, b, kk in parts if kk == k) for k in ("qr", "pic", "text")}
    room = max_dots - W["qr"]
    ft = fp = 1.0
    if W["text"] + W["pic"] > room:
        if W["text"] and W["text"] * 0.4 + W["pic"] <= room:
            ft = (room - W["pic"]) / W["text"]          # nur der Text wird kleiner
        else:
            ft = 0.4 if W["text"] else 1.0
            left = room - W["text"] * ft
            fp = left / W["pic"] if W["pic"] else 1.0     # dann auch das Bild
            if fp < 0.4:
                both = room / max(1, W["text"] + W["pic"])
                ft = fp = both
    ft, fp = max(0.1, min(1.0, ft)), max(0.1, min(1.0, fp))

    def shrink(part, f):
        if part.width == 0 or f >= 0.999:
            return part
        nw, nh = max(1, round(part.width * f)), max(1, round(part.height * f))
        s = part.resize((nw, nh), Image.LANCZOS)
        out = Image.new("L", (nw, height), 255)
        out.paste(s, (0, (height - nh) // 2))
        return out

    pieces = [shrink(g.crop((a, 0, b, g.height)), 1.0 if k == "qr" else (fp if k == "pic" else ft)) for a, b, k in parts]
    out = Image.new("L", (sum(p_.width for p_ in pieces), height), 255)
    x = 0
    for p_ in pieces:
        out.paste(p_, (x, 0))
        x += p_.width
    return out.point(lambda v: 0 if v < 140 else 255).convert("1")


def _alt_text(s: str) -> str:
    """Anderer Text gleicher Laenge und Zeichenart (gleiche QR-Groesse, andere Muster)."""
    out = []
    for i, ch in enumerate(s):
        if ch.isdigit():
            out.append(str((int(ch) + 5) % 10))
        elif "a" <= ch <= "z":
            out.append(chr((ord(ch) - 97 + 7 + i) % 26 + 97))
        elif "A" <= ch <= "Z":
            out.append(chr((ord(ch) - 65 + 7 + i) % 26 + 65))
        else:
            out.append(ch)
    r = "".join(out)
    if r == s and len(set(s)) > 1:
        r = s[1:] + s[0]  # nur Sonderzeichen: gleiche Zeichen, andere Reihenfolge
    return r


def pic_box(img, rerender):
    """Lage des Bildes im Label: gleiche Anordnung mit umgekehrtem Bild vergleichen."""
    _TL.invert_pic = True
    try:
        return qr_box(img, rerender)
    finally:
        _TL.invert_pic = False


def qr_box(img, rerender):
    """Lage des QR-Codes im Bild: Vergleich mit derselben Anordnung und anderem QR-Inhalt."""
    try:
        alt = rerender()
    except Exception:  # noqa: BLE001
        return None
    if alt is None or alt.size != img.size:
        return None
    from PIL import ImageChops
    diff = ImageChops.difference(img.convert("L"), alt.convert("L")).point(lambda v: 255 if v > 64 else 0)
    if diff.getbbox() is None:
        return None
    # Mehrere Stellen (z. B. QR-Code oder Bild beidseitig): jede zusammenhaengende Spaltengruppe einzeln
    cols = [diff.crop((x, 0, x + 1, diff.height)).getbbox() is not None for x in range(diff.width)]
    boxes, x = [], 0
    while x < len(cols):
        if not cols[x]:
            x += 1
            continue
        a = x
        # Luecken im QR-Muster (gleiche Modulspalten) ueberbruecken; getrennt wird erst bei einer
        # Luecke von mehr als einem Drittel der Bandhoehe (z. B. Text zwischen zwei QR-Codes)
        bridge = max(6, diff.height // 3)
        while x < len(cols) and (cols[x] or any(cols[x:x + bridge])):
            x += 1
        bb = diff.crop((a, 0, x, diff.height)).getbbox()
        boxes.append((a + bb[0], bb[1], a + bb[2], bb[3]))
    return boxes


def max_content_dots(settings: dict | None) -> int:
    s = settings or {}
    mx = float(s.get("max_len_mm") or 0)
    if mx <= 0:
        return 0
    rest = mx - 2 * float(s.get("margin_mm") or 0) - float(s.get("trail_mm") or 0)
    return max(round(5 * DOTS_MM), round(rest * DOTS_MM))


# Rahmen: (Innenabstand in Druckpunkten bei 70 Punkten Bandhoehe)
FRAME_PAD = {"thin": 6, "thick": 8, "double": 9, "round": 8, "dashed": 7, "dotted": 7, "corners": 7}


def _qr_block(url, height):
    """QR-Code ueber die volle Bandhoehe (wie beim Label ohne Rahmen)."""
    q = _qr_image(url, height)
    if q.height == height:
        return q
    img = Image.new("L", (q.width, height), 255)
    img.paste(q, (0, (height - q.height) // 2))
    return img


def add_frame(lines, url, height, font, orientation, frame):
    """Label mit Rahmen. Mit QR-Code geht der Rahmen nur um den Text,
    der QR-Code steht daneben in voller Hoehe – so gross wie ohne Rahmen."""
    k = height / 70
    texts = [l for l in (lines or []) if l and l.strip()]
    if url:
        # In jeder Ausrichtung: Rahmen nur um den Text, QR-Code daneben so gross wie moeglich (volle Bandhoehe).
        # Zwischen Rahmen und QR-Code bleibt eine Ruhezone von mindestens drei QR-Modulen, damit er lesbar bleibt.
        if not texts:
            return render_any(lines, url, height, font, orientation)
        boxed = add_frame(texts, None, height, font, orientation, frame).convert("L")
        qr = _qr_block(url, height)
        n = segno.make(url, error="l", micro=False).symbol_size(scale=1, border=0)[0]
        gap = max(6, round(8 * k), round(3 * qr.width / n))
        img = Image.new("L", (boxed.width + gap + qr.width, height), 255)
        if orientation in ("vertical", "stacked"):
            # wie ohne Rahmen: QR-Code am Anfang des Labels
            img.paste(qr, (0, 0))
            img.paste(boxed, (qr.width + gap, 0))
        else:
            img.paste(boxed, (0, 0))
            img.paste(qr, (boxed.width + gap, 0))
        return img
    pad = max(3, round(FRAME_PAD[frame] * k))
    inner = render_any(lines, url, height - 2 * pad, font, orientation).convert("L")
    w = inner.width + 2 * pad + max(2, round(4 * k))
    img = Image.new("L", (w, height), 255)
    img.paste(inner, ((w - inner.width) // 2, pad))
    d = ImageDraw.Draw(img)
    lw = max(1, round({"thick": 3.5, "double": 1.2}.get(frame, 1.8) * k))
    box = (0, 0, w - 1, height - 1)
    if frame in ("thin", "thick"):
        d.rectangle(box, outline=0, width=lw)
    elif frame == "double":
        d.rectangle(box, outline=0, width=lw)
        g = lw + max(1, round(2 * k))
        d.rectangle((g, g, w - 1 - g, height - 1 - g), outline=0, width=lw)
    elif frame == "round":
        d.rounded_rectangle(box, radius=max(4, round(10 * k)), outline=0, width=lw)
    elif frame in ("dashed", "dotted"):
        on, off = (max(3, round(6 * k)), max(2, round(4 * k))) if frame == "dashed" else (lw, max(2, round(3 * k)))
        def seg(x0, y0, x1, y1):
            length = max(abs(x1 - x0), abs(y1 - y0))
            pos = 0
            while pos < length:
                e = min(pos + on, length)
                if x0 == x1:
                    d.rectangle((x0, y0 + pos, x0 + lw - 1, y0 + e - 1), fill=0)
                else:
                    d.rectangle((x0 + pos, y0, x0 + e - 1, y0 + lw - 1), fill=0)
                pos = e + off
        seg(0, 0, w, 0); seg(0, height - lw, w, height - lw)
        seg(0, 0, 0, height); seg(w - lw, 0, w - lw, height)
    elif frame == "corners":
        c = max(6, round(14 * k))
        for x, y, dx, dy in ((0, 0, 1, 1), (w - 1, 0, -1, 1), (0, height - 1, 1, -1), (w - 1, height - 1, -1, -1)):
            d.line((x, y, x + dx * c, y), fill=0, width=lw)
            d.line((x, y, x, y + dy * c), fill=0, width=lw)
    return img


# Ordner mit hochgeladenen Bildern und Icons (setzt die Integration beim Start)
IMAGE_DIR: Path | None = None
POSITIONS = ("left", "right", "top", "bottom", "both")  # both = an beiden Enden (links und rechts)


import threading as _threading
_TL = _threading.local()


def load_image(iid: str | None) -> Image.Image | None:
    im = _load_image(iid)
    if im is not None and getattr(_TL, "invert_pic", False):
        im = ImageOps.invert(im)  # nur zum Auffinden des Bildes im Label (siehe pic_box)
    return im


def _load_image(iid: str | None) -> Image.Image | None:
    """Bild aus der Bibliothek als Graustufen (Transparenz wird weiss)."""
    import re
    if not iid or IMAGE_DIR is None or not re.fullmatch(r"[a-z0-9_-]{1,64}", str(iid)):
        return None
    path = IMAGE_DIR / f"{iid}.png"
    if not path.is_file():
        return None
    try:
        im = Image.open(path)
        im.load()
    except Exception:  # noqa: BLE001 - kaputte Datei: ohne Bild weiter statt Fehler
        return None
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        bg.alpha_composite(im)
        im = bg
    return im.convert("L")


def render_job(lines, url, height=70, font=None, orientation="horizontal", cable=None, frame=None, invert=False,
               image=None, image_pos="left", qr_pos="auto"):
    if not cable:
        pic = load_image(image) if image else None
        default_qr = "left" if orientation in ("vertical", "stacked") else "right"
        if pic is not None or (qr_pos in POSITIONS and qr_pos != default_qr and url):
            if font == "system" and any(not t.isascii() for t in (lines or []) if t):
                font = "dejavu_condensed"
            return _compose(lines, url, height, font, orientation, frame, invert, pic,
                            image_pos if image_pos in POSITIONS else "left",
                            qr_pos if qr_pos in POSITIONS else default_qr)
    if invert and cable:
        # Text, Bild und Grund umgekehrt, der QR-Code bleibt schwarz auf weiss (wie beim eigenen Label)
        return render_cable(cable.get("text", ""), height, "dejavu_condensed" if font == "system" else font,
                            cable.get("diameter", 6.0), cable.get("kind", "flag"), cable.get("qr") or None,
                            load_image(image) if image else None, image_pos, qr_pos, True)
    if invert:
        return _render_inverted(lines, url, height, font, orientation, cable, frame)
    if font == "system":
        # Die eingebaute Pillow-Schrift kennt nur einfache Buchstaben (keine Umlaute wie ä, ö, ü, ß):
        # dann die mitgelieferte schmale DejaVu nehmen, die sieht ähnlich aus.
        texts = list(lines or []) + ([cable.get("text", "")] if cable else [])
        if any(not t.isascii() for t in texts if t):
            font = "dejavu_condensed"
    if cable:
        return render_cable(cable.get("text", ""), height, font,
                            cable.get("diameter", 6.0), cable.get("kind", "flag"), cable.get("qr") or None,
                            load_image(image) if image else None, image_pos, qr_pos)
    if frame in FRAME_PAD:
        return add_frame(lines, url, height, font, orientation, frame)
    return render_any(lines, url, height, font, orientation)


def _neg(img):
    return img.convert("L").point(lambda v: 255 - v)


def _pic_block(pic, h):
    """Bild auf die Hoehe h bringen und fuer den Druck rastern – moeglichst viele Details erhalten.
    Seitenverhaeltnis bleibt immer gleich (sehr breite Bilder werden ggf. niedriger als h).
    Strichzeichnungen und Icons werden scharf geschwellt, Fotos mit Fehlerdiffusion (Floyd-Steinberg) gerastert."""
    from PIL import ImageFilter
    maxw = 6 * h
    scale = min(h / pic.height, maxw / pic.width)
    w, hh = max(1, round(pic.width * scale)), max(1, round(pic.height * scale))
    hist = pic.histogram()
    total = max(1, sum(hist))
    lineart = (sum(hist[:40]) + sum(hist[216:])) / total > 0.9
    src = pic if lineart else ImageOps.autocontrast(pic, cutoff=1)
    # Stufenweise verkleinern (reducing_gap) und mit Lanczos: wenig Treppchen, wenig Moiré
    im = src.resize((w, hh), Image.LANCZOS, reducing_gap=3.0)
    if lineart:
        im = im.point(lambda v: 0 if v < 140 else 255)
    else:
        # Leicht nachschaerfen, weil das Verkleinern Kanten weich macht; dann fein rastern
        im = im.filter(ImageFilter.UnsharpMask(radius=1, percent=60, threshold=2)).convert("1").convert("L")
    out = Image.new("L", (w, h), 255)
    out.paste(im, (0, (h - hh) // 2))
    return out


def _compose(lines, url, height, font, orientation, frame, invert, pic, image_pos, qr_pos):
    """Text, QR-Code und Bild frei angeordnet: links/rechts in voller Hoehe, oben/unten ueber bzw. unter dem Text.
    Neben dem QR-Code bleibt immer eine Ruhezone von mindestens drei Modulen."""
    k = height / 70
    vert = orientation in ("vertical", "stacked")
    texts = [l for l in (lines or []) if l and l.strip()]
    n = segno.make(url, error="l", micro=False).symbol_size(scale=1, border=0)[0] if url else 1
    items = []
    if url:
        items.append(("qr", qr_pos))
    if pic is not None:
        items.append(("img", image_pos))
    if vert:
        # Bei Text quer zum Band: oben = Anfang, unten = Ende des Labels
        items = [(kind, {"top": "left", "bottom": "right"}.get(pos, pos)) for kind, pos in items]

    def block(kind, h):
        if kind == "qr":
            return _qr_image(url, h)
        b = _pic_block(pic, h)
        return _neg(b) if invert else b

    def qgap(h):
        return max(round(8 * k), round(3 * h / n))

    def text_block(h):
        if not texts or h < 8:
            return None
        b = (add_frame(texts, None, h, font, orientation, frame) if frame in FRAME_PAD
             else render_any(texts, None, h, font, orientation)).convert("L")
        return _neg(b) if invert else b

    # QR oben/unten braucht mindestens einen Punkt je Modul; passt das neben dem Text nicht,
    # kommt der QR-Code an die Seite (rechts, bei Text quer zum Band links)
    others = (height * 0.3 if texts else 0) + (height * 0.2 if pic is not None and image_pos in ("top", "bottom") and image_pos != qr_pos else 0)
    # (mindestens zwei Punkte je Modul, sonst ist er gedruckt zu klein fuer Handykameras)
    if url and (texts or others) and qr_pos in ("top", "bottom") and height - max(2 * n, round(height * 0.42)) - qgap(n) < others:
        items = [(kd, ("left" if vert else "right") if kd == "qr" else pos) for kd, pos in items]
    # Beidseitig: an beiden Enden, rechts spiegelbildlich (was links aussen steht, steht rechts aussen)
    both = [kd for kd, pos in items if pos == "both"]
    items = [(kd, "left" if pos == "both" else pos) for kd, pos in items]
    tops = [kd for kd, pos in items if pos == "top"]
    bottoms = [kd for kd, pos in items if pos == "bottom"]
    lefts = [kd for kd, pos in items if pos == "left"]
    rights = [kd for kd, pos in items if pos == "right"] + list(reversed(both))
    # Mittlere Spalte: Reihe oben – Text – Reihe unten; mehrere Teile einer Reihe stehen nebeneinander
    nrows = (1 if tops else 0) + (1 if bottoms else 0)
    if not texts:
        band = height if nrows == 1 else round(height * 0.45)
    else:
        band = round(height * (0.42 if nrows == 1 else 0.3))

    def row(kinds, bh):
        bl = [block(kd, bh) for kd in kinds]
        rh = max(x.height for x in bl)
        gx = [qgap(rh) if "qr" in (kinds[i], kinds[i + 1]) else round(8 * k) for i in range(len(kinds) - 1)]
        r = Image.new("L", (sum(x.width for x in bl) + sum(gx), rh), 255)
        x = 0
        for i, im in enumerate(bl):
            r.paste(im, (x, (rh - im.height) // 2))
            x += im.width + (gx[i] if i < len(gx) else 0)
        return r, ("qr" in kinds)

    # Die Reihe mit dem QR-Code zuerst (mindestens ein Punkt je Modul), die andere bekommt den Rest
    qtop = "qr" in tops
    first, second = (tops, bottoms) if qtop or "qr" not in bottoms else (bottoms, tops)
    r1 = row(first, max(band, min(2 * n, height)) if "qr" in first else band) if first else None
    r2 = None
    if second:
        rest = height - (r1[0].height + qgap(band) if r1 else 0) - (round(height * 0.3) if texts else 0) - max(2, round(3 * k))
        r2 = row(second, max(4, min(band, rest)))
    rows_top, rows_bot = (r1, r2) if first is tops else (r2, r1)
    col, gv = [], []
    if rows_top:
        col.append(rows_top[0])
    used = sum(r[0].height for r in (rows_top, rows_bot) if r)
    gt = (qgap(band) if rows_top and rows_top[1] else max(2, round(3 * k))) if rows_top else 0
    gb = (qgap(band) if rows_bot and rows_bot[1] else max(2, round(3 * k))) if rows_bot else 0
    tb = text_block(height - used - gt - gb) if nrows else text_block(height)
    if tb is not None:
        if rows_top:
            gv.append(gt)
        col.append(tb)
        if rows_bot:
            gv.append(gb)
    elif rows_top and rows_bot:
        gv.append(max(gt, gb))
    if rows_bot:
        col.append(rows_bot[0])
    parts = []
    for kd in lefts:
        parts.append((kd, block(kd, height)))
    if col:
        cw = max(c.width for c in col)
        colimg = Image.new("L", (cw, height), 255)
        total = sum(c.height for c in col) + sum(gv[:max(0, len(col) - 1)])
        y = max(0, (height - total) // 2)
        for i, c in enumerate(col):
            colimg.paste(c, ((cw - c.width) // 2, y))
            y += c.height + (gv[i] if i < len(gv) else 0)
        parts.append(("qr" if any(r and r[1] for r in (rows_top, rows_bot)) else "col", colimg))
    for kd in rights:
        parts.append((kd, block(kd, height)))
    if not parts:
        return Image.new("1", (10, height), 1)
    gaps = []
    for (a, _), (b, _) in zip(parts, parts[1:]):
        gaps.append(qgap(height) if "qr" in (a, b) else round(8 * k))
    w = sum(p.width for _, p in parts) + sum(gaps)
    img = Image.new("L", (w, height), 255)
    x = 0
    for i, (_, p) in enumerate(parts):
        img.paste(p, (x, (height - p.height) // 2))
        x += p.width + (gaps[i] if i < len(gaps) else 0)
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


def _render_inverted(lines, url, height, font, orientation, cable, frame):
    """Invertiert: weisse Schrift auf schwarzem Grund. Der QR-Code bleibt schwarz auf weiss
    mit weisser Ruhezone daneben, sonst lesen ihn viele Handys nicht."""
    if cable:
        return _neg(render_job(lines, url, height, font, orientation, cable, frame)).convert("1")
    texts = [l for l in (lines or []) if l and l.strip()]
    if not url:
        return _neg(render_job(lines, None, height, font, orientation, None, frame)).convert("1")
    if not texts:
        return render_job(lines, url, height, font, orientation, None, frame)
    txt = _neg(render_job(texts, None, height, font, orientation, None, frame))
    qr = _qr_block(url, height)
    n = segno.make(url, error="l", micro=False).symbol_size(scale=1, border=0)[0]
    gap = max(6, round(8 * height / 70), round(3 * qr.width / n))
    img = Image.new("L", (txt.width + gap + qr.width, height), 255)
    if orientation in ("vertical", "stacked"):
        img.paste(qr, (0, 0))
        img.paste(txt, (qr.width + gap, 0))
    else:
        img.paste(txt, (0, 0))
        img.paste(qr, (txt.width + gap, 0))
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


def render_any(lines, url, height=70, font=None, orientation="horizontal"):
    if orientation == "vertical":
        return render_vertical(lines, url, height, font)
    if orientation == "stacked":
        return render_stacked(lines, url, height, font)
    return render_label(lines, url, height, font)


# Empfohlene Textzeilen je Bandbreite (etwa 3 mm Band je Zeile). Keine Grenze: mehr Zeilen werden
# trotzdem gedruckt, nur kleiner. MAX_LINES ist die Hoechstzahl der Zeilenfelder.
RECOMMENDED_LINES = {4: 1, 6: 2, 9: 3, 12: 4, 18: 6, 24: 8}
MAX_LINES = 12


def max_lines_mm(width_mm: int | None) -> int:
    """Empfohlene Zeilenzahl fuer eine Bandbreite in mm (unbekannt = 12 mm)."""
    return RECOMMENDED_LINES.get(width_mm or 12, RECOMMENDED_LINES[12])


def line_sizes(n: int) -> list[float]:
    """Schrifthoehe je Zeile als Anteil der Bandhoehe; die erste Zeile etwas groesser."""
    table = {1: [0.62], 2: [0.46, 0.36], 3: [0.36, 0.28, 0.28], 4: [0.25, 0.22, 0.22, 0.22],
             5: [0.2, 0.18, 0.18, 0.18, 0.18]}
    if n in table:
        return table[n]
    rest = 0.9 / (n + 0.2)
    return [rest * 1.2] + [rest] * (n - 1)


def render_label(lines: list[str], url: str | None, height: int = 70,
                 font: str | None = None) -> Image.Image:
    """Bis zu drei Textzeilen links, optional QR-Code rechts ueber volle Hoehe."""
    lines = [l for l in lines if l] or [" "]
    qs = 0
    qr_img = None
    if url:
        qr_img = _qr_image(url, height)
        qs = qr_img.width

    lines = lines[:MAX_LINES]
    sizes = line_sizes(len(lines))
    tmp = ImageDraw.Draw(Image.new("L", (10, 10), 255))
    fitted = [_fit(tmp, t, int(height * s), 700, font) for t, s in zip(lines, sizes)]
    # rechte Kante der Schrift (manche Schriften ragen ueber die Laufweite hinaus)
    text_w = int(max(max(tmp.textlength(t, font=f), tmp.textbbox((0, 0), t, font=f)[2]) for t, f in fitted))

    margin = 4
    # Abstand Text–QR-Code: mindestens drei QR-Module Ruhezone
    gap = 10
    if qr_img is not None:
        n = segno.make(url, error="l", micro=False).symbol_size(scale=1, border=0)[0]
        gap = max(10, round(3 * qs / n))
    width = margin + text_w + (gap + qs if qs else 0) + margin
    img = Image.new("L", (width, height), 255)
    d = ImageDraw.Draw(img)
    # Zeilen gleichmaessig ueber die Hoehe verteilen
    heights = [int(height * s) for s in sizes]
    free = max(0, height - sum(heights))
    step = free / (len(lines) + 1) if len(lines) > 1 else free / 2
    y = step if len(lines) > 1 else free / 2
    for (t, f), h in zip(fitted, heights):
        d.text((margin, int(y)), t, font=f, fill=0)
        y += h + step
    if qr_img is not None:
        img.paste(qr_img, (width - margin - qs, (height - qs) // 2))
    return img.point(lambda v: 0 if v < 128 else 255).convert("1")


def _raster(img: Image.Image, offset: int) -> list[bytes]:
    w, h = img.size
    px = img.load()
    lines = []
    for x in range(w):
        val = 0
        for y in range(h):
            if px[x, y] == 0:
                val |= 1 << (offset + (h - 1 - y))
        if val == 0:
            lines.append(b"Z")
        else:
            lines.append(b"G\x11\x00\x0f" + val.to_bytes(16, "big"))
    return lines


def _read_status(sock: socket.socket, timeout: float) -> bytes:
    sock.settimeout(timeout)
    buf = b""
    while len(buf) < 32:
        chunk = sock.recv(32 - len(buf))
        if not chunk:
            raise PrinterError("Verbindung getrennt")
        buf += chunk
    return buf


def _check_errors(st: bytes) -> None:
    msgs = [t for b, t in ERR1.items() if st[8] & b]
    msgs += [t for b, t in ERR2.items() if st[9] & b]
    if msgs:
        raise PrinterError(", ".join(msgs))


def _open(target: str, adapter: str):
    """Verbindung ueber transport.py (Bluetooth, Netzwerk, USB)."""
    try:
        return open_transport(target, adapter)
    except TransportError as err:
        raise PrinterError(f"Drucker nicht erreichbar ({err})") from err


INIT = b"\x00" * 100 + b"\x1b@" + b"\x1biS"


def hires_along(lines, url, pins, s, cable, img180):
    """Label fuer hohe Aufloesung: doppelt so fein gerendert und quer zum Band auf die
    Kopfbreite gebracht; entlang des Bands bleibt die doppelte Punktzahl."""
    big = render_job(lines, url, pins * 2, s.get("font"), s.get("orientation") or "horizontal",
                     None if cable is None else cable, s.get("frame"), bool(s.get("invert")),
                     s.get("image"), s.get("image_pos") or "left", s.get("qr_pos") or "auto").convert("L")
    want_w = img180.width * 2
    small_qr = (url or (cable or {}).get("qr")) and (s.get("qr_pos") in ("top", "bottom"))
    if cable is not None or small_qr or abs(big.width - want_w) > max(4, want_w * 0.02):
        # Passt das fein gerenderte Bild nicht genau (Kabellabel: Laenge haengt am Durchmesser,
        # nicht an der Bandhoehe; oder das Label wurde auf eine Hoechstlaenge verkleinert; oder ein kleiner
        # QR-Code oben/unten, dessen Module beim Herunterrechnen verschwimmen wuerden),
        # dann nicht verzerren, sondern jede Spalte des normalen Bilds verdoppeln.
        out = img180.convert("L").resize((want_w, pins), Image.NEAREST).point(lambda v: 255 if v > 140 else 0).convert("1")
    else:
        if big.width != want_w:
            big = big.resize((want_w, big.height), Image.LANCZOS)
        out = big.resize((want_w, pins), Image.BOX).point(lambda v: 255 if v > 140 else 0).convert("1")
    if s.get("mirror"):
        out = ImageOps.mirror(out)
    return out


def render_fitted(lines, url, height, s: dict, cable=None):
    """Label rendern und auf die Hoechstlaenge bringen (QR-Code bleibt ganz, erst Text, dann Bild kleiner)."""
    def again(u):
        return render_job(lines, u, height, s.get("font"), s.get("orientation") or "horizontal", cable,
                          s.get("frame"), bool(s.get("invert")), s.get("image"),
                          s.get("image_pos") or "left", s.get("qr_pos") or "auto")
    img = again(url)
    if cable:
        return img
    mx = max_content_dots(s)
    if not mx or img.width <= mx:
        return img
    box = qr_box(img, lambda: again(_alt_text(url))) if url else None
    pbox = pic_box(img, lambda: again(url)) if s.get("image") else None
    return fit_length(img, mx, height, box, pbox)


def build_job(width_mm: int, lines: list[str], url: str | None,
              settings: dict | None = None, cable: dict | None = None,
              page: int = 0, last: bool = True) -> bytes:
    """Druckdaten fuer ein Label bei gegebener Bandbreite (ohne Initialisierung).
    page/last: Seite in einem Streifen aus mehreren Labels (nicht letzte Seite endet mit 0x0C)."""
    if width_mm not in TAB:
        raise PrinterError(f"unbekannte Bandbreite {width_mm} mm")
    offset, pins = TAB[width_mm]
    s = settings or {}
    hi = bool(s.get("high_res"))
    lines = [l for l in (lines or []) if l and l.strip()][:MAX_LINES]
    img = render_fitted(lines, url, pins, s, cable)
    if s.get("mirror"):
        # Spiegelschrift, z. B. fuer Klebeband hinter Glas
        img = ImageOps.mirror(img)
    if hi:
        # Hohe Aufloesung: entlang des Bands doppelte Punktdichte (360 statt 180 dpi)
        img = hires_along(lines, url, pins, s, cable, img)
    k = 2 if hi else 1
    # Zusaetzlicher Leerraum am Ende, um den festen Vorlauf vorne auszugleichen
    trail = round(float(s.get("trail_mm") or 0) * 180 * k / 25.4)
    if trail > 0:
        padded = Image.new("1", (img.width + trail, img.height), 1)
        padded.paste(img, (0, 0))
        img = padded
    rows = _raster(img, offset)
    n = len(rows)
    data = b"\x1bia\x01"
    data += b"\x1biz" + bytes([0x84, 0, width_mm, 0]) + n.to_bytes(4, "little") + bytes([0 if page == 0 else 1, 0])
    # Halbschnitt und ganzer Schnitt schliessen sich aus: mit Halbschnitt kein automatischer Ganzschnitt
    mode = 0x40 if s.get("auto_cut", True) and not s.get("half_cut", False) else 0x00
    adv = 0x00
    if not s.get("chain", False):
        adv |= 0x08
    if s.get("half_cut", False):
        adv |= 0x04
    if hi:
        adv |= 0x40
    margin = max(0, min(255, round(float(s.get("margin_mm", 2.0)) * 180 * k / 25.4)))
    data += b"\x1biM" + bytes([mode])
    data += b"\x1biK" + bytes([adv])
    data += b"\x1bid" + bytes([margin, 0])
    data += b"M\x02"
    data += b"".join(rows)
    data += b"\x1a" if last else b"\x0c"
    return data


def build_strip(width_mm: int, items: list[dict], settings: dict | None = None, copies: int = 1) -> tuple[bytes, int]:
    """Mehrere Labels als ein Streifen in einem Durchgang: liefert (Druckdaten, Anzahl Seiten)."""
    pages = [it for it in items for _ in range(max(1, copies))]
    data = b"".join(
        build_job(width_mm, it.get("lines") or [], it.get("url"), settings, None, i, i == len(pages) - 1)
        for i, it in enumerate(pages))
    return data, len(pages)


def check_status(st: bytes) -> None:
    """Statusmeldung (32 Byte) pruefen; wirft PrinterError bei Fehlern."""
    if len(st) < 32:
        raise PrinterError("keine gueltige Statusmeldung vom Drucker")
    _check_errors(st)


def print_label(mac: str, adapter: str, lines: list[str], url: str | None,
                settings: dict | None = None, cable: dict | None = None) -> None:
    """Blockierend: Label drucken. Laeuft im Executor."""
    sock = _open(mac, adapter)
    try:
        sock.sendall(INIT)
        st = _read_status(sock, 10)
        _check_errors(st)
        sock.sendall(build_job(st[10], lines, url, settings, cable))
        deadline = time.monotonic() + 40
        while time.monotonic() < deadline:
            st = _read_status(sock, 40)
            if st[18] == 0x02:
                _check_errors(st)
                raise PrinterError("Druckfehler")
            if st[18] == 0x01:
                return
        raise PrinterError("keine Fertigmeldung vom Drucker")
    finally:
        sock.close()


def print_strip(mac: str, adapter: str, items: list[dict], settings: dict | None = None, copies: int = 1) -> None:
    """Blockierend: mehrere Labels am Stueck drucken (Schnitt je nach Einstellung dazwischen)."""
    sock = _open(mac, adapter)
    try:
        sock.sendall(INIT)
        st = _read_status(sock, 10)
        _check_errors(st)
        data, n = build_strip(st[10], items, settings, copies)
        sock.sendall(data)
        done = 0
        deadline = time.monotonic() + 30 + 15 * n
        while time.monotonic() < deadline:
            try:
                st = _read_status(sock, max(1.0, deadline - time.monotonic()))
            except (socket.timeout, TimeoutError):
                break
            if st[18] == 0x02:
                _check_errors(st)
                raise PrinterError("Druckfehler")
            if st[18] == 0x01:
                done += 1
                if done >= n:
                    return
        if done:
            return  # manche Modelle melden nur das Ende des ganzen Streifens
        raise PrinterError("keine Fertigmeldung vom Drucker")
    finally:
        sock.close()


def query_status(mac: str, adapter: str) -> dict:
    """Blockierend: Status abfragen (Bandbreite, Fehler)."""
    sock = _open(mac, adapter)
    try:
        sock.sendall(b"\x00" * 100 + b"\x1b@" + b"\x1biS")
        st = _read_status(sock, 10)
        errors = [t for b, t in ERR1.items() if st[8] & b]
        errors += [t for b, t in ERR2.items() if st[9] & b]
        return {"width_mm": st[10], "errors": errors, "model_code": st[4], "media_type": st[11]}
    finally:
        sock.close()


# Abschaltzeit (Auto Power Off). Brother beschreibt diese Befehle nicht offiziell; die Bytes stammen
# aus Brothers „Printer Setting Tool“ (nachgelesen bei github.com/toml0006/brother-label-settings, MIT).
# Wert = Anzahl 10-Minuten-Schritte, 0 = nie. Getestet nur mit dem PT-P710BT.
POWER_MODELS = ("PT-P710BT",)
POWER_VALUES = (0, 1, 2, 3, 4, 5, 6)
_POWER_CMD = {"ac": b"\x1biUA\x01\x00", "battery": b"\x1biUA\x01\x01"}
_POWER_SET = {"ac": b"\x1biUA\x00\x00", "battery": b"\x1biUA\x00\x01"}


def power_supported(name: str) -> bool:
    n = (name or "").upper().replace(" ", "")
    return any(m in n for m in POWER_MODELS)


def _drain(sock) -> None:
    """Alte, nicht abgeholte Antworten verwerfen, sonst verrutscht jede folgende."""
    sock.settimeout(0.3)
    for _ in range(8):
        try:
            if not sock.recv(64):
                break
        except (socket.timeout, TimeoutError, BlockingIOError, OSError):
            break


def _power_read(sock) -> dict:
    out = {}
    for key, cmd in _POWER_CMD.items():
        _drain(sock)
        sock.sendall(cmd)
        st = _read_status(sock, 5)
        if st[:2] != b"\x80\x20":
            raise PrinterError("Unerwartete Antwort vom Drucker")
        out[key] = st[30]
    return out


def power_get(mac: str, adapter: str) -> dict:
    """Blockierend: eingestellte Abschaltzeiten lesen (nur lesen, aendert nichts)."""
    sock = _open(mac, adapter)
    try:
        sock.sendall(b"\x00" * 100 + b"\x1b@" + b"\x1bia\x01")
        try:
            return _power_read(sock)
        finally:
            sock.sendall(b"\x1bia\xff")
    finally:
        sock.close()


def power_set(mac: str, adapter: str, values: dict) -> dict:
    """Blockierend: Abschaltzeiten schreiben, im Drucker speichern und zur Kontrolle neu lesen."""
    data = b"\x00" * 100 + b"\x1b@" + b"\x1bia\x01"
    for key, cmd in _POWER_SET.items():
        if key in values:
            v = int(values[key])
            if v not in POWER_VALUES:
                raise PrinterError("Ungültige Abschaltzeit")
            data += cmd + bytes([v])
    data += b"\x1b~S" + b"\x1bia\xff"
    sock = _open(mac, adapter)
    try:
        sock.sendall(data)
    finally:
        sock.close()
    time.sleep(1.5)
    return power_get(mac, adapter)


_PREVIEW_CACHE: dict = {}
_PREVIEW_MAX = 200
_PREVIEW_LOCK = _threading.Lock()


def _file_stamp(path) -> float | None:
    try:
        return path.stat().st_mtime if path is not None else None
    except OSError:
        return None


def render_preview(lines: list[str], url: str | None, font: str | None,
                   height: int = 70, scale: int = 3, orientation: str = "horizontal",
                   cable: dict | None = None, settings: dict | None = None) -> bytes:
    """PNG-Vorschau eines Labels. Gleiche Anfragen kommen aus einem kleinen Zwischenspeicher:
    der Schluessel enthaelt alles, was das Bild bestimmt, dazu das Aenderungsdatum von Bild- und Schriftdatei."""
    import json
    st = settings or {}
    img_id = st.get("image") or ""
    stamps = (
        _file_stamp(IMAGE_DIR / f"{img_id}.png") if img_id and IMAGE_DIR is not None else None,
        _file_stamp(USER_FONT_DIR / Path(font[5:]).name) if font and str(font).startswith("user:") and USER_FONT_DIR is not None else None,
    )
    try:
        key = json.dumps([lines, url, font, height, scale, orientation, cable, settings, stamps], sort_keys=True, default=str)
    except (TypeError, ValueError):
        key = None
    if key is not None:
        with _PREVIEW_LOCK:
            hit = _PREVIEW_CACHE.pop(key, None)
            if hit is not None:
                _PREVIEW_CACHE[key] = hit  # nach hinten: zuletzt benutzt
                return hit
    png = _render_preview(lines, url, font, height, scale, orientation, cable, settings)
    if key is not None:
        with _PREVIEW_LOCK:
            _PREVIEW_CACHE[key] = png
            while len(_PREVIEW_CACHE) > _PREVIEW_MAX:
                _PREVIEW_CACHE.pop(next(iter(_PREVIEW_CACHE)))
    return png


def _render_preview(lines, url, font, height=70, scale=3, orientation="horizontal", cable=None, settings=None) -> bytes:
    import io

    lines = [l for l in (lines or []) if l and l.strip()][:MAX_LINES] or ([" "] if not url and not cable else [])
    st = settings or {}
    img = render_fitted(lines, url, height, {**st, "font": font, "orientation": orientation}, cable)
    if (settings or {}).get("mirror"):
        img = ImageOps.mirror(img)
    img = img.convert("L")
    if settings:
        # Raender und Schnitt in der Vorschau sichtbar machen
        m = max(0, round(float(settings.get("margin_mm") or 0) * DOTS_MM))
        t = max(0, round(float(settings.get("trail_mm") or 0) * DOTS_MM))
        framed = Image.new("L", (m + img.width + m + t, height), 255)
        framed.paste(img, (m, 0))
        dr = ImageDraw.Draw(framed)
        w = framed.width - 1
        dr.line((0, 0, w, 0), fill=170)
        dr.line((0, height - 1, w, height - 1), fill=170)
        for x in (0, w):
            if settings.get("half_cut"):
                for y in range(0, height, 6):
                    dr.line((x, y, x, min(height - 1, y + 2)), fill=120)
            else:
                dr.line((x, 0, x, height - 1), fill=120)
        img = framed
    img = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue()
