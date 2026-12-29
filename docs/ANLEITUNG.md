# P-Toucher – Anleitung

🇬🇧 [English guide](GUIDE.md) · ⚡ [Kurzanleitung](KURZANLEITUNG.md) · [Zurück zur README](../README.de.md)

P-Toucher druckt Labels für deine Geräte in Home Assistant auf einem Brother P-Touch: Name, Bereich und ein QR-Code, der direkt zur Geräteseite führt. Diese Anleitung geht alles der Reihe nach durch. Die roten Rahmen in den Bildern zeigen, wo du klicken musst.

---

## Inhalt

- [1. Ersten Drucker einrichten](#1-ersten-drucker-einrichten)
- [2. Weitere Drucker](#2-weitere-drucker)
- [3. Die P-Toucher-Seite](#3-die-p-toucher-seite)
  - [Erkannte Geräte](#erkannte-geräte)
- [4. Ein Label drucken](#4-ein-label-drucken)
  - [Standard und einzelner Druck](#standard-und-einzelner-druck)
- [5. Nachfrage aufs Handy](#5-nachfrage-aufs-handy)
- [6. Labels: Warteschlange, Gedruckt, Ausgeblendet](#6-labels-warteschlange-gedruckt-ausgeblendet)
- [7. Gerät suchen](#7-gerät-suchen)
- [8. Eigenes Label](#8-eigenes-label)
  - [Wie viele Zeilen passen?](#wie-viele-zeilen-passen)
- [9. Kabellabel](#9-kabellabel)
  - [Ziel: Gerät, Port und QR-Code](#ziel-gerät-port-und-qr-code)
  - [Text auf dem Label](#text-auf-dem-label)
  - [Form: Fahne oder Umwickeln](#form-fahne-oder-umwickeln)
  - [Bild und Anordnung](#bild-und-anordnung)
  - [Vorschau und Drucken](#vorschau-und-drucken)
- [10. Einstellungen](#10-einstellungen)
  - [Bild und Anordnung](#bild-und-anordnung-1)
  - [Schnitt](#schnitt)
  - [Druckerfunktionen](#druckerfunktionen)
  - [Automatisch ausschalten](#automatisch-ausschalten)
  - [Aufräumen](#aufräumen)
- [11. Automationen](#11-automationen)
  - [Andere Programme über MQTT](#andere-programme-über-mqtt)
- [12. Wenn etwas nicht klappt](#12-wenn-etwas-nicht-klappt)


## 1. Ersten Drucker einrichten

**Einstellungen → Geräte & Dienste → Integration hinzufügen → P-Toucher.** Zuerst wählst du die Sprache, dann, wie der Drucker angeschlossen ist:

![Auswahl des Anschlusses](img/11_addprinter.png)

| Menüpunkt | Wann |
|---|---|
| **Bluetooth-Drucker suchen** | Der P-Touch koppelt mit einem Bluetooth-Adapter des Home-Assistant-Servers. |
| **USB am Home-Assistant-Server** | Der P-Touch hängt per USB am Rechner, auf dem Home Assistant läuft. |
| **USB am Webbrowser** | Der P-Touch hängt am Rechner, auf dem du die P-Toucher-Seite öffnest. Geht nur in Chrome oder Edge und nur über HTTPS. |
| **WLAN / Netzwerk** (ungetestet) | Netzwerkmodelle über Port 9100. |

P-Toucher sucht dann nach passenden Druckern. Blattdrucker und andere Modelle, die keine P-Touch sind, werden als ungeeignet markiert. Nach der Verbindungsprüfung legst du fest, was standardmäßig aufs Label kommt, welche Schrift du willst und welche Adresse im QR-Code steht.

> **Tipp:** Beim P-Touch muss „Editor Lite“ aus sein. Unter Windows kann der Brother-Druckertreiber den Drucker belegen, dann klappt der Druck über den Browser nicht.

## 2. Weitere Drucker

Auf der Seite der Integration oben rechts **Drucker hinzufügen** und dieselben Schritte durchgehen:

![Drucker hinzufügen](img/10_integration.png)

Jeder Drucker trägt seinen echten Gerätenamen und die Anschlussart, zum Beispiel `PT-P710BT3643 (Bluetooth)` oder `PT-P710BT (Browser)`. Ein Drucker am Browser übernimmt beim ersten **Status prüfen** seinen echten Modellnamen.

Das gemeinsame Gerät **P-Toucher** (Warteschlange, letzter Druck, Einstellungen) gehört zu allen Druckern. Einer der Drucker ist der **Standarddrucker**. Den legst du in den Einstellungen unter *Drucker* fest.

## 3. Die P-Toucher-Seite

P-Toucher bringt eine eigene Seite in der Seitenleiste mit:

![Die P-Toucher-Seite](img/01_main.png)

- Oben steht der Zustand jedes Druckers. **⟳ Status prüfen** prüft alle Drucker, den am Browser prüft der Browser selbst.
- Darunter die Reiter **Gerätelabel**, **Kabellabel**, **Eigenes Label** und **Labels**. Am Reiter **Gerätelabel** steht, wie viele neue Geräte warten, etwa „Gerätelabel (2 neu)“. Darin stehen oben unter **Erkannte Geräte** die neuen Geräte – die Überschrift steht auch da, wenn die Liste leer ist – und darunter **Gerät suchen**. Mit dem Häkchen **Vorschau laden** neben der Überschrift siehst du bei jedem neuen Gerät schon vorab, wie sein Label mit den Standardeinstellungen herauskommt. Dasselbe Häkchen steht auch bei **Gerät suchen** und zeigt dann die Vorschau für jeden Treffer; beide schalten gemeinsam um. Der Knopf **Liste leeren** rechts neben der Überschrift blendet alle erkannten Geräte auf einmal aus; danach steht dort ein Hinweis, dass du sie unter **Labels** → **Ausgeblendet** findest und dort wieder einblenden kannst.
- Das **Zahnrad** oben rechts öffnet die Einstellungen.

### Erkannte Geräte

Hier landet jedes Gerät, das neu in Home Assistant auftaucht. Mit **Label drucken** öffnest du den Druckdialog.

Mehrere Geräte auf einmal: links anhaken, dann **Ausgewählte drucken**, **Ausgewählte ausblenden** oder **Aus der Liste löschen**. **Ausgewählte drucken** bietet dieselben Optionen wie der Einzeldruck. Die Labels kommen dann als ein Streifen in einem Durchgang heraus, das spart den Vorlauf vor jedem Label. Mit Halbschnitt hängen sie zusammen und lassen sich einzeln abziehen.

Geräte ohne Entität tauchen hier nicht auf, zum Beispiel WLAN-Geräte, die nur der Router gesehen hat. Über die Suche darunter findest und druckst du sie trotzdem. Ein neues Gerät erscheint ohne Neuladen nach wenigen Sekunden in der Liste und verschwindet wieder, sobald sein Label gedruckt ist.

## 4. Ein Label drucken

![Druckdialog](img/02_print.png)

**Jetzt drucken** druckt sofort mit den Standardeinstellungen auf dem Standarddrucker. Die Zeile daneben zeigt, was gedruckt wird.

Unter **Alle Optionen** kannst du für diesen einen Druck alles anpassen:

![Alle Optionen](img/03_options.png)

- **Drucker** – einen anderen Drucker als den Standarddrucker wählen.
- **Aufs Label** – Name, Entitäts-ID, Bereich, Integration, App und QR-Code an- oder abwählen (ab Werk sind Name, Bereich und QR-Code an), dazu bis zu acht freie Zeilen. In den Textfeldern kannst du einen abweichenden Text nur fürs Label eintragen. Leer bedeutet: so, wie es grau darin steht. Hat das Gerät mehrere Entitäten, wählst du bei der Entitäts-ID aus einer Liste, welche aufs Label kommt; „Eigener Text …“ öffnet stattdessen ein Textfeld.
- **Schrift und Ausrichtung** – Schriftart und ob der Text entlang des Bands, quer oder Buchstabe für Buchstabe untereinander steht.
- **Schnitt**, **Band und Ränder**, **Druckerfunktionen** – nur im Expertenmodus sichtbar: Schnitt, Ränder, maximale Länge, Kopien, hohe Auflösung, Spiegelschrift, Invertiert.
- **Vorschau** – zeigt das Label mit genau diesen Einstellungen, bevor du druckst.

### Standard und einzelner Druck

Die **Einstellungen** geben nur die Standardwerte vor. Jeder einzelne Druck bekommt seine eigenen Optionen mit: Was du unter *Alle Optionen* änderst, gilt nur für diesen Druck und ändert die Einstellungen nicht. Mit **Auf Standard zurücksetzen** holst du in jedem Druckdialog wieder die Werte aus den Einstellungen.

**Erneut drucken:**

- **Gerät aus „Gedruckt“** – der Druckdialog ist mit den Optionen vom letzten Druck dieses Geräts vorbelegt: gleiche Felder, gleiche Texte, gleicher Rahmen und so weiter. Ein farbiger Hinweis zeigt das an, mit Datum und Uhrzeit des letzten Drucks. „Jetzt drucken“ druckt dann genau so wie beim letzten Mal; „Auf Standard zurücksetzen“ nimmt wieder die Einstellungen.
- **Warteschlange, „Erneut“** – der Auftrag wird unverändert wiederholt.
- **Eigenes Label und Kabellabel unter „Gedruckt“** – „Erneut drucken“ öffnet den passenden Reiter mit Inhalt und Optionen vom letzten Druck und gleich den Druckdialog mit Vorschau; „Übernehmen“ holt Text und Optionen nur in die Felder.

**Abbrechen** im Druckdialog verwirft alles, was im Dialog geändert wurde. Kam man über „Erneut drucken“, geht es zurück zu „Gedruckt“, und das eigene Label bzw. Kabellabel steht wieder so da wie vorher.

> **Gut zu wissen:** Wer den Namen in der Tabelle selbst ändert, benennt das Gerät auch in Home Assistant um. Nur fürs Label änderst du ihn im Druckdialog oder unter *Eigenes Label*.

## 5. Nachfrage aufs Handy

In den Einstellungen unter **Neue Geräte** wählst du eins von beiden:

![Neue Geräte](img/04_settings.png)

- **Bei neuen Geräten nachfragen** (ab Werk aus) – Handys mit der Home-Assistant-App anhaken. Sie bekommen bei jedem neuen Gerät eine Nachricht mit dem Knopf **Drucken**. Ohne angehaktes Handy erscheint die Frage nur in den Benachrichtigungen von Home Assistant, mit einem Link zum Druckdialog.
- **Neue Geräte sofort automatisch drucken** – jedes neue Gerät druckt sofort ein Label, ohne zu fragen. Das kostet viel Band.

Ist das Label gedruckt, verschwindet die Nachricht vom Handy und aus Home Assistant. Löschst du ein Gerät aus der Liste, verschwindet seine Frage ebenfalls.

## 6. Labels: Warteschlange, Gedruckt, Ausgeblendet

Der Reiter **Labels** hat drei Listen. In allen dreien zeigt P-Toucher zu jedem Label ein kleines Vorschaubild. Mit dem Häkchen **Vorschau laden** schaltest du das aus, etwa wenn Home Assistant auf schwacher Hardware läuft – jedes Bild wird dort einmal berechnet. Die Wahl gilt für alle drei Listen und den Verlauf beim eigenen Label.

**✂ Vorschub und Schnitt** steht über allen drei Listen. Der Knopf schiebt das Band etwas vor und schneidet es ab – praktisch nach Kettendruck oder Halbschnitt, wenn das letzte Label noch im Drucker hängt. Dazu schickt er ein kurzes leeres Label; der Drucker schneidet dabei das hängende Label ab. Das leere Stück bleibt im Drucker und wird zum Anfang des nächsten Labels. Der Auftrag läuft wie jeder andere über die Warteschlange und den Standarddrucker.

**Warteschlange** – alles, was noch gedruckt werden soll oder einen Fehler hatte:

![Warteschlange](img/07_queue.png)

Unter *Status* steht, was schiefging. Ist der Drucker wieder bereit, druckst du den Auftrag mit **Erneut**. Mehrere Aufträge hakst du links an und druckst sie mit **Erneut versuchen** noch einmal oder entfernst sie mit **Löschen** – gelöscht werden nur die angehakten. Fehlgeschlagene Aufträge werden nicht von selbst wiederholt, damit nicht unbemerkt Band verbraucht wird. Dasselbe gilt nach einem Neustart von Home Assistant: Aufträge, die noch offen waren, bleiben mit dem Hinweis „Nach einem Neustart angehalten“ stehen, bis du sie mit **Erneut** druckst – so kommt nichts doppelt heraus.

**Gedruckt** – alles, was schon gedruckt wurde, in einer Liste, neueste zuerst: Gerätelabels, eigene Labels und Kabellabel. Die Knöpfe darüber filtern nach Herkunft: **Alle**, **Gerätelabels**, **Eigene Labels** oder **Kabellabel**, jeweils mit Anzahl. **Erneut drucken** öffnet den Druckdialog mit Vorschau, vorbelegt mit Inhalt und Optionen vom letzten Druck – bei eigenen Labels und Kabellabeln im jeweiligen Reiter, wo du vor dem Druck noch alles ändern kannst; jedes Label zeigt eine kleine Vorschau, so wie es gedruckt wurde – spätere Änderungen in den Einstellungen (etwa eine andere Schrift) ändern weder die Vorschau noch „Erneut drucken“, und bei eigenen Labels und Kabellabeln nimmt **Löschen** sie ohne Rückfrage aus der Liste. Dasselbe Label mit denselben Optionen steht nur einmal da und rückt beim nächsten Druck nach oben.

![Gedruckt](img/08_printed.png)

Ein gelber Balken mit „nur Standardname“ heißt: Das Gerät hat noch seinen technischen Namen, zum Beispiel eine Zigbee-Adresse. Benenne es vor dem Druck am besten um.

**Ausgeblendet** – Geräte, die du nicht drucken willst. Von hier aus kannst du sie wieder einblenden oder endgültig aus der Liste löschen.

## 7. Gerät suchen

Die Suche steht im Reiter **Gerätelabel** in einem eigenen Kasten unter dem Kasten der neuen Geräte. Geräte, die schon oben als neu stehen, tauchen in den Treffern nicht noch einmal auf.

![Suche](img/09_search.png)

Die Suche startet schon beim Tippen. Mit den Haken darunter legst du fest, worin gesucht wird: Gerätename, Entitäten, Bereich, Hersteller und Modell. Die Suche findet alle Geräte in Home Assistant, auch ältere und solche ohne Entität.

Jedes Gerät steht dort – wie in allen Listen – in einer Zeile. Unter dem Namen steht, wie viele Entitäten das Gerät hat (etwa „3 Entitäten“ für Temperatur, Luftfeuchtigkeit und Luftdruck); ein Tipp darauf klappt sie alle auf. Ein Tipp auf eine Entität öffnet sie in Home Assistant.

## 8. Eigenes Label

![Eigenes Label](img/06_custom.png)

- **Zeilen** – bis zu zwölf Zeilen freier Text (Empfehlung je Bandbreite siehe „Wie viele Zeilen passen?“), auf Wunsch mit QR-Code, zum Beispiel einer Webadresse oder dem WLAN-Zugang. Zeile 1 bis 4 sind offen, Zeile 5 bis 12 stehen unter „Weitere Zeilen“. **Vorschau** zeigt das Label vorher.
- **Lage des QR-Codes** – direkt unter dem QR-Inhalt: links, rechts, oben, unten oder beidseitig.
- **Bild** – darunter, zum Aufklappen: Bild hochladen oder Icon wählen und festlegen, wo es sitzt (links, rechts, oben, unten oder beidseitig).
- **Drucken …** – öffnet den Druckdialog wie bei den Geräten: „Jetzt drucken“ mit den Einstellungen, oder „Alle Optionen“ für Drucker, Schrift, Ausrichtung, **Rahmen**, Schnitt, Ränder und Kopien nur für diesen Druck. Die Vorschau zeigt genau das, was gedruckt wird.
- **Alles zurücksetzen** – leert nach einer Rückfrage alle Zeilen und den QR-Code und setzt Bild und Anordnung auf die Einstellungen zurück. Der Verlauf bleibt.
- **Verlauf** – jedes Label, das du hier auf dieser Seite druckst, landet gleich beim Klick auf „Drucken“ hier – auch wenn der Druck danach nicht klappt – und bleibt stehen, bis du es löschst, mit einer kleinen Vorschau davor. Labels aus Automationen, über MQTT oder über „Erneut drucken“ unter „Gedruckt“ kommen nicht hinein – die findest du unter Labels → Gedruckt. **Erneut drucken** druckt es gleich nochmal, **Übernehmen** holt Text, QR-Code und Optionen zum Bearbeiten in die Felder. **Löschen** nimmt es ohne Rückfrage aus dem Verlauf.

**Rahmen:** dünne, dicke oder doppelte Linie, abgerundete Ecken, gestrichelt, gepunktet oder nur Eckwinkel. Den Standard legst du in den Einstellungen unter *Aussehen → Rahmen* fest; bei jedem einzelnen Druck lässt er sich in den Optionen ändern.

### Wie viele Zeilen passen?

Ein Label kann bis zu 12 Textzeilen haben, auf jedem Band. Je schmaler das Band, desto kleiner wird die Schrift. Empfohlen sind:

| Bandbreite | empfohlene Zeilen |
|---|---|
| 3,5 mm | 1 |
| 6 mm | 2 |
| 9 mm | 3 |
| 12 mm | 4 |
| 18 mm | 6 |
| 24 mm | 8 |
| 36 mm (nur größere Geräte, von P-Toucher nicht unterstützt) | 12 |

Diese Empfehlung steht auch im Info-Kreis ⓘ neben „Aufs Label“, „Standardmäßig aufs Label“ und „Eigenes Label“ – einfach mit der Maus darüberfahren. Gesperrt wird nichts: Wer mehr Zeilen will, bekommt sie, nur eben kleiner.

Bei Gerätelabels sind Name, Entitäts-ID, Bereich, Integration und App vorgegeben. *Integration* ist die Integration in Home Assistant (bei Zigbee2MQTT-Geräten zum Beispiel dein MQTT-Broker), *App* die App (früher Add-on), über die das Gerät kommt – etwa Zigbee2MQTT oder Z-Wave JS UI. Lässt sich keine App erkennen, bleibt die Zeile weg; im Textfeld kannst du selbst eine eintragen. Unter „Weitere Zeilen (freier Text)“ in den Druckoptionen lassen sich bis zu acht eigene Zeilen dazunehmen (Zeile 5 bis 12): Haken setzen und Text eintragen – beim Tippen wird der Haken von selbst gesetzt. Druckst du mehrere Geräte als Streifen, kommen diese Zeilen auf jedes Label. Beim eigenen Label gibt es zwölf Zeilen. Die Vorschau zeigt das Label in der Breite des eingelegten Bands (unbekannt: 12 mm).

## 9. Kabellabel

Kabellabel haben einen eigenen Reiter oben auf der P-Toucher-Seite. Sie sind für alles gedacht, was an einem Kabel hängt – Netzwerkkabel, Stromkabel, Lautsprecherkabel, HDMI und so weiter.

Die Reihenfolge auf der Seite: erst das Ziel, dann der Text, dann Form und Durchmesser, dann Bild, Vorschau und Drucken.

![Kabellabel](img/12_cable.png)

### Ziel: Gerät, Port und QR-Code

Hier legst du fest, wohin das Kabel führt (optional):

- **Geräte-QR-Code scannen** – ganz oben. Öffnet in der Home-Assistant-App den Scanner der App, im Browser die Kamera. Halte sie auf den QR-Code am Gerät, etwa ein Gerätelabel von P-Toucher. Sobald der Code erkannt ist, sind Gerät und – wenn der Code zu einem Port gehört – auch der Port gewählt. Passt der Code zu keinem Gerät, steht sein Inhalt im Suchfeld. Alles lässt sich danach noch ändern.

1. **Gerät suchen** – nach Name, Bereich oder Integration tippen, etwa „Fritz“, „UniFi“ oder „Technik“. Geräte, bei denen der Begriff im Namen steht, und Geräte mit Ports (Switches, Router) stehen oben. Zu jedem Treffer steht die Integration, die Zahl der Ports und der Bereich dabei. Erst acht Treffer, der Rest über „weitere Treffer anzeigen“.
2. **Gerät antippen** – es erscheint als Karte. „Anderes Gerät“ wählt neu.
3. **Port** – kennt Home Assistant die Ports des Geräts (bei UniFi zum Beispiel jeder Port als eigenes Gerät oder als Schalter), gibt es eine Auswahlliste. Sonst – oder über „Eigene Angabe …“ – ein freies Feld, etwa „5“, „LAN 2“ oder „Steckplatz 3“.

Das geht genauso für Stromkabel: Ist die Steckdose in Home Assistant ein Gerät (etwa ein smarter Zwischenstecker), wählst du sie als Ziel.

**QR-Code** – ohne Ziel steht hier ein freies Feld **QR-Code (optional)**. Was du einträgst, kommt in den QR-Code, etwa ein Patchfeld oder eine Webadresse. Bleibt es leer, kommt kein QR-Code aufs Label, und der Text bekommt den ganzen Platz.

Ist ein Gerät gewählt, gibt es drei Möglichkeiten:

- **Kein QR-Code**
- **Link zum Ziel in Home Assistant** – wird von selbst gewählt, sobald ein Gerät gewählt ist. Ist ein Port gewählt, der in Home Assistant ein eigenes Gerät oder eine eigene Entität hat, öffnet der Code genau diesen Port; sonst die Seite des Geräts. Unter der Auswahl steht, wohin er führt. Die Adresse kommt aus den Einstellungen (*Adresse im QR-Code*).
- **Eigener Inhalt** – beliebiger Text oder eine Webadresse, zum Beispiel ein Patchfeld.

### Text auf dem Label

Sobald Gerät und Port gewählt sind, steht der passende Text schon im Feld: nur der Gerätename, wenn kein Port gewählt ist, sonst oben der Gerätename und darunter der Port – zum Beispiel „USW Technik 1“ und darunter „Port 5“. Mit der Eingabetaste fängst du selbst eine neue Zeile an. Es steht immer der gewählte Port da, nie der Name einer Entität.

- Du kannst den Text ändern oder ergänzen, etwa „Server → USW Technik 1“. Danach überschreibt ein neues Ziel deinen Text nicht mehr.
- Löschst du den Text ganz – von Hand oder mit dem Knopf **Text löschen** unter dem Feld –, kommen nur QR-Code und Bild aufs Label. Wählst du danach ein Gerät oder einen Port, wird das leere Feld wieder vorbelegt.
- Ohne Ziel tippst du den Text einfach selbst.

### Form: Fahne oder Umwickeln

- **Fahne** – der Text steht an beiden Enden. Die Mitte kommt ums Kabel, die beiden Enden werden zusammengeklebt und stehen wie ein Fähnchen ab. Kleine Striche zeigen, wo das Kabel liegt, und eine gestrichelte Linie markiert die Mitte – dort knickst du das Label, damit die Enden genau aufeinanderliegen.
- **Umwickeln** – der Text wiederholt sich über die ganze Länge, das Label wird ums Kabel gewickelt und ist von allen Seiten lesbar.
- **Kabeldurchmesser** – daraus rechnet P-Toucher den Umfang aus: bei der Fahne die Länge der Mitte, beim Umwickeln die Länge des ganzen Labels (Umfang plus etwas Überlappung). Lieber etwas großzügig messen.

### Bild und Anordnung

Wie beim eigenen Label: Die **Lage des QR-Codes** steht direkt unter der Auswahl beim QR-Code, Bild oder Icon und seine Lage im aufklappbaren Bereich **Bild**. Die Auswahl gilt für eigenes Label und Kabellabel gemeinsam. Bei der Fahne wird das zweite Ende gespiegelt angeordnet, damit Bild und QR-Code an beiden Enden außen sitzen; beim Umwickeln wird das Bild nie abgeschnitten.

### Vorschau und Drucken

**Vorschau** zeigt das ganze Label in der Breite des eingelegten Bands. **Drucken …** öffnet den Druckdialog: „Jetzt drucken“ mit den Einstellungen oder „Alle Optionen“ für Drucker, Schrift, Rahmen, Schnitt und Ränder nur für diesen Druck. Ist der gewählte Drucker nicht erreichbar, steht das dort mit Hinweis.

**Alles zurücksetzen** leert nach einer Rückfrage Ziel, Text und QR-Code setzt Form und Durchmesser auf Fahne und 6 mm sowie Bild und Anordnung auf die Einstellungen zurück.

## 10. Einstellungen

**Expertenmodus** – ganz oben in den Einstellungen, ab Werk aus. Ein Klick auf das Häkchen schaltet sofort um, ohne Rückfrage.

Ohne Expertenmodus zeigt P-Toucher nur das Nötigste: Labels auswählen, Vorschau, Drucken. Ausgeblendet sind dann:

- in den Einstellungen die Bereiche **Schnitt**, **Band und Ränder**, **Druckerfunktionen**, **Aufräumen** und **Schnittstellen**, beim Drucker die **Abschaltzeit** und unten der Knopf für den **Werkszustand**,
- im Druckdialog unter „Alle Optionen“ die Abschnitte **Schnitt**, **Band und Ränder** und **Druckerfunktionen**.

Wichtig: Ausblenden heißt nicht abschalten. Was du im Expertenmodus eingestellt hast, bleibt gespeichert und gilt weiter, auch wenn du den Expertenmodus danach wieder ausschaltest. Hast du zum Beispiel Kettendruck oder hohe Auflösung eingeschaltet, druckt P-Toucher auch ohne Expertenmodus weiter so. Um so eine Einstellung zu ändern, schaltest du den Expertenmodus kurz wieder ein. Ist er an, steht unter dem Häkchen die Warnung, dass sich jetzt wirklich alles einstellen lässt und falsche Werte Band verschwenden oder Labels unbrauchbar machen können.

Alle Bereiche sind eingeklappt. Klapp den gewünschten auf, ändere etwas und drück **Speichern**.

![Einstellungsbereiche](img/05_sections.png)

Neben jeder Einstellung steht ein kleines **ⓘ**. Fährst du mit der Maus darüber, steht dort, was die Einstellung macht.

| Bereich | Inhalt |
|---|---|
| Neue Geräte | nachfragen oder sofort drucken, Handys |
| Label-Inhalt | Standardfelder und ihre Reihenfolge, Adresse im QR-Code |
| Aussehen | Schrift (zehn mitgelieferte, eigene TTF/OTF hinzufügen oder Schriften aus der Liste entfernen), Ausrichtung, Vorschau |
| Schnitt | ganzer Schnitt **oder** Halbschnitt, Kettendruck |
| Band und Ränder | Ränder, maximale Länge, Kopien |
| Drucker | Standarddrucker, Geräteseite, Drucker an diesem Browser |
| Aufräumen | wie lange Einträge in den Listen bleiben |
| Allgemein | Sprache, Seitenleiste |

**Maximale Länge:** Beim Kabellabel ist das Feld ausgegraut – dort ergibt sich die Länge aus dem Kabeldurchmesser. Sonst gilt: Ist der Inhalt länger, wird zuerst der Text verkleinert und erst wenn das nicht reicht auch das Bild – beides im eigenen Seitenverhältnis. Der QR-Code bleibt immer vollständig in voller Größe, damit er lesbar bleibt. Steht der QR-Code über oder unter dem Text, lässt sich nichts verkleinern, ohne ihn mit zu verkleinern; dann bleibt das Label so lang, wie es ist.

### Bild und Anordnung

Als Standard in den Einstellungen: das Bild unter **Aussehen → Bild**, die Lage des QR-Codes unter **Label-Inhalt → QR-Code**. In den Druckoptionen jedes einzelnen Drucks steht die Lage des QR-Codes direkt unter dem Haken **QR-Code**, das Bild im Bereich **Bild**:

- **Bild** – ein eigenes Bild hochladen oder eines von rund 80 mitgelieferten Icons wählen (Haus, Lampe, Steckdose, Thermometer, Smiley …). Alles landet in einer Bibliothek und kann später wieder gewählt oder gelöscht werden.
- **Lage des Bildes** und **Lage des QR-Codes** – links (davor), rechts (dahinter), oben (darüber), unten (darunter) oder beidseitig – dann steht es an beiden Enden des Labels, rechts spiegelbildlich. Beim Kabellabel steht ohnehin an jedem Fahnenende alles, dort gilt beidseitig wie links. Links und rechts bekommen die volle Bandhöhe, oben und unten teilen sie sich mit dem Text.
- Bildgröße: Der Browser verkleinert das Bild vor dem Hochladen auf höchstens 1024 Punkte an der langen Seite, der Server nimmt bis 8 MB und 50 Megapixel an. Ein Foto mit 3000 × 3000 Punkten ist also kein Problem. Das Seitenverhältnis bleibt immer erhalten.
- Für den Druck wird das Bild sorgfältig umgerechnet: Strichzeichnungen und Icons bleiben gestochen scharf schwarz-weiß, Fotos werden nachgeschärft und mit einem feinen Punktraster gedruckt, damit Details und Graustufen erhalten bleiben.
- Neben dem QR-Code bleibt immer ein freier Rand. Ist oben oder unten zu wenig Platz für einen lesbaren QR-Code (mindestens zwei Druckpunkte je Modul), setzt P-Toucher ihn automatisch an die Seite.
- Bei **Invertiert** werden Text und Bild umgekehrt, der QR-Code bleibt schwarz auf weiß.

### Schnitt

*Nur im Expertenmodus sichtbar.*

![Schnitt](img/05b_cut.png)

- **Automatisch abschneiden** – jedes Label wird ganz abgeschnitten.
- **Halbschnitt** – nur das Label wird durchgeschnitten, das Trägerband bleibt ganz. So hängen mehrere Labels als Streifen zusammen und lassen sich leicht abziehen. Nur bei Druckern mit Halbschnitt-Messer, etwa PT-P750W oder PT-P900; der PT-P710BT schneidet laut Brother nur ganz. Dort ist die Option ausgegraut, und ein früher gewählter Halbschnitt wird zum ganzen Schnitt.
- Beides zusammen geht nicht. Schaltest du das eine ein, geht das andere aus.
- **Kettendruck** – nach dem letzten Label kein Vorschub und kein Schnitt. Das spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus. Geht mit beiden Schnittarten.

### Druckerfunktionen

*Nur im Expertenmodus sichtbar.*

- **Hohe Auflösung** – der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger. Ab Werk eingeschaltet (bei Druckern, die es können).
- **Spiegelschrift** – alles wird spiegelverkehrt gedruckt, zum Beispiel für durchsichtiges Band, das von innen auf eine Glasscheibe kommt.
- **Invertiert** – weiße Schrift auf schwarzem Grund. Der QR-Code bleibt schwarz auf weiß mit weißem Rand daneben, damit ihn jedes Handy lesen kann.

Was ein Drucker nicht kann, ist ausgegraut: in den Einstellungen, wenn es keiner deiner Drucker kann, und beim einzelnen Druck, wenn der gewählte Drucker es nicht kann. Ein P-Touch Cube (PT-P300BT) hat zum Beispiel kein Messer, dort sind die Schnitt-Optionen grau. Alle Optionen gibt es auch beim einzelnen Druck unter „Alle Optionen“, geordnet nach Drucker, Schrift, Rahmen, Schnitt, Band und Druckerfunktionen.

### Automatisch ausschalten

*Nur im Expertenmodus sichtbar.*

Unter **Einstellungen → Drucker** lässt sich einstellen, nach welcher Zeit sich der Drucker von selbst ausschaltet – getrennt für **Netzteil oder USB** und **Akku**: nie, 10 bis 50 Minuten oder 1 Stunde.

- Erst **Vom Drucker lesen** drücken, dann die Zeit wählen und **Am Drucker speichern**. P-Toucher liest danach zur Kontrolle noch einmal nach.
- Der Drucker muss dabei eingeschaltet sein. Die Zeit wird im Drucker selbst gespeichert und gilt auch ohne Home Assistant.
- Brother beschreibt diese Einstellung nicht offiziell. Die Befehle stammen aus Brothers „Printer Setting Tool“, getestet ist das nur mit dem PT-P710BT. Bei anderen Modellen ist die Einstellung ausgegraut. Für einen Drucker am Browser läuft sie über die USB-Verbindung dieses Browsers; der Drucker muss dort eingesteckt sein (Chrome oder Edge, HTTPS).

### Aufräumen

*Nur im Expertenmodus sichtbar.*

Damit die Listen nicht endlos wachsen, räumt P-Toucher selbst auf. 0 heißt jeweils: nie.

- Neue Geräte wandern nach **24 Stunden** nach *Ausgeblendet*.
- Ausgeblendete und gedruckte Einträge werden nach **7 Tagen** aus der Liste gelöscht.
- Offene Druckaufträge verschwinden nach **7 Tagen** aus der Warteschlange.

„Gedruckt“ umfasst dabei Gerätelabels, eigene Labels und Kabellabel. Der Verlauf auf der Seite *Eigenes Label* bleibt, bis du Einträge selbst löschst; Bilder, Icons und eigene Schriften löschst du in den Einstellungen.

Aufgeräumt werden nur die P-Toucher-Listen, nie die Geräte in Home Assistant.


Ganz unten in den Einstellungen setzt **Alle Einstellungen auf Werkszustand zurücksetzen** alles auf die Werte ab Werk zurück – nach einer Sicherheitsabfrage. Die eingerichteten Drucker und der Standarddrucker bleiben erhalten, ebenso Verlauf und Warteschlange.

## 11. Automationen

P-Toucher bringt vier Aktionen mit:

| Aktion | Macht |
|---|---|
| `ptoucher.print_device` | Label für ein Gerät drucken (`device_id`, optional `fields`) |
| `ptoucher.print_text` | eigenes Label mit bis zu zwölf Zeilen (`line1`–`line12`) und QR-Code |
| `ptoucher.print_cable` | Kabellabel (`text`, `diameter`, `type`: `flag` oder `wrap`) |
| `ptoucher.print_last` | Label für das zuletzt neu erkannte Gerät |

Das optionale Feld `printer` nimmt den Namen des Druckers, leer heißt Standarddrucker. In den Textfeldern gehen Vorlagen, zum Beispiel:

```yaml
action: ptoucher.print_text
data:
  line1: "Batterie gewechselt"
  line2: "{{ now().strftime('%d.%m.%Y') }}"
```

### Andere Programme über MQTT

Unter *Einstellungen → Schnittstellen* lässt sich **„Druckaufträge über MQTT annehmen“** einschalten. P-Toucher nutzt dafür den MQTT-Broker, der in Home Assistant schon eingerichtet ist. Dann können zum Beispiel Node-RED, ioBroker, openHAB oder ein eigenes Skript Labels drucken lassen:

```
ptoucher/print          {"lines": ["Gäste-WLAN", "Passwort hinten"], "qr": "WIFI:T:WPA;S:Gast;P:geheim;;"}
ptoucher/print          Zeile 1|Zeile 2
ptoucher/print_device   {"entity_id": "light.kueche"}
ptoucher/print_cable    {"text": "Patch 12", "diameter": 6, "qr": "Switch 3 Port 12"}
```

Freiwillig dazu: `"copies"`, `"printer"` (ID des Druckers), `"options"` (zum Beispiel `{"frame": "round", "font": "arimo"}`) und `"ref"`. Die Rückmeldung zu jedem Auftrag kommt auf `ptoucher/job` mit `queued`, `printed` oder `error`, samt deinem `ref`. Das Thema „ptoucher“ lässt sich in den Einstellungen ändern.

## 12. Wenn etwas nicht klappt

- **„Drucker nicht erreichbar“** – Ist der P-Touch an? Hängt er vielleicht gerade per USB an einem Rechner? Dann ist er für Bluetooth belegt.
- **Drucker am Browser reagiert nicht** – nur Chrome oder Edge, nur über HTTPS, „Editor Lite“ am Drucker aus.
- **Ein Gerät wird immer wieder als neu gemeldet** – Geräte ohne Entität ignoriert P-Toucher. Hat es Entitäten, prüf, ob die Integration das Gerät zwischendurch löscht und neu anlegt.
