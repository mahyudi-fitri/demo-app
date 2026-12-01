# Demo App

A minimal Expo (SDK 58) starter with two tabs:

- **Home** – welcome header, sample cards and a persisted counter (Zustand).
- **Settings** – theme selector (System / Light / Dark, persisted) and app version.

## Tech stack

- Expo SDK 58 + TypeScript (strict)
- Expo Router (JS tabs, typed routes)
- NativeWind v4 (Tailwind CSS 3), class-based light/dark theme
- Zustand persisted to `react-native-mmkv`
- `@expo/vector-icons` (Ionicons)
- ESLint (`eslint-config-expo`) + Prettier (with Tailwind class sorting)

## Project structure

```
src/
  app/                 # Routes (Expo Router)
    _layout.tsx        # Root layout: global CSS, theme provider, status bar
    (tabs)/
      _layout.tsx      # Tab navigator
      index.tsx        # Home
      settings.tsx     # Settings
  components/          # Button, Card, Screen, SegmentedControl, ThemedText
  store/               # MMKV storage adapter + theme/counter stores
  lib/                 # Theme palette, hooks, constants
  global.css           # Tailwind directives
assets/                # App icon, splash, favicon
```

Colors live in `src/lib/palette.json` and are shared by `tailwind.config.js` (as `bg-card dark:bg-card-dark`, etc.) and the navigation theme.

## Getting started

```bash
npm install
```

`react-native-mmkv` is a native module, so the app **does not run in Expo Go**. Use a development build:

```bash
npm run ios        # npx expo run:ios  (local build, needs Xcode)
npm run android    # npx expo run:android (local build, needs Android Studio)
# or build in the cloud
npx eas-cli@latest build --profile development --platform ios|android
```

Then start the dev server with `npm start`. The web version runs with `npm run web`.

## Scripts

| Script                         | Description                                                      |
| ------------------------------ | ---------------------------------------------------------------- |
| `npm start`                    | Start the dev server                                             |
| `npm run ios/android`          | Build and run a dev build                                        |
| `npm run web`                  | Run in the browser                                               |
| `npm run lint`                 | ESLint (includes Prettier)                                       |
| `npm run format`               | Format all files with Prettier                                   |
| `npm run typecheck`            | TypeScript check                                                 |
| `npm run build:apk`            | Build an installable APK on EAS (cloud)                          |
| `npm run build:apk:local`      | Build the APK locally (needs Android SDK + JDK)                  |
| `npm run build:ios:preview`    | Build a preview IPA on EAS and upload it to TestFlight           |
| `npm run build:ios:production` | Build a production IPA on EAS and upload it to TestFlight        |
| `npm run submit:ios`           | Re-upload the latest iOS build to App Store Connect / TestFlight |

| `npm run update:preview` | Publish an OTA update to the `preview` channel |
| `npm run update:production` | Publish an OTA update to the `production` channel |

Before your first EAS build, run `npx eas-cli@latest login` and `npx eas-cli@latest init` once.

iOS builds run in the EAS cloud (no Xcode needed) and require an Apple Developer account. Preview and production builds land in the same TestFlight app; tell them apart by build number.

## EAS build profiles (`eas.json`)

| Profile              | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `development`        | Dev client build, internal distribution                 |
| `preview`            | Internal testing build (APK on Android, ad hoc on iOS)  |
| `preview-testflight` | Store-signed iOS build with preview env, for TestFlight |
| `production`         | Store build, build number auto-incremented remotely     |

```bash
npx eas-cli@latest build --profile production --platform all
npx eas-cli@latest submit --profile production --platform all
```

App identifiers: iOS `com.mbsb.demoapp`, Android `com.mbsb.demoapp`.

## Over-the-air updates (EAS Update)

JavaScript and asset changes can be shipped without a new store build.

- Builds check for an update on launch, download it in the background and apply it on the **next restart**. Users can also tap **Settings › About › Check for updates**.
- Channels: `preview` and `preview-testflight` builds use the `preview` channel; `production` builds use `production`.
- The runtime version uses the `fingerprint` policy: when native code or config changes (new native package, app.json plugin changes…), the runtime changes and you must **create a new build**; updates only reach builds with a matching runtime.

```bash
npm run update:preview -- --message "Fix counter label"
npm run update:production -- --message "Fix counter label"
```

To test: install a preview build, publish an update, then force-close and reopen the app twice (or use the in-app button).
