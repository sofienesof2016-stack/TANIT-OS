# Changelog

## 0.4.5 — Operating-system foundation scope

- Replaced the browser-launcher image payload with TANIT wallpaper and identity assets only.
- Focused the Debian package profile on the desktop, login/session, network, audio, storage, power, printing, firewall, localization, firmware, and security-maintenance foundation.
- Deferred consumer applications and kept the web preview outside the OS image.
- Documented the component inventory, licensing boundary, and unverified build status.

This is still a source build recipe. No ISO has been built or tested.

## 0.4.4 — Local task management and accurate status

- Updated the preview's version and system-base descriptions to match the Debian 13/KDE build scaffold.
- Replaced the ambiguous local-session badge with a local-preview label.
- Added offline custom task creation, completion, deletion, and browser-local persistence with a 50-task limit.
- Added keyboard focus return and Tab navigation handling for open desktop windows.
- Added a capability, cost, and licensing boundary document.
- Kept all supplied wallpaper and image assets unchanged; no paid APIs or network services were added.

This remains a browser prototype plus an unbuilt Linux configuration. No ISO or hardware behavior is verified.

## 0.4.3 — Authentication architecture and scope clarity

- Added an authentication and authorization design for the future Debian desktop.
- Clarified that the current Firefox preview has no login, backend, credentials, or tokens.
- Set the intended boundary at Debian accounts/PAM and logind sessions, Linux file permissions, and polkit for narrow privileged services.
- Added VM verification gates for live-session behavior, installed account setup, lock screen, logout, and service authorization.
- Updated the default build output directory to `build-v0.4.3`.
- Kept the supplied browser UI, styles, scripts, and original image assets unchanged.

This is a documentation and build-directory revision only. It does not implement authentication, build an ISO, or certify the image.
