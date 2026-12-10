import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.faiknexus.diwaker',
  appName: 'DIWAKER',
  webDir: 'dist',
  android: {
    backgroundColor: '#030306',
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: true,
      backgroundColor: '#030306',
      showSpinner: false,
      splashFullScreen: false,
      splashImmersive: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#030306',
      overlaysWebView: false,
    },
  },
};

export default config;
