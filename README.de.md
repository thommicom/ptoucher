<p align="center">
  <img src="docs/img/banner.png" alt="P-Toucher – Labeldruck für Home Assistant" width="100%">
</p>

<p align="center">
  <a href="https://github.com/thommicom/ptoucher/releases"><img src="https://img.shields.io/github/v/release/thommicom/ptoucher?style=for-the-badge&color=f08a24&label=release" alt="Release"></a>
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge" alt="HACS"></a>
  <a href="https://github.com/thommicom/ptoucher/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommicom/ptoucher/validate.yml?style=for-the-badge&label=checks" alt="Prüfungen"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2026.8%2B-18BCF2?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant 2026.8+">
  <img src="https://img.shields.io/github/license/thommicom/ptoucher?style=for-the-badge" alt="Lizenz">
</p>

<p align="center">
  🇬🇧 <a href="README.md">English version</a> ·
  ⚡ <a href="docs/KURZANLEITUNG.md">Kurzanleitung</a> ·
  📖 <a href="docs/ANLEITUNG.md">Bebilderte Anleitung</a>
</p>

---

### Kennst du das?

Da klebt ein Sensor an der Wand. Vor drei Wochen eingebunden, und heute weißt du nicht mehr, ob das *„Bewegung Flur 2“* war oder *„Fenster Bad alt“*. Die Beschriftung wolltest du „gleich noch“ machen. Gleich kam nie.

### Damit ist Schluss.

Sobald ein neues Gerät in Home Assistant auftaucht, fragt dein Handy: **„Label drucken?“** Ein Tipp, und dein Brother P-Touch druckt ein sauberes Label mit Name, Bereich und einem **QR-Code, der direkt die Geräteseite** in Home Assistant öffnet. Handy drauf, und du bist genau da, wo du hinwillst.

Kein Tippen. Keine Klebezettel. Kein Rätselraten.

## ✨ Was P-Toucher kann

| | |
|---|---|
| 📱 **Fragt aufs Handy** | Neues Gerät? Eine Push-Nachricht mit Knopf **Drucken**. Oder ganz automatisch drucken. |
| 🏷️ **Schlaue Gerätelabels** | Name, Bereich, Entitäts-ID, Integration und ein QR-Code direkt zur Geräteseite – dazu bis zu acht freie Zeilen, insgesamt 12. |
| 🎨 **Dein Look, je Druck** | Schriften, Rahmen, hohe Auflösung, Spiegelschrift – Standard in den Einstellungen, bei jedem Druck änderbar. „Erneut drucken“ merkt sich die letzten Optionen. |
| 🧵 **Streifen statt Verschnitt** | Mehrere Geräte anhaken, sie kommen als ein Streifen in einem Durchgang (mit Halbschnitt, wo der Drucker ihn kann) – weniger Band, kein Gefummel. |
| ✂️ **Eigene Labels & Kabellabels** | Freier Text mit QR-Code (WLAN, Webadressen …) und Kabellabels als Fahne oder zum Umwickeln. |
| 🖨️ **Mehrere Drucker** | Bluetooth, USB am Server, **USB direkt im Browser** (WebUSB) – beliebig gemischt. |
| 🔎 **Alles finden** | Live-Suche über Geräte, Entitäten, Bereiche, Hersteller und Modelle. |
| 🧹 **Räumt selbst auf** | Listen räumen sich auf, Geräte ohne Entität nerven nicht. |
| 🖼️ **Bilder & Icons** | Eigenes Bild hochladen oder ein mitgeliefertes Icon wählen; Bild und QR-Code links, rechts, darüber oder darunter. Auch invertiert. |
| 🤖 **Automationen & MQTT** | `ptoucher.print_text` und Co. – zum Beispiel ein Knopf an der Gefriertruhe, der das Datum druckt. Andere Programme drucken über MQTT. |
| 🌍 **Fünf Sprachen** | Deutsch, Englisch, Französisch, Spanisch, Italienisch. |

## 🚀 In drei Schritten startklar

