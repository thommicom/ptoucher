"""BlueZ ueber D-Bus: Adapter auflisten, Drucker suchen und koppeln."""
import asyncio
import logging

from dbus_fast import BusType, Message, MessageType, Variant
from dbus_fast.aio import MessageBus
from dbus_fast.service import ServiceInterface, method

_LOGGER = logging.getLogger(__name__)
AGENT_PATH = "/ptoucher/agent"


def _v(x):
    return x.value if isinstance(x, Variant) else x


class _Agent(ServiceInterface):
    """Einfacher Kopplungs-Agent: bestaetigt alles, PIN 0000."""

    def __init__(self):
        super().__init__("org.bluez.Agent1")

    @method()
    def Release(self):
        pass

    @method()
    def RequestPinCode(self, device: "o") -> "s":
        return "0000"

    @method()
    def DisplayPinCode(self, device: "o", pincode: "s"):
        pass

    @method()
    def RequestPasskey(self, device: "o") -> "u":
        return 0

    @method()
    def DisplayPasskey(self, device: "o", passkey: "u", entered: "q"):
        pass

    @method()
    def RequestConfirmation(self, device: "o", passkey: "u"):
        pass

    @method()
    def RequestAuthorization(self, device: "o"):
        pass

    @method()
    def AuthorizeService(self, device: "o", uuid: "s"):
        pass

    @method()
    def Cancel(self):
        pass


async def _bus():
    return await MessageBus(bus_type=BusType.SYSTEM, negotiate_unix_fd=False).connect()


async def _call(bus, path, iface, member, sig="", body=None, dest="org.bluez"):
    reply = await bus.call(
        Message(destination=dest, path=path, interface=iface, member=member,
                signature=sig, body=body or [])
    )
    if reply.message_type == MessageType.ERROR:
        raise RuntimeError(f"{reply.error_name}: {reply.body[0] if reply.body else ''}")
    return reply.body


async def _objects(bus) -> dict:
    body = await _call(bus, "/", "org.freedesktop.DBus.ObjectManager", "GetManagedObjects")
    return body[0]


async def list_adapters() -> list[dict]:
    bus = await _bus()
    try:
        out = []
        for path, ifaces in (await _objects(bus)).items():
            a = ifaces.get("org.bluez.Adapter1")
            if a:
                out.append({
                    "path": path,
                    "hci": path.rsplit("/", 1)[-1],
                    "address": _v(a.get("Address")),
                    "name": _v(a.get("Alias")) or _v(a.get("Name")) or "",
                    "powered": bool(_v(a.get("Powered"))),
                })
        return sorted(out, key=lambda x: x["hci"])
    finally:
        bus.disconnect()


def _printers(objs: dict, adapter_path: str) -> list[dict]:
    out = []
    for path, ifaces in objs.items():
        d = ifaces.get("org.bluez.Device1")
        if not d or _v(d.get("Adapter")) != adapter_path:
            continue
        name = _v(d.get("Name")) or _v(d.get("Alias")) or ""
        if not name.upper().startswith(("PT-", "PT_")):
            continue
        out.append({
            "path": path,
            "address": _v(d.get("Address")),
            "name": name,
            "paired": bool(_v(d.get("Paired"))),
            "trusted": bool(_v(d.get("Trusted"))),
        })
    return out


async def scan_printers(adapter_path: str, seconds: int = 12) -> list[dict]:
    """Sucht P-Touch-Drucker (Bluetooth Classic) am gewaehlten Adapter."""
    bus = await _bus()
    try:
        await _call(bus, adapter_path, "org.freedesktop.DBus.Properties", "Set", "ssv",
                    ["org.bluez.Adapter1", "Powered", Variant("b", True)])
        try:
            await _call(bus, adapter_path, "org.bluez.Adapter1", "SetDiscoveryFilter",
                        "a{sv}", [{"Transport": Variant("s", "bredr")}])
        except RuntimeError as err:
            _LOGGER.debug("SetDiscoveryFilter: %s", err)
        started = False
        try:
            await _call(bus, adapter_path, "org.bluez.Adapter1", "StartDiscovery")
            started = True
        except RuntimeError as err:
            _LOGGER.warning("StartDiscovery: %s", err)
        await asyncio.sleep(seconds if started else 1)
        if started:
            try:
                await _call(bus, adapter_path, "org.bluez.Adapter1", "StopDiscovery")
            except RuntimeError:
                pass
        return _printers(await _objects(bus), adapter_path)
    finally:
        bus.disconnect()


async def known_printers(adapter_path: str) -> list[dict]:
    bus = await _bus()
    try:
        return _printers(await _objects(bus), adapter_path)
    finally:
        bus.disconnect()


async def pair(device_path: str) -> None:
    """Koppelt und vertraut dem Geraet."""
    bus = await _bus()
    agent = _Agent()
    bus.export(AGENT_PATH, agent)
    try:
        await _call(bus, "/org/bluez", "org.bluez.AgentManager1", "RegisterAgent",
                    "os", [AGENT_PATH, "NoInputNoOutput"])
        try:
            objs = await _objects(bus)
            dev = objs.get(device_path, {}).get("org.bluez.Device1", {})
            if not _v(dev.get("Paired")):
                await asyncio.wait_for(
                    _call(bus, device_path, "org.bluez.Device1", "Pair"), 60
                )
            await _call(bus, device_path, "org.freedesktop.DBus.Properties", "Set", "ssv",
                        ["org.bluez.Device1", "Trusted", Variant("b", True)])
        finally:
            try:
                await _call(bus, "/org/bluez", "org.bluez.AgentManager1",
                            "UnregisterAgent", "o", [AGENT_PATH])
            except RuntimeError:
                pass
    finally:
        bus.unexport(AGENT_PATH)
        bus.disconnect()


async def remove_pairing(adapter_address: str, device_address: str) -> bool:
    """Kopplung mit dem Geraet entfernen (wie 'bluetoothctl remove'). True, wenn entfernt."""
    bus = await _bus()
    try:
        objs = await _objects(bus)
        want = (device_address or "").upper()
        ad = (adapter_address or "").upper()
        adapters = {p: _v(i["org.bluez.Adapter1"].get("Address")).upper()
                    for p, i in objs.items() if "org.bluez.Adapter1" in i}
        done = False
        for path, ifaces in objs.items():
            dev = ifaces.get("org.bluez.Device1")
            if not dev or (_v(dev.get("Address")) or "").upper() != want:
                continue
            apath = _v(dev.get("Adapter"))
            if ad and adapters.get(apath, "") != ad:
                continue
            await _call(bus, apath, "org.bluez.Adapter1", "RemoveDevice", "o", [path])
            done = True
        return done
    finally:
        bus.disconnect()
