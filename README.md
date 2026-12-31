<p align="center">
  <img src="docs/img/banner.png" alt="P-Toucher – label printing for Home Assistant" width="100%">
</p>

<p align="center">
  <a href="https://github.com/thommicom/ptoucher/releases"><img src="https://img.shields.io/github/v/release/thommicom/ptoucher?style=for-the-badge&color=f08a24&label=release" alt="Release"></a>
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge" alt="HACS"></a>
  <a href="https://github.com/thommicom/ptoucher/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommicom/ptoucher/validate.yml?style=for-the-badge&label=checks" alt="Checks"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2026.8%2B-18BCF2?style=for-the-badge&logo=homeassistant&logoColor=white" alt="Home Assistant 2026.8+">
  <img src="https://img.shields.io/github/license/thommicom/ptoucher?style=for-the-badge" alt="License">
</p>

<p align="center">
  🇩🇪 <a href="README.de.md">Deutsche Fassung</a> ·
  ⚡ <a href="docs/QUICKSTART.md">Quick start</a> ·
  📖 <a href="docs/GUIDE.md">Illustrated guide</a>
</p>

---

### Sound familiar?

There's a sensor stuck to the wall. You added it three weeks ago, and today you can't tell whether it's *“Motion hallway 2”* or *“Window bathroom old”*. You meant to write the label “in a minute”. That minute never came.

### Not anymore.

As soon as a new device shows up in Home Assistant, your phone asks: **“Print label?”** One tap, and your Brother P-Touch prints a clean label with name, area and a **QR code that opens the device page** in Home Assistant. Scan it with your phone, and you are right where you need to be.

No typing. No sticky notes. No guessing.

## ✨ What it does

| | |
|---|---|
| 📱 **Asks on your phone** | New device? A push notification with a **Print** button. Or print fully automatically. |
| 🏷️ **Smart device labels** | Name, area, entity ID, integration and a QR code straight to the device page – plus up to eight free lines, 12 lines in all. |
| 🎨 **Your look, per print** | Fonts, frames, high resolution, mirror printing – defaults in the settings, changeable for every print. “Print again” remembers the last options. |
| 🧵 **Strips instead of waste** | Select several devices and they come out as one strip in a single pass (with half cuts where the printer supports them) – less tape, no fiddling. |
| ✂️ **Custom & cable labels** | Free text with QR code (Wi-Fi, URLs …) and cable labels as flag or wrap. |
| 🖨️ **Several printers** | Bluetooth, USB on the server, **USB right in your browser** (WebUSB) – mix as you like. |
| 🔎 **Find anything** | Live search over devices, entities, areas, manufacturers, models, integrations and apps. |
| 🧹 **Tidies up by itself** | Lists clean themselves; devices without entities don't bother you. |
| 🖼️ **Images & icons** | Upload your own image or pick a bundled icon; place image and QR code left, right, above, below or on both sides. Inverted printing too. With a maximum label length, the text shrinks first and the image second, both keeping their aspect ratio – the QR code always stays complete and readable. |
| 🤖 **Automations & MQTT** | `ptoucher.print_text` and friends – e.g. a freezer button that prints today's date. Other programs can print via MQTT. |
| 🌍 **Five languages** | English, German, French, Spanish, Italian. |

## 🚀 Up and running in three steps

1. **Install** via HACS (custom repository) or copy `custom_components/ptoucher`.
2. **Add the integration** and pick how your P-Touch is connected.
3. **Tick your phone** under *New devices* – done. The next new device asks you itself.

## 🎬 Video (49 seconds, German)

<p align="center">
  <a href="docs/video/ptoucher-de.mp4"><img src="docs/video/poster.jpg" alt="P-Toucher Video" width="80%"></a><br>
  <sub>New device, device label, cable label and custom label – in under a minute.</sub>
</p>

## 📸 A quick look

<table>
  <tr>
    <td width="50%"><img src="docs/img/en/01_main.png" alt="P-Toucher page"><br><sub><b>Your own page</b> – new devices, labels, search and custom labels.</sub></td>
    <td width="50%"><img src="docs/img/en/03_options.png" alt="Print options"><br><sub><b>All options</b> – printer, content, font and cut for one print.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/en/06_custom.png" alt="Custom label"><br><sub><b>Custom labels</b> with live preview.</sub></td>
    <td><img src="docs/img/en/05_sections.png" alt="Settings"><br><sub><b>Tidy settings</b> – folded sections, an ⓘ explains every option.</sub></td>
  </tr>
</table>

> Unofficial project, not affiliated with, endorsed by or supported by Brother Industries, Ltd. Brother and P-Touch are trademarks of Brother Industries, Ltd. No warranty, use at your own risk.

