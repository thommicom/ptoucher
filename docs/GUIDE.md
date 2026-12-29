# P-Toucher guide

🇩🇪 [Deutsche Anleitung](ANLEITUNG.md) · ⚡ [Quick start](QUICKSTART.md) · [Back to README](../README.md)

P-Toucher prints labels for your Home Assistant devices on a Brother P-Touch: name, area and a QR code that opens the device page. This guide walks through everything step by step. The red frames in the pictures show where to click. The screenshots show the P-Toucher page in German; the layout is the same in every language.

---

## Contents

- [1. Set up the first printer](#1-set-up-the-first-printer)
- [2. More printers](#2-more-printers)
- [3. The P-Toucher page](#3-the-p-toucher-page)
  - [Detected devices](#detected-devices)
- [4. Printing a label](#4-printing-a-label)
  - [Defaults and the single print](#defaults-and-the-single-print)
- [5. Asking on your phone](#5-asking-on-your-phone)
- [6. Labels: queue, printed, hidden](#6-labels-queue-printed-hidden)
- [7. Find a device](#7-find-a-device)
- [8. Custom labels](#8-custom-labels)
  - [How many lines fit?](#how-many-lines-fit)
- [9. Cable labels](#9-cable-labels)
  - [Destination: device, port and QR code](#destination-device-port-and-qr-code)
  - [Text on the label](#text-on-the-label)
  - [Shape: flag or wrap](#shape-flag-or-wrap)
  - [Image and layout](#image-and-layout)
  - [Preview and print](#preview-and-print)
- [10. Settings](#10-settings)
  - [Image and layout](#image-and-layout-1)
  - [Cutting](#cutting)
  - [Printer features](#printer-features)
  - [Automatic power off](#automatic-power-off)
  - [Clean-up](#clean-up)
- [11. Automations](#11-automations)
  - [Other programs via MQTT](#other-programs-via-mqtt)
- [12. Troubleshooting](#12-troubleshooting)


## 1. Set up the first printer

**Settings → Devices & services → Add integration → P-Toucher.** First pick the language, then how the printer is connected:

![Choosing the connection](img/en/11_addprinter.png)

| Menu entry | When to use it |
|---|---|
| **Search Bluetooth printers** | The P-Touch pairs with a Bluetooth adapter of the Home Assistant server. |
| **USB on the Home Assistant server** | The P-Touch is plugged into the machine Home Assistant runs on. |
| **USB on the web browser** | The P-Touch is plugged into the computer you open the P-Toucher page on. Chrome or Edge only, HTTPS only. |
| **Wi-Fi / network** (untested) | Network models via port 9100. |

P-Toucher then looks for matching printers. Sheet printers and other models that are not a P-Touch are marked as unsuitable. After the connection test you choose what goes on the label by default, the font and the address in the QR code.

> **Tip:** “Editor Lite” must be off on the P-Touch. On Windows, the Brother printer driver may hold the printer, and printing through the browser then fails.

## 2. More printers

On the integration page, click **Add printer** at the top right and go through the same steps:

![Add printer](img/en/10_integration.png)

Each printer carries its real device name and connection type, e.g. `PT-P710BT3643 (Bluetooth)` or `PT-P710BT (Browser)`. A browser printer takes its real model name after the first **Check status**.

The shared device **P-Toucher** (queue, last print, settings) belongs to all printers. One printer is the **default printer**; you pick it in the settings under *Printers*.

## 3. The P-Toucher page

P-Toucher adds its own page to the sidebar:

![The P-Toucher page](img/en/01_main.png)

- At the top you see the state of each printer. **⟳ Check status** checks all of them; a browser printer is checked by the browser itself.
- Below are the tabs **Device labels**, **Cable label**, **Custom label** and **Labels**. The **Device labels** tab shows how many new devices are waiting, e.g. “Device labels (2 new)”. Inside, the new devices are at the top under **Detected devices** – the heading stays even when the list is empty – and **Find a device** below. With the **Load previews** checkbox next to the heading you see in advance how each new device's label comes out with the default settings. The same checkbox also sits next to **Find a device** and then shows a preview for every result; both switch together. The **Clear list** button to the right of the heading hides all detected devices at once; a note then tells you that you can find them under **Labels** → **Hidden** and show them again there.
- The **gear** at the top right opens the settings.

### Detected devices

Every device that newly appears in Home Assistant lands here. **Print label** opens the print dialog.

Several at once: tick them on the left, then **Print selected**, **Hide selected** or **Delete from list**. **Print selected** offers the same options as a single print. The labels then come out as one strip in a single pass, which saves the lead-in before every label. With half cut they stay together and peel off one by one.

Devices without any entity don't show up here, for example Wi-Fi clients that only the router has seen. You can still find and print them through the search below. A new device shows up in the list within a few seconds without reloading and disappears once its label is printed.

## 4. Printing a label

![Print dialog](img/en/02_print.png)

**Print now** prints right away with the default settings on the default printer. The line next to it shows what will be printed.

Under **All options** you can change everything for this one print:

![All options](img/en/03_options.png)

- **Printer** – choose a printer other than the default.
- **On the label** – turn name, entity ID, area, integration, app and QR code on or off (name, area and QR code are on by default), plus up to eight free lines. Devices with several entities get a list for the entity ID, so you choose which one goes on the label; “Custom text …” opens a text field instead. The text fields take a different text for the label only; empty means as shown in grey.
- **Font and orientation** – the font, and whether the text runs along the tape, across it, or letter by letter stacked.
- **Cutting**, **Tape and margins**, **Printer features** – only visible in expert mode: cut, margins, maximum length, copies, high resolution, mirror printing, inverted.
- **Preview** – shows the label with exactly these settings before you print.

### Defaults and the single print

The **settings** only set the defaults. Every single print gets its own options: what you change under *All options* applies to this print only and doesn't change the settings. **Reset to defaults** brings back the values from the settings in every print dialog.

**Print again:**

- **Device under “Printed”** – the print dialog is prefilled with the options from that device's last print: same fields, same texts, same frame and so on. A coloured note shows this, with the date and time of the last print. “Print now” then prints exactly like last time; “Reset to defaults” switches back to the settings.
- **Queue, “Retry”** – the job is repeated unchanged.
- **Custom and cable labels under “Printed”** – “Print again” opens the matching tab with content and options from the last print and directly opens the print dialog with preview; “Use” only loads text and options into the fields.

**Cancel** in the print dialog discards everything changed in the dialog. If you came from “Print again”, you return to “Printed” and the custom or cable label is back as it was before.

> **Good to know:** changing the name in the table itself renames the device in Home Assistant too. To change it for the label only, use the print dialog or *Custom label*.

## 5. Asking on your phone

In the settings under **New devices**, choose one of two:

![New devices](img/en/04_settings.png)

- **Ask when new devices appear** (off by default) – tick the phones with the Home Assistant app. They get a message with a **Print** button for every new device. Without a phone ticked, the question only appears in the Home Assistant notifications, with a link to the print dialog.
- **Print new devices automatically right away** – every new device prints a label at once, without asking. That uses a lot of tape.

Once the label is printed, the message disappears from the phone and from Home Assistant. Deleting a device from the list removes its question as well.

## 6. Labels: queue, printed, hidden

The **Labels** tab has three lists. In all of them P-Toucher shows a small preview of each label. The **Load previews** checkbox turns that off, e.g. when Home Assistant runs on weak hardware – each image is rendered there once. The choice applies to all three lists and the custom label history.

**✂ Feed and cut** sits above all three lists. It feeds the tape a little and cuts it – handy after chain printing or half cut, when the last label is still in the printer. It sends a short empty label; the printer cuts off the hanging label. The blank piece stays in the printer and becomes the start of the next label. The job goes through the queue and the default printer like any other.

**Queue** – everything still to be printed or that failed:

![Queue](img/en/07_queue.png)

*Status* tells you what went wrong. Once the printer is ready again, print the job with **Retry**. Tick several jobs on the left to print them again with **Retry** or remove them with **Delete** – only the ticked ones are deleted. Failed jobs are not retried on their own, so no tape is used without you noticing. The same goes after a Home Assistant restart: jobs that were still open stay put with the note “Held after a restart” until you print them with **Retry** – so nothing comes out twice.

**Printed** – everything printed so far in one list, newest first: device labels, custom labels and cable labels. The buttons above filter by origin: **All**, **Device labels**, **Custom labels** or **Cable labels**, each with its count. **Print again** opens the print dialog with a preview, prefilled with the content and options of the last print – for custom and cable labels in their own tab, where you can still change everything before printing; every label shows a small preview of how it was printed – later changes in the settings (such as another font) change neither the preview nor “Print again”, and for custom and cable labels **Delete** removes them from the list without asking. The same label with the same options appears only once and moves to the top when printed again.

![Printed](img/en/08_printed.png)

A yellow bar saying “default name only” means the device still has its technical name, e.g. a Zigbee address. Best rename it before printing.

**Hidden** – devices you don't want to print. From here you can show them again or delete them from the list for good.

## 7. Find a device

The search sits in the **Device labels** tab in its own box below the box of new devices. Devices already listed as new at the top do not show up again in the results.

![Search](img/en/09_search.png)

The search starts while you type. The tick boxes below choose where to look: device name, entities, area, manufacturer and model. The search finds every device in Home Assistant, including older ones and those without entities.

Each device has one row there – as in all lists. Below the name you see how many entities the device has (e.g. “3 entities” for temperature, humidity and pressure); tapping it expands them all. Tapping an entity opens it in Home Assistant.

## 8. Custom labels

![Custom label](img/en/06_custom.png)

- **Lines** – up to twelve lines of free text (recommendation per tape width see “How many lines fit?”), optionally with a QR code, e.g. a web address or your Wi-Fi details. Lines 1 to 4 are open, lines 5 to 12 are under “More lines”. **Preview** shows the label first.
- **QR code position** – right below the QR content: left, right, top, bottom or both sides.
- **Image** – below that, collapsible: upload an image or pick an icon and choose where it sits (left, right, top, bottom or both sides).
- **Print …** – opens the print dialog like for devices: “Print now” with the settings, or “All options” for printer, font, orientation, **frame**, cutting, margins and copies for this print only. The preview shows exactly what will be printed.
- **Reset everything** – after a confirmation, clears all lines and the QR code and sets image and layout back to the settings. The history stays.
- **History** – every label you print on this page lands here as soon as you press “Print” – even if printing then fails – and stays until you delete it, with a small preview in front. Labels from automations, MQTT or “Print again” under “Printed” don't go in here – you'll find them under Labels → Printed. **Print again** prints it right away, **Use** loads text, QR code and options back into the fields for editing. **Delete** removes it from the history without asking.

**Frames:** thin, thick or double line, rounded corners, dashed, dotted or corner marks only. Set the default in the settings under *Appearance → Frame*; it can be changed for every single print in the options.

### How many lines fit?

A label can have up to 12 text lines, on any tape. The narrower the tape, the smaller the text. Recommended:

| Tape width | Recommended lines |
|---|---|
| 3.5 mm | 1 |
| 6 mm | 2 |
| 9 mm | 3 |
| 12 mm | 4 |
| 18 mm | 6 |
| 24 mm | 8 |
| 36 mm (larger devices only, not supported by P-Toucher) | 12 |

This recommendation is also in the info circle ⓘ next to “On the label”, “On the label by default” and “Custom label” – just hover over it. Nothing is locked: if you want more lines, you get them, just smaller.

For device labels, name, entity ID, area, integration and app are predefined. *Integration* is the Home Assistant integration (for Zigbee2MQTT devices, for example, your MQTT broker); *app* is the app (formerly add-on) the device comes through – such as Zigbee2MQTT or Z-Wave JS UI. If no app can be detected, the line is left out; you can enter one yourself in the text field. Under “More lines (free text)” in the print options you can add up to eight lines of your own (line 5 to 12): tick the box and enter the text – typing ticks the box automatically. When you print several devices as a strip, these lines go on every label. The custom label has twelve lines. The preview shows the label at the width of the loaded tape (unknown: 12 mm).

## 9. Cable labels

Cable labels have their own tab at the top of the P-Toucher page. They are meant for anything on a cable – network, power, speaker, HDMI and so on.

The order on the page: destination first, then the text, then shape and diameter, then image, preview and print.

![Cable label](img/en/12_cable.png)

### Destination: device, port and QR code

Here you set where the cable goes (optional):

- **Scan device QR code** – at the very top. Opens the app's scanner in the Home Assistant app, the camera in a browser. Point it at the QR code on the device, e.g. a P-Toucher device label. Once the code is recognised, the device and – if the code belongs to a port – the port are chosen. If the code matches no device, its content goes into the search field. You can still change everything afterwards.

1. **Search device** – type a name, area or integration, e.g. “Fritz”, “UniFi” or “office”. Devices with the term in their name and devices with ports (switches, routers) come first. Each result shows the integration, the number of ports and the area. Eight results at first, the rest via “show more results”.
2. **Tap the device** – it appears as a card. “Other device” picks again.
3. **Port** – if Home Assistant knows the device's ports (with UniFi, for example, each port as its own device or as a switch), you get a list. Otherwise – or via “Own entry …” – a free field, e.g. “5”, “LAN 2” or “slot 3”.

The same works for power cables: if the socket is a device in Home Assistant (e.g. a smart plug), pick it as destination.

**QR code** – without a destination there is a free field **QR code (optional)**. Whatever you enter goes into the QR code, e.g. a patch panel or a web address. Leave it empty and no QR code goes on the label; the text gets all the space.

With a device chosen, there are three choices:

- **No QR code**
- **Link to the destination in Home Assistant** – picked automatically once a device is chosen. If a port is chosen that has its own device or entity in Home Assistant, the code opens exactly that port; otherwise the device page. Below the choice it says where it leads. The address comes from the settings (*Address in the QR code*).
- **Own content** – any text or web address, e.g. a patch panel.

### Text on the label

Once device and port are chosen, the matching text is already in the field: just the device name if no port is chosen, otherwise the device name on top and the port below – e.g. “USW Office” and below it “Port 5”. Press Enter to start a new line yourself. It is always the chosen port, never the name of an entity.

- You can change or extend the text, e.g. “Server → USW Office”. After that, a new destination no longer overwrites your text.
- If you delete the text completely – by hand or with the **Clear text** button below the field – only QR code and image go on the label. Choosing a device or port afterwards fills the empty field again.
- Without a destination, simply type the text yourself.

### Shape: flag or wrap

- **Flag** – the text is at both ends. The middle goes around the cable, the two ends are stuck together and stand out like a little flag. Small marks show where the cable sits, and a dashed line marks the middle – fold the label there so the ends line up exactly.
- **Wrap** – the text repeats along the whole length; the label is wrapped around the cable and readable from every side.
- **Cable diameter** – P-Toucher works out the circumference from it: for a flag the length of the middle, for wrap the length of the whole label (circumference plus some overlap). Measure generously.

### Image and layout

As for custom labels: the **QR code position** sits right below the QR code choice, the image or icon and its position in the collapsible **Image** section. The choice is shared by custom labels and cable labels. With a flag, the second end is mirrored so image and QR code sit on the outside at both ends; with wrap the image is never cut off.

### Preview and print

**Preview** shows the whole label at the width of the loaded tape. **Print …** opens the print dialog: “Print now” with the settings, or “All options” for printer, font, frame, cutting and margins for this print only. If the chosen printer is not reachable, it says so there.

**Reset everything** – after a confirmation, clears destination, text and QR code sets shape and diameter to flag and 6 mm, and image and layout back to the settings.

## 10. Settings

**Expert mode** – at the very top of the settings, off by default. Clicking the checkbox switches right away, without asking.

Without expert mode P-Toucher shows only the essentials: pick labels, preview, print. Hidden then are:

- in the settings the sections **Cutting**, **Tape and margins**, **Printer features**, **Clean-up** and **Interfaces**, the **auto power-off time** for the printer and the **factory reset** button at the bottom,
- in the print dialog under “All options” the sections **Cutting**, **Tape and margins** and **Printer features**.

Important: hiding is not switching off. Whatever you set in expert mode stays saved and keeps applying, even after you turn expert mode off again. If you turned on chain printing or high resolution, for example, P-Toucher keeps printing that way without expert mode. To change such a setting, turn expert mode back on for a moment. While it is on, a warning below the checkbox says that you can now really change everything and that wrong values can waste tape or ruin labels.

All sections start folded. Open the one you need, change something and press **Save**.

![Settings sections](img/en/05_sections.png)

Next to each setting there is a small **ⓘ**. Hover over it to see what the setting does.

| Section | What's inside |
|---|---|
| New devices | ask or print right away, phones |
| Label content | default fields and their order, address in the QR code |
| Appearance | font (ten built in, add your own TTF/OTF or remove fonts from the list), orientation, preview |
| Cutting | full cut **or** half cut, chain printing |
| Tape and margins | margins, maximum length, copies |
| Printers | default printer, device page, printer on this browser |
| Clean-up | how long entries stay in the lists |
| General | language, sidebar |

**Maximum length:** greyed out for cable labels – there the length follows from the cable diameter. Otherwise: if the content is longer, the text is shrunk first and the image only if that is not enough – both keep their aspect ratio. The QR code always stays complete at full size so it remains readable. If the QR code sits above or below the text, nothing can be shrunk without shrinking it too; the label then keeps its length.

### Image and layout

As defaults in the settings: the image under **Appearance → Image**, the QR code position under **Label content → QR code**. In the print options of every single print the QR code position sits right below the **QR code** checkbox and the image in the **Image** section:

- **Image** – upload your own image or pick one of about 80 bundled icons (house, lamp, socket, thermometer, smiley …). Everything goes into a library and can be picked again or deleted later.
- **Image position** and **QR code position** – left (before), right (after), top (above), bottom (below) or both sides – then it appears at both ends of the label, mirrored on the right. Cable labels already carry everything at each flag end, so there both sides works like left. Left and right get the full tape height; top and bottom share it with the text.
- Image size: the browser shrinks the image to at most 1024 dots on the long side before uploading; the server accepts up to 8 MB and 50 megapixels. A 3000 × 3000 photo is no problem. The aspect ratio is always kept.
- For printing the image is converted carefully: line art and icons stay crisp black and white, photos are sharpened and printed with a fine dot pattern so details and grey tones survive.
- A free margin always stays next to the QR code. If there is too little room above or below for a readable QR code (at least two print dots per module), P-Toucher moves it to the side automatically.
- With **Inverted**, text and image are reversed; the QR code stays black on white.

### Cutting

*Only visible in expert mode.*

![Cutting](img/en/05b_cut.png)

- **Cut automatically** – every label is cut off completely.
- **Half cut** – only the label is cut, the backing stays whole, so several labels hang together as a strip and peel off easily. Only on printers with a half-cut blade, e.g. PT-P750W or PT-P900; according to Brother the PT-P710BT only does full cuts. There the option is greyed out, and a half cut chosen earlier becomes a full cut.
- The two don't go together. Turning one on turns the other off.
- **Chain printing** – no feed and no cut after the last label. Saves tape on the next print, but the last label only comes out with the next print. Works with both cut types.

### Printer features

*Only visible in expert mode.*

- **High resolution** – the printer prints twice as finely along the tape (360 instead of 180 dpi). Text and QR codes get sharper, printing takes a little longer. On by default (on printers that support it).
- **Mirror printing** – everything is printed mirrored, e.g. for clear tape stuck on the inside of a window.
- **Inverted** – white text on a black background. The QR code stays black on white with a white margin next to it, so every phone can read it.

Anything a printer can't do is greyed out: in the settings when none of your printers can do it, and for a single print when the chosen printer can't. A P-Touch Cube (PT-P300BT), for example, has no cutter, so its cut options are grey. All options are also available for a single print under “All options”, grouped into printer, font, frame, cutting, tape and printer features.

### Automatic power off

*Only visible in expert mode.*

Under **Settings → Printer** you can choose after how long the printer switches itself off – separately for **AC adapter or USB** and **battery**: never, 10 to 50 minutes or 1 hour.

- First press **Read from printer**, then choose the time and **Save on printer**. P-Toucher reads it back afterwards to check.
- The printer has to be switched on. The time is stored in the printer itself and also applies without Home Assistant.
- Brother does not document this setting officially. The commands come from Brother's “Printer Setting Tool”; it has only been tested with the PT-P710BT. For other models the setting is greyed out. For a printer on the browser it runs over that browser's USB connection; the printer must be plugged in there (Chrome or Edge, HTTPS).

### Clean-up

*Only visible in expert mode.*

So the lists don't grow forever, P-Toucher tidies up by itself. 0 always means never.

- New devices move to *Hidden* after **24 hours**.
- Hidden and printed entries are deleted from the list after **7 days**.
- Open print jobs disappear from the queue after **7 days**.

“Printed” covers device labels, custom labels and cable labels. The history on the *Custom label* page stays until you delete entries yourself; images, icons and your own fonts are deleted in the settings.

Only P-Toucher's lists are cleaned up, never the devices in Home Assistant.


At the very bottom of the settings, **Reset all settings to factory defaults** puts everything back to the out-of-the-box values – after a confirmation. Your printers and the default printer are kept, as are history and queue.

## 11. Automations

P-Toucher provides four actions:

| Action | Does |
|---|---|
| `ptoucher.print_device` | print a label for a device (`device_id`, optional `fields`) |
| `ptoucher.print_text` | custom label with up to twelve lines (`line1`–`line12`) and a QR code |
| `ptoucher.print_cable` | cable label (`text`, `diameter`, `type`: `flag` or `wrap`) |
| `ptoucher.print_last` | label for the most recently detected device |

The optional `printer` field takes the printer's name; empty means the default printer. Templates work in the text fields, for example:

```yaml
action: ptoucher.print_text
data:
  line1: "Battery replaced"
  line2: "{{ now().strftime('%Y-%m-%d') }}"
```

### Other programs via MQTT

Under *Settings → Interfaces* you can turn on **“Accept print jobs via MQTT”**. P-Toucher uses the MQTT broker already set up in Home Assistant. Then Node-RED, ioBroker, openHAB or your own script can print labels:

```
ptoucher/print          {"lines": ["Guest Wi-Fi", "Password on the back"], "qr": "WIFI:T:WPA;S:Guest;P:secret;;"}
ptoucher/print          Line 1|Line 2
ptoucher/print_device   {"entity_id": "light.kitchen"}
ptoucher/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3 port 12"}
```

Optional: `"copies"`, `"printer"` (printer ID), `"options"` (e.g. `{"frame": "round", "font": "arimo"}`) and `"ref"`. Feedback for every job comes on `ptoucher/job` with `queued`, `printed` or `error`, plus your `ref`. The topic “ptoucher” can be changed in the settings.

## 12. Troubleshooting

- **“Printer not reachable”** – Is the P-Touch on? Is it plugged into a computer via USB right now? Then it is busy for Bluetooth.
- **Browser printer doesn't respond** – Chrome or Edge only, HTTPS only, “Editor Lite” off on the printer.
- **A device keeps being reported as new** – P-Toucher ignores devices without entities. If it has entities, check whether its integration removes and re-adds the device.
