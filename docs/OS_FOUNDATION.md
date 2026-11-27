# First Linux foundation

## Goal

Move TANIT OS from a browser-only prototype toward a real, installable Linux desktop while keeping the existing project name, French-first interface, Arabic support and original wallpapers intact.

## First target

- Hardware class: generic 64-bit x86 desktop and laptop computers (Debian `amd64`). This does not mean every PC or ARM computer is supported.
- Base: Debian 13 Stable (`trixie`) at the time this configuration was prepared.
- Desktop: KDE Plasma, with French and Arabic localization.
- Installer: Debian Live with an interactive installer. No automatic partitioning or unattended installation.
- Desktop system tools: Plasma session and settings, file manager, terminal, and system monitor. Consumer applications such as web browsers, office suites, media players, graphics editors, and AI clients are intentionally deferred.
- System capabilities: Linux kernel/drivers, systemd, networking, Bluetooth, printing, package management and desktop firewall configuration come from Debian packages.
- TANIT identity: original TANIT wallpapers and logo are installed as system assets. The browser design preview is not installed in the OS image and is not presented as a native shell.
- Authentication: use Debian's native user, PAM and desktop-session mechanisms after installation; the preview has no login or token system. Live-session and installed-account behavior must be verified in a VM before release.

## Hardware and licensing limits

The initial package list includes Debian's `non-free-firmware` archive area and common wireless, graphics and CPU firmware packages to improve hardware coverage. The firmware costs nothing to download, but some firmware is not free software. Hardware compatibility still depends on the exact chipset and needs a tested support list. The image can later offer a `main`-only profile with known hardware limitations.

## Build and validation state

`os/debian-live/` contains a Debian Live build configuration and a helper script. This is configuration source, not an ISO. The image has not yet been built, booted, installed or validated. The next acceptance gates are:

1. Build on a Linux host using `live-build`.
2. Boot the generated ISO in an isolated virtual machine.
3. Verify login, language setup, networking, audio, storage, printing, updates and installer behavior.
4. Test supported hardware from a live session before attempting installation.
5. Test installation, update and recovery on disposable virtual disks.

Never describe the image as production ready until those checks pass and checksums, license inventory, security update policy, release notes and recovery instructions are published.
