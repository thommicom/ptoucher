// P-Toucher – Seitenleiste "P-Toucher"
// Freie Zusatzzeilen fuer Geraetelabels (Zeile 5 bis 12)
const XFIELDS = [5, 6, 7, 8, 9, 10, 11, 12].map((i) => "x" + i);
const FIELDS = [
  ["name", "Name"],
  ["entity", "Entitäts-ID"],
  ["area", "Bereich"],
  ["integration", "Integration"],
  ["app", "App"],
  ["qr", "QR-Code"],
];


const TR = {"en": {"Neue Geräte": "New devices", "Gedruckt": "Printed", "Suche": "Search", "Ausgeblendet": "Hidden", "Eigenes Label": "Custom label", "Warteschlange": "Queue", "Einstellungen": "Settings", "Name": "Name", "Bereich": "Area", "Hersteller / Modell": "Manufacturer / model", "Integration": "Integration", "Hinzugefügt": "Added", "Label drucken": "Print label", "Erneut drucken": "Print again", "Gerät": "Device", "Ausblenden": "Hide", "Einblenden": "Unhide", "Jetzt drucken": "Print now", "Abbrechen": "Cancel", "Aufs Label:": "On the label:", "Entitäts-ID": "Entity ID", "QR-Code": "QR code", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Changing the name here renames the device in Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Different text for the label only (empty = as above):", "– kein Bereich –": "– no area –", "nur Standardname – gegebenenfalls umbenennen": "default name only – rename if needed", "Keine neuen Geräte.": "No new devices.", "Noch keine gedruckten Geräte.": "No printed devices yet.", "Keine ausgeblendeten Geräte.": "No hidden devices.", "Keine Treffer.": "No results.", "Suchbegriff eingeben.": "Enter a search term.", "Suchen": "Search", "10 weitere anzeigen": "Show 10 more", "Status prüfen": "Check status", "Die Warteschlange ist leer.": "The queue is empty.", "Warteschlange leeren": "Clear queue", "Nr.": "No.", "Inhalt": "Content", "Status": "Status", "Zeit": "Time", "Erneut": "Retry", "Löschen": "Delete", "wartet": "waiting", "druckt": "printing", "fertig": "done", "Fehler": "error", "Schriftart": "Font", "Ausrichtung": "Orientation", "Standardmäßig aufs Label": "On the label by default", "Schneiden und Band": "Cutting and tape", "Allgemein": "General", "Automatisch abschneiden": "Cut automatically", "Halbschnitt (Trägerband bleibt ganz)": "Half cut (backing stays intact)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Chain printing (save tape, last label not cut)", "Rand vorn und hinten (mm)": "Margin front and back (mm)", "Kopien pro Druck": "Copies per print", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Extra trailing margin for centering (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "The printer always leaves some blank tape at the front (print head to cutter). Enter the same value here to center the content.", "Bei neuen Geräten nachfragen": "Ask when new devices appear", "In der Seitenleiste anzeigen": "Show in sidebar", "So sieht das Label aus (12-mm-Band, Beispiel):": "This is how the label looks (12 mm tape, example):", "Horizontal (Text entlang des Bands)": "Horizontal (text along the tape)", "Vertikal (Text quer zum Band)": "Vertical (text across the tape)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Up to three lines of free text, optionally with a QR code (e.g. a web address or a Wi-Fi code).", "Zeile 1": "Line 1", "Zeile 2": "Line 2", "Zeile 3": "Line 3", "QR-Code dazu": "Add QR code", "QR-Inhalt": "QR content", "Vorschau": "Preview", "Drucken": "Print", "Zuletzt gedruckt": "Recently printed", "Auswahl aufheben": "Clear selection", "Alle auswählen": "Select all", "Lade Einstellungen ...": "Loading settings ...", "Gespeichert.": "Saved.", "Prüfe Drucker ...": "Checking printer ...", "Drucker": "Printer", "Name oder Bereich, z. B. Küche": "Name or area, e.g. kitchen", "Bitte Text oder QR-Inhalt eingeben.": "Please enter text or QR content.", "Mindestens ein Feld muss aktiv bleiben.": "At least one field must stay enabled.", "Bitte mindestens ein Feld auswählen.": "Please select at least one field.", "Erneut in die Warteschlange gestellt.": "Queued again.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Hidden. You can find it under “Hidden”.", "Wieder eingeblendet.": "Shown again.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Delete all open jobs from the queue?", "Sprache": "Language", "Automatisch (Home Assistant)": "Automatic (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Changing the name here renames it in Home Assistant; to change it for the label only, use the print dialog or “Custom label”.", "⟳ Status prüfen": "⟳ Check status", "Adresse im QR-Code": "Address in the QR code", "Interne Adresse von Home Assistant (Standard)": "Internal Home Assistant address (default)", "Eigene Adresse": "Custom address", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Prefilled with Home Assistant's external address.", "Erneut versuchen": "Retry", "Kabellabel": "Cable label", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Flag: text at both ends, the middle goes around the cable and the ends are stuck together. Wrap: text repeated, the label is wrapped around the cable.", "Text": "Text", "Kabeldurchmesser (mm)": "Cable diameter (mm)", "Art": "Type", "Fahne": "Flag", "Umwickeln": "Wrap", "Bitte Text fürs Kabellabel eingeben.": "Please enter text for the cable label.", "Maximale Labellänge (mm)": "Maximum label length (mm)", "leer = ohne Begrenzung": "empty = no limit", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Leave empty = labels as before. With a number, the content is shrunk until the label including margins is at most that long.", "Senkrecht (Buchstaben untereinander)": "Stacked (letters one below the other)", "Alle Optionen ▾": "All options ▾", "Optionen ausblenden ▴": "Hide options ▴", "Aufs Label": "On the label", "Schrift und Ausrichtung": "Font and orientation", "Mit diesen Optionen drucken": "Print with these options", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Prefilled from the settings. Applies to this print only.", "Speichern": "Save", "Ungespeicherte Änderungen": "Unsaved changes", "Änderungen wurden übernommen.": "Changes have been applied.", "Ungespeicherte Änderungen verwerfen?": "Discard unsaved changes?", "Standard wie früher (keine eigene Schrift gewählt)": "Default as before (no font chosen)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Changes are not saved yet – please press “Save”.", "Gedruckt am": "Printed on", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Empty text field = printed as shown in grey.", "Neue Geräte sofort automatisch drucken": "Print new devices automatically right away", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Warning: a label is then printed immediately and without asking for every new device. Only turn this on if you really mean it – otherwise it uses a lot of tape.", "Drucker an diesem Browser (USB)": "Printer on this browser (USB)", "Über diesen Browser per USB drucken": "Print via USB from this browser", "Drucker auswählen …": "Choose printer …", "Noch kein Drucker freigegeben.": "No printer allowed yet.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Applies to this browser only. Printing only works while the P-Toucher page is open. Automations and automatic printing of new devices keep using the printer in Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "“Editor Lite” must be off on the P-Touch. On Windows, the Brother printer driver may hold the printer.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "This browser cannot print via USB (Chrome or Edge only, over HTTPS).", "Kein Drucker ausgewählt.": "No printer chosen.", "Drucker in Home Assistant": "Printer in Home Assistant", "Geräteseite öffnen": "Open device page", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "It shows the printer's buttons, switches and sensors, e.g. status, tape width and queue.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "“USB on the web browser” was chosen during setup: P-Toucher always prints through a browser that has this page open – including jobs from automations.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "No printer has been allowed for the browser printer yet – Settings → “Choose printer …”, or choose it on the first print.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "Printing via the browser only works over HTTPS – this page is currently open over http://.", "Geräte suchen": "Search devices", "Schmal (Standard)": "Narrow (default)", "DejaVu Sans (breit)": "DejaVu Sans (wide)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "The device from the notification was not found.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Use ▲ ▼ to set the order of the lines. The QR code always comes last.", "Nach oben": "Move up", "Nach unten": "Move down", "Standarddrucker": "Default printer", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "“Print now”, notifications, automatic printing and automations without a printer set use the default printer. Another one can be chosen in the print dialog under “All options”.", "Drucker am Browser nicht eingesteckt.": "Browser printer not plugged in.", "Drucker neu auswählen …": "Choose another printer …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "Either full cut or half cut – only one of the two. Chain printing works with both.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Ask on the phone, with a “Print” button, on:", "Kein Handy mit der Home-Assistant-App gefunden.": "No phone with the Home Assistant app found.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Without a selection, the question only appears in Home Assistant under notifications, without a button but with a link to the print dialog.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "Either ask or print right away – only one of the two.", "Label-Inhalt": "Label content", "Aussehen": "Appearance", "Schnitt": "Cutting", "Band und Ränder": "Tape and margins", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Device, entity, area, manufacturer or model – e.g. kitchen", "Gerätename": "Device name", "Entitäten": "Entities", "Aufräumen": "Clean-up", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "What disappears from the lists by itself, and when. 0 = never.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "New devices move to “Hidden” after … hours", "Ausgeblendete werden nach … Tagen gelöscht": "Hidden ones are deleted after … days", "Gedruckte werden nach … Tagen gelöscht": "Printed ones are deleted after … days", "Offene Druckaufträge werden nach … Tagen gelöscht": "Open print jobs are deleted after … days", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Only the P-Toucher lists are cleaned up, the devices stay in Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "For every new device in Home Assistant, P-Toucher asks whether to print a label – on the selected phones with a “Print” button, otherwise in the notifications.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Every new device prints a label right away on the default printer, without asking.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "The printer cuts the tape completely after every label.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Only the label is cut, the backing stays whole – labels stay together as a strip and peel off easily.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "No feed and no cut after the last label. Saves tape on the next print, but the last label only comes out with the next print.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Blank margin before and after the label content.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Extra margin at the end so the content is centred – the printer always leaves some tape blank at the front.", "Höchstlänge des Labels. Ist der Inhalt länger, wird er verkleinert. Leer = keine Begrenzung.": "Maximum label length. Longer content is shrunk. Empty = no limit.", "Wie oft jedes Label gedruckt wird.": "How many times each label is printed.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Which address goes into the QR code. It opens the device page in Home Assistant.", "Richtung des Textes auf dem Band.": "Direction of the text on the tape.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "“Print now”, notifications and automations without a printer set go to this printer.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Language of the P-Toucher page, notifications and setup.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Shows P-Toucher in the Home Assistant sidebar.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "New devices nobody deals with move to “Hidden” after this time. 0 = never.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Hidden entries are deleted from the list after this time. 0 = never.", "Gedruckte Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Printed entries are deleted from the list after this time. 0 = never.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Print jobs that never printed disappear from the queue after this time. 0 = never.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Prints through a P-Touch plugged into this computer via USB. Chrome or Edge over HTTPS only.", "Drucker am Webbrowser – noch nicht geprüft": "Printer on the web browser – not checked yet", "Wie in den Einstellungen": "As in the settings", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "The selected labels come out as one strip in a single pass – that saves tape.", "QR-Code (optional)": "QR code (optional)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "e.g. target port, patch panel or web address – empty = no QR code", "Aus der Liste entfernen": "Remove from list", "Eigene Schrift hinzufügen (TTF oder OTF)": "Add your own font (TTF or OTF)", " · eigene Schrift": " · your font", "Arimo (wie Arial)": "Arimo (like Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (capitals only)", "Comic Neue (wie Comic Sans)": "Comic Neue (like Comic Sans)", "Caveat (Handschrift)": "Caveat (handwriting)", "Courier Prime (Schreibmaschine)": "Courier Prime (typewriter)", "DejaVu Sans schmal": "DejaVu Sans condensed", "Rahmen": "Frame", "Ohne Rahmen": "No frame", "Dünne Linie": "Thin line", "Dicke Linie": "Thick line", "Doppelte Linie": "Double line", "Abgerundete Ecken": "Rounded corners", "Gestrichelt": "Dashed", "Gepunktet": "Dotted", "Nur Eckwinkel": "Corner marks only", "Druckoptionen": "Print options", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Applies to “Custom label” and “Cable label”. Prefilled from the settings.", "Verlauf": "History", "Eigene Labels bleiben hier, bis du sie löschst.": "Custom labels stay here until you delete them.", "Übernehmen": "Use", "Aus dem Verlauf löschen?": "Delete from history?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Frame around the label. This is the default; it can be changed for a single print in the options.", "Druckerfunktionen": "Printer features", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "High resolution (360 dpi along the tape, slower)", "Spiegelschrift (z. B. für Band hinter Glas)": "Mirror printing (e.g. for tape behind glass)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "What a printer can't do is greyed out and not used with it.", "Kann dieser Drucker nicht": "This printer can't do this", "Kann keiner deiner Drucker": "None of your printers can do this", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "The printer prints twice as finely along the tape (360 instead of 180 dpi). Text and QR code get sharper, printing takes a little longer.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Prints everything mirrored – for clear tape stuck on the inside of glass.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Accept print jobs via MQTT", "MQTT-Thema": "MQTT topic", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Uses Home Assistant's MQTT broker. Other programs (e.g. Node-RED, ioBroker, openHAB or a script) send to:", "Rückmeldung zu jedem Auftrag kommt auf": "Feedback for every job comes on", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Add \"ref\" to a job to match the feedback, and \"options\" to set print options (e.g. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Other programs can print labels via MQTT. Needs the MQTT integration in Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefix of all P-Toucher MQTT topics, default “ptoucher”.", "Zeile 4": "Line 4", "Zeile 5": "Line 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "From four lines on, the text gets very small on 12 mm tape.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Free text, optionally with a QR code (e.g. a web address or a Wi-Fi code).", "Passt nicht aufs eingelegte Band": "Doesn't fit on the loaded tape", "Passt nicht mehr aufs eingelegte Band": "No more room on the loaded tape", "Zeile 6": "Line 6", "Zeile 7": "Line 7", "Zeile 8": "Line 8", "Zeile 9": "Line 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "How many lines fit depends on the tape width (each line needs about 2 mm): 3.5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Crossed-out widths are not supported by this printer. Whatever doesn't fit on the loaded tape is greyed out. From four lines on, the text gets very small on 12 mm tape.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Tape not detected yet (“Check status”) – until then 12 mm applies: up to 5 lines.", "Empfohlene Zeilen:": "Recommended lines:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recommendation per tape width. More lines work too, but the text then gets very small and hard to read. Greyed-out widths are not supported by this printer; the loaded tape is highlighted.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "More lines than recommended for this tape – the text will be very small.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Recommended lines per tape width: 3.5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (larger devices only). Up to 12 lines always work, but on narrow tape the text then gets very small and hard to read.", "Weitere Zeilen (freier Text)": "More lines (free text)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Ticked lines with text go below the other lines.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Ticked lines with text go below the other lines – with several devices, on every label.", "Zeile 10": "Line 10", "Zeile 11": "Line 11", "Zeile 12": "Line 12", "– „Alle Optionen“ zeigt und ändert sie.": "– “All options” shows and changes them.", "Auf Standard zurücksetzen": "Reset to defaults", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Prefilled with the options from the last print. Applies to this print only.", "Eigener Text …": "Custom text …", "1 Entität": "1 entity", "Invertiert (weiße Schrift auf schwarzem Grund)": "Inverted (white text on black)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Reset all settings to factory defaults", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Printers and the default printer are kept, as are history and queue.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Really reset all settings to factory defaults? Printers, history and queue are kept.", "Einstellungen auf Werkszustand zurückgesetzt.": "Settings reset to factory defaults."}, "fr": {"Neue Geräte": "Nouveaux appareils", "Gedruckt": "Imprimés", "Suche": "Recherche", "Ausgeblendet": "Masqués", "Eigenes Label": "Étiquette libre", "Warteschlange": "File d'attente", "Einstellungen": "Paramètres", "Name": "Nom", "Bereich": "Pièce", "Hersteller / Modell": "Fabricant / modèle", "Integration": "Intégration", "Hinzugefügt": "Ajouté", "Label drucken": "Imprimer l'étiquette", "Erneut drucken": "Réimprimer", "Gerät": "Appareil", "Ausblenden": "Masquer", "Einblenden": "Afficher", "Jetzt drucken": "Imprimer maintenant", "Abbrechen": "Annuler", "Aufs Label:": "Sur l'étiquette :", "Entitäts-ID": "ID d'entité", "QR-Code": "Code QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Modifier le nom ici renomme l'appareil dans Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Texte différent uniquement pour l'étiquette (vide = comme ci-dessus) :", "– kein Bereich –": "– aucune pièce –", "nur Standardname – gegebenenfalls umbenennen": "nom par défaut – renommer si besoin", "Keine neuen Geräte.": "Aucun nouvel appareil.", "Noch keine gedruckten Geräte.": "Aucun appareil imprimé pour l'instant.", "Keine ausgeblendeten Geräte.": "Aucun appareil masqué.", "Keine Treffer.": "Aucun résultat.", "Suchbegriff eingeben.": "Saisir un terme de recherche.", "Suchen": "Rechercher", "10 weitere anzeigen": "Afficher 10 de plus", "Status prüfen": "Vérifier l'état", "Die Warteschlange ist leer.": "La file d'attente est vide.", "Warteschlange leeren": "Vider la file d'attente", "Nr.": "N°", "Inhalt": "Contenu", "Status": "État", "Zeit": "Heure", "Erneut": "Réessayer", "Löschen": "Supprimer", "wartet": "en attente", "druckt": "impression", "fertig": "terminé", "Fehler": "erreur", "Schriftart": "Police", "Ausrichtung": "Orientation", "Standardmäßig aufs Label": "Sur l'étiquette par défaut", "Schneiden und Band": "Coupe et ruban", "Allgemein": "Général", "Automatisch abschneiden": "Couper automatiquement", "Halbschnitt (Trägerband bleibt ganz)": "Demi-coupe (support intact)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Impression en chaîne (économise le ruban, dernière étiquette non coupée)", "Rand vorn und hinten (mm)": "Marge avant et arrière (mm)", "Kopien pro Druck": "Copies par impression", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Marge arrière supplémentaire pour centrer (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "L'imprimante laisse toujours un peu de ruban vierge à l'avant (tête – lame). Indiquez la même valeur ici pour centrer le contenu.", "Bei neuen Geräten nachfragen": "Demander pour les nouveaux appareils", "In der Seitenleiste anzeigen": "Afficher dans la barre latérale", "So sieht das Label aus (12-mm-Band, Beispiel):": "Aperçu de l'étiquette (ruban 12 mm, exemple) :", "Horizontal (Text entlang des Bands)": "Horizontal (texte le long du ruban)", "Vertikal (Text quer zum Band)": "Vertical (texte en travers du ruban)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Jusqu'à trois lignes de texte libre, avec code QR en option (p. ex. une adresse web ou un code Wi-Fi).", "Zeile 1": "Ligne 1", "Zeile 2": "Ligne 2", "Zeile 3": "Ligne 3", "QR-Code dazu": "Ajouter un code QR", "QR-Inhalt": "Contenu du QR", "Vorschau": "Aperçu", "Drucken": "Imprimer", "Zuletzt gedruckt": "Imprimés récemment", "Auswahl aufheben": "Annuler la sélection", "Alle auswählen": "Tout sélectionner", "Lade Einstellungen ...": "Chargement des paramètres ...", "Gespeichert.": "Enregistré.", "Prüfe Drucker ...": "Vérification de l'imprimante ...", "Drucker": "Imprimante", "Name oder Bereich, z. B. Küche": "Nom ou pièce, p. ex. cuisine", "Bitte Text oder QR-Inhalt eingeben.": "Veuillez saisir un texte ou un contenu QR.", "Mindestens ein Feld muss aktiv bleiben.": "Au moins un champ doit rester actif.", "Bitte mindestens ein Feld auswählen.": "Veuillez choisir au moins un champ.", "Erneut in die Warteschlange gestellt.": "Remis en file d'attente.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Masqué. Visible sous « Masqués ».", "Wieder eingeblendet.": "Affiché à nouveau.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Supprimer toutes les tâches en attente ?", "Sprache": "Langue", "Automatisch (Home Assistant)": "Automatique (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Modifier le nom ici le renomme dans Home Assistant ; pour l'étiquette seulement, passez par la fenêtre d'impression ou « Étiquette libre ».", "⟳ Status prüfen": "⟳ Vérifier l'état", "Adresse im QR-Code": "Adresse dans le code QR", "Interne Adresse von Home Assistant (Standard)": "Adresse interne de Home Assistant (par défaut)", "Eigene Adresse": "Adresse personnalisée", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Préremplie avec l'adresse externe de Home Assistant.", "Erneut versuchen": "Réessayer", "Kabellabel": "Étiquette de câble", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Drapeau : texte aux deux extrémités, le milieu entoure le câble et les extrémités sont collées. Enroulé : texte répété, l'étiquette s'enroule autour du câble.", "Text": "Texte", "Kabeldurchmesser (mm)": "Diamètre du câble (mm)", "Art": "Type", "Fahne": "Drapeau", "Umwickeln": "Enroulé", "Bitte Text fürs Kabellabel eingeben.": "Veuillez saisir un texte pour l'étiquette de câble.", "Maximale Labellänge (mm)": "Longueur maximale de l'étiquette (mm)", "leer = ohne Begrenzung": "vide = sans limite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Laisser vide = étiquettes comme avant. Avec un nombre, le contenu est réduit jusqu'à ce que l'étiquette, marges comprises, ne dépasse pas cette longueur.", "Senkrecht (Buchstaben untereinander)": "Empilé (lettres les unes sous les autres)", "Alle Optionen ▾": "Toutes les options ▾", "Optionen ausblenden ▴": "Masquer les options ▴", "Aufs Label": "Sur l'étiquette", "Schrift und Ausrichtung": "Police et orientation", "Mit diesen Optionen drucken": "Imprimer avec ces options", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Prérempli avec les paramètres. Valable pour cette impression uniquement.", "Speichern": "Enregistrer", "Ungespeicherte Änderungen": "Modifications non enregistrées", "Änderungen wurden übernommen.": "Les modifications ont été appliquées.", "Ungespeicherte Änderungen verwerfen?": "Abandonner les modifications non enregistrées ?", "Standard wie früher (keine eigene Schrift gewählt)": "Par défaut comme avant (aucune police choisie)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Les modifications ne sont pas encore enregistrées – appuyez sur « Enregistrer ».", "Gedruckt am": "Imprimé le", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Champ vide = imprimé tel qu'affiché en gris.", "Neue Geräte sofort automatisch drucken": "Imprimer automatiquement les nouveaux appareils", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Attention : une étiquette est alors imprimée immédiatement et sans demande pour chaque nouvel appareil. N'activez cette option qu'en connaissance de cause – sinon elle consomme beaucoup de ruban.", "Drucker an diesem Browser (USB)": "Imprimante sur ce navigateur (USB)", "Über diesen Browser per USB drucken": "Imprimer en USB depuis ce navigateur", "Drucker auswählen …": "Choisir l'imprimante …", "Noch kein Drucker freigegeben.": "Aucune imprimante autorisée pour l'instant.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Valable pour ce navigateur uniquement. L'impression ne fonctionne que tant que la page P-Toucher est ouverte. Les automatisations et l'impression automatique des nouveaux appareils utilisent toujours l'imprimante de Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "« Editor Lite » doit être désactivé sur la P-Touch. Sous Windows, le pilote d'imprimante Brother peut occuper l'imprimante.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Ce navigateur ne peut pas imprimer en USB (Chrome ou Edge uniquement, en HTTPS).", "Kein Drucker ausgewählt.": "Aucune imprimante choisie.", "Drucker in Home Assistant": "Imprimante dans Home Assistant", "Geräteseite öffnen": "Ouvrir la page de l'appareil", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "On y trouve les boutons, interrupteurs et capteurs de l'imprimante, p. ex. état, largeur du ruban et file d'attente.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "« USB sur le navigateur web » a été choisi lors de la configuration : P-Toucher imprime toujours via un navigateur où cette page est ouverte – y compris les tâches des automatisations.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Aucune imprimante n'est encore autorisée pour l'imprimante du navigateur – Paramètres → « Choisir l'imprimante … », ou choisissez-la à la première impression.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "L'impression via le navigateur ne fonctionne qu'en HTTPS – cette page est ouverte en http://.", "Geräte suchen": "Rechercher des appareils", "Schmal (Standard)": "Étroite (par défaut)", "DejaVu Sans (breit)": "DejaVu Sans (large)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "L'appareil de la notification est introuvable.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Utilisez ▲ ▼ pour définir l'ordre des lignes. Le code QR est toujours à la fin.", "Nach oben": "Monter", "Nach unten": "Descendre", "Standarddrucker": "Imprimante par défaut", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "« Imprimer maintenant », les notifications, l'impression automatique et les automatisations sans imprimante indiquée utilisent l'imprimante par défaut. Une autre peut être choisie dans la fenêtre d'impression sous « Toutes les options ».", "Drucker am Browser nicht eingesteckt.": "Imprimante du navigateur non branchée.", "Drucker neu auswählen …": "Choisir une autre imprimante …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "Soit coupe complète, soit demi-coupe – une seule des deux. L'impression en chaîne fonctionne avec les deux.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Demander sur le téléphone, avec un bouton « Imprimer », sur :", "Kein Handy mit der Home-Assistant-App gefunden.": "Aucun téléphone avec l'application Home Assistant trouvé.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Sans sélection, la question n'apparaît que dans les notifications de Home Assistant, sans bouton mais avec un lien vers la fenêtre d'impression.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "Soit demander, soit imprimer tout de suite – une seule des deux.", "Label-Inhalt": "Contenu de l'étiquette", "Aussehen": "Apparence", "Schnitt": "Coupe", "Band und Ränder": "Ruban et marges", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Appareil, entité, pièce, fabricant ou modèle – p. ex. cuisine", "Gerätename": "Nom de l'appareil", "Entitäten": "Entités", "Aufräumen": "Nettoyage", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Ce qui disparaît tout seul des listes, et quand. 0 = jamais.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "Les nouveaux appareils passent dans « Masqués » après … heures", "Ausgeblendete werden nach … Tagen gelöscht": "Les masqués sont supprimés après … jours", "Gedruckte werden nach … Tagen gelöscht": "Les imprimés sont supprimés après … jours", "Offene Druckaufträge werden nach … Tagen gelöscht": "Les tâches en attente sont supprimées après … jours", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Seules les listes P-Toucher sont nettoyées, les appareils restent dans Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Pour chaque nouvel appareil dans Home Assistant, P-Toucher demande s'il faut imprimer une étiquette – sur les téléphones choisis avec un bouton « Imprimer », sinon dans les notifications.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Chaque nouvel appareil imprime aussitôt une étiquette sur l'imprimante par défaut, sans demander.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "L'imprimante coupe complètement le ruban après chaque étiquette.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Seule l'étiquette est coupée, le support reste entier – les étiquettes restent en bande et se décollent facilement.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Pas d'avance ni de coupe après la dernière étiquette. Économise du ruban, mais la dernière étiquette ne sort qu'à l'impression suivante.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Marge vide avant et après le contenu de l'étiquette.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Marge supplémentaire à la fin pour centrer le contenu – l'imprimante laisse toujours un peu de ruban vierge à l'avant.", "Höchstlänge des Labels. Ist der Inhalt länger, wird er verkleinert. Leer = keine Begrenzung.": "Longueur maximale. Un contenu plus long est réduit. Vide = sans limite.", "Wie oft jedes Label gedruckt wird.": "Nombre d'exemplaires de chaque étiquette.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Adresse placée dans le code QR. Il ouvre la page de l'appareil dans Home Assistant.", "Richtung des Textes auf dem Band.": "Sens du texte sur le ruban.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "« Imprimer maintenant », les notifications et les automatisations sans imprimante indiquée vont sur cette imprimante.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Langue de la page P-Toucher, des notifications et de la configuration.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Affiche P-Toucher dans la barre latérale de Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "Les nouveaux appareils non traités passent dans « Masqués » après ce délai. 0 = jamais.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Les entrées masquées sont supprimées de la liste après ce délai. 0 = jamais.", "Gedruckte Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Les entrées imprimées sont supprimées de la liste après ce délai. 0 = jamais.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Les tâches jamais imprimées disparaissent de la file après ce délai. 0 = jamais.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Imprime via une P-Touch branchée en USB sur cet ordinateur. Chrome ou Edge en HTTPS uniquement.", "Drucker am Webbrowser – noch nicht geprüft": "Imprimante sur le navigateur – pas encore vérifiée", "Wie in den Einstellungen": "Comme dans les paramètres", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Les étiquettes sélectionnées sortent en une seule bande, en un seul passage – cela économise du ruban.", "QR-Code (optional)": "Code QR (facultatif)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "p. ex. port cible, panneau de brassage ou adresse web – vide = pas de code QR", "Aus der Liste entfernen": "Retirer de la liste", "Eigene Schrift hinzufügen (TTF oder OTF)": "Ajouter votre police (TTF ou OTF)", " · eigene Schrift": " · votre police", "Arimo (wie Arial)": "Arimo (comme Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (majuscules uniquement)", "Comic Neue (wie Comic Sans)": "Comic Neue (comme Comic Sans)", "Caveat (Handschrift)": "Caveat (manuscrite)", "Courier Prime (Schreibmaschine)": "Courier Prime (machine à écrire)", "DejaVu Sans schmal": "DejaVu Sans étroite", "Rahmen": "Cadre", "Ohne Rahmen": "Sans cadre", "Dünne Linie": "Trait fin", "Dicke Linie": "Trait épais", "Doppelte Linie": "Double trait", "Abgerundete Ecken": "Coins arrondis", "Gestrichelt": "Tirets", "Gepunktet": "Pointillés", "Nur Eckwinkel": "Coins seulement", "Druckoptionen": "Options d'impression", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "S'applique à « Étiquette libre » et « Étiquette de câble ». Prérempli avec les paramètres.", "Verlauf": "Historique", "Eigene Labels bleiben hier, bis du sie löschst.": "Les étiquettes libres restent ici jusqu'à ce que vous les supprimiez.", "Übernehmen": "Reprendre", "Aus dem Verlauf löschen?": "Supprimer de l'historique ?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Cadre autour de l'étiquette. Valeur par défaut ; modifiable pour une impression dans les options.", "Druckerfunktionen": "Fonctions de l'imprimante", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Haute résolution (360 dpi le long du ruban, plus lent)", "Spiegelschrift (z. B. für Band hinter Glas)": "Impression miroir (p. ex. ruban derrière une vitre)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Ce qu'une imprimante ne sait pas faire est grisé et n'est pas utilisé avec elle.", "Kann dieser Drucker nicht": "Cette imprimante ne le peut pas", "Kann keiner deiner Drucker": "Aucune de vos imprimantes ne le peut", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "L'imprimante imprime deux fois plus finement le long du ruban (360 au lieu de 180 dpi). Texte et code QR sont plus nets, l'impression est un peu plus lente.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Imprime tout en miroir – pour un ruban transparent collé à l'intérieur d'une vitre.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Accepter des impressions via MQTT", "MQTT-Thema": "Sujet MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Utilise le broker MQTT de Home Assistant. D'autres programmes (p. ex. Node-RED, ioBroker, openHAB ou un script) envoient à :", "Rückmeldung zu jedem Auftrag kommt auf": "Le retour de chaque tâche arrive sur", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Avec \"ref\" dans la tâche, le retour peut être associé ; avec \"options\", on règle les options d'impression (p. ex. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "D'autres programmes peuvent imprimer des étiquettes via MQTT. Nécessite l'intégration MQTT dans Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Préfixe de tous les sujets MQTT de P-Toucher, par défaut « ptoucher ».", "Zeile 4": "Ligne 4", "Zeile 5": "Ligne 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "À partir de quatre lignes, le texte devient très petit sur un ruban de 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Texte libre, avec code QR en option (p. ex. une adresse web ou un code Wi-Fi).", "Passt nicht aufs eingelegte Band": "Ne tient pas sur le ruban chargé", "Passt nicht mehr aufs eingelegte Band": "Plus de place sur le ruban chargé", "Zeile 6": "Ligne 6", "Zeile 7": "Ligne 7", "Zeile 8": "Ligne 8", "Zeile 9": "Ligne 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Le nombre de lignes dépend de la largeur du ruban (environ 2 mm par ligne) : 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Les largeurs barrées ne sont pas prises en charge par cette imprimante. Ce qui ne tient pas sur le ruban chargé est grisé. À partir de quatre lignes, le texte devient très petit sur un ruban de 12 mm.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Ruban pas encore détecté (« Vérifier l'état ») – en attendant, 12 mm : jusqu'à 5 lignes.", "Empfohlene Zeilen:": "Lignes recommandées :", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recommandation par largeur de ruban. Plus de lignes sont possibles, mais le texte devient alors très petit et difficile à lire. Les largeurs grisées ne sont pas prises en charge par cette imprimante ; le ruban chargé est mis en évidence.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Plus de lignes que recommandé pour ce ruban – le texte sera très petit.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Lignes recommandées par largeur de ruban : 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (appareils plus grands uniquement). Jusqu'à 12 lignes sont toujours possibles, mais sur un ruban étroit le texte devient très petit et difficile à lire.", "Weitere Zeilen (freier Text)": "Lignes supplémentaires (texte libre)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Les lignes cochées avec du texte s'ajoutent sous les autres.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Les lignes cochées avec du texte s'ajoutent sous les autres – avec plusieurs appareils, sur chaque étiquette.", "Zeile 10": "Ligne 10", "Zeile 11": "Ligne 11", "Zeile 12": "Ligne 12", "– „Alle Optionen“ zeigt und ändert sie.": "– « Toutes les options » les affiche et les modifie.", "Auf Standard zurücksetzen": "Rétablir les valeurs par défaut", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Prérempli avec les options de la dernière impression. Ne vaut que pour cette impression.", "Eigener Text …": "Texte libre …", "1 Entität": "1 entité", "Invertiert (weiße Schrift auf schwarzem Grund)": "Inversé (texte blanc sur fond noir)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Rétablir tous les paramètres d'usine", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Les imprimantes et l'imprimante par défaut sont conservées, ainsi que l'historique et la file.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Vraiment rétablir tous les paramètres d'usine ? Imprimantes, historique et file sont conservés.", "Einstellungen auf Werkszustand zurückgesetzt.": "Paramètres d'usine rétablis."}, "es": {"Neue Geräte": "Dispositivos nuevos", "Gedruckt": "Impresos", "Suche": "Buscar", "Ausgeblendet": "Ocultos", "Eigenes Label": "Etiqueta propia", "Warteschlange": "Cola", "Einstellungen": "Ajustes", "Name": "Nombre", "Bereich": "Área", "Hersteller / Modell": "Fabricante / modelo", "Integration": "Integración", "Hinzugefügt": "Añadido", "Label drucken": "Imprimir etiqueta", "Erneut drucken": "Imprimir de nuevo", "Gerät": "Dispositivo", "Ausblenden": "Ocultar", "Einblenden": "Mostrar", "Jetzt drucken": "Imprimir ahora", "Abbrechen": "Cancelar", "Aufs Label:": "En la etiqueta:", "Entitäts-ID": "ID de entidad", "QR-Code": "Código QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Cambiar el nombre aquí renombra el dispositivo en Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Texto distinto solo para la etiqueta (vacío = como arriba):", "– kein Bereich –": "– sin área –", "nur Standardname – gegebenenfalls umbenennen": "solo nombre por defecto – renombrar si hace falta", "Keine neuen Geräte.": "No hay dispositivos nuevos.", "Noch keine gedruckten Geräte.": "Aún no hay dispositivos impresos.", "Keine ausgeblendeten Geräte.": "No hay dispositivos ocultos.", "Keine Treffer.": "Sin resultados.", "Suchbegriff eingeben.": "Introduce un término de búsqueda.", "Suchen": "Buscar", "10 weitere anzeigen": "Mostrar 10 más", "Status prüfen": "Comprobar estado", "Die Warteschlange ist leer.": "La cola está vacía.", "Warteschlange leeren": "Vaciar cola", "Nr.": "N.º", "Inhalt": "Contenido", "Status": "Estado", "Zeit": "Hora", "Erneut": "Reintentar", "Löschen": "Eliminar", "wartet": "en espera", "druckt": "imprimiendo", "fertig": "hecho", "Fehler": "error", "Schriftart": "Fuente", "Ausrichtung": "Orientación", "Standardmäßig aufs Label": "En la etiqueta por defecto", "Schneiden und Band": "Corte y cinta", "Allgemein": "General", "Automatisch abschneiden": "Cortar automáticamente", "Halbschnitt (Trägerband bleibt ganz)": "Medio corte (el soporte queda entero)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Impresión en cadena (ahorra cinta, la última etiqueta no se corta)", "Rand vorn und hinten (mm)": "Margen delante y detrás (mm)", "Kopien pro Druck": "Copias por impresión", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Margen trasero adicional para centrar (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "La impresora siempre deja algo de cinta en blanco delante (cabezal – cuchilla). Introduce el mismo valor aquí para centrar el contenido.", "Bei neuen Geräten nachfragen": "Preguntar por dispositivos nuevos", "In der Seitenleiste anzeigen": "Mostrar en la barra lateral", "So sieht das Label aus (12-mm-Band, Beispiel):": "Así se ve la etiqueta (cinta de 12 mm, ejemplo):", "Horizontal (Text entlang des Bands)": "Horizontal (texto a lo largo de la cinta)", "Vertikal (Text quer zum Band)": "Vertical (texto a lo ancho de la cinta)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Hasta tres líneas de texto libre, con código QR opcional (p. ej. una dirección web o un código wifi).", "Zeile 1": "Línea 1", "Zeile 2": "Línea 2", "Zeile 3": "Línea 3", "QR-Code dazu": "Añadir código QR", "QR-Inhalt": "Contenido QR", "Vorschau": "Vista previa", "Drucken": "Imprimir", "Zuletzt gedruckt": "Impresos recientemente", "Auswahl aufheben": "Quitar selección", "Alle auswählen": "Seleccionar todo", "Lade Einstellungen ...": "Cargando ajustes ...", "Gespeichert.": "Guardado.", "Prüfe Drucker ...": "Comprobando impresora ...", "Drucker": "Impresora", "Name oder Bereich, z. B. Küche": "Nombre o área, p. ej. cocina", "Bitte Text oder QR-Inhalt eingeben.": "Introduce texto o contenido QR.", "Mindestens ein Feld muss aktiv bleiben.": "Al menos un campo debe quedar activo.", "Bitte mindestens ein Feld auswählen.": "Selecciona al menos un campo.", "Erneut in die Warteschlange gestellt.": "Puesto de nuevo en la cola.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Oculto. Lo encuentras en «Ocultos».", "Wieder eingeblendet.": "Mostrado de nuevo.", "Alle offenen Aufträge aus der Warteschlange löschen?": "¿Eliminar todos los trabajos pendientes de la cola?", "Sprache": "Idioma", "Automatisch (Home Assistant)": "Automático (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Cambiar el nombre aquí lo renombra en Home Assistant; solo para la etiqueta, usa el diálogo de impresión o «Etiqueta propia».", "⟳ Status prüfen": "⟳ Comprobar estado", "Adresse im QR-Code": "Dirección en el código QR", "Interne Adresse von Home Assistant (Standard)": "Dirección interna de Home Assistant (por defecto)", "Eigene Adresse": "Dirección propia", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Rellenada con la dirección externa de Home Assistant.", "Erneut versuchen": "Reintentar", "Kabellabel": "Etiqueta de cable", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Bandera: texto en ambos extremos, el centro rodea el cable y los extremos se pegan. Envolver: texto repetido, la etiqueta se enrolla alrededor del cable.", "Text": "Texto", "Kabeldurchmesser (mm)": "Diámetro del cable (mm)", "Art": "Tipo", "Fahne": "Bandera", "Umwickeln": "Envolver", "Bitte Text fürs Kabellabel eingeben.": "Introduce texto para la etiqueta de cable.", "Maximale Labellänge (mm)": "Longitud máxima de etiqueta (mm)", "leer = ohne Begrenzung": "vacío = sin límite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Vacío = etiquetas como hasta ahora. Con un número, el contenido se reduce hasta que la etiqueta con márgenes no supere esa longitud.", "Senkrecht (Buchstaben untereinander)": "Apilado (letras una debajo de otra)", "Alle Optionen ▾": "Todas las opciones ▾", "Optionen ausblenden ▴": "Ocultar opciones ▴", "Aufs Label": "En la etiqueta", "Schrift und Ausrichtung": "Fuente y orientación", "Mit diesen Optionen drucken": "Imprimir con estas opciones", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Rellenado con los ajustes. Solo para esta impresión.", "Speichern": "Guardar", "Ungespeicherte Änderungen": "Cambios sin guardar", "Änderungen wurden übernommen.": "Los cambios se han aplicado.", "Ungespeicherte Änderungen verwerfen?": "¿Descartar los cambios sin guardar?", "Standard wie früher (keine eigene Schrift gewählt)": "Predeterminada como antes (sin fuente elegida)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Los cambios aún no se han guardado – pulsa «Guardar».", "Gedruckt am": "Impreso el", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Campo vacío = se imprime como aparece en gris.", "Neue Geräte sofort automatisch drucken": "Imprimir automáticamente los dispositivos nuevos", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Atención: se imprimirá una etiqueta al instante y sin preguntar para cada dispositivo nuevo. Actívalo solo si lo tienes claro; si no, gasta mucha cinta.", "Drucker an diesem Browser (USB)": "Impresora en este navegador (USB)", "Über diesen Browser per USB drucken": "Imprimir por USB desde este navegador", "Drucker auswählen …": "Elegir impresora …", "Noch kein Drucker freigegeben.": "Aún no hay ninguna impresora permitida.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Solo para este navegador. Solo se imprime mientras la página de P-Toucher esté abierta. Las automatizaciones y la impresión automática de dispositivos nuevos siguen usando la impresora de Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "«Editor Lite» debe estar desactivado en la P-Touch. En Windows, el controlador de impresora de Brother puede bloquear la impresora.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Este navegador no puede imprimir por USB (solo Chrome o Edge, por HTTPS).", "Kein Drucker ausgewählt.": "No se eligió ninguna impresora.", "Drucker in Home Assistant": "Impresora en Home Assistant", "Geräteseite öffnen": "Abrir página del dispositivo", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "Ahí están los botones, interruptores y sensores de la impresora, p. ej. estado, ancho de cinta y cola.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "En la configuración se eligió «USB en el navegador web»: P-Toucher imprime siempre a través de un navegador con esta página abierta, también los trabajos de automatizaciones.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Aún no hay ninguna impresora permitida para la impresora del navegador – Ajustes → «Elegir impresora …», o elígela en la primera impresión.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "Imprimir desde el navegador solo funciona por HTTPS – esta página está abierta por http://.", "Geräte suchen": "Buscar dispositivos", "Schmal (Standard)": "Estrecha (predeterminada)", "DejaVu Sans (breit)": "DejaVu Sans (ancha)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "No se encontró el dispositivo de la notificación.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Usa ▲ ▼ para fijar el orden de las líneas. El código QR va siempre al final.", "Nach oben": "Subir", "Nach unten": "Bajar", "Standarddrucker": "Impresora predeterminada", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "«Imprimir ahora», las notificaciones, la impresión automática y las automatizaciones sin impresora indicada usan la impresora predeterminada. Se puede elegir otra en el diálogo de impresión, en «Todas las opciones».", "Drucker am Browser nicht eingesteckt.": "La impresora del navegador no está conectada.", "Drucker neu auswählen …": "Elegir otra impresora …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "O corte completo o medio corte, solo uno de los dos. La impresión en cadena funciona con ambos.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Preguntar en el móvil, con un botón «Imprimir», en:", "Kein Handy mit der Home-Assistant-App gefunden.": "No se encontró ningún móvil con la app de Home Assistant.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Sin selección, la pregunta solo aparece en las notificaciones de Home Assistant, sin botón pero con un enlace al diálogo de impresión.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "O preguntar o imprimir al momento, solo una de las dos.", "Label-Inhalt": "Contenido de la etiqueta", "Aussehen": "Aspecto", "Schnitt": "Corte", "Band und Ränder": "Cinta y márgenes", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Dispositivo, entidad, área, fabricante o modelo – p. ej. cocina", "Gerätename": "Nombre del dispositivo", "Entitäten": "Entidades", "Aufräumen": "Limpieza", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Qué desaparece solo de las listas y cuándo. 0 = nunca.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "Los dispositivos nuevos pasan a «Ocultos» tras … horas", "Ausgeblendete werden nach … Tagen gelöscht": "Los ocultos se eliminan tras … días", "Gedruckte werden nach … Tagen gelöscht": "Los impresos se eliminan tras … días", "Offene Druckaufträge werden nach … Tagen gelöscht": "Los trabajos pendientes se eliminan tras … días", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Solo se limpian las listas de P-Toucher; los dispositivos siguen en Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Por cada dispositivo nuevo en Home Assistant, P-Toucher pregunta si imprimir una etiqueta: en los móviles elegidos con un botón «Imprimir», si no, en las notificaciones.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Cada dispositivo nuevo imprime al momento una etiqueta en la impresora predeterminada, sin preguntar.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "La impresora corta la cinta por completo tras cada etiqueta.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Solo se corta la etiqueta, el soporte queda entero: las etiquetas siguen unidas en tira y se despegan fácilmente.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Sin avance ni corte tras la última etiqueta. Ahorra cinta, pero la última etiqueta sale con la siguiente impresión.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Margen en blanco antes y después del contenido.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Margen extra al final para centrar el contenido: la impresora siempre deja algo de cinta en blanco delante.", "Höchstlänge des Labels. Ist der Inhalt länger, wird er verkleinert. Leer = keine Begrenzung.": "Longitud máxima. El contenido más largo se reduce. Vacío = sin límite.", "Wie oft jedes Label gedruckt wird.": "Cuántas veces se imprime cada etiqueta.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Qué dirección va en el código QR. Abre la página del dispositivo en Home Assistant.", "Richtung des Textes auf dem Band.": "Dirección del texto en la cinta.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "«Imprimir ahora», las notificaciones y las automatizaciones sin impresora van a esta impresora.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Idioma de la página de P-Toucher, las notificaciones y la configuración.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Muestra P-Toucher en la barra lateral de Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "Los dispositivos nuevos sin atender pasan a «Ocultos» tras este tiempo. 0 = nunca.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Las entradas ocultas se eliminan de la lista tras este tiempo. 0 = nunca.", "Gedruckte Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Las entradas impresas se eliminan de la lista tras este tiempo. 0 = nunca.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "Los trabajos que nunca se imprimieron desaparecen de la cola tras este tiempo. 0 = nunca.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Imprime a través de una P-Touch conectada por USB a este ordenador. Solo Chrome o Edge por HTTPS.", "Drucker am Webbrowser – noch nicht geprüft": "Impresora en el navegador – aún sin comprobar", "Wie in den Einstellungen": "Como en la configuración", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Las etiquetas seleccionadas salen como una sola tira en una pasada; así se ahorra cinta.", "QR-Code (optional)": "Código QR (opcional)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "p. ej. puerto de destino, panel de parcheo o dirección web – vacío = sin código QR", "Aus der Liste entfernen": "Quitar de la lista", "Eigene Schrift hinzufügen (TTF oder OTF)": "Añadir fuente propia (TTF u OTF)", " · eigene Schrift": " · fuente propia", "Arimo (wie Arial)": "Arimo (como Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (solo mayúsculas)", "Comic Neue (wie Comic Sans)": "Comic Neue (como Comic Sans)", "Caveat (Handschrift)": "Caveat (manuscrita)", "Courier Prime (Schreibmaschine)": "Courier Prime (máquina de escribir)", "DejaVu Sans schmal": "DejaVu Sans estrecha", "Rahmen": "Marco", "Ohne Rahmen": "Sin marco", "Dünne Linie": "Línea fina", "Dicke Linie": "Línea gruesa", "Doppelte Linie": "Línea doble", "Abgerundete Ecken": "Esquinas redondeadas", "Gestrichelt": "Discontinua", "Gepunktet": "Punteada", "Nur Eckwinkel": "Solo esquinas", "Druckoptionen": "Opciones de impresión", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Se aplica a «Etiqueta libre» y «Etiqueta de cable». Rellenado con los ajustes.", "Verlauf": "Historial", "Eigene Labels bleiben hier, bis du sie löschst.": "Las etiquetas libres se quedan aquí hasta que las borres.", "Übernehmen": "Usar", "Aus dem Verlauf löschen?": "¿Borrar del historial?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Marco alrededor de la etiqueta. Valor por defecto; se puede cambiar para una impresión en las opciones.", "Druckerfunktionen": "Funciones de la impresora", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Alta resolución (360 ppp a lo largo de la cinta, más lento)", "Spiegelschrift (z. B. für Band hinter Glas)": "Impresión en espejo (p. ej. cinta detrás de un cristal)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Lo que una impresora no puede hacer aparece en gris y no se usa con ella.", "Kann dieser Drucker nicht": "Esta impresora no puede", "Kann keiner deiner Drucker": "Ninguna de tus impresoras puede", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "La impresora imprime el doble de fino a lo largo de la cinta (360 en lugar de 180 ppp). Texto y código QR más nítidos, la impresión tarda algo más.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Imprime todo en espejo: para cinta transparente pegada por dentro de un cristal.", "Schnittstellen": "Interfaces", "Druckaufträge über MQTT annehmen": "Aceptar trabajos de impresión por MQTT", "MQTT-Thema": "Tema MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Usa el broker MQTT de Home Assistant. Otros programas (p. ej. Node-RED, ioBroker, openHAB o un script) envían a:", "Rückmeldung zu jedem Auftrag kommt auf": "La respuesta de cada trabajo llega en", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Con \"ref\" en el trabajo se asocia la respuesta; con \"options\" se ajustan opciones de impresión (p. ej. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Otros programas pueden imprimir etiquetas por MQTT. Requiere la integración MQTT en Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefijo de todos los temas MQTT de P-Toucher, por defecto «ptoucher».", "Zeile 4": "Línea 4", "Zeile 5": "Línea 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "A partir de cuatro líneas, el texto es muy pequeño en cinta de 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Texto libre, con código QR opcional (p. ej. una dirección web o un código Wi-Fi).", "Passt nicht aufs eingelegte Band": "No cabe en la cinta cargada", "Passt nicht mehr aufs eingelegte Band": "Ya no cabe en la cinta cargada", "Zeile 6": "Línea 6", "Zeile 7": "Línea 7", "Zeile 8": "Línea 8", "Zeile 9": "Línea 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Cuántas líneas caben depende del ancho de la cinta (cada línea necesita unos 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Los anchos tachados no los admite esta impresora. Lo que no cabe en la cinta cargada aparece en gris. A partir de cuatro líneas, el texto queda muy pequeño en cinta de 12 mm.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Cinta aún no detectada («Comprobar estado») – mientras tanto, 12 mm: hasta 5 líneas.", "Empfohlene Zeilen:": "Líneas recomendadas:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Recomendación por ancho de cinta. Se pueden poner más líneas, pero el texto queda muy pequeño y difícil de leer. Los anchos en gris no los admite esta impresora; la cinta cargada aparece resaltada.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Más líneas de las recomendadas para esta cinta: el texto será muy pequeño.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Líneas recomendadas por ancho de cinta: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (solo equipos más grandes). Siempre caben hasta 12 líneas, pero en cinta estrecha el texto queda muy pequeño y difícil de leer.", "Weitere Zeilen (freier Text)": "Más líneas (texto libre)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Las líneas marcadas con texto van debajo de las demás.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Las líneas marcadas con texto van debajo de las demás; con varios dispositivos, en cada etiqueta.", "Zeile 10": "Línea 10", "Zeile 11": "Línea 11", "Zeile 12": "Línea 12", "– „Alle Optionen“ zeigt und ändert sie.": "– «Todas las opciones» las muestra y cambia.", "Auf Standard zurücksetzen": "Restablecer valores predeterminados", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Rellenado con las opciones de la última impresión. Solo para esta impresión.", "Eigener Text …": "Texto propio …", "1 Entität": "1 entidad", "Invertiert (weiße Schrift auf schwarzem Grund)": "Invertido (texto blanco sobre fondo negro)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Restablecer todos los ajustes de fábrica", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Se conservan las impresoras y la predeterminada, así como el historial y la cola.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "¿Restablecer de verdad todos los ajustes de fábrica? Se conservan impresoras, historial y cola.", "Einstellungen auf Werkszustand zurückgesetzt.": "Ajustes de fábrica restablecidos."}, "it": {"Neue Geräte": "Nuovi dispositivi", "Gedruckt": "Stampati", "Suche": "Cerca", "Ausgeblendet": "Nascosti", "Eigenes Label": "Etichetta libera", "Warteschlange": "Coda", "Einstellungen": "Impostazioni", "Name": "Nome", "Bereich": "Area", "Hersteller / Modell": "Produttore / modello", "Integration": "Integrazione", "Hinzugefügt": "Aggiunto", "Label drucken": "Stampa etichetta", "Erneut drucken": "Ristampa", "Gerät": "Dispositivo", "Ausblenden": "Nascondi", "Einblenden": "Mostra", "Jetzt drucken": "Stampa ora", "Abbrechen": "Annulla", "Aufs Label:": "Sull'etichetta:", "Entitäts-ID": "ID entità", "QR-Code": "Codice QR", "Eine Namensänderung hier benennt das Gerät in Home Assistant um.": "Modificare il nome qui rinomina il dispositivo in Home Assistant.", "Abweichender Text nur fürs Label (leer = wie oben):": "Testo diverso solo per l'etichetta (vuoto = come sopra):", "– kein Bereich –": "– nessuna area –", "nur Standardname – gegebenenfalls umbenennen": "solo nome predefinito – rinomina se serve", "Keine neuen Geräte.": "Nessun nuovo dispositivo.", "Noch keine gedruckten Geräte.": "Ancora nessun dispositivo stampato.", "Keine ausgeblendeten Geräte.": "Nessun dispositivo nascosto.", "Keine Treffer.": "Nessun risultato.", "Suchbegriff eingeben.": "Inserisci un termine di ricerca.", "Suchen": "Cerca", "10 weitere anzeigen": "Mostra altri 10", "Status prüfen": "Verifica stato", "Die Warteschlange ist leer.": "La coda è vuota.", "Warteschlange leeren": "Svuota coda", "Nr.": "N.", "Inhalt": "Contenuto", "Status": "Stato", "Zeit": "Ora", "Erneut": "Riprova", "Löschen": "Elimina", "wartet": "in attesa", "druckt": "in stampa", "fertig": "fatto", "Fehler": "errore", "Schriftart": "Carattere", "Ausrichtung": "Orientamento", "Standardmäßig aufs Label": "Sull'etichetta per impostazione predefinita", "Schneiden und Band": "Taglio e nastro", "Allgemein": "Generale", "Automatisch abschneiden": "Taglia automaticamente", "Halbschnitt (Trägerband bleibt ganz)": "Mezzo taglio (supporto intatto)", "Kettendruck (Band sparen, letztes Label nicht abschneiden)": "Stampa a catena (risparmia nastro, ultima etichetta non tagliata)", "Rand vorn und hinten (mm)": "Margine davanti e dietro (mm)", "Kopien pro Druck": "Copie per stampa", "Zusätzlicher Rand hinten zum Zentrieren (mm)": "Margine posteriore aggiuntivo per centrare (mm)", "Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.": "La stampante lascia sempre un po' di nastro vuoto davanti (testina – lama). Inserisci qui lo stesso valore per centrare il contenuto.", "Bei neuen Geräten nachfragen": "Chiedi per nuovi dispositivi", "In der Seitenleiste anzeigen": "Mostra nella barra laterale", "So sieht das Label aus (12-mm-Band, Beispiel):": "Ecco come appare l'etichetta (nastro da 12 mm, esempio):", "Horizontal (Text entlang des Bands)": "Orizzontale (testo lungo il nastro)", "Vertikal (Text quer zum Band)": "Verticale (testo di traverso al nastro)", "Bis zu drei Zeilen freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Fino a tre righe di testo libero, con codice QR opzionale (ad es. un indirizzo web o un codice Wi-Fi).", "Zeile 1": "Riga 1", "Zeile 2": "Riga 2", "Zeile 3": "Riga 3", "QR-Code dazu": "Aggiungi codice QR", "QR-Inhalt": "Contenuto QR", "Vorschau": "Anteprima", "Drucken": "Stampa", "Zuletzt gedruckt": "Stampati di recente", "Auswahl aufheben": "Annulla selezione", "Alle auswählen": "Seleziona tutto", "Lade Einstellungen ...": "Caricamento impostazioni ...", "Gespeichert.": "Salvato.", "Prüfe Drucker ...": "Verifica stampante ...", "Drucker": "Stampante", "Name oder Bereich, z. B. Küche": "Nome o area, ad es. cucina", "Bitte Text oder QR-Inhalt eingeben.": "Inserisci testo o contenuto QR.", "Mindestens ein Feld muss aktiv bleiben.": "Almeno un campo deve restare attivo.", "Bitte mindestens ein Feld auswählen.": "Seleziona almeno un campo.", "Erneut in die Warteschlange gestellt.": "Rimesso in coda.", "Ausgeblendet. Zu finden unter „Ausgeblendet“.": "Nascosto. Lo trovi in «Nascosti».", "Wieder eingeblendet.": "Mostrato di nuovo.", "Alle offenen Aufträge aus der Warteschlange löschen?": "Eliminare tutti i lavori in attesa dalla coda?", "Sprache": "Lingua", "Automatisch (Home Assistant)": "Automatico (Home Assistant)", "Name hier ändern = Umbenennung in Home Assistant; nur fürs Label ändern geht im Druckdialog oder unter „Eigenes Label“.": "Modificare il nome qui lo rinomina in Home Assistant; solo per l'etichetta, usa la finestra di stampa o «Etichetta libera».", "⟳ Status prüfen": "⟳ Verifica stato", "Adresse im QR-Code": "Indirizzo nel codice QR", "Interne Adresse von Home Assistant (Standard)": "Indirizzo interno di Home Assistant (predefinito)", "Eigene Adresse": "Indirizzo personalizzato", "Vorgefüllt mit der externen Adresse von Home Assistant.": "Precompilato con l'indirizzo esterno di Home Assistant.", "Erneut versuchen": "Riprova", "Kabellabel": "Etichetta per cavi", "Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.": "Bandiera: testo alle due estremità, il centro avvolge il cavo e le estremità si incollano. Avvolgente: testo ripetuto, l'etichetta si avvolge intorno al cavo.", "Text": "Testo", "Kabeldurchmesser (mm)": "Diametro del cavo (mm)", "Art": "Tipo", "Fahne": "Bandiera", "Umwickeln": "Avvolgente", "Bitte Text fürs Kabellabel eingeben.": "Inserisci il testo per l'etichetta del cavo.", "Maximale Labellänge (mm)": "Lunghezza massima etichetta (mm)", "leer = ohne Begrenzung": "vuoto = nessun limite", "Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.": "Vuoto = etichette come prima. Con un numero, il contenuto viene ridotto finché l'etichetta, margini inclusi, non supera quella lunghezza.", "Senkrecht (Buchstaben untereinander)": "Impilato (lettere una sotto l'altra)", "Alle Optionen ▾": "Tutte le opzioni ▾", "Optionen ausblenden ▴": "Nascondi opzioni ▴", "Aufs Label": "Sull'etichetta", "Schrift und Ausrichtung": "Carattere e orientamento", "Mit diesen Optionen drucken": "Stampa con queste opzioni", "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck.": "Precompilato con le impostazioni. Vale solo per questa stampa.", "Speichern": "Salva", "Ungespeicherte Änderungen": "Modifiche non salvate", "Änderungen wurden übernommen.": "Le modifiche sono state applicate.", "Ungespeicherte Änderungen verwerfen?": "Scartare le modifiche non salvate?", "Standard wie früher (keine eigene Schrift gewählt)": "Predefinito come prima (nessun carattere scelto)", "Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.": "Le modifiche non sono ancora salvate – premi «Salva».", "Gedruckt am": "Stampato il", "Textfeld leer = wird so gedruckt, wie es grau darin steht.": "Campo vuoto = stampato come mostrato in grigio.", "Neue Geräte sofort automatisch drucken": "Stampa subito automaticamente i nuovi dispositivi", "Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.": "Attenzione: verrà stampata subito e senza chiedere un'etichetta per ogni nuovo dispositivo. Attivala solo se ne sei consapevole, altrimenti consuma molto nastro.", "Drucker an diesem Browser (USB)": "Stampante su questo browser (USB)", "Über diesen Browser per USB drucken": "Stampa via USB da questo browser", "Drucker auswählen …": "Scegli stampante …", "Noch kein Drucker freigegeben.": "Nessuna stampante ancora autorizzata.", "Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.": "Vale solo per questo browser. Si stampa solo finché la pagina P-Toucher è aperta. Le automazioni e la stampa automatica dei nuovi dispositivi continuano a usare la stampante di Home Assistant.", "Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.": "Sulla P-Touch «Editor Lite» deve essere spento. Su Windows il driver della stampante Brother può occupare la stampante.", "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).": "Questo browser non può stampare via USB (solo Chrome o Edge, tramite HTTPS).", "Kein Drucker ausgewählt.": "Nessuna stampante scelta.", "Drucker in Home Assistant": "Stampante in Home Assistant", "Geräteseite öffnen": "Apri pagina del dispositivo", "Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.": "Lì ci sono pulsanti, interruttori e sensori della stampante, ad es. stato, larghezza del nastro e coda.", "Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.": "Durante la configurazione è stato scelto «USB sul browser web»: P-Toucher stampa sempre tramite un browser con questa pagina aperta, anche i lavori delle automazioni.", "Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.": "Nessuna stampante è ancora autorizzata per la stampante del browser – Impostazioni → «Scegli stampante …», oppure sceglila alla prima stampa.", "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.": "La stampa dal browser funziona solo via HTTPS – questa pagina è aperta via http://.", "Geräte suchen": "Cerca dispositivi", "Schmal (Standard)": "Stretto (predefinito)", "DejaVu Sans (breit)": "DejaVu Sans (largo)", "Das Gerät aus der Benachrichtigung wurde nicht gefunden.": "Il dispositivo della notifica non è stato trovato.", "Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.": "Usa ▲ ▼ per stabilire l'ordine delle righe. Il codice QR è sempre alla fine.", "Nach oben": "Su", "Nach unten": "Giù", "Standarddrucker": "Stampante predefinita", "„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.": "«Stampa ora», le notifiche, la stampa automatica e le automazioni senza stampante indicata usano la stampante predefinita. Un'altra si può scegliere nella finestra di stampa in «Tutte le opzioni».", "Drucker am Browser nicht eingesteckt.": "Stampante del browser non collegata.", "Drucker neu auswählen …": "Scegli un'altra stampante …", "Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.": "O taglio completo o mezzo taglio: solo uno dei due. La stampa a catena funziona con entrambi.", "Nachfrage aufs Handy mit Knopf „Drucken“ an:": "Chiedi sul telefono, con un pulsante «Stampa», su:", "Kein Handy mit der Home-Assistant-App gefunden.": "Nessun telefono con l'app Home Assistant trovato.", "Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.": "Senza selezione, la domanda compare solo nelle notifiche di Home Assistant, senza pulsante ma con un link alla finestra di stampa.", "Entweder nachfragen oder sofort drucken – nur eins von beiden.": "O chiedere o stampare subito: solo una delle due.", "Label-Inhalt": "Contenuto dell'etichetta", "Aussehen": "Aspetto", "Schnitt": "Taglio", "Band und Ränder": "Nastro e margini", "Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche": "Dispositivo, entità, area, produttore o modello – ad es. cucina", "Gerätename": "Nome dispositivo", "Entitäten": "Entità", "Aufräumen": "Pulizia", "Was wann von selbst aus den Listen verschwindet. 0 = nie.": "Cosa sparisce da solo dagli elenchi e quando. 0 = mai.", "Neue Geräte wandern nach … Stunden nach „Ausgeblendet“": "I nuovi dispositivi passano a «Nascosti» dopo … ore", "Ausgeblendete werden nach … Tagen gelöscht": "I nascosti vengono eliminati dopo … giorni", "Gedruckte werden nach … Tagen gelöscht": "Gli stampati vengono eliminati dopo … giorni", "Offene Druckaufträge werden nach … Tagen gelöscht": "I lavori in sospeso vengono eliminati dopo … giorni", "Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.": "Vengono puliti solo gli elenchi di P-Toucher, i dispositivi restano in Home Assistant.", "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.": "Per ogni nuovo dispositivo in Home Assistant, P-Toucher chiede se stampare un'etichetta – sui telefoni scelti con un pulsante «Stampa», altrimenti nelle notifiche.", "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.": "Ogni nuovo dispositivo stampa subito un'etichetta sulla stampante predefinita, senza chiedere.", "Nach jedem Label schneidet der Drucker das Band komplett ab.": "La stampante taglia completamente il nastro dopo ogni etichetta.", "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.": "Viene tagliata solo l'etichetta, il supporto resta intero – le etichette restano unite in striscia e si staccano facilmente.", "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.": "Nessun avanzamento né taglio dopo l'ultima etichetta. Risparmia nastro, ma l'ultima etichetta esce solo con la stampa successiva.", "Leerer Rand vor und hinter dem Inhalt des Labels.": "Margine vuoto prima e dopo il contenuto dell'etichetta.", "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.": "Margine extra alla fine per centrare il contenuto – la stampante lascia sempre un po' di nastro vuoto davanti.", "Höchstlänge des Labels. Ist der Inhalt länger, wird er verkleinert. Leer = keine Begrenzung.": "Lunghezza massima. Il contenuto più lungo viene ridotto. Vuoto = nessun limite.", "Wie oft jedes Label gedruckt wird.": "Quante volte viene stampata ogni etichetta.", "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.": "Quale indirizzo va nel codice QR. Apre la pagina del dispositivo in Home Assistant.", "Richtung des Textes auf dem Band.": "Direzione del testo sul nastro.", "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.": "«Stampa ora», le notifiche e le automazioni senza stampante indicata vanno su questa stampante.", "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.": "Lingua della pagina P-Toucher, delle notifiche e della configurazione.", "Zeigt P-Toucher in der Seitenleiste von Home Assistant.": "Mostra P-Toucher nella barra laterale di Home Assistant.", "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.": "I nuovi dispositivi non gestiti passano a «Nascosti» dopo questo tempo. 0 = mai.", "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Le voci nascoste vengono eliminate dall'elenco dopo questo tempo. 0 = mai.", "Gedruckte Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.": "Le voci stampate vengono eliminate dall'elenco dopo questo tempo. 0 = mai.", "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.": "I lavori mai stampati spariscono dalla coda dopo questo tempo. 0 = mai.", "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.": "Stampa tramite una P-Touch collegata via USB a questo computer. Solo Chrome o Edge via HTTPS.", "Drucker am Webbrowser – noch nicht geprüft": "Stampante sul browser – non ancora verificata", "Wie in den Einstellungen": "Come nelle impostazioni", "Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.": "Le etichette selezionate escono come un'unica striscia in un solo passaggio – si risparmia nastro.", "QR-Code (optional)": "Codice QR (facoltativo)", "z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code": "ad es. porta di destinazione, patch panel o indirizzo web – vuoto = nessun codice QR", "Aus der Liste entfernen": "Rimuovi dall'elenco", "Eigene Schrift hinzufügen (TTF oder OTF)": "Aggiungi un tuo font (TTF o OTF)", " · eigene Schrift": " · tuo font", "Arimo (wie Arial)": "Arimo (come Arial)", "Bebas Neue (nur Großbuchstaben)": "Bebas Neue (solo maiuscole)", "Comic Neue (wie Comic Sans)": "Comic Neue (come Comic Sans)", "Caveat (Handschrift)": "Caveat (scrittura a mano)", "Courier Prime (Schreibmaschine)": "Courier Prime (macchina da scrivere)", "DejaVu Sans schmal": "DejaVu Sans stretto", "Rahmen": "Cornice", "Ohne Rahmen": "Senza cornice", "Dünne Linie": "Linea sottile", "Dicke Linie": "Linea spessa", "Doppelte Linie": "Linea doppia", "Abgerundete Ecken": "Angoli arrotondati", "Gestrichelt": "Tratteggiata", "Gepunktet": "Punteggiata", "Nur Eckwinkel": "Solo angoli", "Druckoptionen": "Opzioni di stampa", "Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen.": "Vale per «Etichetta libera» ed «Etichetta per cavo». Precompilato con le impostazioni.", "Verlauf": "Cronologia", "Eigene Labels bleiben hier, bis du sie löschst.": "Le etichette libere restano qui finché non le elimini.", "Übernehmen": "Usa", "Aus dem Verlauf löschen?": "Eliminare dalla cronologia?", "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.": "Cornice attorno all'etichetta. Valore predefinito; modificabile per una singola stampa nelle opzioni.", "Druckerfunktionen": "Funzioni della stampante", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)": "Alta risoluzione (360 dpi lungo il nastro, più lenta)", "Spiegelschrift (z. B. für Band hinter Glas)": "Stampa speculare (ad es. nastro dietro un vetro)", "Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.": "Ciò che una stampante non sa fare è in grigio e non viene usato con essa.", "Kann dieser Drucker nicht": "Questa stampante non può", "Kann keiner deiner Drucker": "Nessuna delle tue stampanti può", "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.": "La stampante stampa lungo il nastro con il doppio della finezza (360 invece di 180 dpi). Testo e codice QR più nitidi, la stampa richiede un po' di più.", "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.": "Stampa tutto a specchio – per nastro trasparente incollato all'interno di un vetro.", "Schnittstellen": "Interfacce", "Druckaufträge über MQTT annehmen": "Accetta stampe tramite MQTT", "MQTT-Thema": "Topic MQTT", "Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:": "Usa il broker MQTT di Home Assistant. Altri programmi (ad es. Node-RED, ioBroker, openHAB o uno script) inviano a:", "Rückmeldung zu jedem Auftrag kommt auf": "Il riscontro di ogni stampa arriva su", "(queued, printed, error). Mit \"ref\" im Auftrag lässt sich die Rückmeldung zuordnen, mit \"options\" lassen sich Druckoptionen setzen (z. B. {\"frame\": \"round\"}).": "(queued, printed, error). Con \"ref\" nella stampa si abbina il riscontro, con \"options\" si impostano le opzioni di stampa (ad es. {\"frame\": \"round\"}).", "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.": "Altri programmi possono stampare etichette via MQTT. Richiede l'integrazione MQTT in Home Assistant.", "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“.": "Prefisso di tutti i topic MQTT di P-Toucher, predefinito «ptoucher».", "Zeile 4": "Riga 4", "Zeile 5": "Riga 5", "Ab vier Zeilen wird die Schrift auf 12-mm-Band sehr klein.": "Da quattro righe in su, il testo diventa molto piccolo sul nastro da 12 mm.", "Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).": "Testo libero, con codice QR opzionale (ad es. un indirizzo web o un codice Wi-Fi).", "Passt nicht aufs eingelegte Band": "Non entra nel nastro inserito", "Passt nicht mehr aufs eingelegte Band": "Non c'è più spazio sul nastro inserito", "Zeile 6": "Riga 6", "Zeile 7": "Riga 7", "Zeile 8": "Riga 8", "Zeile 9": "Riga 9", "Wie viele Zeilen passen, hängt von der Bandbreite ab (jede Zeile braucht etwa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Durchgestrichene Bandbreiten kann dieser Drucker nicht. Was nicht aufs eingelegte Band passt, ist ausgegraut. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein.": "Quante righe entrano dipende dalla larghezza del nastro (ogni riga richiede circa 2 mm): 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 5, 18 mm 8, 24 mm 9. Le larghezze barrate non sono supportate da questa stampante. Ciò che non entra nel nastro inserito è in grigio. Da quattro righe in su, sul nastro da 12 mm il testo diventa molto piccolo.", "Band noch nicht erkannt („Status prüfen“) – bis dahin gilt 12 mm: bis 5 Zeilen.": "Nastro non ancora rilevato («Verifica stato») – nel frattempo vale 12 mm: fino a 5 righe.", "Empfohlene Zeilen:": "Righe consigliate:", "Empfehlung je Bandbreite. Mehr Zeilen gehen auch, die Schrift wird dann aber sehr klein und schwer lesbar. Ausgegraute Bandbreiten kann dieser Drucker nicht, das eingelegte Band ist hervorgehoben.": "Consiglio per larghezza del nastro. Si possono usare più righe, ma il testo diventa molto piccolo e difficile da leggere. Le larghezze in grigio non sono supportate da questa stampante; il nastro inserito è evidenziato.", "Mehr Zeilen als für dieses Band empfohlen – die Schrift wird sehr klein.": "Più righe di quelle consigliate per questo nastro – il testo sarà molto piccolo.", "Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.": "Righe consigliate per larghezza del nastro: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (solo dispositivi più grandi). Fino a 12 righe sono sempre possibili, ma su nastro stretto il testo diventa molto piccolo e difficile da leggere.", "Weitere Zeilen (freier Text)": "Altre righe (testo libero)", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen.": "Le righe spuntate con testo vanno sotto le altre.", "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label.": "Le righe spuntate con testo vanno sotto le altre – con più dispositivi, su ogni etichetta.", "Zeile 10": "Riga 10", "Zeile 11": "Riga 11", "Zeile 12": "Riga 12", "– „Alle Optionen“ zeigt und ändert sie.": "– «Tutte le opzioni» le mostra e le modifica.", "Auf Standard zurücksetzen": "Ripristina i predefiniti", "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck.": "Precompilato con le opzioni dell'ultima stampa. Vale solo per questa stampa.", "Eigener Text …": "Testo libero …", "1 Entität": "1 entità", "Invertiert (weiße Schrift auf schwarzem Grund)": "Invertito (testo bianco su sfondo nero)", "Alle Einstellungen auf Werkszustand zurücksetzen": "Ripristina tutte le impostazioni di fabbrica", "Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.": "Stampanti e stampante predefinita restano, così come cronologia e coda.", "Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten.": "Ripristinare davvero tutte le impostazioni di fabbrica? Stampanti, cronologia e coda restano.", "Einstellungen auf Werkszustand zurückgesetzt.": "Impostazioni di fabbrica ripristinate."}};
const TR_SUB = {"en": [[" (Standard):", " (default):"], ["Drucker nicht erreichbar", "Printer not reachable"], ["Drucker am Webbrowser – noch nicht geprüft", "Printer on the web browser – not checked yet"], ["noch nicht geprueft", "not checked yet"], ["zuletzt erfolgreich gedruckt", "last print successful"], ["keine gueltige Statusmeldung vom Drucker", "no valid status from the printer"], ["keine gueltige Statusmeldung", "no valid status"], ["keine Fertigmeldung vom Drucker", "no completion message from the printer"], ["Druckfehler", "print error"], ["Verbindung getrennt", "connection lost"], ["erreichbar, ", "reachable, "], [" mm Band", " mm tape"], ["Modellcode", "model code"]], "fr": [[" (Standard):", " (par défaut) :"], ["Drucker nicht erreichbar", "Imprimante injoignable"], ["Drucker am Webbrowser – noch nicht geprüft", "Imprimante sur le navigateur web – pas encore vérifiée"], ["noch nicht geprueft", "pas encore vérifiée"], ["zuletzt erfolgreich gedruckt", "dernière impression réussie"], ["keine gueltige Statusmeldung vom Drucker", "aucun état valide de l'imprimante"], ["keine gueltige Statusmeldung", "aucun état valide"], ["keine Fertigmeldung vom Drucker", "pas de confirmation de fin de l'imprimante"], ["Druckfehler", "erreur d'impression"], ["Verbindung getrennt", "connexion perdue"], ["erreichbar, ", "joignable, "], [" mm Band", " mm de ruban"], ["Modellcode", "code modèle"]], "es": [[" (Standard):", " (predeterminada):"], ["Drucker nicht erreichbar", "Impresora no disponible"], ["Drucker am Webbrowser – noch nicht geprüft", "Impresora en el navegador – aún no comprobada"], ["noch nicht geprueft", "aún no comprobada"], ["zuletzt erfolgreich gedruckt", "última impresión correcta"], ["keine gueltige Statusmeldung vom Drucker", "ningún estado válido de la impresora"], ["keine gueltige Statusmeldung", "ningún estado válido"], ["keine Fertigmeldung vom Drucker", "sin aviso de fin de la impresora"], ["Druckfehler", "error de impresión"], ["Verbindung getrennt", "conexión perdida"], ["erreichbar, ", "disponible, "], [" mm Band", " mm de cinta"], ["Modellcode", "código de modelo"]], "it": [[" (Standard):", " (predefinita):"], ["Drucker nicht erreichbar", "Stampante non raggiungibile"], ["Drucker am Webbrowser – noch nicht geprüft", "Stampante sul browser – non ancora verificata"], ["noch nicht geprueft", "non ancora verificata"], ["zuletzt erfolgreich gedruckt", "ultima stampa riuscita"], ["keine gueltige Statusmeldung vom Drucker", "nessuno stato valido dalla stampante"], ["keine gueltige Statusmeldung", "nessuno stato valido"], ["keine Fertigmeldung vom Drucker", "nessuna conferma di fine dalla stampante"], ["Druckfehler", "errore di stampa"], ["Verbindung getrennt", "connessione persa"], ["erreichbar, ", "raggiungibile, "], [" mm Band", " mm di nastro"], ["Modellcode", "codice modello"]]};
const TR_RE = {"en": [["^Labels \\((\\d+) offen\\)$", "Labels ($1 open)"], ["^Freigegeben: ", "Allowed: "], ["^Drucker freigegeben: ", "Printer allowed: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Browser printer not reachable – job $1 was not printed. Plug in the USB cable, switch the printer on and press “Retry” in the queue."], ["^Neue Geräte \\((\\d+)\\)$", "New devices ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Printed ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Hidden ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Queue ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Print selected ($1)"], ["^(\\d+) von (\\d+)$", "$1 of $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "Print job $1 is in the queue."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 of $2 labels are in the queue."], ["^(\\d+) Treffer\\.$", "$1 results."], ["^Entität: ", "Entity: "], ["^Bereich: ", "Area: "], ["^ohne Bereich$", "no area"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Retry all failed ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Retry selected ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Retry ($1)"], ["^Standard: ", "Default: "], ["^Speichern fehlgeschlagen: ", "Saving failed: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "Print job $1 has been printed."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Printer not reachable – job $1 was not printed. Switch the printer on and press “Retry” in the queue."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Job $1 failed: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Hide selected ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Unhide selected ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 hidden. You can find them under “Hidden”."], ["^(\\d+) wieder eingeblendet\\.$", "$1 shown again."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Delete from list ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Delete $1 entries from the list? The devices in Home Assistant are kept."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 deleted from the list."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Font “$1” added."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Bring back removed fonts ($1)"], ["^„(.*)“ löschen\\?$", "Delete “$1”?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Loaded: $1 mm tape – up to $2 lines."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Prefilled with the options from the last print ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "As for the last print ($1)"], ["^(\\d+) Entitäten$", "$1 entities"]], "fr": [["^Labels \\((\\d+) offen\\)$", "Étiquettes ($1 en attente)"], ["^Freigegeben: ", "Autorisée : "], ["^Drucker freigegeben: ", "Imprimante autorisée : "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Imprimante du navigateur injoignable – la tâche $1 n'a pas été imprimée. Branchez le câble USB, allumez l'imprimante et appuyez sur « Réessayer » dans la file d'attente."], ["^Neue Geräte \\((\\d+)\\)$", "Nouveaux appareils ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Imprimés ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Masqués ($1)"], ["^Warteschlange \\((\\d+)\\)$", "File d'attente ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Imprimer la sélection ($1)"], ["^(\\d+) von (\\d+)$", "$1 sur $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "La tâche $1 est dans la file d'attente."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 étiquettes sur $2 sont dans la file d'attente."], ["^(\\d+) Treffer\\.$", "$1 résultats."], ["^Name: ", "Nom : "], ["^Entität: ", "Entité : "], ["^Bereich: ", "Pièce : "], ["^ohne Bereich$", "sans pièce"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Réessayer toutes les tâches échouées ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Réessayer la sélection ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Réessayer ($1)"], ["^Standard: ", "Par défaut : "], ["^Speichern fehlgeschlagen: ", "Échec de l'enregistrement : "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "La tâche $1 a été imprimée."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Imprimante injoignable – la tâche $1 n'a pas été imprimée. Allumez l'imprimante et appuyez sur « Réessayer » dans la file d'attente."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Échec de la tâche $1 : "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Masquer la sélection ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Afficher la sélection ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 masqué(s). Visible(s) sous « Masqués »."], ["^(\\d+) wieder eingeblendet\\.$", "$1 affiché(s) à nouveau."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Supprimer de la liste ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Supprimer $1 entrée(s) de la liste ? Les appareils restent dans Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 supprimé(s) de la liste."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Police « $1 » ajoutée."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Récupérer les polices retirées ($1)"], ["^„(.*)“ löschen\\?$", "Supprimer « $1 » ?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Chargé : ruban de $1 mm – jusqu'à $2 lignes."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Prérempli avec les options de la dernière impression ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Comme lors de la dernière impression ($1)"], ["^(\\d+) Entitäten$", "$1 entités"]], "es": [["^Labels \\((\\d+) offen\\)$", "Etiquetas ($1 pendientes)"], ["^Freigegeben: ", "Permitida: "], ["^Drucker freigegeben: ", "Impresora permitida: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Impresora del navegador no disponible – el trabajo $1 no se imprimió. Conecta el cable USB, enciende la impresora y pulsa «Reintentar» en la cola."], ["^Neue Geräte \\((\\d+)\\)$", "Dispositivos nuevos ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Impresos ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Ocultos ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Cola ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Imprimir selección ($1)"], ["^(\\d+) von (\\d+)$", "$1 de $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "El trabajo $1 está en la cola."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 de $2 etiquetas están en la cola."], ["^(\\d+) Treffer\\.$", "$1 resultados."], ["^Name: ", "Nombre: "], ["^Entität: ", "Entidad: "], ["^Bereich: ", "Área: "], ["^ohne Bereich$", "sin área"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Reintentar todos los fallidos ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Reintentar seleccionados ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Reintentar ($1)"], ["^Standard: ", "Por defecto: "], ["^Speichern fehlgeschlagen: ", "Error al guardar: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "El trabajo $1 se ha impreso."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Impresora no disponible – el trabajo $1 no se imprimió. Enciende la impresora y pulsa «Reintentar» en la cola."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Falló el trabajo $1: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Ocultar selección ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Mostrar selección ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 oculto(s). Los encuentras en «Ocultos»."], ["^(\\d+) wieder eingeblendet\\.$", "$1 mostrado(s) de nuevo."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Eliminar de la lista ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "¿Eliminar $1 entrada(s) de la lista? Los dispositivos siguen en Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 eliminado(s) de la lista."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Fuente «$1» añadida."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Recuperar fuentes quitadas ($1)"], ["^„(.*)“ löschen\\?$", "¿Eliminar «$1»?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Cargada: cinta de $1 mm – hasta $2 líneas."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Rellenado con las opciones de la última impresión ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Como en la última impresión ($1)"], ["^(\\d+) Entitäten$", "$1 entidades"]], "it": [["^Labels \\((\\d+) offen\\)$", "Etichette ($1 in attesa)"], ["^Freigegeben: ", "Autorizzata: "], ["^Drucker freigegeben: ", "Stampante autorizzata: "], ["^Drucker am Browser nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Stampante del browser non raggiungibile – il lavoro $1 non è stato stampato. Collega il cavo USB, accendi la stampante e premi «Riprova» nella coda."], ["^Neue Geräte \\((\\d+)\\)$", "Nuovi dispositivi ($1)"], ["^Gedruckt \\((\\d+)\\)$", "Stampati ($1)"], ["^Ausgeblendet \\((\\d+)\\)$", "Nascosti ($1)"], ["^Warteschlange \\((\\d+)\\)$", "Coda ($1)"], ["^Ausgewählte drucken \\((\\d+)\\)$", "Stampa selezionati ($1)"], ["^(\\d+) von (\\d+)$", "$1 di $2"], ["^Druckauftrag (\\d+) ist in der Warteschlange\\.$", "Il lavoro $1 è in coda."], ["^(\\d+) von (\\d+) Labels sind in der Warteschlange\\.$", "$1 etichette su $2 sono in coda."], ["^(\\d+) Treffer\\.$", "$1 risultati."], ["^Name: ", "Nome: "], ["^Entität: ", "Entità: "], ["^Bereich: ", "Area: "], ["^ohne Bereich$", "senza area"], ["^Alle fehlgeschlagenen erneut versuchen \\((\\d+)\\)$", "Riprova tutti i falliti ($1)"], ["^Ausgewählte erneut versuchen \\((\\d+)\\)$", "Riprova selezionati ($1)"], ["^Erneut versuchen \\((\\d+)\\)$", "Riprova ($1)"], ["^Standard: ", "Predefinito: "], ["^Speichern fehlgeschlagen: ", "Salvataggio non riuscito: "], ["^Druckauftrag (\\d+) wurde gedruckt\\.$", "Il lavoro $1 è stato stampato."], ["^Drucker nicht erreichbar – Auftrag (\\d+) wurde nicht gedruckt\\..*$", "Stampante non raggiungibile – il lavoro $1 non è stato stampato. Accendi la stampante e premi «Riprova» nella coda."], ["^Auftrag (\\d+) fehlgeschlagen: ", "Lavoro $1 non riuscito: "], ["^Ausgewählte ausblenden \\((\\d+)\\)$", "Nascondi selezionati ($1)"], ["^Ausgewählte einblenden \\((\\d+)\\)$", "Mostra selezionati ($1)"], ["^(\\d+) ausgeblendet\\. Zu finden unter „Ausgeblendet“\\.$", "$1 nascosto/i. Li trovi in «Nascosti»."], ["^(\\d+) wieder eingeblendet\\.$", "$1 di nuovo visibile/i."], ["^Aus der Liste löschen \\((\\d+)\\)$", "Elimina dall'elenco ($1)"], ["^(\\d+) Einträge aus der Liste löschen\\? Die Geräte in Home Assistant bleiben erhalten\\.$", "Eliminare $1 voce/i dall'elenco? I dispositivi restano in Home Assistant."], ["^(\\d+) aus der Liste gelöscht\\.$", "$1 eliminato/i dall'elenco."], ["^Schrift „(.*)“ hinzugefügt\\.$", "Font «$1» aggiunto."], ["^Entfernte Schriften zurückholen \\((\\d+)\\)$", "Recupera i font rimossi ($1)"], ["^„(.*)“ löschen\\?$", "Eliminare «$1»?"], ["^Eingelegt: (\\d+)-mm-Band – bis (\\d+) Zeilen\\.$", "Inserito: nastro da $1 mm – fino a $2 righe."], ["^Vorbelegt mit den Optionen vom letzten Druck \\((.*)\\)\\.$", "Precompilato con le opzioni dell'ultima stampa ($1)."], ["^Wie beim letzten Druck \\((.*)\\)$", "Come nell'ultima stampa ($1)"], ["^(\\d+) Entitäten$", "$1 entità"]]};
let LANG = "de";
// Beispieltext fuer Vorschau und Schriftauswahl in der Sprache der Seite
const SAMPLE = {
  de: { name: "Küchenlampe", entity: "light.kuechenlampe", area: "Küche", integration: "MQTT", app: "Zigbee2MQTT" },
  en: { name: "Kitchen lamp", entity: "light.kitchen_lamp", area: "Kitchen", integration: "MQTT", app: "Zigbee2MQTT" },
  fr: { name: "Lampe cuisine", entity: "light.lampe_cuisine", area: "Cuisine", integration: "MQTT", app: "Zigbee2MQTT" },
  es: { name: "Lámpara cocina", entity: "light.lampara_cocina", area: "Cocina", integration: "MQTT", app: "Zigbee2MQTT" },
  it: { name: "Lampada cucina", entity: "light.lampada_cucina", area: "Cucina", integration: "MQTT", app: "Zigbee2MQTT" },
};
const FRAMES = [["none", "Ohne Rahmen"], ["thin", "Dünne Linie"], ["thick", "Dicke Linie"], ["double", "Doppelte Linie"],
  ["round", "Abgerundete Ecken"], ["dashed", "Gestrichelt"], ["dotted", "Gepunktet"], ["corners", "Nur Eckwinkel"]];
const INFO = {"ask_on_new": "Bei jedem neuen Gerät in Home Assistant fragt P-Toucher, ob ein Label gedruckt werden soll – auf den ausgewählten Handys mit Knopf „Drucken“, sonst in den Benachrichtigungen.", "auto_print": "Jedes neue Gerät druckt sofort ohne Nachfrage ein Label auf dem Standarddrucker.", "auto_cut": "Nach jedem Label schneidet der Drucker das Band komplett ab.", "half_cut": "Nur das Label wird durchgeschnitten, das Trägerband bleibt ganz – die Labels hängen als Streifen zusammen und lassen sich leicht abziehen.", "chain": "Nach dem letzten Label kein Vorschub und kein Schnitt. Spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus.", "margin_mm": "Leerer Rand vor und hinter dem Inhalt des Labels.", "trail_mm": "Extra Rand am Ende, damit der Inhalt mittig sitzt – der Drucker lässt vorne immer etwas Band frei.", "max_len_mm": "Höchstlänge des Labels. Ist der Inhalt länger, wird er verkleinert. Leer = keine Begrenzung.", "copies": "Wie oft jedes Label gedruckt wird.", "url_mode": "Welche Adresse im QR-Code steht. Er öffnet die Geräteseite in Home Assistant.", "orientation": "Richtung des Textes auf dem Band.", "default_printer": "Auf diesem Drucker landen „Jetzt drucken“, Benachrichtigungen und Automationen ohne Druckerangabe.", "language": "Sprache der P-Toucher-Seite, der Benachrichtigungen und der Einrichtung.", "show_sidebar": "Zeigt P-Toucher in der Seitenleiste von Home Assistant.", "keep_new_h": "Neue Geräte, um die sich niemand kümmert, wandern nach dieser Zeit nach „Ausgeblendet“. 0 = nie.", "keep_hidden_d": "Ausgeblendete Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.", "keep_printed_d": "Gedruckte Einträge werden nach dieser Zeit aus der Liste gelöscht. 0 = nie.", "keep_queue_d": "Druckaufträge, die nie gedruckt wurden, verschwinden nach dieser Zeit aus der Warteschlange. 0 = nie.", "browser_usb": "Druckt über einen P-Touch, der per USB an diesem Rechner hängt. Nur in Chrome oder Edge über HTTPS.", "frame": "Rahmen ums Label. Hier der Standard; beim einzelnen Druck lässt er sich unter den Optionen ändern.", "high_res": "Der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.", "mirror": "Druckt alles spiegelverkehrt – für durchsichtiges Band, das von innen auf Glas geklebt wird.", "mqtt_enabled": "Andere Programme können über MQTT Labels drucken lassen. Braucht die MQTT-Integration in Home Assistant.", "mqtt_topic": "Anfang aller MQTT-Themen von P-Toucher, Standard „ptoucher“."};
function tr(t) {
  const k = t.trim();
  const d = TR[LANG];
  if (!k || !d) return t;
  let out = t;
  if (d[k]) out = t.replace(k, d[k]);
  else for (const [re, rpl] of TR_RE[LANG] || []) { const r = new RegExp(re); if (r.test(k)) { out = t.replace(k, k.replace(r, rpl)); break; } }
  // Teiltexte, die mitten in Meldungen stehen (z. B. Druckerstatus aus Home Assistant)
  for (const [a, b] of TR_SUB[LANG] || []) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}
function translateTree(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) {
    if (n.parentNode && n.parentNode.nodeName === "STYLE") continue;
    const v = tr(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  root.querySelectorAll("[placeholder],[title]").forEach((el) => {
    for (const a of ["placeholder", "title"]) if (el.hasAttribute(a)) el.setAttribute(a, tr(el.getAttribute(a)));
  });
}

class PtouchLabelPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._tab = "new";
    this._data = { new: [], printed: [], hidden: [], queue: [], printer: {}, default_fields: ["name", "area", "qr"] };
    this._search = [];
    this._query = "";
    this._open = null; // Geraet mit offenen Druckoptionen
    this._newLimit = 10;
    this._msg = "";
    this._loaded = false;
    this._cfg = null;      // Einstellungen + Schriften
    this._fontOpen = false;
    this._preview = "";
    this._sel = new Set();
    this._qsel = new Set();
    this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, ""])), qrOn: false, qr: "" };
    this._cprev = "";
    this._cable = { text: "", dia: 6, kind: "flag", qr: "" };
    this._kprev = "";
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._loaded) {
      this._loaded = true;
      this._load();
      this._timer = setInterval(() => {
        const busy = this.shadowRoot.activeElement || this._open || this._sel.size || this._qsel.size;
        if (this._tab === "settings" || this._tab === "custom") {
          // auch hier Auftraege fuer den Drucker am Browser abholen, ohne die Seite neu zu zeichnen
          this._hass.callWS({ type: "ptoucher/data" }).then((d) => {
            // Drucker hinzugefuegt oder entfernt: Einstellungen neu laden, damit „Standarddrucker“ stimmt
            const ids = (x) => ((x && x.printers) || []).map((p) => p.id).join(",");
            const changed = ids(d) !== ids(this._data);
            this._data = d;
            if (this._usbOn()) this._usbPickup();
            if (changed && this._tab === "settings" && !Object.keys(this._draft || {}).length) this._loadSettings().then(() => this._render());
          }).catch(() => {});
          return;
        }
        if (!busy || this._tab === "queue") this._load();
      }, 4000);
    }
  }
  set narrow(v) { this._narrow = v; }
  set panel(v) { this._panel = v; }
  disconnectedCallback() { clearInterval(this._timer); this._loaded = false; }

  async _load() {
    try {
      this._data = await this._hass.callWS({ type: "ptoucher/data" });
      await this._openFromLink();
      if (this._usbName === undefined && this._usbOn()) { this._usbName = null; this._usbInfo(); }
      this._usbPickup();
    } catch (e) {
      this._msg = "Daten konnten nicht geladen werden: " + (e.message || e);
    }
    this._render();
  }

  async _watchJob(id) {
    for (let i = 0; i < 40; i++) {
      await new Promise((res) => setTimeout(res, 1500));
      let d;
      try { d = await this._hass.callWS({ type: "ptoucher/data" }); } catch (e) { return; }
      const j = (d.queue || []).find((x) => x.id === id);
      if (!j) return;
      if (j.status === "fertig" || j.status === "Fehler") {
        this._data = d;
        this._msg = j.status === "fertig" ? `Druckauftrag ${id} wurde gedruckt.`
          : ((j.error || "").includes("nicht erreichbar")
            ? `Drucker nicht erreichbar – Auftrag ${id} wurde nicht gedruckt. Drucker einschalten und in der Warteschlange „Erneut“ drücken.`
            : `Auftrag ${id} fehlgeschlagen: ${j.error}`);
        this._render();
        return;
      }
    }
  }

  async _runSearch() {
    const inp = this.shadowRoot.querySelector("#q");
    this._query = inp ? inp.value : this._query;
    try {
      const scope = this._scope || ["device", "entity", "area", "maker"];
      if (!this._query.trim()) { this._search = []; this._msg = ""; this._render(); return; }
      this._search = await this._hass.callWS({ type: "ptoucher/search", query: this._query, scope });
      this._msg = `${this._search.length} Treffer.`;
    } catch (e) {
      this._msg = "Suche fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  _lang() {
    const set = this._data && this._data.language;
    const sys = (this._hass && this._hass.config && this._hass.config.language) || "de";
    const l = String(set && set !== "auto" ? set : sys).toLowerCase().slice(0, 2);
    return ["de", "en", "fr", "es", "it"].includes(l) ? l : "en";
  }

  _en() {
    LANG = this._lang();
    return LANG !== "de";
  }

  _esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  _areas() {
    const a = Object.values(this._hass.areas || {});
    a.sort((x, y) => (x.name || "").localeCompare(y.name || "", "de"));
    return a;
  }

  _allRows() {
    return [...this._data.new, ...(this._data.printed || []), ...this._data.hidden, ...this._search];
  }

  async _save(id, quiet) {
    const root = this.shadowRoot;
    const inp = root.querySelector(`input.name[data-id="${id}"]`);
    if (!inp) return;
    const row = this._allRows().find((r) => r.device_id === id);
    const name = inp.value.trim();
    const upd = { type: "config/device_registry/update", device_id: id };
    upd.name_by_user = name && name !== row.name ? name : null;
    if ((upd.name_by_user || "") === (row.name_by_user || "")) return;
    try {
      await this._hass.callWS(upd);
      if (!quiet) this._msg = "Gespeichert.";
    } catch (e) {
      this._msg = "Speichern fehlgeschlagen: " + (e.message || e);
    }
  }

  async _print(id, extra) {
    if (id === "__sel") return this._printSelected(extra);
    await this._save(id, true);
    try {
      const r = await this._printWS({ type: "ptoucher/print", device_id: id, ...(extra || {}) });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    this._open = null;
    await this._load();
    if (this._tab === "search") await this._runSearch();
  }

  async _hide(id, hidden) {
    await this._hass.callWS({ type: "ptoucher/hide", device_id: id, hidden });
    this._msg = hidden ? "Ausgeblendet. Zu finden unter „Ausgeblendet“." : "Wieder eingeblendet.";
    await this._load();
  }

  async _job(id, action) {
    const old = (this._data.queue || []).find((j) => j.id === id);
    if (action === "reprint" || (action === "retry" && old && old.via === "browser")) {
      const r = await this._hass.callWS({ type: "ptoucher/job", job_id: id, action: "reprint", via: !this._printers().length && this._usbOn() ? "browser" : "" });
      if (action === "retry") await this._hass.callWS({ type: "ptoucher/job", job_id: id, action: "delete" });
      if (r && r.job) this._follow(r, action === "reprint");
    } else {
      await this._hass.callWS({ type: "ptoucher/job", job_id: id, action });
    }
    await this._load();
  }

  // ---------- Drucker am Browser (USB) ----------
  async _openFromLink() {
    // Link aus der Benachrichtigung (?print=<Geraet>): Druckdialog fuer dieses Geraet oeffnen
    let id = "";
    try { id = new URLSearchParams(window.location.search).get("print") || ""; } catch (e) { id = ""; }
    if (!id || this._linkDone === id) return;
    this._linkDone = id;
    try { const u = new URL(window.location.href); u.searchParams.delete("print"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) { /* egal */ }
    const d = this._data || {};
    const tab = (d.new || []).some((r) => r.device_id === id) ? "new"
      : (d.printed || []).some((r) => r.device_id === id) ? "printed"
      : (d.hidden || []).some((r) => r.device_id === id) ? "hidden" : "";
    if (!tab) { this._msg = "Das Gerät aus der Benachrichtigung wurde nicht gefunden."; return; }
    this._tab = tab;
    if (tab === "new") {
      const idx = d.new.findIndex((r) => r.device_id === id);
      if (idx >= this._newLimit) this._newLimit = idx + 1;
    }
    if (!this._cfg) { try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ } }
    this._open = id; this._initJo(); this._applyLast(id);
  }

  _fieldsOrdered(order) {
    const base = ["name", "entity", "area", "integration", "app"];
    const o = (order || []).filter((k) => base.includes(k));
    const full = [...new Set(o)].concat(base.filter((k) => !o.includes(k)));
    return full.concat(["qr"]).map((k) => FIELDS.find(([f]) => f === k));
  }

  _usbOn() {
    if (this._data && this._data.browser_printer) return true;
    try { return localStorage.getItem("ptoucher_usb") === "1"; } catch (e) { return false; }
  }

  _usbOk() { return !!(navigator.usb && window.isSecureContext); }

  // Schon mal ein Drucker freigegeben? Dann ist ein fehlender Drucker nur abgesteckt – kein Auswahldialog.
  _usbKnown(v) {
    try {
      if (v !== undefined) localStorage.setItem("ptoucher_usb_known", v ? "1" : "");
      return localStorage.getItem("ptoucher_usb_known") === "1";
    } catch (e) { return false; }
  }

  _printers() { return (this._data && this._data.printers) || []; }

  // Allgemeiner Hinweis zur Zeilenzahl (beim Drueberfahren); keine Grenze, mehr Zeilen werden nur kleiner gedruckt
  _tapeHint() {
    return `<span class="info" title="Empfohlene Zeilen je Bandbreite: 3,5 mm 1, 6 mm 2, 9 mm 3, 12 mm 4, 18 mm 6, 24 mm 8, 36 mm 12 (nur größere Geräte). Bis zu 12 Zeilen gehen immer, auf schmalem Band wird die Schrift dann aber sehr klein und schwer lesbar.">ⓘ</span>`;
  }

  // Entitaeten eines Geraets: nur die Anzahl, alle erst beim Aufklappen
  _entsHtml(r) {
    const all = (r.entities && r.entities.length) ? r.entities : (r.entity_id ? [r.entity_id] : []);
    if (!all.length) return "";
    this._entOpen = this._entOpen || new Set();
    const link = (e) => `<a href="#" data-ent="${this._esc(e)}">${this._esc(e)}</a>`;
    return `<details class="ents sub" data-dev="${this._esc(r.device_id)}" ${this._entOpen.has(r.device_id) ? "open" : ""}><summary><span class="more">${all.length === 1 ? "1 Entität" : `${all.length} Entitäten`}</span></summary>
      ${all.map((e) => `<div>${link(e)}</div>`).join("")}</details>`;
  }

  _pname(id) { const p = this._printers().find((x) => x.id === id); return p ? p.name : ""; }

  async _printWS(msg) {
    const pid = msg.printer || (this._data && this._data.default_printer) || "";
    const target = this._printers().find((x) => x.id === pid);
    const toBrowser = target ? target.kind === "browser" : this._usbOn();
    if (!target && this._usbOn()) msg = { ...msg, via: "browser" };
    if (toBrowser) {
      // Noch kein Drucker freigegeben: Auswahl gleich hier aufrufen (der Klick erlaubt das)
      if (this._usbOk()) {
        let d = null;
        try { d = await this._usbDevice(); } catch (e) { d = null; }
        if (d) this._usbKnown(true);
        else if (!this._usbKnown()) { try { await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] }); this._usbKnown(true); this._usbInfo(); } catch (e) { /* abgebrochen */ } }
      }
    }
    const r = await this._hass.callWS(msg);
    return { ...r, via: r.via || msg.via || "" };
  }

  _follow(r, quiet) {
    if (!r || !r.job) return;
    if (r.via === "browser") {
      this._usbTaken = this._usbTaken || new Set();
      if (this._usbTaken.has(r.job)) return;
      this._usbTaken.add(r.job);
      this._usbChain = (this._usbChain || Promise.resolve()).then(() => this._usbRun(r.job, quiet));
    } else if (!quiet) {
      this._watchJob(r.job);
    }
  }

  _usbPickup() {
    // Auftraege fuer den Drucker am Browser, die noch keiner druckt (z. B. aus Automationen)
    if (!this._usbOn() || !this._usbOk()) return;
    for (const j of this._data.queue || []) {
      if (j.via === "browser" && j.status === "wartet") this._follow({ job: j.id, via: "browser" });
    }
  }

  async _usbDevice() {
    if (!this._usbOk()) return null;
    const ds = await navigator.usb.getDevices();
    return ds.find((d) => d.vendorId === 0x04f9) || null;
  }

  async _usbPick() {
    if (!this._usbOk()) { this._msg = this._usbWhy(); this._render(); return; }
    try {
      await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] });
      const d = await this._usbDevice();
      if (d) this._usbKnown(true);
      this._msg = d ? `Drucker freigegeben: ${d.productName || "Brother"}` : "Kein Drucker ausgewählt.";
    } catch (e) {
      this._msg = "Kein Drucker ausgewählt.";
    }
    this._render();
  }

  _b64(bytes) { let s = ""; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(s); }
  _unb64(str) { const b = atob(str); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }

  async _usbRead(dev, ep, ms, until) {
    // Statusmeldungen (je 32 Byte) lesen, bis until(st) zutrifft oder die Zeit um ist
    const end = Date.now() + ms;
    let buf = new Uint8Array(0);
    while (Date.now() < end) {
      // eine offene Leseanfrage wird weiterverwendet, damit keine Statusmeldung verloren geht
      if (!this._usbPend) this._usbPend = dev.transferIn(ep, 64).finally(() => { this._usbPend = null; });
      const pend = this._usbPend;
      pend.catch(() => {});
      const r = await Promise.race([pend, new Promise((res) => setTimeout(() => res(null), 1500))]);
      if (r && r.data && r.data.byteLength) {
        const add = new Uint8Array(r.data.buffer, r.data.byteOffset, r.data.byteLength);
        const nb = new Uint8Array(buf.length + add.length); nb.set(buf); nb.set(add, buf.length); buf = nb;
        while (buf.length >= 32) {
          const st = buf.slice(0, 32); buf = buf.slice(32);
          if (until(st)) return st;
        }
      } else if (r === null) {
        // nichts gekommen, weiter warten
      } else {
        await new Promise((res) => setTimeout(res, 200));
      }
    }
    return null;
  }

  async _usbRun(jobId, quiet) {
    const fail = async (text, unreachable, st) => {
      try {
        await this._hass.callWS({ type: "ptoucher/browser_done", job_id: jobId, ok: false, error: text,
          unreachable: !!unreachable, status: st ? this._b64(st) : "" });
      } catch (e) { /* Server nicht erreichbar */ }
      this._msg = unreachable
        ? `Drucker am Browser nicht erreichbar – Auftrag ${jobId} wurde nicht gedruckt. USB-Kabel einstecken, Drucker einschalten und in der Warteschlange „Erneut“ drücken.`
        : `Auftrag ${jobId} fehlgeschlagen: ${text}`;
      await this._load();
    };
    try {
      const c = await this._hass.callWS({ type: "ptoucher/browser_claim", job_id: jobId });
      if (!c.ok) return; // druckt schon ein anderer Browser oder ist erledigt
    } catch (e) { return; }
    if (!this._usbOk()) return fail(this._usbWhy(), true);
    let dev;
    this._usbPend = null;
    try { dev = await this._usbDevice(); } catch (e) { dev = null; }
    if (!dev) return fail("Kein Drucker an diesem Browser freigegeben oder nicht eingesteckt", true);
    try {
      if (!dev.opened) await dev.open();
      if (dev.configuration === null) await dev.selectConfiguration(1);
      let intf = null, alt = null;
      for (const i of dev.configuration.interfaces) {
        for (const a of i.alternates) {
          const hasOut = a.endpoints.some((e) => e.direction === "out" && e.type === "bulk");
          if (hasOut && (!alt || a.interfaceClass === 7)) { intf = i; alt = a; }
        }
      }
      if (!intf) throw new Error("kein Druckeranschluss gefunden");
      if (!intf.claimed) await dev.claimInterface(intf.interfaceNumber);
      const epOut = alt.endpoints.find((e) => e.direction === "out" && e.type === "bulk").endpointNumber;
      const inE = alt.endpoints.find((e) => e.direction === "in" && e.type === "bulk");
      if (!inE) throw new Error("kein Rückkanal vom Drucker");
      const epIn = inE.endpointNumber;
      const init = new Uint8Array(100 + 5); init.set([0x1b, 0x40, 0x1b, 0x69, 0x53], 100);
      await dev.transferOut(epOut, init);
      const st0 = await this._usbRead(dev, epIn, 8000, () => true);
      if (!st0) throw Object.assign(new Error("Drucker antwortet nicht"), { unreach: true });
      const r = await this._hass.callWS({ type: "ptoucher/browser_job", job_id: jobId, status: this._b64(st0) });
      if (r.taken) return;
      if (r.error) { this._msg = `Auftrag ${jobId} fehlgeschlagen: ${r.error}`; await this._load(); return; }
      const data = this._unb64(r.data);
      for (let c = 0; c < (r.copies || 1); c++) {
        if (c > 0) {
          await dev.transferOut(epOut, this._unb64(r.init));
          await this._usbRead(dev, epIn, 8000, () => true);
        }
        await dev.transferOut(epOut, data);
        // Streifen aus mehreren Labels: eine Fertigmeldung je Label (manche Modelle melden nur das Ende)
        let doneN = 0;
        for (let p = 0; p < (r.pages || 1); p++) {
          const st = await this._usbRead(dev, epIn, p === 0 ? 40000 : 20000, (x) => x[18] === 0x01 || x[18] === 0x02);
          if (!st) break;
          if (st[18] === 0x02) { await fail("Druckfehler", false, st); return; }
          doneN++;
        }
        if (!doneN) throw Object.assign(new Error("keine Fertigmeldung vom Drucker"), { unreach: true });
      }
      await this._hass.callWS({ type: "ptoucher/browser_done", job_id: jobId, ok: true });
      if (!quiet) this._msg = `Druckauftrag ${jobId} wurde gedruckt.`;
      await this._load();
    } catch (e) {
      const busy = /claim|access|denied|busy|security/i.test(String(e && e.message));
      await fail(busy
        ? "Drucker am Browser belegt – evtl. hält ihn der Druckertreiber des Rechners, oder „Editor Lite“ ist eingeschaltet"
        : (e && e.message) || String(e), true);
    } finally {
      try { if (dev && dev.opened) await dev.close(); } catch (e) { /* egal */ }
    }
  }

  async _usbInfo() {
    let d = null;
    try { d = await this._usbDevice(); } catch (e) { d = null; }
    this._usbName = d ? (d.productName || "Brother") : "";
    this._render();
  }

  _usbWhy() {
    if (!window.isSecureContext) return "Drucken über den Browser geht nur über HTTPS – diese Seite ist gerade über http:// geöffnet.";
    if (!navigator.usb) return "Dieser Browser kann nicht per USB drucken (nur Chrome oder Edge, über HTTPS).";
    return "";
  }

  async _usbOpen(dev) {
    if (!dev.opened) await dev.open();
    if (dev.configuration === null) await dev.selectConfiguration(1);
    let intf = null, alt = null;
    for (const i of dev.configuration.interfaces) {
      for (const a of i.alternates) {
        const hasOut = a.endpoints.some((e) => e.direction === "out" && e.type === "bulk");
        if (hasOut && (!alt || a.interfaceClass === 7)) { intf = i; alt = a; }
      }
    }
    if (!intf) throw new Error("kein Druckeranschluss gefunden");
    if (!intf.claimed) await dev.claimInterface(intf.interfaceNumber);
    const inE = alt.endpoints.find((e) => e.direction === "in" && e.type === "bulk");
    if (!inE) throw new Error("kein Rückkanal vom Drucker");
    return { out: alt.endpoints.find((e) => e.direction === "out" && e.type === "bulk").endpointNumber, inp: inE.endpointNumber };
  }

  async _usbCheck(keep) {
    const report = async (m) => { try { await this._hass.callWS({ type: "ptoucher/browser_status", ...m }); } catch (e) { /* egal */ } };
    const why = this._usbWhy();
    if (why) { this._msg = why; await report({ error: why }); if (!keep) await this._load(); else this._render(); return; }
    let dev = null;
    try { dev = await this._usbDevice(); } catch (e) { dev = null; }
    if (dev) this._usbKnown(true);
    if (!dev && this._usbKnown()) {
      this._msg = "Drucker am Browser nicht eingesteckt.";
      await report({ error: "Drucker am Browser nicht eingesteckt" });
      if (!keep) await this._load();
      return;
    }
    if (!dev) {
      try { await navigator.usb.requestDevice({ filters: [{ vendorId: 0x04f9 }] }); dev = await this._usbDevice(); } catch (e) { dev = null; }
      if (dev) this._usbKnown(true);
      this._usbInfo();
    }
    if (!dev) { this._msg = "Kein Drucker ausgewählt."; await report({ error: "Drucker am Browser nicht ausgewählt oder nicht eingesteckt" }); await this._load(); return; }
    this._msg = "Prüfe Drucker ..."; this._render();
    this._usbPend = null;
    try {
      const ep = await this._usbOpen(dev);
      const init = new Uint8Array(105); init.set([0x1b, 0x40, 0x1b, 0x69, 0x53], 100);
      await dev.transferOut(ep.out, init);
      const st = await this._usbRead(dev, ep.inp, 8000, () => true);
      if (!st) throw new Error("Drucker antwortet nicht");
      await report({ status: this._b64(st), product: dev.productName || "" });
      this._msg = "";
    } catch (e) {
      const busy = /claim|access|denied|busy|security/i.test(String(e && e.message));
      const t = busy ? "Drucker am Browser belegt – evtl. hält ihn der Druckertreiber des Rechners, oder „Editor Lite“ ist eingeschaltet" : ((e && e.message) || String(e));
      this._msg = t; await report({ error: t });
    } finally {
      try { if (dev && dev.opened) await dev.close(); } catch (e) { /* egal */ }
    }
    await this._load();
  }

  async _check() {
    const ps = this._printers();
    if (ps.length && ps.every((x) => x.kind === "browser")) return this._usbCheck();
    // Drucker am Browser zuerst: der Auswahldialog geht nur direkt nach dem Klick auf
    if (ps.some((x) => x.kind === "browser")) await this._usbCheck(true);
    this._msg = "Prüfe Drucker ...";
    this._render();
    try {
      await this._hass.callWS({ type: "ptoucher/check" });
      this._msg = "";
    } catch (e) {
      this._msg = "Prüfung fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  async _loadSettings() {
    try {
      this._cfg = await this._hass.callWS({ type: "ptoucher/settings" });
      this._cfg.settings.browser_usb = this._usbOn();
      this._usbInfo();
      for (const f of this._cfg.fonts) {
        const fam = "ptl_" + f.id;
        if (f.url && ![...document.fonts].some((x) => x.family === fam)) {
          const ff = new FontFace(fam, `url(${f.url})`);
          document.fonts.add(ff);
          ff.load().then(() => this._tab === "settings" && this._render()).catch(() => {});
        }
      }
      await this._loadPreview();
    } catch (e) {
      this._msg = "Einstellungen konnten nicht geladen werden: " + (e.message || e);
    }
    this._render();
  }

  async _loadPreview() {
    try {
      const st = { ...this._cfg.settings, ...(this._draft || {}) };
      const f = st.default_fields || ["name", "area", "qr"];
      const sample = SAMPLE[LANG] || SAMPLE.de;
      const lines = this._fieldsOrdered(st.field_order).map(([k]) => k).filter((k) => k !== "qr" && f.includes(k)).map((k) => sample[k]);
      const r = await this._hass.callWS({ type: "ptoucher/preview", font: st.font, lines, qr: f.includes("qr"),
        orientation: st.orientation || "horizontal",
        opts: { max_len_mm: st.max_len_mm || 0, margin_mm: st.margin_mm ?? 2, trail_mm: st.trail_mm || 0, half_cut: !!st.half_cut, frame: st.frame || "none", mirror: !!st.mirror, invert: !!st.invert } });
      this._preview = "data:image/png;base64," + r.png;
    } catch (e) {
      this._preview = "";
    }
  }

  _stage(key, value, rerender = false) {
    this._draft = this._draft || {};
    if (JSON.stringify(this._cfg.settings[key]) === JSON.stringify(value)) delete this._draft[key];
    else this._draft[key] = value;
    if (key === "url_mode" && value === "custom" && !this._cfg.settings.custom_url && !this._draft.custom_url
        && (this._cfg.urls || {}).external) this._draft.custom_url = this._cfg.urls.external;
    this._msg = "";
    this._render();
    if (["font", "orientation", "frame", "mirror", "invert", "max_len_mm", "margin_mm", "trail_mm", "half_cut", "auto_cut", "default_fields", "field_order"].includes(key)) this._loadPreview().then(() => this._render());
  }

  async _saveSettings() {
    const d = { ...(this._draft || {}) };
    const keys = Object.keys(d);
    if (!keys.length) return;
    const errs = [];
    for (const key of keys) {
      if (key === "browser_usb") {
        try { localStorage.setItem("ptoucher_usb", d[key] ? "1" : "0"); } catch (e) { errs.push(String(e)); continue; }
        this._cfg.settings.browser_usb = !!d[key];
        delete this._draft[key];
        continue;
      }
      try {
        const r = await this._hass.callWS({ type: "ptoucher/set", key, value: d[key] });
        this._cfg.settings[key] = r.value;
        delete this._draft[key];
        if (key === "language" && this._data) this._data.language = r.value;
      } catch (e) {
        errs.push(e.message || String(e));
      }
    }
    if (keys.includes("font") || keys.includes("orientation") || keys.includes("frame") || keys.includes("max_len_mm")) await this._loadPreview();
    this._msg = errs.length ? "Speichern fehlgeschlagen: " + errs.join("; ") : "Änderungen wurden übernommen.";
    this._render();
  }

  async _set(key, value) {
    try {
      const r = await this._hass.callWS({ type: "ptoucher/set", key, value });
      this._cfg.settings[key] = r.value;
      this._msg = "Gespeichert.";
      if (key === "font" || key === "orientation" || key === "frame") await this._loadPreview();
      if (key === "language" && this._data) this._data.language = r.value;
      if (key === "url_mode" && r.value === "custom" && !this._cfg.settings.custom_url && (this._cfg.urls || {}).external) {
        await this._set("custom_url", this._cfg.urls.external); return;
      }
    } catch (e) {
      this._msg = "Speichern fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  _secOpen(name) {
    // Nur „Neue Geräte“ ist anfangs offen, der Rest eingeklappt; Auf/Zu bleibt beim Neuzeichnen erhalten
    if (!this._secs) this._secs = new Set(["Neue Geräte"]);
    return this._secs.has(name) ? "open" : "";
  }

  _settingsHtml() {
    if (!this._cfg) return '<div class="empty">Lade Einstellungen ...</div>';
    const st = { ...this._cfg.settings, ...(this._draft || {}) };
    const fonts = this._cfg.fonts;
    const cur = fonts.find((f) => f.id === st.font) || fonts[0];
    const sample = `${(SAMPLE[LANG] || SAMPLE.de).name} – ${(SAMPLE[LANG] || SAMPLE.de).area}`;
    const hiddenFonts = this._cfg.fonts_hidden || [];
    const fontList = this._fontOpen ? `<div class="fontlist">${fonts.map((f) => `
        <div class="fontopt ${f.id === cur.id ? "on" : ""}" data-font="${this._esc(f.id)}">
          <span class="fs" style="font-family:'ptl_${this._esc(f.id)}'">${sample}</span>
          <span class="sub">${this._esc(f.label)}${f.user ? " · eigene Schrift" : ""}</span>
          ${f.id === "system" ? "" : `<button class="fontdel flat" data-fontdel="${this._esc(f.id)}" title="Aus der Liste entfernen">✕</button>`}
        </div>`).join("")}
        <div class="fontadd">
          <label class="row">Eigene Schrift hinzufügen (TTF oder OTF) <input type="file" id="fontfile" accept=".ttf,.otf"/></label>
          ${hiddenFonts.length ? `<button data-act="fontrestore" class="flat">Entfernte Schriften zurückholen (${hiddenFonts.length})</button>` : ""}
        </div></div>` : "";
    const info = (k) => INFO[k] ? `<span class="info" title="${this._esc(INFO[k])}">ⓘ</span>` : "";
    const anyCap = (k) => { const ps = this._cfg.printers || []; return !ps.length || ps.some((x) => !x.caps || x.caps[k] !== false); };
    const chk = (k, l) => anyCap(k)
      ? `<label class="row"><input type="checkbox" data-set="${k}" ${st[k] ? "checked" : ""}/> ${l} ${info(k)}</label>`
      : `<label class="row off" title="Kann keiner deiner Drucker"><input type="checkbox" disabled/> ${l} ${info(k)}</label>`;
    const def = st.default_fields || [];
    const dirty = Object.keys(this._draft || {}).length > 0;
    const saveBar = `<div class="savebar"><button data-act="savesettings" class="primary" ${dirty ? "" : "disabled"}>Speichern</button>
        ${dirty ? '<span class="unsaved">Änderungen sind noch nicht gespeichert – bitte „Speichern“ drücken.</span>' : ""}</div>`;
    return `${saveBar}<div class="settings">
      <details class="sec" data-sec="Neue Geräte" ${this._secOpen("Neue Geräte")}><summary><h3>Neue Geräte</h3></summary>
        ${chk("ask_on_new", "Bei neuen Geräten nachfragen")}
        ${st.ask_on_new ? `<div class="sub" style="margin-left:28px">Nachfrage aufs Handy mit Knopf „Drucken“ an:</div>
          ${(this._cfg.notify_targets || []).length ? (this._cfg.notify_targets || []).map((t) =>
            `<label class="row" style="margin-left:28px"><input type="checkbox" class="ntgt" value="${this._esc(t.id)}" ${(st.notify_targets || []).includes(t.id) ? "checked" : ""}/> ${this._esc(t.name)}</label>`).join("")
            : '<div class="sub" style="margin-left:28px">Kein Handy mit der Home-Assistant-App gefunden.</div>'}
          <div class="sub" style="margin-left:28px">Ohne Auswahl kommt die Nachfrage nur in Home Assistant unter Benachrichtigungen, dort ohne Knopf, mit Link zum Druckdialog.</div>` : ""}
        ${chk("auto_print", "Neue Geräte sofort automatisch drucken")}
        <div class="unsaved">Achtung: Dann wird für jedes neue Gerät sofort und ohne Nachfrage ein Label gedruckt. Nur einschalten, wenn dir das klar ist – sonst kostet es viel Band.</div>
        <div class="sub">Entweder nachfragen oder sofort drucken – nur eins von beiden.</div>
      </details>
      <details class="sec" data-sec="Label-Inhalt" ${this._secOpen("Label-Inhalt")}><summary><h3>Label-Inhalt</h3></summary>
        <h4>Standardmäßig aufs Label ${this._tapeHint()}</h4>
        ${this._fieldsOrdered(st.field_order).map(([k, l], i, all) => `<div class="row forder"><label><input type="checkbox" data-field="${k}" value="${k}" ${def.includes(k) ? "checked" : ""}/> ${l}</label>${
          k === "qr" ? "" : `<span class="arrows"><button data-act="fup" data-k="${k}" class="flat" title="Nach oben" ${i === 0 ? "disabled" : ""}>▲</button><button data-act="fdown" data-k="${k}" class="flat" title="Nach unten" ${i >= all.length - 2 ? "disabled" : ""}>▼</button></span>`}</div>`).join("")}
        <div class="sub">Mit ▲ ▼ die Reihenfolge der Zeilen festlegen. Der QR-Code steht immer am Ende.</div>
        <h4>QR-Code</h4>
        <label class="row">Adresse im QR-Code ${info("url_mode")}
          <select data-setsel="url_mode">
            <option value="internal" ${(st.url_mode || "internal") === "internal" ? "selected" : ""}>Interne Adresse von Home Assistant (Standard)</option>
            <option value="custom" ${st.url_mode === "custom" ? "selected" : ""}>Eigene Adresse</option>
          </select></label>
        ${st.url_mode === "custom"
          ? `<label class="row">Eigene Adresse <input class="curl" value="${this._esc(st.custom_url || (this._cfg.urls || {}).external || "")}" /></label>
             <div class="sub">Vorgefüllt mit der externen Adresse von Home Assistant.</div>`
          : `<div class="sub">${this._esc((this._cfg.urls || {}).internal || "")}</div>`}
      </details>
      <details class="sec" data-sec="Aussehen" ${this._secOpen("Aussehen")}><summary><h3>Aussehen</h3></summary>
        <h4>Schriftart</h4>
        <div class="fontsel">
          <button class="fontbtn" data-act="fonttoggle">
            <span class="fs" style="font-family:'ptl_${this._esc(cur.id)}'">${sample}</span>
            <span class="sub"><span>${this._esc(cur.label)}</span> ▾</span>
          </button>
          ${fontList}
        </div>
        <h4>Ausrichtung</h4>
        <label class="row"> ${info("orientation")}
          <select data-setsel="orientation">
            <option value="horizontal" ${!["vertical", "stacked"].includes(st.orientation) ? "selected" : ""}>Horizontal (Text entlang des Bands)</option>
            <option value="vertical" ${st.orientation === "vertical" ? "selected" : ""}>Vertikal (Text quer zum Band)</option>
            <option value="stacked" ${st.orientation === "stacked" ? "selected" : ""}>Senkrecht (Buchstaben untereinander)</option>
          </select></label>
        <details class="frame" ${(st.frame || "none") !== "none" ? "open" : ""}><summary><h4>Rahmen</h4></summary>
          <label class="row"> ${info("frame")}
            <select data-setsel="frame">${FRAMES.map(([k, l]) => `<option value="${k}" ${k === (st.frame || "none") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </details>
        <div class="sub" style="margin-top:10px">So sieht das Label aus (12-mm-Band, Beispiel):</div>
        ${this._preview ? `<img class="preview" src="${this._preview}" alt="Vorschau"/>` : ""}
      </details>
      <details class="sec" data-sec="Schnitt" ${this._secOpen("Schnitt")}><summary><h3>Schnitt</h3></summary>
        ${chk("auto_cut", "Automatisch abschneiden")}
        ${chk("half_cut", "Halbschnitt (Trägerband bleibt ganz)")}
        <div class="sub">Entweder ganzer Schnitt oder Halbschnitt – nur eins von beiden. Kettendruck geht mit beidem.</div>
        ${chk("chain", "Kettendruck (Band sparen, letztes Label nicht abschneiden)")}
      </details>
      <details class="sec" data-sec="Band und Ränder" ${this._secOpen("Band und Ränder")}><summary><h3>Band und Ränder</h3></summary>
        <label class="row">Rand vorn und hinten (mm) ${info("margin_mm")}
          <input type="number" min="1" max="30" step="0.5" data-num="margin_mm" value="${this._esc(st.margin_mm)}"/></label>
        <label class="row">Zusätzlicher Rand hinten zum Zentrieren (mm) ${info("trail_mm")}
          <input type="number" min="0" max="30" step="0.5" data-num="trail_mm" value="${this._esc(st.trail_mm ?? 0)}"/></label>
        <div class="sub">Der Drucker lässt vorne immer etwas Band frei (Abstand Druckkopf–Messer). Den gleichen Wert hier eintragen, dann sitzt der Inhalt mittig.</div>
        <label class="row">Maximale Labellänge (mm) ${info("max_len_mm")}
          <input type="number" min="0" max="1000" step="1" data-num="max_len_mm" placeholder="leer = ohne Begrenzung" value="${st.max_len_mm ? this._esc(st.max_len_mm) : ""}"/></label>
        <div class="sub">Leer lassen = Labels wie bisher. Mit Zahl wird der Inhalt verkleinert, bis das Label samt Rändern höchstens so lang ist.</div>
        <label class="row">Kopien pro Druck ${info("copies")}
          <input type="number" min="1" max="10" step="1" data-num="copies" value="${this._esc(st.copies)}"/></label>
      </details>
      <details class="sec" data-sec="Druckerfunktionen" ${this._secOpen("Druckerfunktionen")}><summary><h3>Druckerfunktionen</h3></summary>
        ${chk("high_res", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)")}
        ${chk("mirror", "Spiegelschrift (z. B. für Band hinter Glas)")}
        ${chk("invert", "Invertiert (weiße Schrift auf schwarzem Grund)")}
        <div class="sub">Was ein Drucker nicht kann, ist ausgegraut und wird bei ihm nicht verwendet.</div>
      </details>
      <details class="sec" data-sec="Drucker" ${this._secOpen("Drucker")}><summary><h3>Drucker</h3></summary>
        <h4>Drucker in Home Assistant</h4>
        ${this._printers().length > 1 ? `<label class="row">Standarddrucker ${info("default_printer")}
          <select data-setsel="default_printer">${this._printers().map((x) =>
            `<option value="${this._esc(x.id)}" ${x.id === st.default_printer ? "selected" : ""}>${this._esc(x.name)}</option>`).join("")}</select></label>
        <div class="sub">„Jetzt drucken“, Benachrichtigungen, automatisches Drucken und Automationen ohne Angabe nutzen den Standarddrucker. Im Druckdialog unter „Alle Optionen“ lässt sich ein anderer wählen.</div>` : ""}
        <div class="more"><button data-act="devpage" class="outline" ${this._cfg.printer_device_id ? "" : "disabled"}>Geräteseite öffnen</button></div>
        <div class="sub">Dort stehen die Knöpfe, Schalter und Sensoren des Druckers, z. B. Status, Bandbreite und Warteschlange.</div>
        <h4>Drucker an diesem Browser (USB)</h4>
        ${this._usbOk() ? `
        ${this._data.browser_printer
          ? '<div class="sub">Bei der Einrichtung wurde „USB am Webbrowser“ gewählt: P-Toucher druckt immer über einen Browser, in dem diese Seite offen ist – auch Aufträge aus Automationen.</div>'
          : chk("browser_usb", "Über diesen Browser per USB drucken")}
        <div class="more"><button data-act="usbpick" class="outline">${this._usbKnown() ? "Drucker neu auswählen …" : "Drucker auswählen …"}</button>
          <span class="sub">${this._usbName ? `Freigegeben: ${this._esc(this._usbName)}` : "Noch kein Drucker freigegeben."}</span></div>
        <div class="sub">Gilt nur für diesen Browser. Gedruckt wird nur, solange die P-Toucher-Seite offen ist. Automationen und das automatische Drucken neuer Geräte nutzen weiter den Drucker in Home Assistant.</div>
        <div class="sub">Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen.</div>`
        : `<div class="sub">${this._esc(this._usbWhy())}</div>`}
      </details>
      <details class="sec" data-sec="Aufräumen" ${this._secOpen("Aufräumen")}><summary><h3>Aufräumen</h3></summary>
        <div class="sub">Was wann von selbst aus den Listen verschwindet. 0 = nie.</div>
        <label class="row">Neue Geräte wandern nach … Stunden nach „Ausgeblendet“ ${info("keep_new_h")}
          <input type="number" min="0" max="8760" step="1" data-num="keep_new_h" value="${this._esc(st.keep_new_h ?? 24)}"/></label>
        <label class="row">Ausgeblendete werden nach … Tagen gelöscht ${info("keep_hidden_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_hidden_d" value="${this._esc(st.keep_hidden_d ?? 7)}"/></label>
        <label class="row">Gedruckte werden nach … Tagen gelöscht ${info("keep_printed_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_printed_d" value="${this._esc(st.keep_printed_d ?? 7)}"/></label>
        <label class="row">Offene Druckaufträge werden nach … Tagen gelöscht ${info("keep_queue_d")}
          <input type="number" min="0" max="365" step="1" data-num="keep_queue_d" value="${this._esc(st.keep_queue_d ?? 7)}"/></label>
        <div class="sub">Gelöscht wird nur aus den P-Toucher-Listen, die Geräte in Home Assistant bleiben.</div>
      </details>
      <details class="sec" data-sec="Allgemein" ${this._secOpen("Allgemein")}><summary><h3>Allgemein</h3></summary>
        <label class="row">Sprache ${info("language")}
          <select data-setsel="language">
            ${[["auto", "Automatisch (Home Assistant)"], ["de", "Deutsch"], ["en", "English"], ["fr", "Français"], ["es", "Español"], ["it", "Italiano"]]
              .map(([v, l]) => `<option value="${v}" ${(st.language || "auto") === v ? "selected" : ""}>${l}</option>`).join("")}
          </select></label>
        ${chk("show_sidebar", "In der Seitenleiste anzeigen")}
      </details>
      <details class="sec" data-sec="Schnittstellen" ${this._secOpen("Schnittstellen")}><summary><h3>Schnittstellen</h3></summary>
        ${chk("mqtt_enabled", "Druckaufträge über MQTT annehmen")}
        <label class="row">MQTT-Thema ${info("mqtt_topic")} <input class="mqtopic" value="${this._esc(st.mqtt_topic || "ptoucher")}"/></label>
        <div class="sub">Nutzt den MQTT-Broker von Home Assistant. Andere Programme (z. B. Node-RED, ioBroker, openHAB oder ein Skript) schicken an:</div>
        <pre class="mq">${this._esc(st.mqtt_topic || "ptoucher")}/print          {"lines": ["Zeile 1", "Zeile 2"], "qr": "https://…", "copies": 1}
${this._esc(st.mqtt_topic || "ptoucher")}/print          Zeile 1|Zeile 2
${this._esc(st.mqtt_topic || "ptoucher")}/print_device   {"entity_id": "light.kueche"}
${this._esc(st.mqtt_topic || "ptoucher")}/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3"}</pre>
        <div class="sub">Rückmeldung zu jedem Auftrag kommt auf <b>${this._esc(st.mqtt_topic || "ptoucher")}/job</b> (queued, printed, error). Mit "ref" im Auftrag lässt sich die Rückmeldung zuordnen, mit "options" lassen sich Druckoptionen setzen (z. B. {"frame": "round"}).</div>
      </details>
      <div class="resetbox"><button data-act="settingsreset" class="resetbtn">Alle Einstellungen auf Werkszustand zurücksetzen</button>
        <div class="sub">Drucker und Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.</div></div>
    </div>${saveBar}`;
  }

  _readCustom() {
    const r = this.shadowRoot;
    const v = (id) => (r.querySelector("#" + id) || {}).value;
    if (!r.querySelector("#cl1")) return;
    this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, v("cl" + i) || ""])),
      qrOn: !!(r.querySelector("#cqron") || {}).checked, qr: v("cqr") || "" };
  }

  _readCable() {
    const r = this.shadowRoot;
    if (!r.querySelector("#ktext")) return;
    this._cable = { text: r.querySelector("#ktext").value || "",
      dia: Number(r.querySelector("#kdia").value) || 6, kind: r.querySelector("#kkind").value || "flag",
      qr: (r.querySelector("#kqr") || {}).value || "" };
  }

  _cablePayload() {
    return { text: this._cable.text.trim(), diameter: this._cable.dia, kind: this._cable.kind, qr: (this._cable.qr || "").trim() };
  }

  _customPayload() {
    const c = this._custom;
    // Nur so viele Zeilen, wie aufs eingelegte Band passen
    return { lines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => c["l" + i] || "").filter((x) => x.trim()), qr: c.qrOn ? c.qr.trim() : "" };
  }

  // Eigenes Label und Kabellabel: gemeinsame Vorschau und gemeinsamer Druck
  _labelReq(cable) {
    this._readCustom();
    this._customJo();
    const jp = this._joPayload();
    const extra = { opts: jp.opts, copies: jp.copies, ...(jp.printer ? { printer: jp.printer } : {}) };
    if (cable) {
      this._readCable();
      const c = this._cablePayload();
      if (!c.text) return { err: "Bitte Text fürs Kabellabel eingeben." };
      return { prev: { lines: [c.text], cable: c, opts: jp.opts }, print: { lines: [], qr: "", cable: c, ...extra } };
    }
    const p = this._customPayload();
    if (!p.lines.length && !p.qr) return { err: "Bitte Text oder QR-Inhalt eingeben." };
    return { prev: { lines: p.lines, qr_text: p.qr, orientation: jp.opts.orientation, opts: jp.opts, ...(jp.printer ? { printer: jp.printer } : {}) },
      print: { lines: p.lines, qr: p.qr, ...extra } };
  }

  async _labelPreview(cable) {
    const key = cable ? "_kprev" : "_cprev";
    const req = this._labelReq(cable);
    if (req.err) { this[key] = ""; this._msg = req.err; this._render(); return; }
    try {
      const font = req.prev.opts.font || (this._cfg && this._cfg.settings.font) || "system";
      const r = await this._hass.callWS({ type: "ptoucher/preview", font, qr: false, ...req.prev });
      this[key] = "data:image/png;base64," + r.png;
      this._msg = "";
    } catch (e) {
      this._msg = "Vorschau fehlgeschlagen: " + (e.message || e);
    }
    this._render();
  }

  async _labelPrint(cable) {
    const req = this._labelReq(cable);
    if (req.err) { this._msg = req.err; this._render(); return; }
    try {
      const r = await this._printWS({ type: "ptoucher/print_custom", ...req.print });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  // Druckoptionen auf der Seite „Eigenes Label“: vorbelegt mit den Einstellungen
  _customJo() {
    if (this._joFor !== "custom" || !this._jo) { this._initJo({}); this._joFor = "custom"; }
  }

  async _customHist(act, cid) {
    const h = (this._data.custom || []).find((x) => x.id === cid);
    if (!h) return;
    this._readCustom(); this._readCable();
    if (act === "chuse") {
      // Text, QR-Code und Optionen in die Felder oben holen
      const l = h.lines || [];
      this._custom = { ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ["l" + i, l[i - 1] || ""])), qrOn: !!h.qr, qr: h.qr || "" };
      this._customJo();
      Object.assign(this._jo, h.opts || {});
      this._cprev = ""; this._render(); return;
    }
    if (act === "chdel") {
      if (!confirm("Aus dem Verlauf löschen?")) return;
      await this._hass.callWS({ type: "ptoucher/custom", action: "delete", custom_id: cid });
      await this._load(); return;
    }
    try {
      const r = await this._printWS({ type: "ptoucher/custom", action: "print", custom_id: cid });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    await this._load();
  }

  _customHtml() {
    const c = this._custom;
    if (!this._cfg && !this._cfgLoading) {
      // Schriften und Standardwerte fuer die Druckoptionen nachladen
      this._cfgLoading = true;
      this._hass.callWS({ type: "ptoucher/settings" }).then((cfg) => { this._cfg = cfg; this._joFor = null; this._render(); })
        .catch(() => {}).finally(() => { this._cfgLoading = false; });
    }
    this._customJo();
    const hist = this._data.custom || [];
    const frameL = Object.fromEntries(FRAMES);
    return `<div class="settings">
      <section>
        <h3>Eigenes Label ${this._tapeHint()}</h3>
        <div class="sub">Freier Text, wahlweise mit QR-Code (z. B. eine Webadresse oder ein WLAN-Code).</div>
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => `<label class="row">Zeile ${i} <input id="cl${i}" class="wide cline" value="${this._esc(c["l" + i] || "")}"/></label>`).join("")}
        <label class="row"><input type="checkbox" id="cqron" ${c.qrOn ? "checked" : ""}/> QR-Code dazu</label>
        <label class="row">QR-Inhalt <input id="cqr" class="wide" placeholder="z. B. https://..." value="${this._esc(c.qr)}"/></label>
        <div style="margin-top:8px">
          <button data-act="cprev">Vorschau</button>
          <button data-act="cprint" class="primary">Drucken</button>
        </div>
        ${this._cprev ? `<img class="preview" src="${this._cprev}" alt="Vorschau"/>` : ""}
      </section>
      <section>
        <h3>Kabellabel</h3>
        <div class="sub">Fahne: Text an beiden Enden, die Mitte wird ums Kabel gelegt und die Enden zusammengeklebt. Umwickeln: Text wiederholt, das Label wird ums Kabel gewickelt.</div>
        <label class="row">Text <input id="ktext" class="wide" value="${this._esc(this._cable.text)}"/></label>
        <label class="row">Kabeldurchmesser (mm) <input id="kdia" type="number" min="1" max="60" step="0.5" value="${this._esc(this._cable.dia)}"/></label>
        <label class="row">Art <select id="kkind">
          <option value="flag" ${this._cable.kind === "flag" ? "selected" : ""}>Fahne</option>
          <option value="wrap" ${this._cable.kind === "wrap" ? "selected" : ""}>Umwickeln</option></select></label>
        <label class="row">QR-Code (optional) <input id="kqr" class="wide" placeholder="z. B. Zielport, Patchfeld oder Webadresse – leer = kein QR-Code" value="${this._esc(this._cable.qr || "")}"/></label>
        <div style="margin-top:8px">
          <button data-act="kprev">Vorschau</button>
          <button data-act="kprint" class="primary">Drucken</button>
        </div>
        ${this._kprev ? `<img class="preview" src="${this._kprev}" alt="Vorschau"/>` : ""}
      </section>
      <details class="sec" data-sec="Druckoptionen" ${this._secOpen("Druckoptionen")}><summary><h3>Druckoptionen</h3></summary>
        <div class="sub">Gilt für „Eigenes Label“ und „Kabellabel“. Vorbelegt mit den Einstellungen. <button data-act="joresetc" class="flat">Auf Standard zurücksetzen</button></div>
        <div class="jomore">${this._joSections("printer")}${this._joSections("look")}</div>
      </details>
      ${hist.length ? `<section><h3>Verlauf</h3>
        <div class="sub">Eigene Labels bleiben hier, bis du sie löschst.</div>
        <table><tbody>${hist.map((h) => `<tr><td>${this._esc(h.lines.join(" · "))}${h.qr ? " · QR: " + this._esc(h.qr) : ""}${
          h.opts && h.opts.frame && h.opts.frame !== "none" ? ` <span class="sub">(${this._esc(frameL[h.opts.frame] || h.opts.frame)})</span>` : ""}</td>
          <td class="btns"><button data-act="chprint" data-cid="${h.id}">Erneut drucken</button>
            <button data-act="chuse" data-cid="${h.id}" class="flat">Übernehmen</button>
            <button data-act="chdel" data-cid="${h.id}" class="flat">Löschen</button></td></tr>`).join("")}</tbody></table>
      </section>` : ""}
    </div>`;
  }

  _rowHtml(r) {
    const areas = this._areas();
    const id = this._esc(r.device_id);
    const shown = r.name_by_user || r.name;
    const opts = ['<option value="">– kein Bereich –</option>'].concat(areas.map((a) =>
      `<option value="${this._esc(a.area_id)}" ${a.area_id === r.area_id ? "selected" : ""}>${this._esc(a.name)}</option>`)).join("");
    const added = r.added ? new Date(r.added * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    const printedAt = r.printed_at ? new Date(r.printed_at * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" }) : "";
    const open = this._open === r.device_id;
    const def = this._data.default_fields || ["name", "area", "qr"];
    const hideBtn = r.hidden
      ? `<button data-act="unhide" data-id="${id}" class="flat">Einblenden</button>`
      : (r.tracked ? `<button data-act="hide" data-id="${id}" class="flat" title="Ausblenden">Ausblenden</button>` : "");
    return `
      <tr class="${r.default_name ? "warn" : ""}">
        <td class="c"><input type="checkbox" class="sel" data-id="${id}" ${this._sel.has(r.device_id) ? "checked" : ""}/></td>
        <td><b>${this._esc(shown)}</b>
          ${r.default_name ? '<div class="hint">nur Standardname – gegebenenfalls umbenennen</div>' : ""}
          ${this._entsHtml(r)}</td>
        <td>${this._esc(r.area_name || "")}</td>
        <td>${this._esc(r.manufacturer)}<br><span class="sub">${this._esc(r.model)}</span></td>
        <td>${this._esc(r.integration)}</td>
        ${this._tab === "hidden" ? "" : `<td>${this._esc(this._tab === "printed" ? printedAt : added)}</td>`}
        <td class="c">${r.printed ? "✔" : ""}</td>
        <td class="btns">
          <button data-act="opts" data-id="${id}" class="primary">${r.printed ? "Erneut drucken" : "Label drucken"}</button>
          <a href="/config/devices/device/${id}">Gerät</a>
          ${hideBtn}
        </td>
      </tr>
      ${open ? `<tr class="opts"><td colspan="${this._tab === "hidden" ? 7 : 8}">${this._optsHtml(r, id, shown)}</td></tr>` : ""}`;
  }

  _initJo(r) {
    this._joFor = null;
    const st = (this._cfg && this._cfg.settings) || {};
    this._jo = {
      fields: [...(this._data.default_fields || ["name", "area", "qr"])],
      t_name: "", t_entity: "", t_area: "", t_integration: "", t_app: "", entCustom: false,
      font: st.font || "system", orientation: st.orientation || "horizontal", frame: st.frame || "none",
      auto_cut: !!st.auto_cut && !st.half_cut, half_cut: !!st.half_cut, chain: !!st.chain,
      high_res: !!st.high_res, mirror: !!st.mirror, invert: !!st.invert,
      margin_mm: st.margin_mm ?? 2, trail_mm: st.trail_mm ?? 0, max_len_mm: st.max_len_mm || "",
      copies: st.copies || 1,
      printer: (this._data && this._data.default_printer) || "",
    };
    this._joMore = false;
    this._joLast = 0;
  }

  // Geraet: Druckdialog mit den Optionen vom letzten Druck vorbelegen (deutlich gekennzeichnet)
  _applyLast(id) {
    const d = this._data || {};
    const r = [...(d.new || []), ...(d.printed || []), ...(d.hidden || []), ...((this._search || {}).results || this._search || [])]
      .find((x) => x && x.device_id === id);
    const last = r && r.last;
    if (!last || !last.fields) return;
    const jo = this._jo;
    jo.fields = [...last.fields];
    for (const [k, v] of Object.entries(last.texts || {})) jo["t_" + k] = v;
    for (const [k, v] of Object.entries(last.opts || {})) if (v !== null && v !== undefined) jo[k] = k === "max_len_mm" && !v ? "" : v;
    jo.copies = last.copies || jo.copies;
    if (last.printer && this._printers().some((x) => x.id === last.printer)) jo.printer = last.printer;
    this._joLast = last.at || 1;
  }

  _lastWhen() {
    try { return new Date(this._joLast * 1000).toLocaleString(LANG === "en" ? "en-GB" : LANG, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }); } catch (e) { return ""; }
  }

  _optsHtml(r, id, shown) {
    const jo = this._jo || {};
    const st = (this._cfg && this._cfg.settings) || {};
    const fonts = (this._cfg && this._cfg.fonts) || [];
    const fl = (k) => (FIELDS.find(([f]) => f === k) || [k, k])[1];
    const oriL = { horizontal: "Horizontal (Text entlang des Bands)", vertical: "Vertikal (Text quer zum Band)", stacked: "Senkrecht (Buchstaben untereinander)" };
    const fontL = (fonts.find((f) => f.id === st.font) || {}).label || st.font || "";
    const defs = this._fieldsOrdered(this._data.field_order).map(([k]) => k).filter((k) => (this._data.default_fields || []).includes(k)).map(fl).join(", ");
    const summary = `${this._printers().length > 1 ? this._pname(this._data.default_printer) + " · " : ""}${defs.split(", ").map(tr).join(", ")} · ${tr(fontL)} · ${tr(oriL[st.orientation] || oriL.horizontal)}${
      st.frame && st.frame !== "none" ? " · " + tr(Object.fromEntries(FRAMES)[st.frame] || "") : ""} · ${st.copies || 1} ×`;
    const ck = (k, l) => `<label class="row chk"><input type="checkbox" class="jo" data-k="${k}" ${jo[k] ? "checked" : ""}/> ${l}</label>`;
    const num = (k, l, min, max, step, ph = "") => `<label class="row">${l}
        <input type="number" class="jo" data-k="${k}" min="${min}" max="${max}" step="${step}" placeholder="${ph}" value="${this._esc(jo[k] ?? "")}"/></label>`;
    const more = this._joMore ? `
      <div class="jomore">
        ${this._joLast ? `<div class="lastnote">Vorbelegt mit den Optionen vom letzten Druck (${this._esc(this._lastWhen())}).</div>` : ""}
        ${this._joSections("printer")}
        <section><h4>Aufs Label ${this._tapeHint()}</h4>
          ${this._fieldsOrdered(this._data.field_order).map(([k, l]) => {
            const ph = { name: shown, entity: r.entity_id || "", area: r.area_name || "", integration: r.integration || "", app: r.app || "" }[k];
            // Entitaets-ID: bei mehreren Entitaeten Auswahlliste (oder eigener Text)
            const ents = (r && r.entities) || [];
            const entCustom = jo.entCustom || (jo.t_entity && !ents.includes(jo.t_entity));
            const entSel = k === "entity" && id !== "__sel" && ents.length > 1 && !entCustom
              ? `<select class="joent">${ents.map((e, i) => `<option value="${this._esc(e)}" ${(jo.t_entity ? jo.t_entity === e : i === 0) ? "selected" : ""}>${this._esc(e)}</option>`).join("")}<option value="__custom">Eigener Text …</option></select>` : "";
            return `<div class="jfrow"><label><input type="checkbox" class="jof" value="${k}" ${(jo.fields || []).includes(k) ? "checked" : ""}/> ${l}</label>${
              k === "qr" || id === "__sel" ? "" : entSel || `<input class="jo" data-k="t_${k}" placeholder="${this._esc(ph)}" value="${this._esc(jo["t_" + k])}"/>`}</div>`;
          }).join("")}
          ${id === "__sel" ? "" : '<div class="sub">Textfeld leer = wird so gedruckt, wie es grau darin steht.</div>'}
          <details class="xlines" ${XFIELDS.some((k) => (jo.fields || []).includes(k)) ? "open" : ""}><summary>Weitere Zeilen (freier Text)</summary>
            ${XFIELDS.map((k) => `<div class="jfrow"><label><input type="checkbox" class="jof" value="${k}" ${(jo.fields || []).includes(k) ? "checked" : ""}/> Zeile ${k.slice(1)}</label><input class="jo xtext" data-k="t_${k}" data-x="${k}" value="${this._esc(jo["t_" + k])}"/></div>`).join("")}
            <div class="sub">${id === "__sel" ? "Angehakte Zeilen mit Text kommen unter die anderen Zeilen – bei mehreren Geräten auf jedes Label." : "Angehakte Zeilen mit Text kommen unter die anderen Zeilen."}</div>
          </details>
        </section>
        ${this._joSections("look")}
        <div class="sub">${this._joLast ? "Vorbelegt mit den Optionen vom letzten Druck. Gilt nur für diesen Druck." : "Vorbelegt mit den Einstellungen. Gilt nur für diesen Druck."} <button data-act="joreset" data-id="${id}" class="flat">Auf Standard zurücksetzen</button></div>
        <button data-act="jopreview" data-id="${id}">Vorschau</button>
        <button data-act="printjo" data-id="${id}" class="primary">Mit diesen Optionen drucken</button>
        ${(this._joPrev || []).map((src) => `<img class="preview" src="${src}" alt="Vorschau"/>`).join("")}
      </div>` : "";
    return `
      ${this._joMore ? "" : `<div class="jostd"><button data-act="print" data-id="${id}" class="primary">Jetzt drucken</button>
        ${this._joLast ? `<span class="sub lastnote">Wie beim letzten Druck (${this._esc(this._lastWhen())}) – „Alle Optionen“ zeigt und ändert sie.</span>` : `<span class="sub">Standard: ${this._esc(summary)}</span>`}</div>`}
      <div style="margin-top:8px"><button data-act="jomore" data-id="${id}" class="flat">${this._joMore ? "Optionen ausblenden ▴" : "Alle Optionen ▾"}</button>
        <button data-act="close" data-id="${id}" class="flat">Abbrechen</button></div>
      ${more}`;
  }

  // Druckoptionen fuer einen einzelnen Druck: in den Geraete-Optionen und bei „Eigenes Label“/„Kabellabel“
  _joSections(part) {
    const jo = this._jo || {};
    const fonts = (this._cfg && this._cfg.fonts) || [];
    const oriL = { horizontal: "Horizontal (Text entlang des Bands)", vertical: "Vertikal (Text quer zum Band)", stacked: "Senkrecht (Buchstaben untereinander)" };
    // Funktionen des gewaehlten Druckers: was er nicht kann, wird ausgegraut
    const pid = jo.printer || (this._data && this._data.default_printer) || "";
    const prn = this._printers().find((x) => x.id === pid) || {};
    const caps = prn.caps || ((this._cfg && this._cfg.printers || []).find((x) => x.id === pid) || {}).caps || {};
    const ck = (k, l) => caps[k] === false
      ? `<label class="row chk off" title="Kann dieser Drucker nicht"><input type="checkbox" disabled/> ${l}</label>`
      : `<label class="row chk"><input type="checkbox" class="jo" data-k="${k}" ${jo[k] ? "checked" : ""}/> ${l}</label>`;
    const num = (k, l, min, max, step, ph = "") => `<label class="row">${l}
        <input type="number" class="jo" data-k="${k}" min="${min}" max="${max}" step="${step}" placeholder="${ph}" value="${this._esc(jo[k] ?? "")}"/></label>`;
    if (part === "printer") return `
        <section><h4>Drucker</h4>
          ${this._printers().length > 1 ? `<label class="row">Drucker <select class="jo" data-k="printer">${this._printers().map((x) =>
            `<option value="${this._esc(x.id)}" ${x.id === jo.printer ? "selected" : ""}>${this._esc(x.name)}${x.id === this._data.default_printer ? " (Standard)" : ""}</option>`).join("")}</select></label>` : ""}
          ${num("copies", "Kopien pro Druck", 1, 10, 1)}
        </section>
`;
    return `
        <section><h4>Schrift und Ausrichtung</h4>
          <label class="row">Schriftart <select class="jo" data-k="font">${fonts.map((f) =>
            `<option value="${this._esc(f.id)}" ${f.id === jo.font ? "selected" : ""}>${this._esc(f.label)}</option>`).join("")}</select></label>
          <label class="row">Ausrichtung <select class="jo" data-k="orientation">${Object.entries(oriL).map(([k, l]) =>
            `<option value="${k}" ${k === jo.orientation ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </section>
        <section class="framesec"><details class="frame" ${(jo.frame || "none") !== "none" ? "open" : ""}><summary><h4>Rahmen</h4></summary>
          <label class="row">Rahmen <select class="jo" data-k="frame">${FRAMES.map(([k, l]) =>
            `<option value="${k}" ${k === (jo.frame || "none") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        </details></section>
        <section><h4>Schnitt</h4>
          ${ck("auto_cut", "Automatisch abschneiden")}
          ${ck("half_cut", "Halbschnitt (Trägerband bleibt ganz)")}
          ${ck("chain", "Kettendruck (Band sparen, letztes Label nicht abschneiden)")}
        </section>
        <section><h4>Band und Ränder</h4>
          ${num("margin_mm", "Rand vorn und hinten (mm)", 1, 30, 0.5)}
          ${num("trail_mm", "Zusätzlicher Rand hinten zum Zentrieren (mm)", 0, 30, 0.5)}
          ${num("max_len_mm", "Maximale Labellänge (mm)", 0, 1000, 1, "leer = ohne Begrenzung")}
        </section>
        <section><h4>Druckerfunktionen</h4>
          ${ck("high_res", "Hohe Auflösung (360 dpi entlang des Bands, langsamer)")}
          ${ck("mirror", "Spiegelschrift (z. B. für Band hinter Glas)")}
          ${ck("invert", "Invertiert (weiße Schrift auf schwarzem Grund)")}
        </section>
`;
  }

  _joPayload() {
    const jo = this._jo || {};
    const texts = {};
    for (const k of ["name", "entity", "area", "integration", "app", ...XFIELDS]) if ((jo["t_" + k] || "").trim()) texts[k] = jo["t_" + k].trim();
    const opts = {
      font: jo.font, orientation: jo.orientation, frame: jo.frame || "none", auto_cut: !!jo.auto_cut, half_cut: !!jo.half_cut, chain: !!jo.chain,
      high_res: !!jo.high_res, mirror: !!jo.mirror, invert: !!jo.invert,
      margin_mm: Number(jo.margin_mm), trail_mm: Number(jo.trail_mm || 0),
      max_len_mm: jo.max_len_mm === "" ? 0 : Number(jo.max_len_mm),
    };
    return { fields: jo.fields || [], texts, opts,
      copies: Math.max(1, Math.min(10, Number(jo.copies) || 1)), printer: jo.printer || "" };
  }

  async _printJo(id) {
    const p = this._joPayload();
    if (!p.fields.length) { this._msg = "Bitte mindestens ein Feld auswählen."; this._render(); return; }
    await this._print(id, p);
  }

  async _joPreview(id) {
    const p = this._joPayload();
    if (!p.fields.length) { this._msg = "Bitte mindestens ein Feld auswählen."; this._render(); return; }
    // Mehrere ausgewaehlte Geraete: die ersten sechs Labels des Streifens zeigen
    const ids = id === "__sel" ? [...this._sel].slice(0, 6) : [id];
    const out = [];
    try {
      for (const did of ids) {
        const r = await this._hass.callWS({ type: "ptoucher/preview", font: p.opts.font || "system", device_id: did,
          fields: p.fields, texts: id === "__sel" ? Object.fromEntries(Object.entries(p.texts).filter(([k]) => XFIELDS.includes(k))) : p.texts, orientation: p.opts.orientation, opts: p.opts,
          ...(p.printer ? { printer: p.printer } : {}) });
        out.push("data:image/png;base64," + r.png);
      }
      this._msg = "";
    } catch (e) {
      this._msg = "Vorschau fehlgeschlagen: " + (e.message || e);
    }
    this._joPrev = out;
    this._render();
  }

  async _printSelected(extra) {
    const ids = [...this._sel];
    if (!ids.length) return;
    try {
      const r = await this._printWS({ type: "ptoucher/print_strip", device_ids: ids, ...(extra || {}) });
      this._msg = `Druckauftrag ${r.job} ist in der Warteschlange.`; this._follow(r);
    } catch (e) {
      this._msg = "Druckauftrag fehlgeschlagen: " + (e.message || e);
    }
    this._sel.clear();
    this._open = null;
    await this._load();
    if (this._tab === "search") await this._runSearch();
  }

  _selBar() {
    if (!this._sel.size) return "";
    const hideBtn = this._tab === "hidden"
      ? `<button data-act="unhidesel" class="outline">Ausgewählte einblenden (${this._sel.size})</button>`
      : `<button data-act="hidesel" class="outline">Ausgewählte ausblenden (${this._sel.size})</button>`;
    const delBtn = ["new", "printed", "hidden"].includes(this._tab)
      ? `<button data-act="forgetsel" class="outline">Aus der Liste löschen (${this._sel.size})</button>` : "";
    return `<div class="more"><button data-act="opts" data-id="__sel" class="primary">Ausgewählte drucken (${this._sel.size})</button>
      ${hideBtn}
      ${delBtn}
      <button data-act="clearsel" class="flat">Auswahl aufheben</button></div>
      ${this._open === "__sel" ? `<div class="opts selopts"><div class="sub">Die ausgewählten Labels kommen als ein Streifen in einem Durchgang heraus – das spart Band.</div>${this._optsHtml({}, "__sel", "")}</div>` : ""}`;
  }

  _table(rows, empty) {
    if (!rows.length) return `<div class="empty">${empty}</div>`;
    const all = rows.length && rows.every((r) => this._sel.has(r.device_id));
    return `<table><thead><tr><th class="c"><input type="checkbox" class="selall" ${all ? "checked" : ""} title="Alle auswählen"/></th><th>Name</th><th>Bereich</th><th>Hersteller / Modell</th><th>Integration</th>
      ${this._tab === "hidden" ? "" : `<th>${this._tab === "printed" ? "Gedruckt am" : "Hinzugefügt"}</th>`}<th>Gedruckt</th><th></th></tr></thead>
      <tbody>${rows.map((r) => this._rowHtml(r)).join("")}</tbody></table>`;
  }

  _queueHtml() {
    const q = (this._data.queue || []).filter((j) => j.status !== "fertig");
    if (!q.length) return '<div class="empty">Die Warteschlange ist leer.</div>';
    const failed = q.filter((j) => j.status === "Fehler");
    for (const id of [...this._qsel]) if (!q.some((j) => j.id === id && j.status !== "druckt")) this._qsel.delete(id);
    return `<div class="more">
        <button data-act="retrysel" class="primary" ${this._qsel.size ? "" : "disabled"}>Erneut versuchen${this._qsel.size ? ` (${this._qsel.size})` : ""}</button>
        <button data-act="clear" class="outline">Warteschlange leeren</button></div>
      <table><thead><tr><th class="c"><input type="checkbox" class="qselall" title="Alle auswählen" ${q.filter((j) => j.status !== "druckt").every((j) => this._qsel.has(j.id)) && this._qsel.size ? "checked" : ""}/></th><th>Nr.</th><th>Gerät</th><th>Inhalt</th><th>Status</th><th>Zeit</th><th></th></tr></thead><tbody>
      ${q.slice().reverse().map((j) => `
        <tr>
          <td class="c">${j.status !== "druckt" ? `<input type="checkbox" class="qsel" data-job="${j.id}" ${this._qsel.has(j.id) ? "checked" : ""}/>` : ""}</td>
          <td>${j.id}</td>
          <td>${this._esc(j.name)}${this._printers().length > 1 && j.printer ? `<div class="sub">${this._esc(this._pname(j.printer))}</div>` : ""}</td>
          <td>${this._esc(j.lines.join(" · "))}${j.qr ? " · QR" : ""}</td>
          <td class="st-${this._esc(j.status)}">${this._esc(j.status)}${j.error ? `<div class="sub">${this._esc(j.error)}</div>` : ""}</td>
          <td>${new Date((j.done || j.created) * 1000).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" })}</td>
          <td class="btns">
            ${j.status === "Fehler" ? `<button data-act="retry" data-job="${j.id}">Erneut</button>` : ""}
            ${j.status !== "druckt" ? `<button data-act="del" data-job="${j.id}" class="flat">Löschen</button>` : ""}
          </td>
        </tr>`).join("")}
      </tbody></table>`;
  }

  async _retryMany(ids) {
    for (const id of ids) await this._job(id, "retry");
    this._qsel.clear();
    this._msg = "Erneut in die Warteschlange gestellt.";
    await this._load();
  }

  _render() {
    const d = this._data;
    const p = d.printer || {};
    const pending = (d.queue || []).filter((j) => j.status !== "fertig").length;
    // Warteschlange, Gedruckt und Ausgeblendet liegen gemeinsam unter einem Reiter
    const group = ["queue", "printed", "hidden"];
    const inGroup = group.includes(this._tab);
    const tabs = [
      ["new", `Neue Geräte (${d.new.length})`],
      [inGroup ? this._tab : (pending ? "queue" : "printed"), `Labels (${pending} offen)`, inGroup],
      ["search", "Geräte suchen"],
      ["custom", "Eigenes Label"],
    ];
    const subtabs = inGroup ? `<div class="tabs sub">${[
      ["queue", `Warteschlange (${pending})`],
      ["printed", `Gedruckt (${(d.printed || []).length})`],
      ["hidden", `Ausgeblendet (${d.hidden.length})`],
    ].map(([k, l]) => `<button data-tab="${k}" class="${this._tab === k ? "on" : ""}">${l}</button>`).join("")}</div>` : "";
    let body = "";
    if (this._tab === "new") {
      const shown = d.new.slice(0, this._newLimit);
      body = this._table(shown, "Keine neuen Geräte.");
      if (d.new.length > this._newLimit) {
        body += `<div class="more"><button data-act="more">10 weitere anzeigen</button>
          <span class="sub">${shown.length} von ${d.new.length}</span></div>`;
      }
    }
    else if (this._tab === "printed") body = this._table(d.printed || [], "Noch keine gedruckten Geräte.");
    else if (this._tab === "hidden") body = this._table(d.hidden, "Keine ausgeblendeten Geräte.");
    else if (this._tab === "queue") body = this._queueHtml();
    else if (this._tab === "settings") body = this._settingsHtml();
    else if (this._tab === "custom") body = this._customHtml();
    else body = `<div class="search"><input id="q" placeholder="Gerät, Entität, Bereich, Hersteller oder Modell – z. B. Küche" value="${this._esc(this._query)}"/>
        <button data-act="search" class="primary">Suchen</button></div>
        <div class="row" style="flex-wrap:wrap;gap:14px;margin:6px 0 10px">${[["device", "Gerätename"], ["entity", "Entitäten"], ["area", "Bereich"], ["maker", "Hersteller / Modell"]].map(([k, l]) =>
          `<label><input type="checkbox" class="scope" value="${k}" ${(this._scope || ["device", "entity", "area", "maker"]).includes(k) ? "checked" : ""}/> ${l}</label>`).join("")}</div>
        ${this._table(this._search, this._query ? "Keine Treffer." : "Suchbegriff eingeben.")}`;

    const dot = p.ok === true ? "ok" : p.ok === false ? "bad" : "unk";
    const when = p.at ? " (" + new Date(p.at * 1000).toLocaleTimeString("de-DE") + ")" : "";

    // Waagerechte Scrollposition der Liste merken: sonst springt sie beim Neuaufbau (neue Daten) nach links
    const oldCard = this.shadowRoot.querySelector(".card");
    const keepX = oldCard && this._lastTab === this._tab ? oldCard.scrollLeft : 0;
    this._lastTab = this._tab;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; padding:16px; font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
                color: var(--primary-text-color); background: var(--primary-background-color); min-height:100vh; box-sizing:border-box; }
        h1 { font-size: 22px; font-weight: 400; margin: 4px 0 8px; }
        .printer { display:flex; align-items:center; gap:8px; margin-bottom: 10px; color: var(--secondary-text-color); }
        .dot { width:10px; height:10px; border-radius:50%; background: var(--disabled-text-color, #999); }
        .dot.ok { background: var(--success-color, #4caf50); } .dot.bad { background: var(--error-color, #db4437); }
        .tabs { display:flex; gap:4px; margin-bottom: 10px; flex-wrap: wrap; }
        .tabs button { border-radius: 18px; }
        .tabs button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
        .forder { display:flex; align-items:center; justify-content:space-between; max-width: 360px; } .forder .arrows button { padding: 2px 8px; min-width: 0; }
        .tabs.sub { margin-top: -4px; padding-left: 12px; } .tabs.sub button { font-size: 0.9em; padding: 4px 12px; }
        .msg { margin: 0 0 10px; color: var(--secondary-text-color); min-height: 1.2em; }
        .card { background: var(--card-background-color); border-radius: 12px; overflow-x:auto;
                box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0,0,0,.2)); }
        table { border-collapse: collapse; width: 100%; }
        th, td { padding: 8px 10px; border-bottom: 1px solid var(--divider-color); text-align:left; vertical-align: middle; }
        th { font-weight: 500; color: var(--secondary-text-color); font-size: 13px; }
        tr.warn td:first-child { border-left: 4px solid var(--warning-color, orange); }
        tr.opts td { background: var(--secondary-background-color); }
        tr.opts label { margin-right: 12px; white-space: nowrap; }
        input, select { font: inherit; padding: 6px; border-radius: 6px; border: 1px solid var(--divider-color);
                        background: var(--primary-background-color); color: var(--primary-text-color); }
        input.name, select { min-width: 160px; }
        .savebar { display:flex; gap:10px; align-items:center; margin:8px 0; }
        .unsaved { color: var(--warning-color, #db8b00); font-weight: 500; }
        .jostd { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
        .jomore { display:flex; flex-wrap:wrap; gap:16px; margin-top:10px; align-items:flex-start; }
        .jomore section { flex:1; min-width:260px; }
        .jomore h4 { margin:4px 0 6px; }
        pre.mq { background: var(--secondary-background-color); padding:8px 10px; border-radius:6px; overflow-x:auto; font-size:12px; margin:6px 0; }
        label.off { opacity:.45; cursor:not-allowed; }
        details.frame > summary { cursor:pointer; list-style:none; display:flex; align-items:center; gap:6px; }
        details.frame > summary::-webkit-details-marker { display:none; }
        details.frame > summary::before { content:"▸"; color: var(--secondary-text-color); transition: transform .15s; }
        details.frame[open] > summary::before { transform: rotate(90deg); }
        details.frame > summary h4 { margin:4px 0; }
        tr.opts .jomore label.row { display:flex; justify-content:space-between; align-items:center; gap:8px; white-space:normal; margin:4px 0; }
        .jomore input.jo:not([type]) { width:100%; box-sizing:border-box; margin:3px 0; }
        tr.opts .jomore label.row.chk { justify-content:flex-start; }
        .jfrow { display:flex; align-items:center; gap:10px; margin:4px 0; }
        .jfrow label { flex:0 0 130px; white-space:nowrap; }
        .jfrow input.jo { flex:1; margin:0; }
        .jfrow select.joent { flex:1; margin:0; min-width:0; max-width:100%; }
        .jomore > .sub, .jomore > button { flex-basis:100%; }
        .txts { margin: 8px 0; display:flex; gap:6px; flex-wrap:wrap; align-items:center; }
        .txts input { min-width: 140px; }
        .search { display:flex; gap:8px; padding: 12px; }
        .search input { flex: 1; }
        .hint { font-size: 12px; color: var(--warning-color, orange); margin-top: 2px; }
        .sub { font-size: 12px; color: var(--secondary-text-color); }
        .c { text-align:center; }
        .btns { white-space: nowrap; }
        .st-Fehler { color: var(--error-color, #db4437); } .st-fertig { color: var(--success-color, #4caf50); }
        button { font: inherit; padding: 6px 10px; border-radius: 6px; border: 1px solid var(--divider-color);
                 background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; margin-right: 4px; }
        button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
        button.flat { border: none; background: none; color: var(--secondary-text-color); }
        button.outline { background: none; color: var(--primary-color); border: 1px solid var(--primary-color); font-weight: 500; }
        a { color: var(--primary-color); margin-right: 6px; }
        .more { padding: 10px; display:flex; gap:10px; align-items:center; }
        .empty { padding: 24px; color: var(--secondary-text-color); }
        .settings { padding: 8px 16px 16px; }
        .settings section { margin: 8px 0 18px; }
        .settings h3 { font-size: 15px; font-weight: 500; margin: 10px 0 8px; }
        label.row { display:flex; align-items:center; gap:8px; margin: 6px 0; }
        label.row input[type=number] { width: 80px; }
        input.wide { flex: 1; max-width: 420px; }
        .fontsel { position: relative; display:inline-block; min-width: 320px; }
        .fontbtn { display:flex; flex-direction:column; align-items:flex-start; width:100%; padding: 8px 12px; }
        .fs { font-size: 22px; line-height: 1.3; }
        .fontlist { position:absolute; z-index:5; left:0; right:0; top:100%; margin-top:4px; max-height: 360px; overflow-y:auto;
                    background: var(--card-background-color); border:1px solid var(--divider-color); border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,.25); }
        .fontopt { padding: 8px 12px; cursor:pointer; display:flex; flex-direction:column; border-bottom:1px solid var(--divider-color); }
        .fontopt:hover { background: var(--secondary-background-color); }
        .fontopt.on { border-left: 4px solid var(--primary-color); }
        .fontopt { position: relative; }
        .fontdel { position:absolute; right:8px; top:8px; font-size:1em; color: var(--secondary-text-color); }
        .fontdel:hover { color: var(--error-color, #c00); }
        .fontadd { padding: 8px 12px; }
        img.preview { display:block; margin-top:6px; max-width:100%; background:#fff; border:1px solid var(--divider-color);
                      border-radius:4px; padding:6px; image-rendering: pixelated; }
        details.sec { border: 1px solid var(--divider-color); border-radius: 8px; padding: 0 12px; margin-bottom: 10px; background: var(--card-background-color); }
        details.sec > summary { cursor: pointer; list-style: none; display:flex; align-items:center; gap:8px; padding: 10px 0; }
        details.sec > summary::-webkit-details-marker { display:none; }
        details.sec > summary::before { content: "▸"; color: var(--secondary-text-color); transition: transform .15s; }
        details.sec[open] > summary::before { transform: rotate(90deg); }
        details.sec > summary h3 { margin: 0; }
        details.sec[open] { padding-bottom: 10px; }
        .lastnote { color: var(--warning-color, #e69500); }
        div.lastnote { flex-basis:100%; border-left:3px solid var(--warning-color, #e69500); padding:4px 8px; }
        details.ents summary { cursor:pointer; }
        details.ents .more { opacity:.7; white-space:nowrap; }
        details.ents > div { margin-top:2px; }
        .resetbox { margin-top:18px; padding-top:10px; border-top:1px solid var(--divider-color); }
        button.resetbtn { border:1px solid var(--error-color, #db4437); color: var(--error-color, #db4437); background: transparent; border-radius:6px; padding:6px 12px; cursor:pointer; }
        button.resetbtn:hover { background: rgba(219,68,55,.1); }
        .info { display:inline-block; margin-left:4px; color: var(--secondary-text-color); cursor: help; font-size: 0.95em; }
        .info:hover { color: var(--primary-color); }
        .settings h4 { margin: 14px 0 6px; font-size: 0.95em; color: var(--secondary-text-color); font-weight: 600; }
        .head { display:flex; align-items:center; justify-content:space-between; margin: 4px 0 8px; }
        .head h1 { margin: 0; }
        .gear { line-height: 0; background: none; border: none; cursor: pointer; color: var(--secondary-text-color); padding: 6px; border-radius: 50%; }
        .gear:hover, .gear.on { color: var(--primary-color); background: var(--secondary-background-color); }
        .note { margin: 0 0 8px; padding: 6px 10px; border-left: 3px solid var(--primary-color); background: var(--secondary-background-color); font-size: 0.9em; }
</style>
      <div class="head"><h1>P-Toucher</h1>
        <button data-tab="settings" class="gear ${this._tab === "settings" ? "on" : ""}" title="Einstellungen"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/></svg></button></div>
      ${(d.printers || []).length > 1
        ? `<div class="printer" style="flex-wrap:wrap">${d.printers.map((x) => `<span style="margin-right:14px"><span class="dot ${x.ok === true ? "ok" : (x.ok === false ? "bad" : "unk")}"></span>
             ${this._esc(x.name)}${x.id === d.default_printer ? " (Standard)" : ""}: ${this._esc(x.text || "")}</span>`).join("")}
           <button data-act="check" class="outline">⟳ Status prüfen</button></div>`
        : `<div class="printer"><span class="dot ${dot}"></span>
        <span>${this._esc(p.name || "Drucker")}: ${this._esc(p.text || "")}${this._esc(when)}</span>
        <button data-act="check" class="outline">⟳ Status prüfen</button></div>`}
      <div class="tabs">${tabs.map(([k, l, on]) => `<button data-tab="${k}" class="${on || this._tab === k ? "on" : ""}">${l}</button>`).join("")}</div>
      ${subtabs}
      ${this._usbOn() && this._usbOk() && this._usbName === "" ? '<div class="msg"><span class="unsaved">Für den Drucker am Browser ist noch kein Drucker freigegeben – Einstellungen → „Drucker auswählen …“, oder beim ersten Druck auswählen.</span></div>' : ""}
      <div class="msg">${this._esc(this._msg)}</div>
      <div class="card">${["new", "printed", "search", "hidden"].includes(this._tab) ? this._selBar() : ""}${body}</div>`;

    const root = this.shadowRoot;
    if (this._en()) translateTree(root);
    if (keepX) { const c = root.querySelector(".card"); if (c) c.scrollLeft = keepX; }
    root.querySelectorAll("button[data-tab]").forEach((b) => b.addEventListener("click", () => {
      if (this._tab === "settings" && Object.keys(this._draft || {}).length && b.dataset.tab !== "settings"
          && !confirm(tr("Ungespeicherte Änderungen verwerfen?"))) return;
      this._draft = {};
      this._tab = b.dataset.tab; this._open = null; this._msg = ""; this._fontOpen = false;
      if (this._tab === "settings" || (this._tab === "custom" && !this._cfg)) this._loadSettings(); else this._render();
    }));
    root.querySelectorAll("button[data-act]").forEach((b) => b.addEventListener("click", async () => {
      const id = b.dataset.id, job = Number(b.dataset.job);
      switch (b.dataset.act) {
        case "save": await this._save(id); await this._load(); if (this._tab === "search") await this._runSearch(); break;
        case "opts":
          if (!this._cfg) { try { this._cfg = await this._hass.callWS({ type: "ptoucher/settings" }); } catch (e) { /* ohne */ } }
          this._open = id; this._initJo(); this._applyLast(id); this._joPrev = []; this._render(); break;
        case "jomore": this._joMore = !this._joMore; this._render(); break;
        case "printjo": await this._printJo(id); break;
        case "jopreview": await this._joPreview(id); break;
        case "savesettings": await this._saveSettings(); break;
        case "close": this._open = null; this._render(); break;
        case "print": await this._print(id, this._joLast && this._open === id ? this._joPayload() : undefined); break;
        case "joreset": this._initJo(); this._joMore = true; this._joPrev = []; this._render(); break;
        case "joresetc": this._readCustom(); this._readCable(); this._initJo({}); this._joFor = "custom"; this._cprev = ""; this._render(); break;
        case "hide": await this._hide(id, true); break;
        case "unhide": await this._hide(id, false); break;
        case "retry": await this._job(job, "retry"); break;
        case "retrysel": await this._retryMany([...this._qsel]); break;
        case "del": await this._job(job, "delete"); break;
        case "check": await this._check(); break;
        case "more": this._newLimit += 10; this._render(); break;
        case "reprint": this._readCustom(); this._readCable(); await this._job(job, "reprint"); if (this._tab === "custom") this._msg = "Erneut in die Warteschlange gestellt."; this._render(); break;
        case "clear":
          if (confirm(tr("Alle offenen Aufträge aus der Warteschlange löschen?"))) {
            await this._hass.callWS({ type: "ptoucher/job", action: "clear" });
            await this._load();
          }
          break;
        case "search": await this._runSearch(); break;
        case "cprev": await this._labelPreview(false); break;
        case "chprint": case "chuse": case "chdel": await this._customHist(b.dataset.act, Number(b.dataset.cid)); break;
        case "cprint": await this._labelPrint(false); break;
        case "kprev": await this._labelPreview(true); break;
        case "kprint": await this._labelPrint(true); break;
        case "forgetsel": {
          const ids = [...this._sel];
          if (!confirm(tr(`${ids.length} Einträge aus der Liste löschen? Die Geräte in Home Assistant bleiben erhalten.`))) break;
          try { await this._hass.callWS({ type: "ptoucher/forget", device_ids: ids }); } catch (e) { this._msg = "Löschen fehlgeschlagen: " + (e.message || e); }
          this._sel.clear();
          if (!this._msg) this._msg = `${ids.length} aus der Liste gelöscht.`;
          await this._load();
          break;
        }
        case "hidesel": case "unhidesel": {
          const hide = b.dataset.act === "hidesel";
          const ids = [...this._sel];
          for (const d of ids) { try { await this._hass.callWS({ type: "ptoucher/hide", device_id: d, hidden: hide }); } catch (e) { /* weiter */ } }
          this._sel.clear();
          this._msg = hide ? `${ids.length} ausgeblendet. Zu finden unter „Ausgeblendet“.` : `${ids.length} wieder eingeblendet.`;
          await this._load();
          if (this._tab === "search") await this._runSearch();
          break;
        }
        case "clearsel": this._sel.clear(); this._render(); break;
        case "devpage":
          if (this._cfg && this._cfg.printer_device_id) {
            history.pushState(null, "", `/config/devices/device/${this._cfg.printer_device_id}`);
            window.dispatchEvent(new CustomEvent("location-changed"));
          }
          break;
        case "fup": case "fdown": {
          const st = { ...this._cfg.settings, ...(this._draft || {}) };
          const order = this._fieldsOrdered(st.field_order).map(([k]) => k).filter((k) => k !== "qr");
          const i = order.indexOf(b.dataset.k), j = b.dataset.act === "fup" ? i - 1 : i + 1;
          if (i >= 0 && j >= 0 && j < order.length) { [order[i], order[j]] = [order[j], order[i]]; this._stage("field_order", order); }
          break;
        }
        case "usbpick": await this._usbPick(); await this._usbInfo(); break;
        case "fonttoggle": this._fontOpen = !this._fontOpen; this._render(); break;
        case "settingsreset":
          if (!confirm(tr("Wirklich alle Einstellungen auf Werkszustand zurücksetzen? Drucker, Verlauf und Warteschlange bleiben erhalten."))) break;
          try { await this._hass.callWS({ type: "ptoucher/settings_reset" }); this._draft = {}; await this._loadSettings(); await this._load(); this._msg = "Einstellungen auf Werkszustand zurückgesetzt."; } catch (e) { this._msg = String(e.message || e); }
          this._render(); break;
        case "fontrestore":
          try { await this._hass.callWS({ type: "ptoucher/font_restore" }); await this._loadSettings(); } catch (e) { /* egal */ }
          this._render(); break;
      }
    }));
    root.querySelectorAll("details.ents").forEach((d) => d.addEventListener("toggle", () => {
      this._entOpen = this._entOpen || new Set();
      if (d.open) this._entOpen.add(d.dataset.dev); else this._entOpen.delete(d.dataset.dev);
    }));
    root.querySelectorAll("a[data-ent]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        detail: { entityId: a.dataset.ent }, bubbles: true, composed: true,
      }));
    }));
    root.querySelectorAll("input.name[data-id]").forEach((el) => el.addEventListener("change", async () => {
      await this._save(el.dataset.id);
      await this._load();
      if (this._tab === "search") await this._runSearch();
    }));
    root.querySelectorAll("input.qsel").forEach((c) => c.addEventListener("change", () => {
      const id = Number(c.dataset.job);
      if (c.checked) this._qsel.add(id); else this._qsel.delete(id);
      this._render();
    }));
    root.querySelectorAll("input.qselall").forEach((c) => c.addEventListener("change", () => {
      root.querySelectorAll("input.qsel").forEach((x) => { const id = Number(x.dataset.job); if (c.checked) this._qsel.add(id); else this._qsel.delete(id); });
      this._render();
    }));
    root.querySelectorAll("input.sel").forEach((c) => c.addEventListener("change", () => {
      if (c.checked) this._sel.add(c.dataset.id); else this._sel.delete(c.dataset.id);
      this._render();
    }));
    root.querySelectorAll("input.selall").forEach((c) => c.addEventListener("change", () => {
      root.querySelectorAll("input.sel").forEach((x) => { if (c.checked) this._sel.add(x.dataset.id); else this._sel.delete(x.dataset.id); });
      this._render();
    }));
    root.querySelectorAll("input.curl").forEach((c) => c.addEventListener("change", () => this._stage("custom_url", c.value.trim())));
    root.querySelectorAll("input.mqtopic").forEach((c) => c.addEventListener("change", () => this._stage("mqtt_topic", c.value.trim())));
    root.querySelectorAll("select[data-setsel]").forEach((c) => c.addEventListener("change", () => this._stage(c.dataset.setsel, c.value)));
    root.querySelectorAll(".fontopt").forEach((o) => o.addEventListener("click", async (e) => {
      if (e.target.closest(".fontdel")) return;
      this._fontOpen = false;
      this._stage("font", o.dataset.font);
    }));
    root.querySelectorAll(".fontdel").forEach((b) => b.addEventListener("click", async (e) => {
      e.stopPropagation();
      const fid = b.dataset.fontdel;
      const f = (this._cfg.fonts || []).find((x) => x.id === fid) || {};
      if (f.user && !confirm(`„${f.label}“ löschen?`)) return;
      try {
        await this._hass.callWS({ type: "ptoucher/font_remove", font: fid });
        await this._loadSettings();
      } catch (err) { this._msg = "Entfernen fehlgeschlagen: " + (err.message || err); }
      this._render();
    }));
    const ff = root.querySelector("#fontfile");
    if (ff) ff.addEventListener("change", async () => {
      const file = ff.files && ff.files[0];
      if (!file) return;
      if (file.size > 2500000) { this._msg = "Die Schriftdatei ist zu groß (höchstens 2,5 MB)."; this._render(); return; }
      try {
        const buf = new Uint8Array(await file.arrayBuffer());
        const r = await this._hass.callWS({ type: "ptoucher/font_add", name: file.name, data: this._b64(buf) });
        await this._loadSettings();
        this._stage("font", r.id);
        this._msg = `Schrift „${file.name}“ hinzugefügt.`;
      } catch (err) { this._msg = "Schrift hinzufügen fehlgeschlagen: " + (err.message || err); }
      this._render();
    });
    // Ganzer Schnitt oder Halbschnitt: nur eins von beiden (Kettendruck geht mit beidem)
    const CUT_PAIR = { auto_cut: "half_cut", half_cut: "auto_cut", ask_on_new: "auto_print", auto_print: "ask_on_new" };
    root.querySelectorAll("details.sec").forEach((d) => d.addEventListener("toggle", () => {
      if (!this._secs) this._secs = new Set();
      if (d.open) this._secs.add(d.dataset.sec); else this._secs.delete(d.dataset.sec);
    }));
    root.querySelectorAll("input.ntgt").forEach((c) => c.addEventListener("change", () =>
      this._stage("notify_targets", [...root.querySelectorAll("input.ntgt")].filter((x) => x.checked).map((x) => x.value))));
    root.querySelectorAll("input[data-set]").forEach((c) => c.addEventListener("change", () => {
      const other = CUT_PAIR[c.dataset.set];
      if (other && c.checked) { this._stage(other, false); this._stage(c.dataset.set, true, true); return; }
      this._stage(c.dataset.set, c.checked);
    }));
    root.querySelectorAll("input[data-num]").forEach((c) => c.addEventListener("change", () =>
      this._stage(c.dataset.num, c.dataset.num === "max_len_mm" && c.value === "" ? 0 : Number(c.value))));
    root.querySelectorAll("input[data-field]").forEach((c) => c.addEventListener("change", () => {
      const f = [...root.querySelectorAll("input[data-field]")].filter((x) => x.checked).map((x) => x.value);
      if (!f.length) { c.checked = true; this._msg = "Mindestens ein Feld muss aktiv bleiben."; this._render(); return; }
      this._stage("default_fields", f);
    }));
    root.querySelectorAll(".jo").forEach((el) => el.addEventListener(el.tagName === "INPUT" && el.type !== "checkbox" ? "input" : "change", () => {
      if (!this._jo) return;
      this._jo[el.dataset.k] = el.type === "checkbox" ? el.checked : el.value;
      if (el.dataset.k === "printer") { this._readCustom(); this._readCable(); this._render(); return; }
      const other = { auto_cut: "half_cut", half_cut: "auto_cut" }[el.dataset.k];
      if (other && el.checked) {
        this._jo[other] = false;
        const o = root.querySelector(`.jo[data-k="${other}"]`);
        if (o) o.checked = false;
      }
    }));
    // Entitaet aus der Liste waehlen: Feld anhaken; „Eigener Text …“ zeigt das Textfeld
    root.querySelectorAll("select.joent").forEach((el) => el.addEventListener("change", () => {
      if (!this._jo) return;
      if (el.value === "__custom") { this._jo.entCustom = true; this._jo.t_entity = ""; this._render(); return; }
      const first = el.options[0].value;
      this._jo.t_entity = el.value === first ? "" : el.value;
      const box = root.querySelector('.jof[value="entity"]');
      if (box && !box.checked) { box.checked = true; box.dispatchEvent(new Event("change")); }
    }));
    // Freie Zusatzzeile: beim Tippen automatisch anhaken
    root.querySelectorAll("input.xtext").forEach((el) => el.addEventListener("input", () => {
      const box = root.querySelector(`.jof[value="${el.dataset.x}"]`);
      if (box && el.value.trim() && !box.checked) { box.checked = true; box.dispatchEvent(new Event("change")); }
    }));
    root.querySelectorAll(".jof").forEach((el) => el.addEventListener("change", () => {
      if (!this._jo) return;
      this._jo.fields = [...root.querySelectorAll(".jof")].filter((x) => x.checked).map((x) => x.value);
    }));
    const q = root.querySelector("#q");
    if (q) {
      q.addEventListener("keydown", (e) => { if (e.key === "Enter") { clearTimeout(this._qt); this._runSearch(); } });
      // Suche schon beim Tippen (kurz warten, bis die Eingabe ruht)
      q.addEventListener("input", () => {
        clearTimeout(this._qt);
        this._qt = setTimeout(async () => {
          const pos = q.selectionStart;
          await this._runSearch();
          const n = this.shadowRoot.querySelector("#q");
          if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* egal */ } }
        }, 300);
      });
    }
    root.querySelectorAll("input.scope").forEach((c) => c.addEventListener("change", () => {
      const sc = [...root.querySelectorAll("input.scope")].filter((x) => x.checked).map((x) => x.value);
      this._scope = sc.length ? sc : ["device", "entity", "area", "maker"];
      this._runSearch();
    }));
  }
}
if (!customElements.get("ptoucher-panel")) customElements.define("ptoucher-panel", PtouchLabelPanel);
