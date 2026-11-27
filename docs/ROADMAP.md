# TANIT OS roadmap

Status labels distinguish browser prototype work from operating-system engineering.

## 0 — Protect and inspect the current work

- [x] Create a separate working copy and retain the supplied backups.
- [x] Inventory source, assets and current UI behaviors.
- [ ] Reconcile the edited Codespaces tree with the GitHub branch without overwriting either copy.

Acceptance: clean inventory, known local changes, and recovery copies retained.

## 1 — Finish the web desktop prototype

- [x] Keep the TANIT identity and remove the center-logo overlay from the desktop shell.
- [x] Organize styles, local interactions and product documentation.
- [x] Support French, English and Arabic RTL.
- [x] Make the calendar follow the current date and persist local sample settings.
- [x] Add local custom task management with browser-only storage.
- [x] Keep version and Linux-base status accurate in the interface.
- [ ] Verify desktop/mobile layout and all demo-window interactions in a browser.

Acceptance: no broken local asset requests; dock, search, language, theme, calendar, tasks and wallpaper selection behave as described; no control implies host-system capability.

## 2 — Architecture and target definition

- [x] Set the first experiment target to generic x86-64 PCs and Debian Stable with KDE Plasma.
- [x] Document the intended authentication and authorization boundary for the Linux stage; implementation is still pending.
- [ ] Validate hardware minimums and the Debian choice in virtual machines.
- [ ] Decide desktop framework, session, privilege boundaries, package policy and support lifecycle.
- [ ] Create threat model, privacy policy, accessibility and localization requirements.

Acceptance: documented decision record, dependency inventory, risks and support plan.

## 3 — Reproducible live image in a virtual machine

- [x] Add a Debian Live Build configuration and package list for a live desktop plus interactive installer.
- [ ] Build an image in a Linux build environment using Debian's supported tooling.
- [ ] Verify image checksum/signature and boot it in an isolated VM.
- [ ] Test install, update, rollback and recovery workflows on disposable virtual disks only.

Acceptance: documented build, boot, install, upgrade and recovery results; no physical disk or bootloader touched.

## 4 — Hardware compatibility

- [ ] Test graphics, Wi-Fi, Bluetooth, audio, suspend/resume, battery and external display in a live session.
- [ ] Record firmware and driver requirements.

Acceptance: hardware matrix passes without installing to or modifying the host disk.

## 5 — Secure desktop services

- [ ] Integrate maintained Linux session and desktop components.
- [ ] Implement and verify user/session management, authorization, file access and service APIs according to `AUTHENTICATION.md`.
- [ ] Add security review and automated tests before enabling privileged actions.

Acceptance: each service has least privilege, clear error handling, tests and an audit trail.

## 6 — Native applications and packaging

- [x] Keep user-created applications out of the OS foundation image; use KDE system tools and Debian services.
- [ ] Decide a signed package/update path before adding applications later.
- [ ] Verify file, network, device and power controls are provided by native system services and permission-aware.

Acceptance: no demo metrics or placeholder controls remain presented as live functionality.

## 7 — Release readiness

- [ ] Test install/upgrade/recovery on supported hardware and VM configurations.
- [ ] Publish a bill of materials, licenses, checksums, release notes and known limitations.
- [ ] Establish a security update and end-of-support policy.

Acceptance: reproducible signed release with tested installation and recovery procedures.
