import { NativeModules, Platform } from 'react-native';

const API_PORT = '3001';
const PRODUCTION_API_URL = 'https://api.bellshomecare.com';
const ANDROID_EMULATOR_HOST = '10.0.2.2';

const getMetroHost = () => {
  const scriptURL = NativeModules.SourceCode?.scriptURL;
  const match = scriptURL?.match(/^https?:\/\/([^/:]+)/);
  return match?.[1];
};

const getDevApiUrl = () => {
  const metroHost = getMetroHost();

  if (metroHost && metroHost !== 'localhost' && metroHost !== '127.0.0.1') {
    return `http://${metroHost}:${API_PORT}`;
  }

  if (Platform.OS === 'android') {
    return `http://${ANDROID_EMULATOR_HOST}:${API_PORT}`;
  }

  return `http://localhost:${API_PORT}`;
};

export const API_URL = __DEV__ ? getDevApiUrl() : PRODUCTION_API_URL;

export const apiUrl = (path: string) => `${API_URL}${path.startsWith('/') ? path : `/${path}`}`;