1. **Installieren** über HACS (benutzerdefiniertes Repository) oder `custom_components/ptoucher` kopieren.
2. **Integration hinzufügen** und wählen, wie dein P-Touch angeschlossen ist.
3. **Handy anhaken** unter *Neue Geräte* – fertig. Das nächste neue Gerät fragt dich von selbst.

## 🎬 Video (49 Sekunden)

<p align="center">
  <a href="docs/video/ptoucher-de.mp4"><img src="docs/video/poster.jpg" alt="P-Toucher Video" width="80%"></a><br>
  <sub>Neues Gerät, Gerätelabel, Kabellabel und eigenes Label – in unter einer Minute.</sub>
</p>

## 📸 Ein kurzer Blick

<table>
  <tr>
    <td width="50%"><img src="docs/img/01_main.png" alt="P-Toucher-Seite"><br><sub><b>Eigene Seite</b> – neue Geräte, Labels, Suche und eigene Labels.</sub></td>
    <td width="50%"><img src="docs/img/03_options.png" alt="Druckoptionen"><br><sub><b>Alle Optionen</b> – Drucker, Inhalt, Schrift und Schnitt für einen Druck.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/06_custom.png" alt="Eigenes Label"><br><sub><b>Eigene Labels</b> mit Vorschau.</sub></td>
    <td><img src="docs/img/05_sections.png" alt="Einstellungen"><br><sub><b>Aufgeräumte Einstellungen</b> – eingeklappte Bereiche, ein ⓘ erklärt jede Option.</sub></td>
  </tr>
</table>

> Inoffizielles Projekt, nicht verbunden mit, unterstützt oder gesponsert von Brother Industries, Ltd. Brother und P-Touch sind Marken der Brother Industries, Ltd. Keine Gewährleistung, Nutzung auf eigene Gefahr.

---

## Anschlusswege
| Weg | Stand | Einrichtung |
|---|---|---|
| **Bluetooth Classic** am Home-Assistant-Server | getestet (PT-P710BT) | „Bluetooth-Drucker suchen“ |
| **USB** am Home-Assistant-Server (der Rechner, auf dem Home Assistant läuft) | getestet (PT-P710BT über `/dev/usb/lp0`) | „USB am Home-Assistant-Server“ |
| **USB am Browser** (der Rechner, auf dem die P-Toucher-Seite offen ist) | getestet (PT-P710BT, Chrome) | „USB am Webbrowser“, oder später unter Einstellungen → „Drucker an diesem Browser (USB)“ |
| **WLAN/Netzwerk** (Port 9100) | ungetestet | „WLAN / Netzwerk“ |

USB und WLAN belegen keinen Bluetooth-Adapter, BLE bleibt also frei.

### USB am Browser
Unter **Einstellungen → Drucker an diesem Browser (USB)** kann ein P-Touch am USB-Kabel des Rechners genutzt werden, auf dem die P-Toucher-Seite offen ist. Der Browser druckt dann direkt über WebUSB.

- Nur Chrome oder Edge, und nur über HTTPS.
- Einmal „Drucker auswählen …“ drücken. Der Browser merkt sich die Freigabe für diese Seite.
- Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Wurde bei der Einrichtung „USB am Webbrowser“ gewählt, druckt ein Browser mit offener Seite auch Aufträge aus Automationen und für neue Geräte; sonst nutzen diese weiter den Drucker in Home Assistant.
- Ist der Drucker nicht erreichbar oder wird die Seite geschlossen, wird der Auftrag nicht gedruckt. Dann erscheint ein Hinweis in der Seite und in den Benachrichtigungen von Home Assistant.
- Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.

## Mehrere Drucker
Jeder Drucker wird einzeln eingerichtet: beim P-Toucher-Eintrag unter Einstellungen → Geräte & Dienste auf **Drucker hinzufügen** gehen und dieselben Schritte wie beim ersten Mal durchlaufen (Bluetooth, USB am Server, USB am Browser).

