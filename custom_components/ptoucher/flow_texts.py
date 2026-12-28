"""Schritt-Titel und -Texte der Einrichtung in allen Sprachen (aus gen_tr.py erzeugt)."""
STEPS = {
 "de": {
  "user": [
   "P-Touch: Sprache",
   "Erkannte Sprache: {detected}. Diese verwenden oder unten eine andere wählen."
  ],
  "adapter": [
   "P-Touch: Adapter wählen",
   "Welcher Bluetooth-Adapter soll den Drucker ansprechen? Dahinter steht, wer ihn gerade für BLE nutzt.\n\n{hint}\n\nAutomatisch ermittelt, ohne Gewähr – Nutzung auf eigenes Risiko."
  ],
  "confirm_adapter": [
   "Achtung: Bluetooth Classic",
   "Der Drucker braucht Bluetooth Classic. Der Adapter steht danach nicht mehr für BLE zur Verfügung (z. B. Bermuda, BLE-Sensoren).\n\nAdapter: {adapter}\n{extra}\n\nAdapter für den Drucker nehmen?"
  ],
  "pair": [
   "Drucker koppeln",
   "1. Drucker einschalten.\n2. Bluetooth-Taste lange drücken, bis die Anzeige blinkt.\n3. Absenden – die Suche dauert ca. 15 Sekunden."
  ],
  "source": [
   "Wie ist der Drucker erreichbar?",
   "Gesucht werden nur Bluetooth-Drucker – das ist getestet. Für WLAN, USB oder schon in Home Assistant eingebundene Geräte gibt es „Auf gut Glück“: ungetestet, kann auch nicht funktionieren."
  ],
  "luck": [
   "Auf gut Glück",
   "Auf gut Glück: ungetestet, kann auch nicht funktionieren. Ohne Gewähr, Nutzung auf eigenes Risiko.\n\n{count} mögliche Drucker gefunden (WLAN, USB, Home Assistant). Auswählen oder Adresse eintragen."
  ],
  "not_found": [
   "Kein Drucker gefunden",
   "Kein passender P-Touch gefunden. Eingeschaltet, Bluetooth-Anzeige blinkt, in der Nähe?"
  ],
  "select_printer": [
   "Drucker auswählen",
   "Gefundene Drucker – bitte auswählen. Noch nicht gekoppelt? Passiert jetzt."
  ],
  "check": [
   "Verbindung prüfen",
   "{printer}: {status}\n\nAbsenden prüft erneut oder geht weiter."
  ],
  "manual": [
   "Manuelle Eingabe",
   "Die Adapter ließen sich nicht automatisch lesen. Bitte Adressen eintragen."
  ],
  "settings": [
   "Einstellungen",
   "Fast fertig. Danach links in der Seitenleiste: P-Touch.\n\nAuf Wunsch druckt jedes Label einen QR-Code mit; wer ihn scannt, landet direkt beim Gerät in Home Assistant. Wähle, welche Adresse dafür genutzt wird."
  ]
 },
 "en": {
  "user": [
   "P-Touch: language",
   "Detected language: {detected}. Use it or choose another one below."
  ],
  "adapter": [
   "P-Touch: choose adapter",
   "Which Bluetooth adapter should talk to the printer? Shown behind each: who uses it for BLE right now.\n\n{hint}\n\nDetected automatically, no guarantee – use at your own risk."
  ],
  "confirm_adapter": [
   "Note: Bluetooth Classic",
   "The printer needs Bluetooth Classic. The adapter is then no longer available for BLE (e.g. Bermuda, BLE sensors).\n\nAdapter: {adapter}\n{extra}\n\nUse this adapter for the printer?"
  ],
  "pair": [
   "Pair printer",
   "1. Switch the printer on.\n2. Hold the Bluetooth button until the light blinks.\n3. Submit – the search takes about 15 seconds."
  ],
  "source": [
   "How is the printer reached?",
   "Only Bluetooth printers are searched – that is tested. For Wi-Fi, USB or devices already in Home Assistant there is “Try your luck”: untested, may not work at all."
  ],
  "luck": [
   "Try your luck",
   "Try your luck: untested, may not work at all. No guarantee, use at your own risk.\n\n{count} possible printers found (Wi-Fi, USB, Home Assistant). Choose one or enter an address."
  ],
  "not_found": [
   "No printer found",
   "No suitable P-Touch found. Is it on, the Bluetooth light blinking, and nearby?"
  ],
  "select_printer": [
   "Choose printer",
   "Printers found – please choose. Not paired yet? Happens now."
  ],
  "check": [
   "Check connection",
   "{printer}: {status}\n\nSubmit checks again or continues."
  ],
  "manual": [
   "Manual entry",
   "The adapters could not be read automatically. Please enter the addresses."
  ],
  "settings": [
   "Settings",
   "Almost done. Afterwards: P-Touch in the sidebar.\n\nIf you like, each label also gets a QR code; scanning it takes you straight to the device in Home Assistant. Choose which address it uses."
  ]
 },
 "fr": {
  "user": [
   "P-Touch : langue",
   "Langue détectée : {detected}. L'utiliser ou en choisir une autre ci-dessous."
  ],
  "adapter": [
   "P-Touch : choisir l'adaptateur",
   "Quel adaptateur Bluetooth doit piloter l'imprimante ? À droite : qui l'utilise en BLE en ce moment.\n\n{hint}\n\nDétection automatique, sans garantie – utilisation à vos risques."
  ],
  "confirm_adapter": [
   "Attention : Bluetooth Classic",
   "L'imprimante a besoin du Bluetooth Classic. L'adaptateur ne sera alors plus disponible pour le BLE (p. ex. Bermuda, capteurs BLE).\n\nAdaptateur : {adapter}\n{extra}\n\nUtiliser cet adaptateur pour l'imprimante ?"
  ],
  "pair": [
   "Appairer l'imprimante",
   "1. Allumer l'imprimante.\n2. Maintenir le bouton Bluetooth jusqu'à ce que le voyant clignote.\n3. Valider – la recherche dure environ 15 secondes."
  ],
  "source": [
   "Comment joindre l'imprimante ?",
   "Seules les imprimantes Bluetooth sont recherchées – c'est testé. Pour le Wi-Fi, l'USB ou les appareils déjà dans Home Assistant, il y a « Tentez votre chance » : non testé, peut ne pas fonctionner."
  ],
  "luck": [
   "Tentez votre chance",
   "Tentez votre chance : non testé, peut ne pas fonctionner. Sans garantie, à vos risques.\n\n{count} imprimante(s) possible(s) trouvée(s) (Wi-Fi, USB, Home Assistant). Choisissez ou saisissez une adresse."
  ],
  "not_found": [
   "Aucune imprimante trouvée",
   "Aucune P-Touch adaptée trouvée. Allumée, voyant Bluetooth clignotant, à proximité ?"
  ],
  "select_printer": [
   "Choisir l'imprimante",
   "Imprimantes trouvées – veuillez choisir. Pas encore appairée ? Cela se fait maintenant."
  ],
  "check": [
   "Vérifier la connexion",
   "{printer} : {status}\n\nValider vérifie à nouveau ou continue."
  ],
  "manual": [
   "Saisie manuelle",
   "Les adaptateurs n'ont pas pu être lus automatiquement. Veuillez saisir les adresses."
  ],
  "settings": [
   "Paramètres",
   "Presque terminé. Ensuite : P-Touch dans la barre latérale.\n\nSi vous le souhaitez, chaque étiquette reçoit aussi un code QR ; en le scannant, on arrive directement sur l'appareil dans Home Assistant. Choisissez l'adresse utilisée."
  ]
 },
 "es": {
  "user": [
   "P-Touch: idioma",
   "Idioma detectado: {detected}. Úsalo o elige otro abajo."
  ],
  "adapter": [
   "P-Touch: elegir adaptador",
   "¿Qué adaptador Bluetooth debe hablar con la impresora? Detrás: quién lo usa ahora para BLE.\n\n{hint}\n\nDetectado automáticamente, sin garantía – uso bajo tu responsabilidad."
  ],
  "confirm_adapter": [
   "Atención: Bluetooth Classic",
   "La impresora necesita Bluetooth Classic. Después, el adaptador ya no estará disponible para BLE (p. ej. Bermuda, sensores BLE).\n\nAdaptador: {adapter}\n{extra}\n\n¿Usar este adaptador para la impresora?"
  ],
  "pair": [
   "Emparejar impresora",
   "1. Enciende la impresora.\n2. Mantén pulsado el botón Bluetooth hasta que parpadee la luz.\n3. Enviar – la búsqueda tarda unos 15 segundos."
  ],
  "source": [
   "¿Cómo se conecta la impresora?",
   "Solo se buscan impresoras Bluetooth – eso está probado. Para Wi-Fi, USB o dispositivos ya en Home Assistant existe «Prueba suerte»: sin probar, puede que no funcione."
  ],
  "luck": [
   "Prueba suerte",
   "Prueba suerte: sin probar, puede que no funcione. Sin garantía, bajo tu responsabilidad.\n\n{count} posible(s) impresora(s) encontrada(s) (Wi-Fi, USB, Home Assistant). Elige una o introduce una dirección."
  ],
  "not_found": [
   "No se encontró ninguna impresora",
   "No se encontró ninguna P-Touch adecuada. ¿Encendida, luz Bluetooth parpadeando, cerca?"
  ],
  "select_printer": [
   "Elegir impresora",
   "Impresoras encontradas – elige una. ¿Aún no emparejada? Se hace ahora."
  ],
  "check": [
   "Comprobar conexión",
   "{printer}: {status}\n\nEnviar vuelve a comprobar o continúa."
  ],
  "manual": [
   "Entrada manual",
   "No se pudieron leer los adaptadores automáticamente. Introduce las direcciones."
  ],
  "settings": [
   "Ajustes",
   "Casi listo. Después: P-Touch en la barra lateral.\n\nSi quieres, cada etiqueta lleva también un código QR; al escanearlo llegas directamente al dispositivo en Home Assistant. Elige qué dirección usa."
  ]
 },
 "it": {
  "user": [
   "P-Touch: lingua",
   "Lingua rilevata: {detected}. Usala o scegline un'altra qui sotto."
  ],
  "adapter": [
   "P-Touch: scegli l'adattatore",
   "Quale adattatore Bluetooth deve comunicare con la stampante? Accanto: chi lo usa ora per BLE.\n\n{hint}\n\nRilevato automaticamente, senza garanzia – uso a proprio rischio."
  ],
  "confirm_adapter": [
   "Attenzione: Bluetooth Classic",
   "La stampante richiede Bluetooth Classic. In seguito l'adattatore non sarà più disponibile per BLE (ad es. Bermuda, sensori BLE).\n\nAdattatore: {adapter}\n{extra}\n\nUsare questo adattatore per la stampante?"
  ],
  "pair": [
   "Associa stampante",
   "1. Accendi la stampante.\n2. Tieni premuto il tasto Bluetooth finché la spia lampeggia.\n3. Invia – la ricerca dura circa 15 secondi."
  ],
  "source": [
   "Come si raggiunge la stampante?",
   "Si cercano solo stampanti Bluetooth – questo è testato. Per Wi-Fi, USB o dispositivi già in Home Assistant c'è «Tenta la fortuna»: non testato, potrebbe non funzionare."
  ],
  "luck": [
   "Tenta la fortuna",
   "Tenta la fortuna: non testato, potrebbe non funzionare. Senza garanzia, a proprio rischio.\n\n{count} possibile/i stampante/i trovata/e (Wi-Fi, USB, Home Assistant). Scegline una o inserisci un indirizzo."
  ],
  "not_found": [
   "Nessuna stampante trovata",
   "Nessuna P-Touch adatta trovata. È accesa, la spia Bluetooth lampeggia, è vicina?"
  ],
  "select_printer": [
   "Scegli la stampante",
   "Stampanti trovate – scegline una. Non ancora associata? Succede ora."
  ],
  "check": [
   "Verifica connessione",
   "{printer}: {status}\n\nInvia verifica di nuovo o prosegue."
  ],
  "manual": [
   "Inserimento manuale",
   "Non è stato possibile leggere gli adattatori automaticamente. Inserisci gli indirizzi."
  ],
  "settings": [
   "Impostazioni",
   "Quasi fatto. Poi: P-Touch nella barra laterale.\n\nSe vuoi, ogni etichetta riceve anche un codice QR; scansionandolo arrivi direttamente al dispositivo in Home Assistant. Scegli quale indirizzo usare."
  ]
 }
}
