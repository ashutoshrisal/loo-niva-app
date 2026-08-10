import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.looniva.app',
  appName: 'LooNiva',
  webDir: '.next',

  server: {
    url: 'https://loo-niva-app-eidi.vercel.app',
  },
};

export default config;