- Der erste Drucker ist der Standarddrucker. Bei mehr als einem gibt es in den P-Toucher-Einstellungen das Feld **Standarddrucker**.
- „Jetzt drucken“, Benachrichtigungen, das automatische Drucken neuer Geräte und Automationen ohne Angabe nutzen den Standarddrucker.
- Im Druckdialog lässt sich unter „Alle Optionen“ ein anderer Drucker wählen. Die Warteschlange zeigt, an welchen Drucker ein Auftrag ging.
- „Status prüfen“ prüft jeden Drucker; ein Drucker am Browser wird über den Browser geprüft.
- Schrift, Ränder und Gerätelisten gelten für alle Drucker gemeinsam.
- Wird der Standarddrucker entfernt, wird der nächste zum Standard.
- Gibt es nur einen Drucker am Browser, fehlen auf der Geräteseite die Knöpfe „Status prüfen“ und „Letztes neues Gerät drucken“: Der Server kommt an den USB des Browsers nicht ran. Dafür die P-Toucher-Seite nutzen.

## Wichtig bei Bluetooth Classic
Der Drucker braucht Bluetooth Classic. Der dafür gewählte Adapter steht danach nicht mehr für BLE
(z. B. Bermuda, BLE-Sensoren) zur Verfügung. Die Einrichtung zeigt, wer welchen Adapter gerade nutzt.

## Installation
- **Über HACS / eigenes Repository:** Repository-Adresse hinzufügen, Typ „Integration“, herunterladen.
- **Von Hand:** Ordner `ptoucher` nach `config/custom_components/` kopieren, Home Assistant neu starten.
Danach: Einstellungen → Geräte & Dienste → Integration hinzufügen → „P-Toucher“.

## Drucken aus Automationen und Skripten

- `ptoucher.print_text` – bis zu zwölf Zeilen (`line1`–`line12`; empfohlen: 12 mm 4, 18 mm 6, 24 mm 8), optional `qr` und `copies`.
- `ptoucher.print_cable` – Kabellabel: `text`, `diameter` (mm), `type` (`flag` = Fahne, `wrap` = Umwickeln).
- `ptoucher.print_device` / `print_last` – Label für ein Gerät bzw. das zuletzt erkannte.
- `print_text`, `print_cable` und `print_device` nehmen optional `printer` (Name des Druckers); leer = Standarddrucker.

Beispiel: Knopf am Gefrierschrank druckt das heutige Datum:

```yaml
action: ptoucher.print_text
data:
  line1: "Eingefroren"
  line2: "{{ now().strftime('%d.%m.%Y') }}"
```

Ist das Band leer, fehlt die Kassette oder ist sie falsch eingelegt, kommt eine Warnung; der Auftrag bleibt in der Warteschlange.

### Andere Programme über MQTT

Unter *Einstellungen → Schnittstellen* lässt sich **„Druckaufträge über MQTT annehmen“** einschalten. P-Toucher nutzt dafür den MQTT-Broker, der in Home Assistant schon eingerichtet ist. Dann können zum Beispiel Node-RED, ioBroker, openHAB oder ein eigenes Skript Labels drucken lassen:

```
ptoucher/print          {"lines": ["Gäste-WLAN", "Passwort hinten"], "qr": "WIFI:T:WPA;S:Gast;P:geheim;;"}
ptoucher/print          Zeile 1|Zeile 2
ptoucher/print_device   {"entity_id": "light.kueche"}
ptoucher/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3 Port 12"}
```

Freiwillig dazu: `"copies"`, `"printer"` (ID des Druckers), `"options"` (zum Beispiel `{"frame": "round", "font": "arimo"}`) und `"ref"`. Die Rückmeldung zu jedem Auftrag kommt auf `ptoucher/job` mit `queued`, `printed` oder `error`, samt deinem `ref`. Das Thema „ptoucher“ lässt sich in den Einstellungen ändern.

## Sprachen
Deutsch, Englisch, Französisch, Spanisch, Italienisch. Standard: Systemsprache von Home Assistant,
umstellbar bei der Einrichtung, in der Seitenleiste unter P-Toucher → Einstellungen und auf der Geräteseite.

