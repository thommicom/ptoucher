"""Texte fuer Benachrichtigungen in den unterstuetzten Sprachen."""
from __future__ import annotations

from .const import LANGUAGES

T = {
    "de": {
        "title": "Label drucken?",
        "new": "Neues Geraet: {name} ({area}). Label drucken?",
        "tip": " Tipp: Es hat nur den Standardnamen – in der Seitenleiste unter P-Touch umbenennen.",
        "print": "Drucken", "no": "Nein",
        "link": "[Zur Seite P-Touch](/{url}) – dort umbenennen, Bereich waehlen und drucken.",
        "none": "Noch kein neues Geraet erkannt.",
        "custom": "Eigenes Label",
        "cable": "Kabellabel",
        "tape_t": "P-Touch: Band prüfen",
        "tape": "Label nicht gedruckt: {err}. Bitte Bandkassette prüfen und den Auftrag in der Warteschlange erneut versuchen.",
    },
    "en": {
        "title": "Print label?",
        "new": "New device: {name} ({area}). Print label?",
        "tip": " Tip: it only has its default name – rename it in the sidebar under P-Touch.",
        "print": "Print", "no": "No",
        "link": "[Open P-Touch](/{url}) – rename, choose an area and print there.",
        "none": "No new device detected yet.",
        "custom": "Custom label",
        "cable": "Cable label",
        "tape_t": "P-Touch: check the tape",
        "tape": "Label not printed: {err}. Please check the tape cassette and retry the job in the queue.",
    },
    "fr": {
        "title": "Imprimer l'étiquette ?",
        "new": "Nouvel appareil : {name} ({area}). Imprimer l'étiquette ?",
        "tip": " Astuce : il n'a que son nom par défaut – renommez-le dans la barre latérale sous P-Touch.",
        "print": "Imprimer", "no": "Non",
        "link": "[Ouvrir P-Touch](/{url}) – renommer, choisir une pièce et imprimer.",
        "none": "Aucun nouvel appareil détecté pour l'instant.",
        "custom": "Étiquette libre",
        "cable": "Étiquette de câble",
        "tape_t": "P-Touch : vérifier le ruban",
        "tape": "Étiquette non imprimée : {err}. Vérifiez la cassette de ruban et relancez la tâche dans la file d'attente.",
    },
    "es": {
        "title": "¿Imprimir etiqueta?",
        "new": "Dispositivo nuevo: {name} ({area}). ¿Imprimir etiqueta?",
        "tip": " Consejo: solo tiene el nombre por defecto – cámbialo en la barra lateral, en P-Touch.",
        "print": "Imprimir", "no": "No",
        "link": "[Abrir P-Touch](/{url}) – renombrar, elegir un área e imprimir.",
        "none": "Aún no se ha detectado ningún dispositivo nuevo.",
        "custom": "Etiqueta propia",
        "cable": "Etiqueta de cable",
        "tape_t": "P-Touch: revisar la cinta",
        "tape": "Etiqueta no impresa: {err}. Revisa el casete de cinta y reintenta el trabajo en la cola.",
    },
    "it": {
        "title": "Stampare l'etichetta?",
        "new": "Nuovo dispositivo: {name} ({area}). Stampare l'etichetta?",
        "tip": " Suggerimento: ha solo il nome predefinito – rinominalo nella barra laterale sotto P-Touch.",
        "print": "Stampa", "no": "No",
        "link": "[Apri P-Touch](/{url}) – rinomina, scegli un'area e stampa.",
        "none": "Nessun nuovo dispositivo rilevato finora.",
        "custom": "Etichetta libera",
        "cable": "Etichetta per cavi",
        "tape_t": "P-Touch: controllare il nastro",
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
