# ECHAT – Android Messenger (starter)

This is the first UI starter for ECHAT. It uses Expo + React Native + Expo Router.
Cloudflare services are intentionally not connected yet; the next stage will add
Workers, D1, Durable Objects and R2 safely.

## 1. Create the GitHub repository

1. On GitHub, create a new **public or private repository** named `ECHAT`.
2. Open the repository and choose **Code → Codespaces → Create codespace on main**.
3. In the Codespaces terminal, run:

```bash
npx create-expo-app@latest ECHAT
```

Choose the **default** template if prompted. Then use your existing project folder:

```bash
cd ECHAT
```

4. Upload/copy the contents of this starter ZIP into the project, keeping the folders.
   If asked, allow replacing `src/app/_layout.tsx` and `src/app/index.tsx`.

## 2. Start the app

```bash
npx expo start
```

For an Android phone, install **Expo Go** from the official app store, then scan
the QR code. If the phone cannot reach the Codespace directly, use the Expo
tunnel option:

```bash
npx expo start --tunnel
```

## 3. What is included

- ECHAT home / chat-list UI
- Login and registration UI screens (demo only)
- Dark and light themes with a toggle
- Navigation using Expo Router

## Important

- Login and registration are visual prototypes only. They do not create accounts.
- Do not put Cloudflare API tokens, passwords, or private keys in the mobile app.
- Cloudflare credentials and database access will be handled by a server-side
  Cloudflare Worker in the next development stage.

## Current app identity

- Name: ECHAT
- Platform: Android
- UI: Dark + Light
- Framework: Expo / React Native
