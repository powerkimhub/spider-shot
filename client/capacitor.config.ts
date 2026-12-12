// Capacitor configuration for optional native Android (.apk/.aab) and iOS (.ipa) builds.
// Run `npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios` and `npx cap sync`
// when packaging for mobile app stores.
const config = {
  appId: 'io.cloudbarista.cbspider.spidershot',
  appName: 'SpiderShot',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
  },
  ios: {
    contentInset: 'always',
    preferredContentMode: 'mobile',
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
