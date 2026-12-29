# P-Toucher – Anleitung

🇬🇧 [English guide](GUIDE.md) · ⚡ [Kurzanleitung](KURZANLEITUNG.md) · [Zurück zur README](../README.de.md)

P-Toucher druckt Labels für deine Geräte in Home Assistant auf einem Brother P-Touch: Name, Bereich und ein QR-Code, der direkt zur Geräteseite führt. Diese Anleitung geht alles der Reihe nach durch. Die roten Rahmen in den Bildern zeigen, wo du klicken musst.

---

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
- Darunter die Reiter **Neue Geräte**, **Labels**, **Geräte suchen** und **Eigenes Label**.
- Das **Zahnrad** oben rechts öffnet die Einstellungen.

### Neue Geräte

Hier landet jedes Gerät, das neu in Home Assistant auftaucht. Mit **Label drucken** öffnest du den Druckdialog.

Mehrere Geräte auf einmal: links anhaken, dann **Ausgewählte drucken**, **Ausgewählte ausblenden** oder **Aus der Liste löschen**. **Ausgewählte drucken** bietet dieselben Optionen wie der Einzeldruck. Die Labels kommen dann als ein Streifen in einem Durchgang heraus, das spart den Vorlauf vor jedem Label. Mit Halbschnitt hängen sie zusammen und lassen sich einzeln abziehen.

Geräte ohne Entität tauchen hier nicht auf, zum Beispiel WLAN-Geräte, die nur der Router gesehen hat. Über die Suche findest und druckst du sie trotzdem.

## 4. Ein Label drucken

![Druckdialog](img/02_print.png)

**Jetzt drucken** druckt sofort mit den Standardeinstellungen auf dem Standarddrucker. Die Zeile daneben zeigt, was gedruckt wird.

Unter **Alle Optionen** kannst du für diesen einen Druck alles anpassen:

![Alle Optionen](img/03_options.png)

- **Drucker** – einen anderen Drucker als den Standarddrucker wählen.
- **Aufs Label** – Name, Entitäts-ID, Bereich, Integration und QR-Code an- oder abwählen (bis zu vier Textzeilen; ab Werk sind Name, Bereich und QR-Code an). In den Textfeldern kannst du einen abweichenden Text nur fürs Label eintragen. Leer bedeutet: so, wie es grau darin steht.
- **Schrift und Ausrichtung** – Schriftart und ob der Text entlang des Bands, quer oder Buchstabe für Buchstabe untereinander steht.
- **Schneiden und Band** – Schnitt, Ränder, maximale Länge, Kopien.
- **Vorschau** – zeigt das Label mit genau diesen Einstellungen, bevor du druckst.

> **Gut zu wissen:** Wer den Namen in der Tabelle selbst ändert, benennt das Gerät auch in Home Assistant um. Nur fürs Label änderst du ihn im Druckdialog oder unter *Eigenes Label*.

## 5. Nachfrage aufs Handy

In den Einstellungen unter **Neue Geräte** wählst du eins von beiden:

![Neue Geräte](img/04_settings.png)

- **Bei neuen Geräten nachfragen** – Handys mit der Home-Assistant-App anhaken. Sie bekommen bei jedem neuen Gerät eine Nachricht mit dem Knopf **Drucken**. Ohne angehaktes Handy erscheint die Frage nur in den Benachrichtigungen von Home Assistant, mit einem Link zum Druckdialog.
- **Neue Geräte sofort automatisch drucken** – jedes neue Gerät druckt sofort ein Label, ohne zu fragen. Das kostet viel Band.

Ist das Label gedruckt, verschwindet die Nachricht vom Handy und aus Home Assistant. Löschst du ein Gerät aus der Liste, verschwindet seine Frage ebenfalls.

## 6. Labels: Warteschlange, Gedruckt, Ausgeblendet

Der Reiter **Labels** hat drei Listen.

**Warteschlange** – alles, was noch gedruckt werden soll oder einen Fehler hatte:

