# Kxai bot mobile

Expo / React Native app (Expo Router) for web, Android and iOS from one codebase. It opens the Kxai bot platform at https://doable-web.onrender.com (WebView on iOS and Android, iframe on web). No backend code lives here.

## Run

```
npm install
npx expo start
npx expo start --web
npx expo start --android
npx expo start --ios
```

Scan the QR code from `npx expo start` with the Expo Go app.

## Static web build

```
npx expo export -p web
```

## EAS builds

```
npm install -g eas-cli
eas login
eas build --platform android --profile preview
eas build --platform ios --profile production
eas build --platform all --profile production
```
