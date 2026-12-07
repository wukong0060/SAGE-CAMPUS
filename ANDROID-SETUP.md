# Android setup

1. Install Node.js 22 or newer.
2. Install Android Studio and an Android SDK.
3. From the project folder run `npm install`.
4. Run `npm run build` to create the static web bundle in `out/`.
5. Run `npx cap add android` once to create the native Android project.
6. Run `npx cap sync android` after each web build.
7. Run `npx cap open android` to build and test the app.

Capacitor 8 supports Android API 24+. SAGE CAMPUS should be tested on the actual Android 11 device, including ARM32 packaging and audio/background behaviour, before device compatibility is declared. The current application shell is not yet connected to cloud sync or live AI services.
