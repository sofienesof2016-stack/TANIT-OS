# TANIT OS contribution instructions

## Current state

- Current deliverable: static browser-based desktop prototype plus an unbuilt Debian Live build scaffold in `os/debian-live/`. There is no bootable TANIT ISO yet.
- Main entry point: `index.html`; styles are in `assets/css/tanit.css`; behavior is in `assets/js/desktop.js`, `assets/js/i18n.js`, and `assets/wallpaper-picker.js`.
- Preview with `python3 -m http.server 8000` and open the forwarded port.
- The browser preview uses no package manager. The Linux scaffold uses Debian Live `live-build`; the ISO has not been built. There is no automated test runner configured.

## Preserve the user's work

- Inspect `git status` before changes. Do not discard, reset, clean, or overwrite user work without a separate backup.
- Keep existing `win-<name>` window IDs and the synchronized `ids` list when adding/removing demo windows.
- Do not commit or push unless the user explicitly asks.
- Keep TANIT OS name and Tunisian visual identity. French is the default UI language; preserve English and Arabic RTL.

## Be precise about capabilities

- Files, Browser, AI, resource metrics, weather, power, update, backup and recovery panels are demos unless a real implementation is added and verified.
- Do not claim the browser prototype can read or modify host files, access hardware, shut down the host, install packages, boot, or protect the system.
- Avoid paid APIs and external services unless the user explicitly approves them.
- Never run disk, partition, bootloader or OS installation operations on the user's computer without explicit permission.
- Never claim the live image works on all hardware; initial target is amd64 and needs VM and device testing.

## Quality

- Preserve responsive behavior, keyboard access, visible focus and reduced-motion support.
- Use local assets and vanilla JavaScript for the prototype; avoid adding network dependencies.
- Verify edited paths and interactions without adding tests unless requested.
