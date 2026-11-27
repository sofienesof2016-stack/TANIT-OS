# Capability and cost boundaries

## Implemented in the local browser preview

- French, English, and Arabic interface switching with Arabic right-to-left layout.
- Desktop windows, local application-name search, clock, and current-month calendar.
- Theme and wallpaper preferences saved in this browser.
- Example checkboxes and custom tasks saved only in this browser.
- Keyboard dismissal and focus handling for desktop windows.

## Visual demonstrations only

The Files, Browser, TANIT AI, weather, hardware metrics, restart, and shutdown
panels do not perform those system or network actions. They do not read files,
measure hardware, connect to an AI/weather service, install software, or power
off the computer.

## Operating-system foundation

`os/debian-live/` is a Debian Live Build configuration for an amd64 experiment.
It is not an ISO and has not been built, booted, installed, or hardware-tested.
The image target is KDE Plasma with core session, permission, network, audio,
storage, power, Bluetooth, printing, firewall, localization, and installer
components. The web preview and consumer application suite are not packaged in
the image. Authentication uses Debian/KDE mechanisms by design; no TANIT
authentication service exists. See `OS_COMPONENTS.md`, `AUTHENTICATION.md`,
and `ROADMAP.md`.

## Cost and licensing

- The browser preview has no paid API, subscription, account, telemetry, or
  required external service. Its implemented features run locally and do not
  require payment.
- The Linux recipe uses Debian packages and free-to-download firmware.
  `non-free-firmware` means some firmware is not free software, even though
  the project does not charge for it. A fully free-software-only image would
  need a separate package list and hardware limitations.
- Third-party image and font license/attribution review remains a release task.
  Do not describe the whole distribution as fully open source until that
  inventory is complete.
