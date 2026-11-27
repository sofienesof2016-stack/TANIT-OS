# TANIT OS — product specification

## Vision

Build a practical desktop environment with a distinctive Tunisian identity, and evolve it in verified stages toward a Linux distribution. Keep the product name **TANIT OS**.

## Stage 1: desktop preview

The first deliverable is a local, responsive browser prototype. French is the default interface language; English and Arabic RTL are available. It includes a dock, local application search, clock, calendar, sample dashboard, demo windows, wallpaper selection and appearance settings.

User preferences and sample tasks are stored in the current browser only. There is no account, cloud sync, external API or paid service.

## Visual identity

- Midnight navy and blue surfaces, readable white typography and restrained Tunisian red.
- A clean photographic desktop with the TANIT mark in the top bar, not a second overlay in the center.
- One consistent set of line icons; keep dock actions distinct and keyboard accessible.
- Responsive windows and dashboard drawer; honor reduced-motion settings.

## Capability honesty

- Files, Browser and TANIT AI windows are concepts, not connected services.
- CPU, memory, disk, weather and sample tasks must be marked as examples or simulation.
- Power controls only reload or cover the web page. They cannot affect the host computer.
- This prototype cannot boot, install, manage users or permissions, read host files, access hardware, update, back up, recover or secure a real operating system.

## Future product

The eventual product requires a supported Linux base, real desktop session, user and permission model, system services, native apps, signed updates, recovery, security review, accessibility testing and a reproducible installer. Each feature needs acceptance criteria and hardware/VM verification before it is described as working.

## Initial Linux foundation

The first engineering target is an amd64 PC with Debian 13 Stable and KDE Plasma, plus French and Arabic desktop localization, core desktop services and system tools, with an interactive installer. Consumer applications are intentionally deferred. The image recipe is in `os/debian-live/`. It has not been built; this is a build scaffold. The TANIT web preview remains separate and is not installed into the OS image. No claim of compatibility with every computer is made.
