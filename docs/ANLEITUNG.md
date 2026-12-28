# P-Toucher – Anleitung

🇬🇧 [English guide](GUIDE.md) · [Zurück zur README](../README.de.md)

## 1. Ersten Drucker einrichten
Einstellungen → Geräte & Dienste → Integration hinzufügen → **P-Toucher**. Sprache wählen, dann den Anschluss:

| Menüpunkt | Wann |
|---|---|
| **Bluetooth-Drucker suchen** | Der P-Touch koppelt mit einem Bluetooth-Adapter des Home-Assistant-Servers. |
| **USB am Home-Assistant-Server** | Der P-Touch hängt am Rechner, auf dem Home Assistant läuft. |
| **USB am Webbrowser** | Der P-Touch hängt am Rechner, auf dem du die P-Toucher-Seite öffnest (Chrome oder Edge, nur HTTPS). |
| **WLAN / Netzwerk** (ungetestet) | Netzwerkmodelle (Port 9100). Blattdrucker werden als ungeeignet markiert. |

Nach der Verbindungsprüfung legst du fest, was standardmäßig aufs Label kommt, die Schrift und die QR-Adresse.

## 2. Weitere Drucker
Beim P-Toucher-Eintrag auf **Drucker hinzufügen** und dieselben Schritte durchgehen. Jeder Drucker heißt mit Anschlussart, z. B. `PT-P710BT3643 (Bluetooth)`. Ein Drucker am Browser übernimmt beim ersten **Status prüfen** seinen echten Modellnamen.

Das gemeinsame Gerät **P-Toucher** (Warteschlange, letzter Druck, Einstellungen) gehört zu allen Druckern.

## 3. Neue Geräte
In den Einstellungen (Zahnrad oben rechts) unter **Neue Geräte** eins von beiden:

- **Bei neuen Geräten nachfragen** – Handys (Home-Assistant-App) anhaken, die die Frage mit Knopf **Drucken** bekommen. Ohne Handy erscheint die Frage nur in den Benachrichtigungen von Home Assistant, mit Link zum Druckdialog.
- **Neue Geräte sofort automatisch drucken** – jedes neue Gerät druckt sofort ein Label (kostet Band).

Ist das Label gedruckt, verschwindet die Frage aus Home Assistant und vom Handy.

Geräte ohne Entität werden ignoriert – zum Beispiel WLAN-Geräte, die nur die Fritzbox gesehen hat. Über die Suche lassen sie sich trotzdem finden und drucken.

## 4. Die P-Toucher-Seite
- **Neue Geräte** – Geräte anhaken, dann **Ausgewählte drucken**, **Ausgewählte ausblenden** oder **Aus der Liste löschen**.
- **Labels** – *Warteschlange*, *Gedruckt* und *Ausgeblendet*. Ausgeblendete lassen sich wieder einblenden.
- **Geräte suchen** – sucht schon beim Tippen. Filter: Gerätename, Entitäten, Bereich, Hersteller/Modell.
- **Eigenes Label** – freier Text, QR-Code, Kabellabel.
- **⟳ Status prüfen** – prüft jeden Drucker; den am Browser prüft der Browser.

## 5. Einstellungen (Zahnrad)
Die Bereiche sind eingeklappt; den gewünschten aufklappen und **Speichern** drücken.

| Bereich | Inhalt |
|---|---|
| Neue Geräte | nachfragen oder sofort drucken, Handys |
| Label-Inhalt | Standardfelder und Reihenfolge, QR-Adresse |
| Aussehen | Schrift, Ausrichtung, Vorschau |
| Schnitt | ganzer Schnitt **oder** Halbschnitt; Kettendruck geht mit beidem |
| Band und Ränder | Ränder, maximale Länge, Kopien |
| Drucker | Standarddrucker, Geräteseite, Drucker an diesem Browser |
| Aufräumen | wie lange Einträge in den Listen bleiben (0 = nie) |
| Allgemein | Sprache, Seitenleiste |

**Aufräumen, Standard:** neue Geräte wandern nach 24 Stunden nach *Ausgeblendet*; ausgeblendete und gedruckte Einträge werden nach 7 Tagen gelöscht, offene Druckaufträge nach 7 Tagen. Aufgeräumt werden nur die P-Toucher-Listen, nie die Geräte in Home Assistant.

## 6. Schnittoptionen
- **Automatisch abschneiden** – jedes Label wird abgeschnitten.
- **Halbschnitt** – nur das Label wird durchgeschnitten, das Trägerband bleibt ganz (Labelstreifen). Aus, wenn *Automatisch abschneiden* an ist, und umgekehrt.
- **Kettendruck** – nach dem letzten Label kein Vorschub und kein Schnitt; spart Band. Das letzte Label kommt mit dem nächsten Druck raus.

## 7. Automationen
Aktionen `ptoucher.print_text`, `ptoucher.print_cable`, `ptoucher.print_device`, `ptoucher.print_last`. Das optionale Feld `printer` nimmt den Namen des Druckers; leer = Standarddrucker. In den Textfeldern gehen Vorlagen wie `{{ now().strftime('%d.%m.%Y') }}`.
