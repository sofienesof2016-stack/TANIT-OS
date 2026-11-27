# TANIT OS authentication and authorization

## Status

This is the authentication design for the Debian foundation stage. It documents
the boundary to preserve when native services are added; it does not claim
that TANIT authentication has been implemented or tested. The current browser
preview has no account system, server, API, credential store, or authentication
token.

## Components and responsibilities

| Layer | Identity or credential authority | TANIT responsibility |
| --- | --- | --- |
| Installed desktop login | Debian account database, PAM, and the selected display manager (expected to be SDDM with KDE) | Do not collect or store the user's Linux password. |
| User session | systemd-logind and the logged-in Unix UID/GID | Use the current OS session; do not create a second TANIT login. |
| Files and devices | Linux ownership, groups, ACLs, and device services | Request access through maintained OS services; do not bypass filesystem permissions. |
| Privileged operations | polkit policy and narrow system services | Ask for authorization per action. Never run the web UI as root. |
| TANIT web preview | Static local HTML/CSS/JavaScript in Firefox | Store only non-sensitive display preferences and demo tasks in browser storage. |

The selected display manager and resulting login behavior remain subject to
build and VM verification. A live session may use different login behavior
from an installed system. The `username=tanit` kernel parameter in the live
build configuration is not proof that a secure installed user account or
password policy has been configured.

## Intended request flow for future native features

1. The user signs in through the Linux display manager. PAM verifies the
   account credential and the OS creates the session.
2. The TANIT shell runs as that unprivileged user inside the existing session.
3. For ordinary user data, a native client uses that user's filesystem
   permissions; a web UI must not receive broader access than its process.
4. For a privileged action, the client calls a narrow D-Bus service. The
   service validates the request, checks the caller's Unix peer identity, and
   asks polkit to authorize the specific action.
5. The service performs only the authorized operation and returns a bounded
   result. It records security-relevant outcomes without logging passwords,
   private file contents, or reusable secrets.

No TANIT bearer token or password should be passed from the static Firefox
preview to a service. If a future network-connected feature needs tokens, it
requires a separate threat model and documented token lifetime, scope,
revocation, transport, and storage policy before implementation.

## Credential and token handling

- Linux passwords remain under the OS account/PAM mechanisms; TANIT must never
  read `/etc/shadow`, capture a login password, or implement password hashing.
- Do not place credentials, API keys, refresh tokens, or session tokens in
  source files, URLs, browser `localStorage`/`sessionStorage`, logs, or demo
  preferences.
- Keep the browser preview local and unprivileged. Its existing local storage
  is limited to non-sensitive theme, language, wallpaper, and sample-task data.
- Do not add an authentication prompt to the browser prototype: it cannot
  secure the host or authenticate a Linux account.
- Any system service must be least-privileged, expose a narrow API, validate
  every request, use polkit for privileged actions, and have security tests
  before the UI can invoke it.

## Build and release gates

Before calling authentication implemented, build and boot the image in an
isolated VM and record the display manager, live-session behavior, installed
account creation flow, password policy, lock-screen behavior, and logout
behavior. Then review service identities, D-Bus interfaces, polkit rules,
filesystem access, failure handling, and audit events. No physical disk or
host account may be used for these checks.
