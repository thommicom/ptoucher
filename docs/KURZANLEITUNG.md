# P-Toucher – Kurzanleitung

🇬🇧 [Quick start](QUICKSTART.md) · 📖 [Ausführliche Anleitung](ANLEITUNG.md) · [Zurück zur README](../README.de.md)

1. **Einrichten:** Einstellungen → Geräte & Dienste → Integration hinzufügen → **P-Toucher**. Sprache wählen, dann den Anschluss: Bluetooth, USB am Home-Assistant-Server, USB am Webbrowser (Chrome/Edge, HTTPS) oder WLAN.
2. **Weitere Drucker:** auf der Seite der Integration **Drucker hinzufügen**.
3. **Nachfrage aufs Handy:** P-Toucher-Seite → Zahnrad → *Neue Geräte* → **Bei neuen Geräten nachfragen** und Handys anhaken. Neue Geräte melden sich dann mit dem Knopf **Drucken**.
4. **Drucken:** P-Toucher-Seite → *Neue Geräte* → **Label drucken** → **Jetzt drucken**. Unter **Alle Optionen** stellst du Drucker, Inhalt, Schrift und Schnitt nur für diesen Druck ein. Mehrere Geräte anhaken und **Ausgewählte drucken**: Sie kommen als ein Streifen heraus.
5. **Fehler:** *Labels* → *Warteschlange*. Ist der Drucker wieder bereit, druckst du den Auftrag mit **Erneut**.
6. **Suchen:** Der Reiter *Geräte* findet jedes Gerät in Home Assistant, schon beim Tippen.
7. **Freier Text und Kabel:** *Eigenes Label*.
8. **Einstellungen:** Zahnrad, Bereich aufklappen, **Speichern**. Das **ⓘ** neben jeder Einstellung erklärt sie.
9. **Automationen:** `ptoucher.print_device`, `ptoucher.print_text`, `ptoucher.print_cable`, `ptoucher.print_last`.

Geräte ohne Entität lösen keine Nachfrage aus. Die Listen räumen sich selbst auf: neue Geräte nach 24 Stunden, alles andere nach 7 Tagen.
