"""Konstanten fuer P-Touch Label."""

DOMAIN = "ptoucher"

CONF_PRINTER_MAC = "printer_mac"
CONF_PRINTER_NAME = "printer_name"
CONF_ADAPTER = "adapter"
CONF_BASE_URL = "base_url"
CONF_URL_MODE = "url_mode"
CONF_CUSTOM_URL = "custom_url"
CONF_NOTIFY_TARGETS = "notify_targets"
CONF_ASK_ON_NEW = "ask_on_new"
CONF_SHOW_SIDEBAR = "show_sidebar"
CONF_FIELDS = "default_fields"
CONF_AUTO_CUT = "auto_cut"
CONF_HALF_CUT = "half_cut"
CONF_CHAIN = "chain"
CONF_MARGIN = "margin_mm"
CONF_COPIES = "copies"
CONF_FONT = "font"
CONF_TRAIL = "trail_mm"
CONF_ORIENT = "orientation"
CONF_LANGUAGE = "language"
LANGUAGES = {"de": "Deutsch", "en": "English", "fr": "Français", "es": "Español", "it": "Italiano"}
ORIENTATIONS = {"horizontal": "Horizontal (Text entlang des Bands)", "vertical": "Vertikal (Text quer zum Band)", "stacked": "Senkrecht (Buchstaben untereinander)"}

# Schriften: id -> (Anzeigename, Datei in fonts/)
FONTS = {
    "system": ("Schmal (Standard)", ""),
    "dejavu_condensed": ("DejaVu Sans schmal", "dejavu_condensed.ttf"),
    "arimo": ("Arimo (wie Arial)", "arimo.ttf"),
    "inter": ("Inter", "inter.otf"),
    "roboto_condensed": ("Roboto Condensed", "roboto_condensed.ttf"),
    "oswald": ("Oswald", "oswald.ttf"),
    "bebas_neue": ("Bebas Neue (nur Großbuchstaben)", "bebas_neue.ttf"),
    "comic_neue": ("Comic Neue (wie Comic Sans)", "comic_neue.ttf"),
    "caveat": ("Caveat (Handschrift)", "caveat.ttf"),
    "courier_prime": ("Courier Prime (Schreibmaschine)", "courier_prime.ttf"),
}
USER_FONT_PREFIX = "user:"
USER_FONTS_URL = "/ptoucher_static/userfonts"
DEFAULT_FONT = "system"

FIELD_NAME = "name"
FIELD_ENTITY = "entity"
FIELD_AREA = "area"
FIELD_QR = "qr"
FIELD_INTEGRATION = "integration"
# App (frueher Add-on), ueber die das Geraet kommt, z. B. Zigbee2MQTT
FIELD_APP = "app"
ALL_FIELDS = [FIELD_NAME, FIELD_ENTITY, FIELD_AREA, FIELD_INTEGRATION, FIELD_APP, FIELD_QR]
# Freie Zusatzzeilen fuer Geraetelabels (Zeile 5 bis 12), Text kommt beim Druck mit
EXTRA_FIELDS = [f"x{i}" for i in range(5, 13)]
DEFAULT_FIELDS = [FIELD_NAME, FIELD_AREA, FIELD_QR]

