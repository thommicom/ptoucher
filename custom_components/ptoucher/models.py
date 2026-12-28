"""Modelltabelle: alles, was sich zwischen P-Touch-Geraeten unterscheidet.

Wer ein weiteres Geraet unterstuetzen will, traegt es nur hier ein.
Protokoll (printer.py), Bluetooth (bt.py), Oberflaeche (frontend/) und
Einrichtung (config_flow.py) muessen dafuer nicht geaendert werden.

Felder:
  pins     Druckkopf-Punkte (Hoehe des Rasterbilds)
  dpi      Aufloesung entlang des Bands
  widths   Bandbreite mm -> (Pin-Offset, druckbare Pins)
  status   "tested" | "likely" | "untested"
  note     kurze Bemerkung
"""
from __future__ import annotations

# Pin-Tabelle des 128-Pin-Kopfs (PT-P710BT und Verwandte)
WIDTHS_128 = {
    4: (52, 24),
    6: (48, 32),
    9: (39, 50),
    12: (29, 70),
    18: (8, 112),
    24: (0, 128),
}

MODELS: dict[str, dict] = {
    "PT-P710BT": {"pins": 128, "dpi": 180, "widths": WIDTHS_128, "status": "tested",
                  "note": "Getestet"},
    "PT-E560BT": {"pins": 128, "dpi": 180, "widths": WIDTHS_128, "status": "likely",
                  "note": "Gleicher Kopf, ungetestet"},
    "PT-P300BT": {"pins": 128, "dpi": 180, "widths": {k: v for k, v in WIDTHS_128.items() if k <= 12},
                  "status": "likely", "note": "Nur Band bis 12 mm, ungetestet"},
}

DEFAULT_MODEL = "PT-P710BT"


def match(name: str) -> str | None:
    """Bluetooth-Name ('PT-P710BT3643') -> Modellschluessel oder None."""
    up = (name or "").upper().replace("_", "-")
    for key in sorted(MODELS, key=len, reverse=True):
        if up.startswith(key):
            return key
    return None


def get(name: str) -> dict:
    return MODELS.get(match(name) or DEFAULT_MODEL, MODELS[DEFAULT_MODEL])