![Warteschlange](img/07_queue.png)

Unter *Status* steht, was schiefging. Ist der Drucker wieder bereit, druckst du den Auftrag mit **Erneut**. Fehlgeschlagene Aufträge werden nicht von selbst wiederholt, damit nicht unbemerkt Band verbraucht wird.

**Gedruckt** – alle Geräte, für die schon ein Label gedruckt wurde. Mit **Erneut drucken** druckst du es noch einmal.

![Gedruckt](img/08_printed.png)

Ein gelber Balken mit „nur Standardname“ heißt: Das Gerät hat noch seinen technischen Namen, zum Beispiel eine Zigbee-Adresse. Benenne es vor dem Druck am besten um.

**Ausgeblendet** – Geräte, die du nicht drucken willst. Von hier aus kannst du sie wieder einblenden oder endgültig aus der Liste löschen.

## 7. Geräte suchen

![Suche](img/09_search.png)

Die Suche startet schon beim Tippen. Mit den Haken darunter legst du fest, worin gesucht wird: Gerätename, Entitäten, Bereich, Hersteller und Modell. Die Suche findet alle Geräte in Home Assistant, auch ältere und solche ohne Entität.

## 8. Eigenes Label und Kabellabel

![Eigenes Label](img/06_custom.png)

- **Eigenes Label** – freier Text mit so vielen Zeilen, wie aufs eingelegte Band passen (siehe „Wie viele Zeilen passen?“), auf Wunsch mit QR-Code, zum Beispiel einer Webadresse oder dem WLAN-Zugang. **Vorschau** zeigt das Label vorher.
- **Kabellabel** – *Fahne*: der Text steht an beiden Enden, die Mitte kommt ums Kabel und die Enden werden zusammengeklebt. *Umwickeln*: der Text wiederholt sich, das Label wird ums Kabel gewickelt. Dazu den Kabeldurchmesser eintragen. Auf Wunsch kommt neben den Text ein kleiner QR-Code, zum Beispiel mit dem Zielport.
- **Druckoptionen** – eingeklappt darunter: Drucker, Schrift, Ausrichtung, **Rahmen**, Schnitt, Ränder und Kopien für diesen Druck. Vorbelegt mit den Einstellungen. Die Vorschau zeigt genau das, was gedruckt wird.
- **Verlauf** – jedes gedruckte eigene Label bleibt hier stehen, bis du es löschst. **Erneut drucken** druckt es gleich nochmal, **Übernehmen** holt Text, QR-Code und Optionen zum Bearbeiten in die Felder.

**Rahmen:** dünne, dicke oder doppelte Linie, abgerundete Ecken, gestrichelt, gepunktet oder nur Eckwinkel. Den Standard legst du in den Einstellungen unter *Aussehen → Rahmen* fest; bei jedem einzelnen Druck lässt er sich in den Optionen ändern.

### Wie viele Zeilen passen?

Wie viele Textzeilen auf ein Label passen, hängt von der Breite des eingelegten Bands ab. Jede Zeile braucht etwa 2 mm Höhe:

| Bandbreite | Zeilen höchstens |
|---|---|
| 3,5 mm | 1 |
| 6 mm | 2 |
| 9 mm | 3 |
| 12 mm | 5 |
| 18 mm | 8 |
| 24 mm | 9 |