DEFAULTS = {
    CONF_PRINTER_MAC: "",
    CONF_PRINTER_NAME: "P-Touch",
    CONF_ADAPTER: "",
    CONF_BASE_URL: "",
    CONF_URL_MODE: "internal",
    CONF_CUSTOM_URL: "",
    CONF_NOTIFY_TARGETS: [],
    CONF_ASK_ON_NEW: False,
    "auto_print": False,
    CONF_SHOW_SIDEBAR: True,
    CONF_FIELDS: DEFAULT_FIELDS,
    CONF_AUTO_CUT: True,
    CONF_HALF_CUT: False,
    CONF_CHAIN: False,
    CONF_MARGIN: 2.0,
    CONF_COPIES: 1,
    CONF_FONT: DEFAULT_FONT,
    CONF_TRAIL: 0.0,
    "max_len_mm": 0.0,
    CONF_ORIENT: "horizontal",
    "frame": "none",
    "high_res": True,
    "mqtt_enabled": False,  # Schnittstelle ueber MQTT (Broker von Home Assistant)
    "mqtt_topic": "ptoucher",
    "mirror": False,
    "invert": False,
    "image": "",
    "image_pos": "left",
    "qr_pos": "auto",
    CONF_LANGUAGE: "auto",
    "field_order": ["name", "entity", "area", "integration", "app"],
    "default_printer": "",
    # Aufraeumen: 0 = nie
    "keep_new_h": 24,       # neue Geraete: nach X Stunden nach „Ausgeblendet“
    "keep_hidden_d": 7,     # ausgeblendete: nach X Tagen aus der Liste
    "keep_printed_d": 7,    # gedruckte: nach X Tagen aus der Liste
    "keep_queue_d": 7,      # offene Auftraege: nach X Tagen aus der Warteschlange
    "fonts_hidden": [],     # mitgelieferte Schriften, die aus der Liste entfernt wurden
    "show_previews": True,
    "expert_mode": False,   # Expertenmodus: alle Einstellungen sichtbar (Schnitt, Ränder, Druckerfunktionen …)  # Vorschaubilder in den Listen (Gedruckt, Verlauf) – aus bei schwacher Hardware
}
# Einstellungen, die ohne Neuladen der Integration wirken
LIVE_KEYS = {
    "ask_on_new", "auto_print", "show_sidebar", "default_fields", "field_order", "default_printer",
    "keep_new_h", "keep_hidden_d", "keep_printed_d", "keep_queue_d", "fonts_hidden", "show_previews", "expert_mode",
    "auto_cut", "half_cut", "chain", "margin_mm", "copies", "font", "trail_mm", "max_len_mm", "orientation", "frame", "high_res", "mirror", "invert", "image", "image_pos", "qr_pos", "mqtt_enabled", "mqtt_topic", "language", "url_mode", "custom_url",
}
# Rahmen ums Label
FRAME_KEYS = ["none", "thin", "thick", "double", "round", "dashed", "dotted", "corners"]
# Lage von Bild und QR-Code zum Text (auto = QR rechts bzw. am Anfang)
POS_KEYS = ["left", "right", "top", "bottom", "both"]  # both = links und rechts
# Was die Drucker koennen. Unbekannte Modelle: alles erlaubt.
# Spiegelschrift macht P-Toucher selbst (Bild gespiegelt), das geht ueberall.
FEATURES = ("auto_cut", "half_cut", "chain", "high_res", "mirror", "invert")
MODEL_CAPS = {
    "PT-P300BT": {"auto_cut": False, "half_cut": False, "chain": False, "high_res": False},
    # Nur ganzer Schnitt (Brother: „Cutter: full cut/guillotine type“; Halbschnitt-Bit laut Befehlsreferenz PT-P700 „not used“)
    "PT-P710BT": {"half_cut": False},
    "PT-P700": {"half_cut": False},
    # Handschneider (Hebel), 180 x 180 dpi
    "PT-E310BT": {"auto_cut": False, "half_cut": False, "chain": False, "high_res": False},
    # Automatischer ganzer Schnitt, 180 x 360 dpi am Rechner
    "PT-D610BT": {"half_cut": False},
    # Handschneider, 180 dpi
    "PT-D460BT": {"auto_cut": False, "half_cut": False, "chain": False, "high_res": False},
}


def caps_for(name: str) -> dict:
    """Funktionen eines Druckers aus seinem Namen (z. B. „PT-P710BT3643 (Bluetooth)“)."""
    caps = {f: True for f in FEATURES}
    n = (name or "").upper().replace(" ", "")
    for model, c in MODEL_CAPS.items():
        if model in n:
            caps.update(c)
    return caps


SIGNAL_UPDATE = "ptoucher_update"

ACTION_PRINT = "PTOUCH_PRINT_"
ACTION_SKIP = "PTOUCH_SKIP_"
NEW_DEVICE_DELAY = 2
RETRY_SECONDS = 60
SIGNAL_LAST_DEVICE = "ptoucher_last_device"
PANEL_URL = "ptoucher"
PANEL_JS_URL = "/ptoucher_static/panel.js"
FONTS_URL = "/ptoucher_static/fonts"
STORE_KEY = "ptoucher.devices"
SEED_DAYS = 7
