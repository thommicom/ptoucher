"""Verbindungswege zum Drucker. Neue Wege (andere Bibliotheken) nur hier ergaenzen.

Ziel-Schreibweisen:
  "AA:BB:CC:DD:EE:FF"     Bluetooth Classic (RFCOMM, getestet)
  "tcp:192.168.1.50:9100" Netzwerk, roher Druckport (auf gut Glueck)
  "usb:/dev/usb/lp0"      USB-Druckergeraet (auf gut Glueck)

Jeder Weg liefert ein Objekt mit sendall(), recv(), settimeout(), close().
"""
from __future__ import annotations

import os
import select
import socket
import time


class TransportError(OSError):
    """Drucker nicht erreichbar."""


class _UsbLp:
    """USB-Druckerklasse (/dev/usb/lp*) mit Socket-aehnlicher Schnittstelle."""

    def __init__(self, path: str) -> None:
        self._fd = os.open(path, os.O_RDWR | os.O_NONBLOCK)
        self._timeout = 15.0

    def settimeout(self, t: float) -> None:
        self._timeout = t

    def sendall(self, data: bytes) -> None:
        view = memoryview(data)
        while view:
            select.select([], [self._fd], [], self._timeout)
            n = os.write(self._fd, view)
            view = view[n:]

    def recv(self, n: int) -> bytes:
        # Der USB-Druckertreiber meldet "lesbar", auch wenn noch nichts da ist (Lesen liefert
        # dann 0 Byte). Darum bis zur Zeitgrenze immer wieder kurz nachsehen.
        deadline = time.monotonic() + self._timeout
        while True:
            left = deadline - time.monotonic()
            if left <= 0:
                raise socket.timeout("keine Antwort")
            r, _, _ = select.select([self._fd], [], [], min(left, 0.5))
            if r:
                try:
                    data = os.read(self._fd, n)
                except BlockingIOError:
                    data = b""
                if data:
                    return data
            time.sleep(0.05)

    def close(self) -> None:
        os.close(self._fd)


def open_transport(target: str, adapter: str = ""):
    if target.startswith("tcp:"):
        host, _, port = target[4:].rpartition(":")
        if not host:
            host, port = target[4:], "9100"
        try:
            sock = socket.create_connection((host, int(port or 9100)), timeout=15)
        except OSError as err:
            raise TransportError(str(err)) from err
        sock.settimeout(15)
        return sock
    if target.startswith("usb:"):
        try:
            return _UsbLp(target[4:])
        except OSError as err:
            raise TransportError(str(err)) from err
    sock = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_STREAM, socket.BTPROTO_RFCOMM)
    sock.settimeout(15)
    try:
        if adapter:
            sock.bind((adapter, 0))
        sock.connect((target, 1))
    except OSError as err:
        sock.close()
        raise TransportError(str(err)) from err
    return sock


def usb_product(target: str) -> str:
    """Produktname eines USB-Druckers aus sysfs (z. B. „PT-P710BT“), sonst leer."""
    try:
        dev = os.path.basename(target.split(":", 1)[1])
        path = os.path.realpath(f"/sys/class/usbmisc/{dev}/device")
        for p in (path, os.path.dirname(path)):
            f = os.path.join(p, "product")
            if os.path.exists(f):
                with open(f, encoding="utf-8", errors="ignore") as fh:
                    return fh.read().strip()
    except (OSError, IndexError):
        pass
    return ""


def usb_candidates() -> list[str]:
    """Vorhandene USB-Druckergeraete."""
    base = "/dev/usb"
    try:
        return [f"usb:{base}/{n}" for n in sorted(os.listdir(base)) if n.startswith("lp")]
    except OSError:
        return []


def usb_printers() -> dict[str, str]:
    """USB-Drucker mit Anzeigenamen. Liest Dateien: im Executor aufrufen."""
    found = {}
    for k in usb_candidates():
        prod = usb_product(k)
        found[k] = f"{prod} (USB {k[4:]})" if prod else f"USB {k[4:]}"
    return found