---

## Connection types
| Connection | Status | Setup |
|---|---|---|
| **Bluetooth Classic** on the Home Assistant server | tested (PT-P710BT) | "Search Bluetooth printers" |
| **USB** on the Home Assistant server (the machine Home Assistant runs on) | tested (PT-P710BT via `/dev/usb/lp0`) | "USB on the Home Assistant server" |
| **USB on the browser** (the computer that has the P-Toucher page open) | tested (PT-P710BT, Chrome) | "USB on the web browser", or later under Settings → "Printer on this browser (USB)" |
| **Wi-Fi / network** (port 9100) | untested | "Wi-Fi / network" |

USB and Wi-Fi don't occupy a Bluetooth adapter, so BLE stays available.

### USB on the browser
Under **Settings → Printer on this browser (USB)** you can use a P-Touch plugged into the USB port of the computer that has the P-Toucher page open. The browser then prints directly via WebUSB.

- Chrome or Edge only, and only over HTTPS.
- Press "Choose printer …" once. The browser remembers the permission for this page.
- Printing only works while the P-Toucher page is open. If you chose "USB on the web browser" during setup, jobs from automations and new devices are printed by any browser that has the page open; otherwise they keep using the printer in Home Assistant.
- If the printer can't be reached, or the page is closed, the job is not printed. You then get a notice on the page and in the Home Assistant notifications.
- "Editor Lite" must be off on the P-Touch. On Windows, the Brother printer driver may hold the printer.

## Several printers
Each printer is set up on its own: on the P-Toucher entry under Settings → Devices & services, choose **Add printer** and go through the same steps as the first time (Bluetooth, USB on the server, USB on the browser).

- The first printer is the default printer. With more than one, the P-Toucher settings show a **Default printer** field.
- "Print now", notifications, automatic printing of new devices and automations without a printer set use the default printer.
- In the print dialog, "All options" lets you pick another printer. The queue shows which printer a job went to.
- "Check status" checks every printer; a printer on the browser is checked through the browser.
- Font, margins and device lists are shared by all printers.
- If the default printer is removed, the next one becomes the default.
- With only a printer on the browser, the device page has no "Check status" or "Print last new device" buttons: the server cannot reach the browser's USB port. Use the P-Toucher page instead.

## Important with Bluetooth Classic
The printer needs Bluetooth Classic. The adapter you pick for it is then no longer available for BLE
(e.g. Bermuda, BLE sensors). The setup shows which adapter is currently used by what.

## Installation
- **Via HACS / custom repository:** add the repository address, type "Integration", download.
- **Manually:** copy the `ptoucher` folder to `config/custom_components/` and restart Home Assistant.
Then: Settings → Devices & services → Add integration → "P-Toucher".

## Printing from automations and scripts

