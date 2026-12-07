# Android and PWA plan

## Shared frontend
The Next.js app uses static export for portable web assets. The exported `out/` folder is served by a static host and packaged by Capacitor 8.

## Compatibility target
- Capacitor 8.6.3 baseline.
- Android API 24+ supported by Capacitor 8.
- Target device: Android 11 / API 30 on Redmi 10A.
- Test both 32-bit ARM (`armeabi-v7a`) and 64-bit ABI packaging where applicable.

## Offline strategy
- Cache the application shell and static assets.
- Keep saved lessons, notes and flashcards in IndexedDB.
- Queue eligible user edits for sync with idempotency keys.
- Show sync state and conflict resolution; never silently overwrite newer academic records.
- Live AI, web research, authentication refresh and cloud marking require connectivity.

## Native capabilities
Use Capacitor plugins only where there is a concrete need: filesystem, share, local notifications, status bar and audio lifecycle. Verify plugin support and permissions before integration.

## Build
1. Install dependencies with Node 22+.
2. Run `npm run build` to produce `out/`.
3. Run `npx cap add android` once.
4. Run `npx cap sync android`.
5. Open Android Studio and build/debug the APK.
6. Test on an actual Android 11 device, not only an emulator.