P-Toucher liest die Bandbreite beim Status-Check aus dem Drucker. Zeilen, die nicht mehr aufs eingelegte Band passen, sind bei „Eigenes Label“ ausgegraut. Bei Gerätelabels lassen sich nur so viele Textfelder (Name, Entitäts-ID, Bereich, Integration) anhaken, wie aufs Band passen – die übrigen werden grau. Die Vorschau zeigt das Label in der Breite des eingelegten Bands. Solange die Bandbreite noch nicht bekannt ist, rechnet P-Toucher mit 12 mm. Kommt ein Auftrag mit mehr Zeilen (z. B. aus einer Automation oder über MQTT), werden die überzähligen Zeilen weggelassen. Ab vier Zeilen auf 12-mm-Band wird die Schrift sehr klein; auf 18 oder 24 mm bleibt sie gut lesbar. Welche Bandbreiten ein Drucker überhaupt kann, zeigt die Seite gleich mit: Über dem Hinweis stehen alle Bandbreiten mit ihrer Zeilenzahl, das eingelegte Band ist hervorgehoben, und was der gewählte Drucker nicht kann, ist durchgestrichen und grau. Der PT-P300BT nimmt Band bis 12 mm, der PT-E310BT und der PT-D460BT bis 18 mm, der PT-P710BT, PT-E560BT und PT-D610BT bis 24 mm. 36-mm-Band gibt es nur für größere Geräte, die P-Toucher nicht unterstützt. Andere Breiten (etwa 8 oder 16 mm) gibt es bei TZe-Band nicht.

## 9. Einstellungen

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

### Schnitt

![Schnitt](img/05b_cut.png)

- **Automatisch abschneiden** – jedes Label wird ganz abgeschnitten.
- **Halbschnitt** – nur das Label wird durchgeschnitten, das Trägerband bleibt ganz. So hängen mehrere Labels als Streifen zusammen und lassen sich leicht abziehen.
- Beides zusammen geht nicht. Schaltest du das eine ein, geht das andere aus.
- **Kettendruck** – nach dem letzten Label kein Vorschub und kein Schnitt. Das spart Band beim nächsten Druck, das letzte Label kommt aber erst mit dem nächsten Druck heraus. Geht mit beiden Schnittarten.

### Druckerfunktionen

- **Hohe Auflösung** – der Drucker druckt entlang des Bands doppelt so fein (360 statt 180 dpi). Schrift und QR-Code werden schärfer, der Druck dauert etwas länger.
- **Spiegelschrift** – alles wird spiegelverkehrt gedruckt, zum Beispiel für durchsichtiges Band, das von innen auf eine Glasscheibe kommt.

Was ein Drucker nicht kann, ist ausgegraut: in den Einstellungen, wenn es keiner deiner Drucker kann, und beim einzelnen Druck, wenn der gewählte Drucker es nicht kann. Ein P-Touch Cube (PT-P300BT) hat zum Beispiel kein Messer, dort sind die Schnitt-Optionen grau. Alle Optionen gibt es auch beim einzelnen Druck unter „Alle Optionen“, geordnet nach Drucker, Schrift, Rahmen, Schnitt, Band und Druckerfunktionen.

### Aufräumen

Damit die Listen nicht endlos wachsen, räumt P-Toucher selbst auf. 0 heißt jeweils: nie.

- Neue Geräte wandern nach **24 Stunden** nach *Ausgeblendet*.
- Ausgeblendete und gedruckte Einträge werden nach **7 Tagen** aus der Liste gelöscht.
- Offene Druckaufträge verschwinden nach **7 Tagen** aus der Warteschlange.

Aufgeräumt werden nur die P-Toucher-Listen, nie die Geräte in Home Assistant.

## 10. Automationen

P-Toucher bringt vier Aktionen mit:

| Aktion | Macht |
|---|---|
| `ptoucher.print_device` | Label für ein Gerät drucken (`device_id`, optional `fields`) |
| `ptoucher.print_text` | eigenes Label mit bis zu neun Zeilen (`line1`–`line9`, so viele wie aufs Band passen) und QR-Code |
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

## 11. Wenn etwas nicht klappt

- **„Drucker nicht erreichbar“** – Ist der P-Touch an? Hängt er vielleicht gerade per USB an einem Rechner? Dann ist er für Bluetooth belegt.
- **Drucker am Browser reagiert nicht** – nur Chrome oder Edge, nur über HTTPS, „Editor Lite“ am Drucker aus.
- **Ein Gerät wird immer wieder als neu gemeldet** – Geräte ohne Entität ignoriert P-Toucher. Hat es Entitäten, prüf, ob die Integration das Gerät zwischendurch löscht und neu anlegt.
