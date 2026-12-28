# P-Toucher guide

🇩🇪 [Deutsche Anleitung](ANLEITUNG.md) · [Back to README](../README.md)

## 1. Set up the first printer
Settings → Devices & services → Add integration → **P-Toucher**. Pick the language, then how the printer is connected:

| Menu entry | When to use it |
|---|---|
| **Search Bluetooth printers** | The P-Touch pairs with a Bluetooth adapter of the Home Assistant server. |
| **USB on the Home Assistant server** | The P-Touch is plugged into the machine Home Assistant runs on. |
| **USB on the web browser** | The P-Touch is plugged into the computer you open the P-Toucher page on (Chrome or Edge, HTTPS only). |
| **Wi-Fi / network** (untested) | Network models (port 9100). Sheet printers are marked as unsuitable. |

After the connection test you choose what goes on the label by default, the font and the QR address.

## 2. More printers
On the P-Toucher entry click **Add printer** and go through the same steps. Each printer gets a name with its connection type, e.g. `PT-P710BT3643 (Bluetooth)`. A browser printer takes its real model name after the first **Check status**.

The shared device **P-Toucher** (queue, last print, settings) belongs to all printers.

## 3. New devices
In the settings (gear at the top right) under **New devices**, choose one of two:

- **Ask on new devices** – tick the phones (Home Assistant app) that should get the question with a **Print** button. Without a phone the question only shows up in the Home Assistant notifications, with a link to the print dialog.
- **Print new devices right away** – every new device prints a label at once (uses tape).

Once a label is printed, the question disappears from Home Assistant and from the phone.

Devices without any entity are ignored – for example Wi-Fi clients that only the router has seen. You can still find and print them through the search.

## 4. The P-Toucher page
- **New devices** – tick devices and **Print selected**, **Hide selected** or **Delete from list**.
- **Labels** – *Queue*, *Printed* and *Hidden*. Hidden devices can be shown again.
- **Search devices** – searches while you type. Filters: device name, entities, area, manufacturer/model.
- **Custom label** – free text, QR code, cable labels.
- **⟳ Check status** – checks every printer; a browser printer is checked by the browser.

## 5. Settings (gear)
Sections are folded; open the one you need and press **Save**.

| Section | What's inside |
|---|---|
| New devices | ask or print right away, phones |
| Label content | default fields and their order, QR address |
| Appearance | font, orientation, preview |
| Cutting | full cut **or** half cut; chain printing works with both |
| Tape and margins | margins, max. length, copies |
| Printers | default printer, device page, printer on this browser |
| Clean-up | how long entries stay in the lists (0 = never) |
| General | language, sidebar |

**Clean-up defaults:** new devices move to *Hidden* after 24 hours; hidden and printed entries are deleted after 7 days; open print jobs after 7 days. Only P-Toucher's lists are cleaned up, never the devices in Home Assistant.

## 6. Cutting options
- **Cut automatically** – every label is cut off.
- **Half cut** – only the label is cut, the backing stays whole (strip of labels). Off when *Cut automatically* is on, and vice versa.
- **Chain printing** – no feed and no cut after the last label; saves tape. The last label comes out with the next print.

## 7. Automations
Actions `ptoucher.print_text`, `ptoucher.print_cable`, `ptoucher.print_device`, `ptoucher.print_last`. The optional `printer` field takes the printer's name; empty = default printer. Templates such as `{{ now().strftime('%d.%m.%Y') }}` work in the text fields.
