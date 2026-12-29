# P-Toucher – quick start

🇩🇪 [Kurzanleitung](KURZANLEITUNG.md) · 📖 [Full guide](GUIDE.md) · [Back to README](../README.md)

1. **Set up:** Settings → Devices & services → Add integration → **P-Toucher**. Pick the language, then the connection: Bluetooth, USB on the Home Assistant server, USB on the web browser (Chrome/Edge, HTTPS) or Wi-Fi.
2. **More printers:** **Add printer** on the integration page.
3. **Ask on your phone:** P-Toucher page → gear → *New devices* → **Ask when new devices appear** and tick your phones. New devices then show up with a **Print** button.
4. **Print:** P-Toucher page → *New devices* → **Print label** → **Print now**. **All options** sets printer, content, font and cut for this print only. Tick several devices and **Print selected** to get them as one strip.
5. **Errors:** *Labels* → *Queue*. Once the printer is ready again, print the job with **Retry**.
6. **Search:** The *Devices* tab finds every device in Home Assistant while you type.
7. **Free text and cables:** *Custom label*.
8. **Settings:** gear, open a section, **Save**. The **ⓘ** next to each setting explains it.
9. **Automations:** `ptoucher.print_device`, `ptoucher.print_text`, `ptoucher.print_cable`, `ptoucher.print_last`.

Devices without entities don't trigger the question. The lists clean themselves up: new devices after 24 hours, everything else after 7 days.
