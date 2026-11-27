# TANIT OS architecture

## Design preview (separate from the operating-system image)

```text
Browser
├── index.html                 Desktop shell and demo windows
├── assets/css/tanit.css       Responsive visual system
├── assets/js/desktop.js       Local-only interactions
├── assets/js/i18n.js          French, English and Arabic RTL
├── assets/wallpaper-picker.js Local background selection
└── assets/                    Images and logos
```

The preview has no server-side component, operating-system privileges, external API, telemetry, or access to host files and devices. It preserves the visual design direction only and is not copied into the Debian image. Local browser storage contains only non-sensitive display preferences and demo tasks.

## Chosen starting target: Debian Stable on amd64 PCs

The first OS engineering target is a generic 64-bit x86 desktop/laptop, tested in a virtual machine before physical hardware. Debian 13 Stable (Trixie) provides the maintained Linux kernel, KDE Plasma desktop, package management, and interactive live installer. The build configuration in `os/debian-live/` now targets the OS foundation and its system utilities; it does not install the TANIT web preview or a consumer application suite. It remains source configuration only. No ISO has been built or boot-tested yet.

The image includes optional non-free firmware packages to improve common Wi-Fi and graphics support. This costs nothing but some firmware is not open source. Hardware compatibility is not universal and must be measured on named devices.

```text
UEFI/BIOS → Debian bootloader → Linux kernel/initramfs
          → systemd and Debian services
          → SDDM/PAM login and systemd-logind user session
          → KDE Plasma / KWin (Wayland, with X11 fallback)
          → NetworkManager, PipeWire, BlueZ, UDisks, UPower, CUPS, polkit
          → system settings and user-created applications (later)
```

The TANIT visual preview is not the desktop shell and is not installed into the image. The actual session is KDE Plasma with TANIT wallpapers available as system backgrounds. No TANIT application suite is being created in this stage.

## Later architecture — not implemented

```text
Hardware
  → Linux kernel and maintained device drivers
  → standard desktop services (session, audio, network, Bluetooth, storage)
  → narrow TANIT system APIs with explicit authorization
  → Wayland desktop shell and user applications
  → user files and preferences
```

Prefer maintained distribution components over writing a kernel, display server, package manager or privileged service. Any TANIT service that needs elevated rights must have a narrow D-Bus API, a documented authorization policy, input validation, logging that avoids personal data, and tests before it is exposed to the UI.

### Authentication boundary

The browser preview does not authenticate users and stores no credentials or tokens. For the Linux system, use the distribution's account, PAM, display-manager, and systemd-logind session mechanisms. Run TANIT as the logged-in unprivileged user; use Linux permissions for ordinary files and polkit authorization through narrow D-Bus services for privileged actions. Do not implement a second password store or grant the web UI direct privileged access. See [AUTHENTICATION.md](AUTHENTICATION.md) for the request flow and verification gates. This design is not implemented or VM-verified yet.

## Decisions still open

- Supported hardware list and minimum specifications.
- Release/support policy after Debian Stable and the target hardware are VM-validated.
- Desktop framework and compositor.
- Installer, image build, update signing and recovery strategy.
- File-system and privilege boundaries.
- Later application distribution and software supply-chain policy.

Debian 13 Stable is the provisional foundation target for this experiment. Reconsider it only after controlled virtual-machine and hardware evaluation; no production support commitment has been made.
