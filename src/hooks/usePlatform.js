import { Capacitor } from '@capacitor/core';

export function usePlatform() {
  const platform = Capacitor.getPlatform();
  const isNative = Capacitor.isNativePlatform();
  const isAndroid = platform === 'android';
  const isWeb = platform === 'web';

  return { platform, isNative, isAndroid, isWeb };
}
