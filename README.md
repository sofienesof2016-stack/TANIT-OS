# TANIT OS

Foundation source revision: **0.4.5**. See [docs/CHANGELOG.md](docs/CHANGELOG.md).

**TANIT OS is currently a web desktop prototype with an initial Debian Live build configuration. No bootable ISO has been built or tested yet.** The project keeps the TANIT name and Tunisian visual identity while the Linux foundation is developed in safe stages.

## Preview without paid services

From this folder, start the local preview:

```bash
python3 -m http.server 8000
```

Open the forwarded port **8000** in Codespaces. The page uses local HTML, CSS, JavaScript and image assets; it has no backend, paid API, telemetry or external service connection.

There is no TANIT sign-in, account service, credential store or token flow in this preview. The planned Linux authentication boundary is documented in [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md); it relies on Debian's native account/session mechanisms and remains unimplemented pending an image build and VM verification.

## What works in this preview

- Desktop dock and demo windows for Files, Settings, TANIT AI, Browser and About.
- Local application search, clock and a calendar built from the computer's current date.
- French, English and Arabic interface switching, including right-to-left layout.
- The original wallpaper choices and one clean photo; selection and theme are saved in this browser.
- A sample task list saved only in this browser.
- Custom local tasks that can be added, checked, and removed; task text stays in this browser.
- Demo restart and shutdown screens that do not affect the computer.

## What is still a demo

Files and disks are not browsed; system metrics and weather are sample data; TANIT AI and Browser are not connected. The page does not manage hardware, users, networking, updates, security, recovery or power. It is not an installer or bootable image and does not alter the host operating system.

## Project map

- `index.html` — accessible desktop shell and demo windows.
- `assets/css/tanit.css` — responsive desktop and window styling.
- `assets/js/desktop.js` — local UI interactions, calendar, search and preferences.
- `assets/js/i18n.js` — French-first French/English/Arabic translations.
- `assets/wallpaper-picker.js` — local wallpaper selector.
- `assets/wallpapers/` — the original supplied wallpaper images, unchanged.
- `docs/` — product notes, architecture and staged engineering roadmap.
- `docs/AUTHENTICATION.md` — planned Linux authentication boundary and verification gates; design only.
- `docs/CAPABILITIES.md` — implemented features, demonstrations, cost and licensing limits.
- `os/debian-live/` — Debian 13/KDE live-image build configuration for amd64 PCs; source only, not an ISO.

## Linux foundation status

The first target is Debian 13 Stable on generic x86-64 PCs. The source recipe focuses on the operating-system foundation: KDE Plasma, French/Arabic localization, login/session management, networking, audio, power, storage, printing, firewall, and security maintenance. It deliberately does not bundle a consumer application suite; those applications will be built later. The configuration uses no paid services. Some optional hardware firmware is not free software; asset licensing still needs review. See [docs/CAPABILITIES.md](docs/CAPABILITIES.md), [docs/OS_FOUNDATION.md](docs/OS_FOUNDATION.md), [docs/OS_COMPONENTS.md](docs/OS_COMPONENTS.md), and [os/debian-live/README-AR.md](os/debian-live/README-AR.md). The recipe has not been built or tested yet; the web desktop remains a separate preview and is not installed into the OS image.

## Next engineering stage

Build the configured image in Linux, boot it in a virtual machine, and verify the installer and hardware before considering any physical device. No disk or bootloader operation is part of this browser preview.
