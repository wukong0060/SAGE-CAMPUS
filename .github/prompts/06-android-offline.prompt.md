---
name: android-offline-hardening
description: Package and harden SAGE CAMPUS for Android and offline learning.
agent: agent
---

Implement Building Block 11 from `docs/development/BUILDING-BLOCKS.md` after the web application is stable.

Inspect the current Next.js static export and Capacitor configuration first. Confirm the installed Capacitor package versions and their Android requirements from official release documentation. Build the Android wrapper without introducing a second, divergent frontend.

Target test device: Android 11 / API 30 with 32-bit ARM userspace. Check whether every native plugin and dependency supplies compatible ARMv7 binaries. Do not claim compatibility based only on minSdk or emulator success.

Implement offline caching for user-selected notes, lesson text and flashcards, with explicit downloaded/sync states. Use IndexedDB for suitable structured data and robust storage APIs for files. Handle stale data, failed uploads and sync conflicts without silent data loss. Do not claim live AI, cloud research or remote marking works offline.

Test install, launch, navigation, file access, audio behaviour, notifications and sync on a physical device where possible. If no device is available, report the exact unverified items. Run web quality gates and Android build checks.
