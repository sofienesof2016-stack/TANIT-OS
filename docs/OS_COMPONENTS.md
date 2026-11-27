# TANIT OS core components

## Scope

The OS image is a Debian 13 amd64 live system with KDE Plasma. This stage is
for boot, login, desktop session, hardware services, permissions, updates, and
installation. It does not create TANIT user applications. The supplied web
preview is a separate design reference and is not installed as the desktop.

## Foundation map

| Computer capability | Foundation component | Current state |
| --- | --- | --- |
| Boot and hardware | Debian Live Build bootloader, Linux kernel, initramfs, device drivers, firmware | Build configuration only; no bootable ISO verified |
| Startup and services | systemd and Debian service units | Provided by the Debian base; service behavior not yet VM-verified |
| Login and sessions | SDDM, PAM, systemd-logind, KDE Plasma and KWin | Package configuration selected; live and installed login flows untested |
| Desktop controls | Plasma settings, Dolphin, Konsole, Plasma System Monitor | Included as system administration tools; no custom TANIT apps |
| Authorization | polkitd and KDE polkit agent | Included; no TANIT privileged service or custom polkit rule |
| Network | NetworkManager and Plasma NetworkManager integration | Included; Wi-Fi/Ethernet require VM and device checks |
| Audio and Bluetooth | PipeWire, WirePlumber, Plasma audio controls, BlueZ | Included; device support untested |
| Storage and removable media | Linux filesystem permissions, UDisks2, Dolphin | Included; no custom file manager or privileged file API |
| Power | UPower and KDE PowerDevil | Included; suspend, battery and lid behavior untested |
| Printing | CUPS and system-config-printer | Included; printer discovery and drivers untested |
| Firewall | firewalld and Plasma Firewall settings module | Included; policy and first-run defaults need review |
| Languages and input | French/Arabic KDE localization, locales, IBus and m17n | Configuration included; rendered UI and keyboard layouts need VM verification |
| Updates | Debian APT and unattended-upgrades | Debian mechanism included; TANIT has no independent signed update channel |
| Installation | Debian Live interactive installer launcher | Included in configuration; install not yet tested on a disposable VM disk |

The package selection is in `os/debian-live/config/package-lists/`. Debian
and KDE provide the underlying services; TANIT does not reimplement a kernel,
login manager, package manager, compositor, or hardware driver.

## Applications intentionally deferred

The image does not include a TANIT-created browser, office suite, media player,
graphics editor, AI client, cloud account, or paid service. The web mockups for
these ideas remain only in the separate design preview. Dolphin, Konsole,
System Settings, and System Monitor are system tools needed to configure and
operate the desktop, not a TANIT application suite.

## Free-of-charge and licensing policy

- No paid API, subscription, telemetry backend, or commercial license is
  required to build or operate the foundation.
- The Debian `non-free-firmware` component is free to download but may not be
  free software. It is selected to improve device compatibility and must be
  disclosed in releases.
- Before publishing an image, inventory third-party image, font, firmware,
  and package licenses. Offer a `main`-only build profile if practical.

## Completion gates

This component list is not proof of a working OS. Before calling the
foundation usable, build an ISO in Linux, verify its checksum, boot it in an
isolated VM, test login/logout and a newly installed user, exercise networking,
audio, storage, power and printer flows, and test install/update/recovery on a
disposable virtual disk. Record failures and supported hardware before any
physical-device claim.
