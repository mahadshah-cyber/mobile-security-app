import AsyncStorage from '@react-native-async-storage/async-storage';
import { encryptData, decryptData } from './encryption';
const KEYS = {VAULT:'@sv_vault',NOTES:'@sv_notes',SETTINGS:'@sv_settings'};
export const saveEncrypted = async (key, data, pin) => {
  await AsyncStorage.setItem(key, encryptData(JSON.stringify(data), pin));
};
export const loadEncrypted = async (key, pin) => {
  const e = await AsyncStorage.getItem(key);
  if (!e) return null;
  return JSON.parse(decryptData(e, pin));
};
export const savePlain = async (key, data) => await AsyncStorage.setItem(key, JSON.stringify(data));
export const loadPlain = async (key) => { const d = await AsyncStorage.getItem(key); return d ? JSON.parse(d) : null; };
export { KEYS };
