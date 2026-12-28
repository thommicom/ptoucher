"""Schritt-Titel und -Texte der Einrichtung in allen Sprachen (aus gen_tr.py erzeugt)."""
STEPS = {
 "de": {
  "user": [
   "P-Toucher: Sprache",
   "Erkannte Sprache: {detected}. Diese verwenden oder unten eine andere wählen."
  ],
  "adapter": [
   "P-Toucher: Adapter wählen",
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
   "Wähle, wie der Drucker angeschlossen ist. Bluetooth, USB am Home-Assistant-Server und USB am Webbrowser sind mit dem PT-P710BT getestet, WLAN/Netzwerk noch nicht."
  ],
  "usb": [
   "USB am Home-Assistant-Server",
   "Drucker per USB-Kabel direkt am Home-Assistant-Server anschließen und einschalten.\n\n{count} USB-Drucker gefunden. Auswählen oder den Pfad eintragen."
  ],
  "network": [
   "WLAN / Netzwerk",
   "Für P-Touch-Drucker mit WLAN oder Netzwerkanschluss (Port 9100). Ungetestet, ohne Gewähr, Nutzung auf eigenes Risiko.\n\n{count} mögliche Drucker gefunden, auch aus Home Assistant. Auswählen oder Adresse eintragen."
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
   "Fast fertig. Danach links in der Seitenleiste: P-Toucher.\n\nAuf Wunsch druckt jedes Label einen QR-Code mit; wer ihn scannt, landet direkt beim Gerät in Home Assistant. Wähle, welche Adresse dafür genutzt wird."
  ]
 },
 "en": {
  "user": [
   "P-Toucher: language",
   "Detected language: {detected}. Use it or choose another one below."
  ],
  "adapter": [
   "P-Toucher: choose adapter",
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
   "Choose how the printer is connected. Bluetooth, USB on the Home Assistant server and USB on the web browser are tested with the PT-P710BT, Wi-Fi/network is not yet."
  ],
  "usb": [
   "USB on the Home Assistant server",
   "Plug the printer into the Home Assistant server with a USB cable and switch it on.\n\n{count} USB printer(s) found. Choose one or enter the path."
  ],
  "network": [
   "Wi-Fi / network",
   "For P-Touch printers with Wi-Fi or a network port (port 9100). Untested, no guarantee, use at your own risk.\n\n{count} possible printer(s) found, including from Home Assistant. Choose one or enter an address."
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
   "Almost done. Afterwards: P-Toucher in the sidebar.\n\nIf you like, each label also gets a QR code; scanning it takes you straight to the device in Home Assistant. Choose which address it uses."
  ]
 },
 "fr": {
  "user": [
   "P-Toucher : langue",
   "Langue détectée : {detected}. L'utiliser ou en choisir une autre ci-dessous."
  ],
  "adapter": [
   "P-Toucher : choisir l'adaptateur",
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
   "Choisissez comment l'imprimante est connectée. Bluetooth, USB sur le serveur Home Assistant et USB sur le navigateur web sont testés avec la PT-P710BT, Wi-Fi/réseau pas encore."
  ],
  "usb": [
   "USB sur le serveur Home Assistant",
   "Branchez l'imprimante en USB directement sur le serveur Home Assistant et allumez-la.\n\n{count} imprimante(s) USB trouvée(s). Choisissez ou saisissez le chemin."
  ],
  "network": [
   "Wi-Fi / réseau",
   "Pour les imprimantes P-Touch avec Wi-Fi ou port réseau (port 9100). Non testé, sans garantie, à vos risques.\n\n{count} imprimante(s) possible(s) trouvée(s), y compris dans Home Assistant. Choisissez ou saisissez une adresse."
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
   "Presque terminé. Ensuite : P-Toucher dans la barre latérale.\n\nSi vous le souhaitez, chaque étiquette reçoit aussi un code QR ; en le scannant, on arrive directement sur l'appareil dans Home Assistant. Choisissez l'adresse utilisée."
  ]
 },
 "es": {
  "user": [
   "P-Toucher: idioma",
   "Idioma detectado: {detected}. Úsalo o elige otro abajo."
  ],
  "adapter": [
   "P-Toucher: elegir adaptador",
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
   "Elige cómo está conectada la impresora. Bluetooth, USB en el servidor de Home Assistant y USB en el navegador web están probados con la PT-P710BT; Wi-Fi/red todavía no."
  ],
  "usb": [
   "USB en el servidor de Home Assistant",
   "Conecta la impresora por USB directamente al servidor de Home Assistant y enciéndela.\n\n{count} impresora(s) USB encontrada(s). Elige una o introduce la ruta."
  ],
  "network": [
   "Wi-Fi / red",
   "Para impresoras P-Touch con Wi-Fi o puerto de red (puerto 9100). Sin probar, sin garantía, bajo tu responsabilidad.\n\n{count} posible(s) impresora(s) encontrada(s), también de Home Assistant. Elige una o introduce una dirección."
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
   "Casi listo. Después: P-Toucher en la barra lateral.\n\nSi quieres, cada etiqueta lleva también un código QR; al escanearlo llegas directamente al dispositivo en Home Assistant. Elige qué dirección usa."
  ]
 },
 "it": {
  "user": [
   "P-Toucher: lingua",
   "Lingua rilevata: {detected}. Usala o scegline un'altra qui sotto."
  ],
  "adapter": [
   "P-Toucher: scegli l'adattatore",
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
   "Scegli come è collegata la stampante. Bluetooth, USB sul server Home Assistant e USB sul browser web sono testati con la PT-P710BT, Wi-Fi/rete non ancora."
  ],
  "usb": [
   "USB sul server Home Assistant",
   "Collega la stampante via USB direttamente al server Home Assistant e accendila.\n\n{count} stampante/i USB trovata/e. Scegline una o inserisci il percorso."
  ],
  "network": [
   "Wi-Fi / rete",
   "Per stampanti P-Touch con Wi-Fi o porta di rete (porta 9100). Non testato, senza garanzia, a proprio rischio.\n\n{count} possibile/i stampante/i trovata/e, anche da Home Assistant. Scegline una o inserisci un indirizzo."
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
   "Quasi fatto. Poi: P-Toucher nella barra laterale.\n\nSe vuoi, ogni etichetta riceve anche un codice QR; scansionandolo arrivi direttamente al dispositivo in Home Assistant. Scegli quale indirizzo usare."
  ]
 }
}
LABELS = {
 "de": {
  "_common": {
   "_e_scan_failed": "Die Suche konnte nicht gestartet werden.",
   "_e_not_found": "Kein P-Touch gefunden. Eingeschaltet und blinkt die Bluetooth-Anzeige?",
   "_e_pair_failed": "Koppeln hat nicht geklappt. Bluetooth-Taste erneut lange drücken und nochmal versuchen.",
   "_e_cannot_connect": "Gekoppelt, aber gerade nicht erreichbar. Ist der Drucker eingeschaltet?",
   "_e_cannot_reach": "Gerade nicht erreichbar. Ist der Drucker eingeschaltet und angeschlossen?",
   "_e_unsuitable": "Das ist kein P-Touch-Labeldrucker (zum Beispiel ein Blattdrucker). Bitte einen anderen Drucker wählen oder die Einrichtung abbrechen.",
   "_a_cancelled": "Einrichtung abgebrochen.",
   "_a_no_adapter": "Kein Bluetooth-Adapter gefunden.",
   "_a_declined": "Dann ist die Einrichtung hier leider nicht möglich.",
   "_a_already_configured": "Dieser Drucker ist schon eingerichtet."
  },
  "adapter": {
   "_f_adapter": "Bluetooth-Adapter"
  },
  "confirm_adapter": {
   "_f_accept": "Ja, für den Drucker nehmen"
  },
  "pair": {},
  "source": {
   "_o_adapter": "Bluetooth-Drucker suchen",
   "_o_usb": "USB am Home-Assistant-Server",
   "_o_browser": "USB am Webbrowser (Chrome oder Edge, über HTTPS)",
   "_o_network": "WLAN / Netzwerk (ungetestet)"
  },
  "usb": {
   "_f_device": "Gefundener Drucker",
   "_f_host": "Oder Pfad (z. B. /dev/usb/lp0)"
  },
  "network": {
   "_f_device": "Gefundener Drucker",
   "_f_host": "Oder Adresse (z. B. 192.168.1.50)"
  },
  "not_found": {
   "_o_pair": "Erneut suchen",
   "_o_cancel_setup": "Einrichtung abbrechen"
  },
  "select_printer": {
   "_f_printer": "Drucker"
  },
  "check": {
   "_f_skip": "Trotzdem weiter (später prüfen)"
  },
  "manual": {
   "_f_adapter": "Adresse des Bluetooth-Adapters",
   "_f_printer_mac": "Adresse des Druckers"
  },
  "settings": {
   "_f_url_mode": "Adresse im QR-Code",
   "_f_custom_url": "Eigene Adresse",
   "_f_base_url": "Adresse für den QR-Code",
   "_f_notify_targets": "Wer soll bei neuen Geräten gefragt werden?",
   "_f_default_fields": "Was soll standardmäßig aufs Label?",
   "_f_ask_on_new": "Bei neuen Geräten nachfragen",
   "_f_show_sidebar": "Eintrag P-Toucher in der Seitenleiste anzeigen",
   "_f_font": "Schriftart",
   "_h_font": "Schrift für die Labels (Vorschau unter P-Toucher → Einstellungen)",
   "_h_custom_url": "Nur bei „Eigene Adresse“. Vorgefüllt mit der externen Adresse von Home Assistant."
  },
  "init": {
   "_t": "P-Toucher Einstellungen",
   "_f_url_mode": "{_f_url_mode}",
   "_f_custom_url": "{_f_custom_url}",
   "_f_base_url": "{_f_base_url}",
   "_f_notify_targets": "{_f_notify_targets}",
   "_f_default_fields": "{_f_default_fields}",
   "_f_ask_on_new": "{_f_ask_on_new}",
   "_f_show_sidebar": "{_f_show_sidebar}",
   "_f_font": "{_f_font}",
   "_h_font": "Schrift für die Labels (Vorschau unter P-Toucher → Einstellungen)",
   "_h_custom_url": "Nur bei „Eigene Adresse“. Vorgefüllt mit der externen Adresse von Home Assistant."
  }
 },
 "en": {
  "_common": {
   "_e_scan_failed": "The search could not be started.",
   "_e_not_found": "No P-Touch found. Is it on and is the Bluetooth light blinking?",
   "_e_pair_failed": "Pairing failed. Hold the Bluetooth button again and retry.",
   "_e_cannot_connect": "Paired, but not reachable right now. Is the printer on?",
   "_e_cannot_reach": "Not reachable right now. Is the printer switched on and connected?",
   "_e_unsuitable": "This is not a P-Touch label printer (for example a sheet printer). Please choose another printer or cancel the setup.",
   "_a_cancelled": "Setup cancelled.",
   "_a_no_adapter": "No Bluetooth adapter found.",
   "_a_declined": "Setup is not possible without it, sorry.",
   "_a_already_configured": "This printer is already set up."
  },
  "adapter": {
   "_f_adapter": "Bluetooth adapter"
  },
  "confirm_adapter": {
   "_f_accept": "Yes, use it for the printer"
  },
  "pair": {},
  "source": {
   "_o_adapter": "Search Bluetooth printers",
   "_o_usb": "USB on the Home Assistant server",
   "_o_browser": "USB on the web browser (Chrome or Edge, over HTTPS)",
   "_o_network": "Wi-Fi / network (untested)"
  },
  "usb": {
   "_f_device": "Printer found",
   "_f_host": "Or path (e.g. /dev/usb/lp0)"
  },
  "network": {
   "_f_device": "Printer found",
   "_f_host": "Or address (e.g. 192.168.1.50)"
  },
  "not_found": {
   "_o_pair": "Search again",
   "_o_cancel_setup": "Cancel setup"
  },
  "select_printer": {
   "_f_printer": "Printer"
  },
  "check": {
   "_f_skip": "Continue anyway (check later)"
  },
  "manual": {
   "_f_adapter": "Bluetooth adapter address",
   "_f_printer_mac": "Printer address"
  },
  "settings": {
   "_f_url_mode": "Address in the QR code",
   "_f_custom_url": "Custom address",
   "_f_base_url": "Address for the QR code",
   "_f_notify_targets": "Who should be asked about new devices?",
   "_f_default_fields": "What goes on the label by default?",
   "_f_ask_on_new": "Ask when new devices appear",
   "_f_show_sidebar": "Show P-Toucher in the sidebar",
   "_f_font": "Font",
   "_h_font": "Font for labels (preview under P-Toucher → Settings)",
   "_h_custom_url": "Only for “Custom address”. Prefilled with Home Assistant's external address."
  },
  "init": {
   "_t": "P-Toucher settings",
   "_f_url_mode": "{_f_url_mode}",
   "_f_custom_url": "{_f_custom_url}",
   "_f_base_url": "{_f_base_url}",
   "_f_notify_targets": "{_f_notify_targets}",
   "_f_default_fields": "{_f_default_fields}",
   "_f_ask_on_new": "{_f_ask_on_new}",
   "_f_show_sidebar": "{_f_show_sidebar}",
   "_f_font": "{_f_font}",
   "_h_font": "Font for labels (preview under P-Toucher → Settings)",
   "_h_custom_url": "Only for “Custom address”. Prefilled with Home Assistant's external address."
  }
 },
 "fr": {
  "_common": {
   "_e_scan_failed": "La recherche n'a pas pu démarrer.",
   "_e_not_found": "Aucune P-Touch trouvée. Est-elle allumée et le voyant Bluetooth clignote-t-il ?",
   "_e_pair_failed": "L'appairage a échoué. Maintenez à nouveau le bouton Bluetooth et réessayez.",
   "_e_cannot_connect": "Appairée, mais injoignable pour le moment. L'imprimante est-elle allumée ?",
   "_e_cannot_reach": "Injoignable pour le moment. L'imprimante est-elle allumée et branchée ?",
   "_e_unsuitable": "Ce n'est pas une étiqueteuse P-Touch (par exemple une imprimante papier). Choisissez une autre imprimante ou annulez la configuration.",
   "_a_cancelled": "Configuration annulée.",
   "_a_no_adapter": "Aucun adaptateur Bluetooth trouvé.",
   "_a_declined": "La configuration n'est alors pas possible, désolé.",
   "_a_already_configured": "Cette imprimante est déjà configurée."
  },
  "adapter": {
   "_f_adapter": "Adaptateur Bluetooth"
  },
  "confirm_adapter": {
   "_f_accept": "Oui, l'utiliser pour l'imprimante"
  },
  "pair": {},
  "source": {
   "_o_adapter": "Rechercher des imprimantes Bluetooth",
   "_o_usb": "USB sur le serveur Home Assistant",
   "_o_browser": "USB sur le navigateur web (Chrome ou Edge, en HTTPS)",
   "_o_network": "Wi-Fi / réseau (non testé)"
  },
  "usb": {
   "_f_device": "Imprimante trouvée",
   "_f_host": "Ou chemin (p. ex. /dev/usb/lp0)"
  },
  "network": {
   "_f_device": "Imprimante trouvée",
   "_f_host": "Ou adresse (p. ex. 192.168.1.50)"
  },
  "not_found": {
   "_o_pair": "Rechercher à nouveau",
   "_o_cancel_setup": "Annuler la configuration"
  },
  "select_printer": {
   "_f_printer": "Imprimante"
  },
  "check": {
   "_f_skip": "Continuer quand même (vérifier plus tard)"
  },
  "manual": {
   "_f_adapter": "Adresse de l'adaptateur Bluetooth",
   "_f_printer_mac": "Adresse de l'imprimante"
  },
  "settings": {
   "_f_url_mode": "Adresse dans le code QR",
   "_f_custom_url": "Adresse personnalisée",
   "_f_base_url": "Adresse du code QR",
   "_f_notify_targets": "Qui doit être consulté pour les nouveaux appareils ?",
   "_f_default_fields": "Que mettre sur l'étiquette par défaut ?",
   "_f_ask_on_new": "Demander pour les nouveaux appareils",
   "_f_show_sidebar": "Afficher P-Toucher dans la barre latérale",
   "_f_font": "Police",
   "_h_font": "Police des étiquettes (aperçu sous P-Toucher → Paramètres)",
   "_h_custom_url": "Uniquement pour « Adresse personnalisée ». Préremplie avec l'adresse externe de Home Assistant."
  },
  "init": {
   "_t": "Paramètres P-Toucher",
   "_f_url_mode": "{_f_url_mode}",
   "_f_custom_url": "{_f_custom_url}",
   "_f_base_url": "{_f_base_url}",
   "_f_notify_targets": "{_f_notify_targets}",
   "_f_default_fields": "{_f_default_fields}",
   "_f_ask_on_new": "{_f_ask_on_new}",
   "_f_show_sidebar": "{_f_show_sidebar}",
   "_f_font": "{_f_font}",
   "_h_font": "Police des étiquettes (aperçu sous P-Toucher → Paramètres)",
   "_h_custom_url": "Uniquement pour « Adresse personnalisée ». Préremplie avec l'adresse externe de Home Assistant."
  }
 },
 "es": {
  "_common": {
   "_e_scan_failed": "No se pudo iniciar la búsqueda.",
   "_e_not_found": "No se encontró ninguna P-Touch. ¿Está encendida y parpadea la luz Bluetooth?",
   "_e_pair_failed": "El emparejamiento falló. Mantén pulsado de nuevo el botón Bluetooth y reintenta.",
   "_e_cannot_connect": "Emparejada, pero ahora no accesible. ¿Está encendida la impresora?",
   "_e_cannot_reach": "No disponible ahora. ¿Está la impresora encendida y conectada?",
   "_e_unsuitable": "No es una rotuladora P-Touch (por ejemplo, una impresora de hojas). Elige otra impresora o cancela la configuración.",
   "_a_cancelled": "Configuración cancelada.",
   "_a_no_adapter": "No se encontró ningún adaptador Bluetooth.",
   "_a_declined": "Sin eso no es posible la configuración, lo siento.",
   "_a_already_configured": "Esta impresora ya está configurada."
  },
  "adapter": {
   "_f_adapter": "Adaptador Bluetooth"
  },
  "confirm_adapter": {
   "_f_accept": "Sí, usarlo para la impresora"
  },
  "pair": {},
  "source": {
   "_o_adapter": "Buscar impresoras Bluetooth",
   "_o_usb": "USB en el servidor de Home Assistant",
   "_o_browser": "USB en el navegador web (Chrome o Edge, por HTTPS)",
   "_o_network": "Wi-Fi / red (sin probar)"
  },
  "usb": {
   "_f_device": "Impresora encontrada",
   "_f_host": "O ruta (p. ej. /dev/usb/lp0)"
  },
  "network": {
   "_f_device": "Impresora encontrada",
   "_f_host": "O dirección (p. ej. 192.168.1.50)"
  },
  "not_found": {
   "_o_pair": "Buscar de nuevo",
   "_o_cancel_setup": "Cancelar configuración"
  },
  "select_printer": {
   "_f_printer": "Impresora"
  },
  "check": {
   "_f_skip": "Continuar de todos modos (comprobar después)"
  },
  "manual": {
   "_f_adapter": "Dirección del adaptador Bluetooth",
   "_f_printer_mac": "Dirección de la impresora"
  },
  "settings": {
   "_f_url_mode": "Dirección en el código QR",
   "_f_custom_url": "Dirección propia",
   "_f_base_url": "Dirección para el código QR",
   "_f_notify_targets": "¿A quién se pregunta por dispositivos nuevos?",
   "_f_default_fields": "¿Qué va en la etiqueta por defecto?",
   "_f_ask_on_new": "Preguntar por dispositivos nuevos",
   "_f_show_sidebar": "Mostrar P-Toucher en la barra lateral",
   "_f_font": "Fuente",
   "_h_font": "Fuente de las etiquetas (vista previa en P-Toucher → Ajustes)",
   "_h_custom_url": "Solo para «Dirección propia». Rellenada con la dirección externa de Home Assistant."
  },
  "init": {
   "_t": "Ajustes de P-Toucher",
   "_f_url_mode": "{_f_url_mode}",
   "_f_custom_url": "{_f_custom_url}",
   "_f_base_url": "{_f_base_url}",
   "_f_notify_targets": "{_f_notify_targets}",
   "_f_default_fields": "{_f_default_fields}",
   "_f_ask_on_new": "{_f_ask_on_new}",
   "_f_show_sidebar": "{_f_show_sidebar}",
   "_f_font": "{_f_font}",
   "_h_font": "Fuente de las etiquetas (vista previa en P-Toucher → Ajustes)",
   "_h_custom_url": "Solo para «Dirección propia». Rellenada con la dirección externa de Home Assistant."
  }
 },
 "it": {
  "_common": {
   "_e_scan_failed": "Impossibile avviare la ricerca.",
   "_e_not_found": "Nessuna P-Touch trovata. È accesa e la spia Bluetooth lampeggia?",
   "_e_pair_failed": "Associazione non riuscita. Tieni di nuovo premuto il tasto Bluetooth e riprova.",
   "_e_cannot_connect": "Associata, ma al momento non raggiungibile. La stampante è accesa?",
   "_e_cannot_reach": "Non raggiungibile ora. La stampante è accesa e collegata?",
   "_e_unsuitable": "Non è un'etichettatrice P-Touch (ad esempio una stampante a fogli). Scegli un'altra stampante o annulla la configurazione.",
   "_a_cancelled": "Configurazione annullata.",
   "_a_no_adapter": "Nessun adattatore Bluetooth trovato.",
   "_a_declined": "Senza di esso la configurazione non è possibile, spiacenti.",
   "_a_already_configured": "Questa stampante è già configurata."
  },
  "adapter": {
   "_f_adapter": "Adattatore Bluetooth"
  },
  "confirm_adapter": {
   "_f_accept": "Sì, usalo per la stampante"
  },
  "pair": {},
  "source": {
   "_o_adapter": "Cerca stampanti Bluetooth",
   "_o_usb": "USB sul server Home Assistant",
   "_o_browser": "USB sul browser web (Chrome o Edge, via HTTPS)",
   "_o_network": "Wi-Fi / rete (non testato)"
  },
  "usb": {
   "_f_device": "Stampante trovata",
   "_f_host": "Oppure percorso (ad es. /dev/usb/lp0)"
  },
  "network": {
   "_f_device": "Stampante trovata",
   "_f_host": "Oppure indirizzo (ad es. 192.168.1.50)"
  },
  "not_found": {
   "_o_pair": "Cerca di nuovo",
   "_o_cancel_setup": "Annulla configurazione"
  },
  "select_printer": {
   "_f_printer": "Stampante"
  },
  "check": {
   "_f_skip": "Continua comunque (verifica dopo)"
  },
  "manual": {
   "_f_adapter": "Indirizzo dell'adattatore Bluetooth",
   "_f_printer_mac": "Indirizzo della stampante"
  },
  "settings": {
   "_f_url_mode": "Indirizzo nel codice QR",
   "_f_custom_url": "Indirizzo personalizzato",
   "_f_base_url": "Indirizzo per il codice QR",
   "_f_notify_targets": "Chi deve essere avvisato per i nuovi dispositivi?",
   "_f_default_fields": "Cosa va sull'etichetta per impostazione predefinita?",
   "_f_ask_on_new": "Chiedi per nuovi dispositivi",
   "_f_show_sidebar": "Mostra P-Toucher nella barra laterale",
   "_f_font": "Carattere",
   "_h_font": "Carattere delle etichette (anteprima in P-Toucher → Impostazioni)",
   "_h_custom_url": "Solo per «Indirizzo personalizzato». Precompilato con l'indirizzo esterno di Home Assistant."
  },
  "init": {
   "_t": "Impostazioni P-Toucher",
   "_f_url_mode": "{_f_url_mode}",
   "_f_custom_url": "{_f_custom_url}",
   "_f_base_url": "{_f_base_url}",
   "_f_notify_targets": "{_f_notify_targets}",
   "_f_default_fields": "{_f_default_fields}",
   "_f_ask_on_new": "{_f_ask_on_new}",
   "_f_show_sidebar": "{_f_show_sidebar}",
   "_f_font": "{_f_font}",
   "_h_font": "Carattere delle etichette (anteprima in P-Toucher → Impostazioni)",
   "_h_custom_url": "Solo per «Indirizzo personalizzato». Precompilato con l'indirizzo esterno di Home Assistant."
  }
 }
}