## Aufbau (für Forks)
| Datei | Zuständig für |
|---|---|
| `models.py` | **Modelltabelle** – neue Geräte nur hier eintragen (Pins, dpi, Bandbreiten, Status) |
| `printer.py` | Brother-Rasterprotokoll, Rendern der Labels |
| `transport.py` | **Verbindungswege** (Bluetooth, Netzwerk Port 9100, USB) – neue Wege/Bibliotheken hier anbinden |
| `bt.py` | Bluetooth (BlueZ über D-Bus): Adapter, Suche, Kopplung |
| `config_flow.py` | Einrichtungsassistent |
| `msgs.py` | Texte der Benachrichtigungen |
| `translations/*.json` | Texte für Einrichtung und Entitäten |
| `frontend/panel.js` | Seitenleiste „P-Toucher“ (Texte in der Tabelle `TR`) |
| `const.py` | Schlüssel, Standardwerte, Schriften |
| `fonts/` | mitgelieferte Schriften (Lizenzen in `fonts/LICENSE`) |

## Kompatible Geräte

Die Integration spricht derzeit den Brother-Rasterbefehlssatz für P-touch (`ESC @`, `ESC i S`, `ESC i a 01`, `ESC i z`, `ESC i M/K`, `M 02`, `G`, `1A`). Sie arbeitet über **Bluetooth Classic (RFCOMM/SPP)** oder **USB** mit **128 Pins bei 180 dpi**. Fast alle P-touch-Modelle der letzten 15 Jahre nutzen denselben Befehlssatz. Was sie trennt, sind vor allem drei Dinge: der **Weg** (Bluetooth, USB oder WLAN), die **Kopfbreite** (112, 128 oder 560 Pins) und kleine **Eigenheiten** bei Initialisierung und Komprimierung. Mit überschaubarem Aufwand lassen sich deshalb deutlich mehr Geräte unterstützen.

### Stufe 1 – heute schon (Bluetooth Classic, 128 Pins, 180 dpi)

| Modell | Bänder | Stand |
|---|---|---|
| PT-P710BT (Cube Plus) | 3,5–24 mm | **bestätigt** (selbst getestet) |
| PT-E560BT | 3,5–24 mm | sehr wahrscheinlich (Datenblatt: 128 Punkte/180 dpi, Bluetooth 5.0 SPP) |
| PT-P300BT (Cube) | 3,5–12 mm | wahrscheinlich (Community-Mitschnitte: dieselben Befehle über RFCOMM, nur ca. 70 Pins nutzbar) |

### Stufe 2 – kleine Anpassung im Treiber (Bluetooth Classic, andere Eigenheiten)

| Modell | Kopf | Was nötig ist | Stand |
|---|---|---|---|
| PT-D610BT | 128 / 180 dpi | Sonder-Initialisierung („P700-Init“) und Info-Befehl wie in ptouch-print | angenommen |
| PT-D460BT | 128 / 180 dpi | wie D610BT, Bänder bis 18 mm | angenommen |
| PT-E310BT | 112 / 180 dpi | eigene Pin-Tabelle (112 statt 128), Bänder bis 18 mm | angenommen |
| PT-P910BT | 560 / 360 dpi | eigene Zeilenbreite (70 Byte), Pin-Tabellen bis 36 mm, angepasste Statusauswertung; Bluetooth SPP vorhanden | dokumentiert (Brother-Referenz) |

**Aufwand:** Modelltabelle im Treiber (Pins, dpi, Bandbreiten, Flags), sonst gleicher Code. Das Modell lässt sich am Bluetooth-Namen erkennen (z. B. „PT-P710BT…“).

### Stufe 3 – USB-Anschluss am Home-Assistant-Server

Der USB-Weg über die Druckerklasse `/dev/usb/lp*` ist eingebaut und mit dem PT-P710BT getestet. Mit derselben Modelltabelle kämen alle USB-P-touch-Geräte dazu, die ptouch-print kennt:

