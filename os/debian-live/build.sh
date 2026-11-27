#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PROJECT_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/../.." && pwd)
BUILD_ROOT=${TANIT_BUILD_ROOT:-"$SCRIPT_DIR/build-v0.4.5"}

if [ "$(uname -s)" != "Linux" ]; then
  echo "Build TANIT OS from a Debian or Ubuntu Linux environment." >&2
  exit 1
fi
if ! command -v lb >/dev/null 2>&1; then
  echo "live-build is missing. Install the build prerequisites described in README-AR.md." >&2
  exit 1
fi
if [ -e "$BUILD_ROOT" ]; then
  echo "Build directory already exists: $BUILD_ROOT" >&2
  echo "Choose another TANIT_BUILD_ROOT or move the previous build yourself." >&2
  exit 1
fi

mkdir -p "$BUILD_ROOT"
cp -R "$SCRIPT_DIR/config" "$BUILD_ROOT/config"

# Codespaces uses Ubuntu's live-build defaults and keyring. Download Debian's
# archive keyring as a data package, verify its published SHA256, and extract
# it locally so debootstrap can authenticate the Trixie Release file without
# changing the build host's package sources or installing Debian packages.
KEYRING_DEB="$BUILD_ROOT/debian-archive-keyring_2025.1_all.deb"
KEYRING_URL="https://deb.debian.org/debian/pool/main/d/debian-archive-keyring/debian-archive-keyring_2025.1_all.deb"
KEYRING_SHA256="9ea7778e443144ca490668737a8ab22dd3e748bb99e805e22ec055abeb3c7fac"
if command -v curl >/dev/null 2>&1; then
  curl --fail --location --silent --show-error "$KEYRING_URL" --output "$KEYRING_DEB"
elif command -v wget >/dev/null 2>&1; then
  wget --quiet --output-document="$KEYRING_DEB" "$KEYRING_URL"
else
  echo "curl or wget is required to fetch Debian's signed-archive keyring package." >&2
  exit 1
fi
printf '%s  %s\n' "$KEYRING_SHA256" "$KEYRING_DEB" | sha256sum --check --status || {
  echo "Debian archive keyring checksum did not match; stopping the build." >&2
  exit 1
}
dpkg-deb --extract "$KEYRING_DEB" "$BUILD_ROOT/debian-keyring"
KEYRING_PATH="$BUILD_ROOT/debian-keyring/usr/share/keyrings/debian-archive-keyring.gpg"
if [ ! -r "$KEYRING_PATH" ]; then
  echo "The verified Debian archive keyring was not found after extraction." >&2
  exit 1
fi

WALLPAPER_DIR="$BUILD_ROOT/config/includes.chroot/usr/share/backgrounds/tanit"
mkdir -p "$WALLPAPER_DIR" "$BUILD_ROOT/config/includes.chroot/usr/share/pixmaps"
cp "$PROJECT_ROOT/assets/tanit-background.jpg" "$WALLPAPER_DIR/tanit-background.jpg"
cp "$PROJECT_ROOT"/assets/wallpapers/wallpaper-*.jpg "$WALLPAPER_DIR/"
cp "$PROJECT_ROOT/assets/download.png" "$BUILD_ROOT/config/includes.chroot/usr/share/pixmaps/tanit-os.png"

cd "$BUILD_ROOT"
lb config \
  --ignore-system-defaults \
  --mode debian \
  --distribution trixie \
  --architecture amd64 \
  --archive-areas "main non-free-firmware" \
  --mirror-bootstrap https://deb.debian.org/debian/ \
  --mirror-chroot https://deb.debian.org/debian/ \
  --mirror-chroot-security https://security.debian.org/debian-security/ \
  --mirror-binary https://deb.debian.org/debian/ \
  --mirror-binary-security https://security.debian.org/debian-security/ \
  --bootstrap-keyring "$KEYRING_PATH" \
  --binary-image iso-hybrid \
  --debian-installer live \
  --bootappend-live "boot=live components username=tanit hostname=tanit-os"

if [ "$(id -u)" -eq 0 ]; then
  lb build
elif command -v sudo >/dev/null 2>&1; then
  sudo lb build
else
  echo "Building needs root privileges; install sudo or run this script as root." >&2
  exit 1
fi

echo "Build finished. Inspect the ISO in: $BUILD_ROOT"
