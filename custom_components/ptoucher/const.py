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
    "dejavu_sans": ("DejaVu Sans (breit)", "dejavu_sans.ttf"),
    "dejavu_condensed": ("DejaVu Sans schmal", "dejavu_condensed.ttf"),
    "dejavu_serif": ("DejaVu Serif", "dejavu_serif.ttf"),
    "dejavu_mono": ("DejaVu Mono", "dejavu_mono.ttf"),
    "poppins": ("Poppins", "poppins.ttf"),
    "inter": ("Inter", "inter.otf"),
}
DEFAULT_FONT = "system"

FIELD_NAME = "name"
FIELD_ENTITY = "entity"
FIELD_AREA = "area"
FIELD_QR = "qr"
ALL_FIELDS = [FIELD_NAME, FIELD_ENTITY, FIELD_AREA, FIELD_QR]
DEFAULT_FIELDS = [FIELD_NAME, FIELD_AREA, FIELD_QR]

DEFAULTS = {
    CONF_PRINTER_MAC: "",
    CONF_PRINTER_NAME: "P-Touch",
    CONF_ADAPTER: "",
    CONF_BASE_URL: "",
    CONF_URL_MODE: "internal",
    CONF_CUSTOM_URL: "",
    CONF_NOTIFY_TARGETS: [],
    CONF_ASK_ON_NEW: True,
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
    CONF_LANGUAGE: "auto",
    "field_order": ["name", "entity", "area"],
    "default_printer": "",
    # Aufraeumen: 0 = nie
    "keep_new_h": 24,       # neue Geraete: nach X Stunden nach „Ausgeblendet“
    "keep_hidden_d": 7,     # ausgeblendete: nach X Tagen aus der Liste
    "keep_printed_d": 7,    # gedruckte: nach X Tagen aus der Liste
    "keep_queue_d": 7,      # offene Auftraege: nach X Tagen aus der Warteschlange
}
# Einstellungen, die ohne Neuladen der Integration wirken
LIVE_KEYS = {
    "ask_on_new", "auto_print", "show_sidebar", "default_fields", "field_order", "default_printer",
    "keep_new_h", "keep_hidden_d", "keep_printed_d", "keep_queue_d",
    "auto_cut", "half_cut", "chain", "margin_mm", "copies", "font", "trail_mm", "max_len_mm", "orientation", "language", "url_mode", "custom_url",
}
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
