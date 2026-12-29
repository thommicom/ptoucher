"""Texte fuer Benachrichtigungen in den unterstuetzten Sprachen."""
from __future__ import annotations

from .const import LANGUAGES

T = {
    "de": {
        "title": "Label drucken?",
        "new": "Neues Geraet: {name} ({area}). Label drucken?",
        "tip": " Tipp: Es hat nur den Standardnamen – in Home Assistant unter Einstellungen → Geräte umbenennen.",
        "print": "Drucken", "no": "Nein",
        "link_print": "[Label drucken](/{url}?print={dev}) – öffnet den Druckdialog für dieses Gerät.",
        "link": "[Zur Seite P-Toucher](/{url}) – dort Bereich wählen und drucken.",
        "none": "Noch kein neues Geraet erkannt.",
        "custom": "Eigenes Label", "no_area": "ohne Bereich", "hub_model": "Warteschlange und Einstellungen", "unknown": "Unbekanntes Gerät",
        "strip": "Streifen mit {n} Labels",
        "cable": "Kabellabel",
        "feed_cut": "Vorschub und Schnitt",
        "tape_t": "P-Toucher: Band prüfen",
        "tape": "Label nicht gedruckt: {err}. Bitte Bandkassette prüfen und den Auftrag in der Warteschlange erneut versuchen.",
    },
    "en": {
        "title": "Print label?",
        "new": "New device: {name} ({area}). Print label?",
        "tip": " Tip: it only has its default name – rename it in Home Assistant under Settings → Devices.",
        "print": "Print", "no": "No",
        "link_print": "[Print label](/{url}?print={dev}) – opens the print dialog for this device.",
        "link": "[Open P-Toucher](/{url}) – choose an area and print there.",
        "none": "No new device detected yet.",
        "custom": "Custom label", "no_area": "no area", "hub_model": "Queue and settings", "unknown": "Unknown device",
        "strip": "Strip of {n} labels",
        "cable": "Cable label",
        "feed_cut": "Feed and cut",
        "tape_t": "P-Toucher: check the tape",
        "tape": "Label not printed: {err}. Please check the tape cassette and retry the job in the queue.",
    },
    "fr": {
        "title": "Imprimer l'étiquette ?",
        "new": "Nouvel appareil : {name} ({area}). Imprimer l'étiquette ?",
        "tip": " Astuce : il n'a que son nom par défaut – renommez-le dans Home Assistant sous Paramètres → Appareils.",
        "print": "Imprimer", "no": "Non",
        "link_print": "[Imprimer l'étiquette](/{url}?print={dev}) – ouvre la fenêtre d'impression pour cet appareil.",
        "link": "[Ouvrir P-Toucher](/{url}) – choisir une pièce et imprimer.",
        "none": "Aucun nouvel appareil détecté pour l'instant.",
        "custom": "Étiquette libre", "no_area": "sans pièce", "hub_model": "File d'attente et paramètres", "unknown": "Appareil inconnu",
        "strip": "Bande de {n} étiquettes",
        "cable": "Étiquette de câble",
        "feed_cut": "Avance et coupe",
        "tape_t": "P-Toucher : vérifier le ruban",
        "tape": "Étiquette non imprimée : {err}. Vérifiez la cassette de ruban et relancez la tâche dans la file d'attente.",
    },
    "es": {
        "title": "¿Imprimir etiqueta?",
        "new": "Dispositivo nuevo: {name} ({area}). ¿Imprimir etiqueta?",
        "tip": " Consejo: solo tiene su nombre por defecto – cámbialo en Home Assistant en Ajustes → Dispositivos.",
        "print": "Imprimir", "no": "No",
        "link_print": "[Imprimir etiqueta](/{url}?print={dev}) – abre el diálogo de impresión de este dispositivo.",
        "link": "[Abrir P-Toucher](/{url}) – elegir un área e imprimir.",
        "none": "Aún no se ha detectado ningún dispositivo nuevo.",
        "custom": "Etiqueta propia", "no_area": "sin zona", "hub_model": "Cola y ajustes", "unknown": "Dispositivo desconocido",
        "strip": "Tira de {n} etiquetas",
        "cable": "Etiqueta de cable",
        "feed_cut": "Avance y corte",
        "tape_t": "P-Toucher: revisar la cinta",
        "tape": "Etiqueta no impresa: {err}. Revisa el casete de cinta y reintenta el trabajo en la cola.",
    },
    "it": {
        "title": "Stampare l'etichetta?",
        "new": "Nuovo dispositivo: {name} ({area}). Stampare l'etichetta?",
        "tip": " Suggerimento: ha solo il nome predefinito – rinominalo in Home Assistant in Impostazioni → Dispositivi.",
        "print": "Stampa", "no": "No",
        "link_print": "[Stampa etichetta](/{url}?print={dev}) – apre la finestra di stampa per questo dispositivo.",
        "link": "[Apri P-Toucher](/{url}) – scegli un'area e stampa.",
        "none": "Nessun nuovo dispositivo rilevato finora.",
        "custom": "Etichetta libera", "no_area": "senza area", "hub_model": "Coda e impostazioni", "unknown": "Dispositivo sconosciuto",
        "strip": "Striscia di {n} etichette",
        "cable": "Etichetta per cavi",
        "feed_cut": "Avanzamento e taglio",
        "tape_t": "P-Toucher: controllare il nastro",
        "tape": "Etichetta non stampata: {err}. Controlla la cassetta del nastro e riprova il lavoro in coda.",
    },
}


def lang_of(hass, setting) -> str:
    """Eingestellte Sprache oder Systemsprache von Home Assistant."""
    code = setting if setting and setting != "auto" else (hass.config.language or "en")
    code = str(code).lower()[:2]
    return code if code in LANGUAGES else "en"


def t(lang: str, key: str, **kw) -> str:
    return T.get(lang, T["en"])[key].format(**kw)
