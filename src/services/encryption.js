import CryptoJS from 'crypto-js';
export const encryptData = (text, password) => CryptoJS.AES.encrypt(text, password).toString();
export const decryptData = (cipher, password) => {
  const bytes = CryptoJS.AES.decrypt(cipher, password);
  return bytes.toString(CryptoJS.enc.Utf8);
};