| Modelle | Kopf | Hinweise |
|---|---|---|
| PT-P700, PT-H500, PT-E500, PT-P750W, PT-E550W | 128 / 180 dpi | Brother-Rasterreferenz vorhanden; P700/P750W brauchen „P700-Init“ und den PLite-Modus aus |
| PT-D600, PT-D450, PT-D410 | 128 / 180 dpi | teils Sonder-Initialisierung |
| PT-2420PC, PT-2430PC, PT-2450PC, PT-2700, PT-2730, PT-1230PC | 128 / 180 dpi | ältere Modelle; teils ohne Komprimierung |
| PT-2300, PT-1950 | 112 / 180 dpi | eigene Pin-Tabelle |
| PT-9200DX | 384 / 360 dpi | eigene Pin-Tabelle |
| PT-P900, PT-P900W, PT-P950NW, PT-P910BT | 560 / 360 dpi | wie Stufe 2 (P910BT) |

**Aufwand:** nur noch die Modelltabelle. Das USB-Gerät muss an Home Assistant durchgereicht werden (bei HA OS automatisch, bei VM/Docker per Durchreichung). Vorlage für Flags und Tabelle: ptouch-print (C) bzw. dessen Rust-Port ptouch-rs.

### Stufe 4 – WLAN/Netzwerk (Port 9100)

| Modelle | Hinweise |
|---|---|
| PT-P750W, PT-E550W, PT-P900W, PT-P950NW | gleicher Rasterstrom über rohes TCP 9100 |

**Aufwand:** dritter, sehr einfacher Transport (TCP-Socket), Einrichtung über IP-Adresse statt Kopplung. Kein Bluetooth-Adapter nötig, also auch kein BLE-Verlust.

### Stufe 5 – andere Familien über fremde Bibliotheken

| Familie | Bibliothek | Wege | Was nötig ist |
|---|---|---|---|
| Brother QL (QL-500 bis QL-1115NWB, z. B. QL-700, QL-800, QL-820NWB) | `brother_ql` (Python, pip) | USB, TCP 9100, bei QL-820NWB auch Bluetooth SPP | Druckweg über die Bibliothek; andere Medien (DK-Rollen statt TZe), eigene Label-Layouts |
| Dymo LabelManager (PnP, 280, 420P u. a.) | `labelle` (Python) | USB | eigener Treiberzweig; kein Brother-Protokoll |

**Aufwand:** QL ist der lohnendste Ausbau. `brother_ql` ist ausgereift, läuft per pip in Home Assistant und deckt rund 20 Modelle ab. Dymo wäre ein eigenes Kapitel.

### Hinweise

- **Bestätigt** ist bisher nur der PT-P710BT. Alles andere ist aus Herstellerdaten und Open-Source-Projekten abgeleitet, ohne Gewähr.
- Rückmeldungen zu getesteten Modellen bitte als Issue auf GitHub. Damit wandern Geräte von „angenommen“ nach „bestätigt“.
- Bluetooth Classic belegt den Adapter (kein BLE mehr darüber). USB und WLAN haben diesen Nachteil nicht.

### Quellen

- Brother: Command-Reference-Modelle – https://support.brother.com/g/s/es/dev/en/command/reference/index.html
- Brother: Spezifikationen PT-E310BT / PT-E560BT – https://support.brother.com/g/s/es/htmldoc/ptouch/e310bt/usen/html/GUID-ED88605B-A6A2-4140-882F-2123F3DD8FA3_1.html
- PT-Rasterprotokoll (128-/560-Pin-Familien, P910BT) – https://thermal-label.github.io/brother-ql/protocol/pt
- QL-/PT-Hardwareliste (thermal-label) – https://thermal-label.github.io/brother-ql/hardware
- ptouch-rs Gerätetabelle (nach ptouch-print) – https://docs.rs/ptouch-rs/0.2.0/src/ptouch_rs/printer_stats.rs.html
- ptouch (Python), Gerätemodell P710BT/P900 – https://ptouch.readthedocs.io/en/latest/adding_devices.html
- PT-P300BT über RFCOMM – https://gist.github.com/stecman/ee1fd9a8b1b6f0fdd170ee87ba2ddafd , https://gist.github.com/vsigler/98eafaf8cdf2374669e590328164f5fc
- Dymo LabelManager (labelle/thermal-label) – https://thermal-label.github.io/labelmanager/hardware.html