- `ptoucher.print_text` – up to twelve lines (`line1`–`line12`; recommended: 12 mm 4, 18 mm 6, 24 mm 8), optional `qr` and `copies`.
- `ptoucher.print_cable` – cable label: `text`, `diameter` (mm), `type` (`flag` or `wrap`).
- `ptoucher.print_device` / `print_last` – label for a device or for the most recently detected one.
- `print_text`, `print_cable` and `print_device` take an optional `printer` (the printer's name); empty means the default printer.

Example: a button on the freezer prints today's date:

```yaml
action: ptoucher.print_text
data:
  line1: "Frozen"
  line2: "{{ now().strftime('%Y-%m-%d') }}"
```

If the tape is empty, the cassette is missing or inserted wrongly, you get a warning; the job stays in the queue.

### Other programs via MQTT

Under *Settings → Interfaces* you can turn on **“Accept print jobs via MQTT”**. P-Toucher uses the MQTT broker already set up in Home Assistant. Then Node-RED, ioBroker, openHAB or your own script can print labels:

```
ptoucher/print          {"lines": ["Guest Wi-Fi", "Password on the back"], "qr": "WIFI:T:WPA;S:Guest;P:secret;;"}
ptoucher/print          Line 1|Line 2
ptoucher/print_device   {"entity_id": "light.kitchen"}
ptoucher/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3 port 12"}
```

Optional: `"copies"`, `"printer"` (printer ID), `"options"` (e.g. `{"frame": "round", "font": "arimo"}`) and `"ref"`. Feedback for every job comes on `ptoucher/job` with `queued`, `printed` or `error`, plus your `ref`. The topic “ptoucher” can be changed in the settings.

## Languages
English, German, French, Spanish, Italian. Default: the Home Assistant system language.
You can change it during setup, in the sidebar under P-Toucher → Settings, and on the device page.

## Structure (for forks)
| File | Responsible for |
|---|---|
| `models.py` | **Model table** – add new devices only here (pins, dpi, tape widths, status) |
| `printer.py` | Brother raster protocol, label rendering |
| `transport.py` | **Connection types** (Bluetooth, network port 9100, USB) – add new ways/libraries here |
| `bt.py` | Bluetooth (BlueZ over D-Bus): adapters, scanning, pairing |
| `config_flow.py` | Setup wizard |
| `msgs.py` | Notification texts |
| `translations/*.json` | Texts for setup and entities |
| `frontend/panel.js` | "P-Toucher" sidebar page (texts in the `TR` table) |
| `const.py` | Keys, defaults, fonts |
| `fonts/` | Bundled fonts (licenses in `fonts/LICENSE`) |

## Compatible devices

The integration currently speaks the Brother P-touch raster command set (`ESC @`, `ESC i S`, `ESC i a 01`, `ESC i z`, `ESC i M/K`, `M 02`, `G`, `1A`). It works over **Bluetooth Classic (RFCOMM/SPP)** or **USB** with **128 pins at 180 dpi**. Almost all P-touch models of the last 15 years use the same command set. What sets them apart is mainly three things: the **connection** (Bluetooth, USB or Wi-Fi), the **head width** (112, 128 or 560 pins) and small **quirks** in initialisation and compression. With moderate effort, many more devices can therefore be supported.

### Level 1 – works today (Bluetooth Classic, 128 pins, 180 dpi)

| Model | Tapes | Status |
|---|---|---|
| PT-P710BT (Cube Plus) | 3.5–24 mm | **confirmed** (tested by the author) |
| PT-E560BT | 3.5–24 mm | very likely (datasheet: 128 dots/180 dpi, Bluetooth 5.0 SPP) |
| PT-P300BT (Cube) | 3.5–12 mm | likely (community captures: same commands over RFCOMM, only about 70 pins usable) |

### Level 2 – small driver change (Bluetooth Classic, other quirks)

| Model | Head | What's needed | Status |
|---|---|---|---|
| PT-D610BT | 128 / 180 dpi | special initialisation ("P700 init") and info command as in ptouch-print | assumed |
| PT-D460BT | 128 / 180 dpi | like D610BT, tapes up to 18 mm | assumed |
| PT-E310BT | 112 / 180 dpi | own pin table (112 instead of 128), tapes up to 18 mm | assumed |
| PT-P910BT | 560 / 360 dpi | own line width (70 bytes), pin tables up to 36 mm, adjusted status parsing; Bluetooth SPP available | documented (Brother reference) |

**Effort:** model table in the driver (pins, dpi, tape widths, flags), otherwise the same code. The model can be detected from the Bluetooth name (e.g. "PT-P710BT…").

### Level 3 – USB on the Home Assistant server

The USB path via the printer class `/dev/usb/lp*` is built in and tested with the PT-P710BT. With the same model table, all USB P-touch devices known to ptouch-print could be added:

| Models | Head | Notes |
|---|---|---|
| PT-P700, PT-H500, PT-E500, PT-P750W, PT-E550W | 128 / 180 dpi | Brother raster reference available; P700/P750W need "P700 init" and PLite mode off |
| PT-D600, PT-D450, PT-D410 | 128 / 180 dpi | some need special initialisation |
| PT-2420PC, PT-2430PC, PT-2450PC, PT-2700, PT-2730, PT-1230PC | 128 / 180 dpi | older models; some without compression |
| PT-2300, PT-1950 | 112 / 180 dpi | own pin table |
| PT-9200DX | 384 / 360 dpi | own pin table |
| PT-P900, PT-P900W, PT-P950NW, PT-P910BT | 560 / 360 dpi | like level 2 (P910BT) |

**Effort:** only the model table. The USB device has to be passed through to Home Assistant (automatic on HA OS, pass-through on VM/Docker). Reference for flags and table: ptouch-print (C) or its Rust port ptouch-rs.

### Level 4 – Wi-Fi / network (port 9100)

| Models | Notes |
|---|---|
| PT-P750W, PT-E550W, PT-P900W, PT-P950NW | same raster stream over raw TCP 9100 |

**Effort:** a very simple transport (TCP socket), set up by IP address instead of pairing. No Bluetooth adapter needed, so no BLE loss.

### Level 5 – other families via third-party libraries

| Family | Library | Connections | What's needed |
|---|---|---|---|
| Brother QL (QL-500 to QL-1115NWB, e.g. QL-700, QL-800, QL-820NWB) | `brother_ql` (Python, pip) | USB, TCP 9100, QL-820NWB also Bluetooth SPP | printing through the library; different media (DK rolls instead of TZe), own label layouts |
| Dymo LabelManager (PnP, 280, 420P and others) | `labelle` (Python) | USB | separate driver branch; no Brother protocol |

**Effort:** QL is the most rewarding extension. `brother_ql` is mature, installs via pip in Home Assistant and covers about 20 models. Dymo would be a chapter of its own.

### Notes

- Only the PT-P710BT is **confirmed** so far. Everything else is derived from manufacturer data and open-source projects, without warranty.
- Please report tested models as a GitHub issue. That moves devices from "assumed" to "confirmed".
- Bluetooth Classic occupies the adapter (no more BLE through it). USB and Wi-Fi don't have this drawback.

### Sources

- Brother: command reference models – https://support.brother.com/g/s/es/dev/en/command/reference/index.html
- Brother: specifications PT-E310BT / PT-E560BT – https://support.brother.com/g/s/es/htmldoc/ptouch/e310bt/usen/html/GUID-ED88605B-A6A2-4140-882F-2123F3DD8FA3_1.html
- PT raster protocol (128/560-pin families, P910BT) – https://thermal-label.github.io/brother-ql/protocol/pt
- QL/PT hardware list (thermal-label) – https://thermal-label.github.io/brother-ql/hardware
- ptouch-rs device table (after ptouch-print) – https://docs.rs/ptouch-rs/0.2.0/src/ptouch_rs/printer_stats.rs.html
- ptouch (Python), device model P710BT/P900 – https://ptouch.readthedocs.io/en/latest/adding_devices.html
- PT-P300BT over RFCOMM – https://gist.github.com/stecman/ee1fd9a8b1b6f0fdd170ee87ba2ddafd , https://gist.github.com/vsigler/98eafaf8cdf2374669e590328164f5fc
- Dymo LabelManager (labelle/thermal-label) – https://thermal-label.github.io/labelmanager/hardware.html

## Credits

P-Toucher stands on the shoulders of free software. Thanks to everyone involved:

| Component | Author | License |
|---|---|---|
| [segno](https://github.com/heuer/segno) (QR codes) | Lars Heuer | BSD 3-Clause |
| [Pillow](https://github.com/python-pillow/Pillow) (image rendering, part of Home Assistant) | Fredrik Lundh, Jeffrey A. Clark and contributors | MIT-CMU |
| DejaVu Sans Condensed | Bitstream, Tavmjong Bah, DejaVu authors | Bitstream Vera / Arev license |
| Inter | The Inter Project Authors (Rasmus Andersson) | SIL OFL 1.1 |
| Arimo, Oswald, Roboto Condensed | The respective project authors (Google Fonts) | SIL OFL 1.1 |
| Bebas Neue | Dharma Type | SIL OFL 1.1 |
| Comic Neue | The Comic Neue Project Authors (Craig Rozynski) | SIL OFL 1.1 |
| Courier Prime | The Courier Prime Project Authors (Quote-Unquote Apps) | SIL OFL 1.1 |
| Caveat | The Caveat Project Authors (Impallari Type) | SIL OFL 1.1 |
| Poppins (title lettering in the banner image only) | Indian Type Foundry | SIL OFL 1.1 |
| Settings gear icon and the label icons (Material Design Icons) | Pictogrammers | Apache 2.0 |
| Auto power off commands (read from Brother's Printer Setting Tool) | [brother-label-settings](https://github.com/toml0006/brother-label-settings), Jackson Tomlinson | MIT |

The full license texts of all bundled fonts are in [`custom_components/ptoucher/fonts/LICENSE`](custom_components/ptoucher/fonts/LICENSE). Fonts were converted to TTF/OTF and reduced to a Latin subset; their designs are unchanged. The banner image was rendered with [Blender](https://www.blender.org) (GPL; renders are not covered by the GPL). Logo and screenshots are our own.

Special thanks to **Brother** for publishing the P-touch raster command reference. P-Toucher could not exist without this openly available documentation. (Thanks only – P-Toucher is an independent project and not affiliated with or endorsed by Brother.)

If you contributed something and would like to be named here, please open an issue.

## Trademarks

Brother, P-touch and P-touch CUBE are trademarks or registered trademarks of Brother Industries, Ltd. P-Toucher is an independent, unofficial project. It is not affiliated with, endorsed by, sponsored by or supported by Brother Industries, Ltd. or any of its subsidiaries. Model names are used only to describe which printers P-Toucher works with.

## Author and license

P-Toucher was originally created by **Michael Thomas** ([thommicom](https://github.com/thommicom)).

The code is released under the [MIT License](LICENSE): anyone may use, modify and further develop P-Toucher, including in their own projects. The only condition: the notice naming the original author and the license must be kept. Improvements and pull requests are very welcome.