## Danksagung

P-Toucher baut auf freier Software auf. Danke an alle Beteiligten:

| Bestandteil | Urheber | Lizenz |
|---|---|---|
| [segno](https://github.com/heuer/segno) (QR-Codes) | Lars Heuer | BSD 3-Clause |
| [Pillow](https://github.com/python-pillow/Pillow) (Bildaufbau, Teil von Home Assistant) | Fredrik Lundh, Jeffrey A. Clark und Mitwirkende | MIT-CMU |
| DejaVu Sans Condensed | Bitstream, Tavmjong Bah, DejaVu-Autoren | Bitstream-Vera-/Arev-Lizenz |
| Inter | The Inter Project Authors (Rasmus Andersson) | SIL OFL 1.1 |
| Arimo, Oswald, Roboto Condensed | die jeweiligen Projektautoren (Google Fonts) | SIL OFL 1.1 |
| Bebas Neue | Dharma Type | SIL OFL 1.1 |
| Comic Neue | The Comic Neue Project Authors (Craig Rozynski) | SIL OFL 1.1 |
| Courier Prime | The Courier Prime Project Authors (Quote-Unquote Apps) | SIL OFL 1.1 |
| Caveat | The Caveat Project Authors (Impallari Type) | SIL OFL 1.1 |
| Poppins (nur Titelschrift im Bannerbild) | Indian Type Foundry | SIL OFL 1.1 |
| Zahnrad-Symbol der Einstellungen und die Icons fürs Label (Material Design Icons) | Pictogrammers | Apache 2.0 |
| Befehle für die Abschaltzeit (aus Brothers Printer Setting Tool nachgelesen) | [brother-label-settings](https://github.com/toml0006/brother-label-settings), Jackson Tomlinson | MIT |

Die vollständigen Lizenztexte aller mitgelieferten Schriften stehen in [`custom_components/ptoucher/fonts/LICENSE`](custom_components/ptoucher/fonts/LICENSE). Die Schriften wurden nach TTF/OTF umgewandelt und auf lateinische Zeichen reduziert, ihr Aussehen ist unverändert. Das Bannerbild wurde mit [Blender](https://www.blender.org) gerendert (GPL; gerenderte Bilder fallen nicht unter die GPL). Logo und Screenshots sind eigene Arbeit.

Ein besonderer Dank geht an **Brother** für die Veröffentlichung der Befehlsreferenz für P-touch-Drucker. Ohne diese frei zugängliche Dokumentation gäbe es P-Toucher nicht. (Nur ein Dank – P-Toucher ist ein unabhängiges Projekt und weder mit Brother verbunden noch von Brother unterstützt.)

Wer etwas beigetragen hat und hier genannt werden möchte, meldet sich bitte über ein Issue.

## Marken

Brother, P-touch und P-touch CUBE sind Marken oder eingetragene Marken der Brother Industries, Ltd. P-Toucher ist ein unabhängiges, inoffizielles Projekt. Es ist weder mit Brother Industries, Ltd. oder einer ihrer Tochtergesellschaften verbunden noch von ihnen beauftragt, gesponsert, unterstützt oder empfohlen. Modellnamen werden nur genannt, um zu beschreiben, mit welchen Druckern P-Toucher funktioniert.

## Autor und Lizenz

P-Toucher wurde ursprünglich von **Michael Thomas** ([thommicom](https://github.com/thommicom)) entwickelt.

Der Code steht unter der [MIT-Lizenz](LICENSE): Jeder darf P-Toucher nutzen, verändern und weiterentwickeln – auch in eigenen Projekten. Einzige Bedingung: Der Hinweis auf den ursprünglichen Autor und die Lizenz muss erhalten bleiben. Verbesserungen und Pull Requests sind ausdrücklich willkommen.
