import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { z } from 'zod';

import en from '../locales/en.json';
import hi from '../locales/hi.json';
import { router } from './router';
import Storage from './storage';

const resources = {
  en: {
    translation: en,
  },
  hi: {
    translation: hi,
  },
};

// Language schema for validation
export const languageSchema = z.enum(['en', 'hi']);

// Get stored language with fallback to default 'en'
const getStoredLanguage = (): string => {
  // Check if user has manually selected a language
  const storedLanguage = Storage.get('language', languageSchema);
  if (storedLanguage) {
    return storedLanguage;
  }

  // Default to English
  return 'en';
};

// Save language to storage
export const saveLanguageToStorage = (language: string) => {
  Storage.set('language', language);
};

i18n.use(initReactI18next).init({
  resources,
  lng: getStoredLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

// Listen for language changes and save to storage
i18n.on('languageChanged', lng => {
  saveLanguageToStorage(lng);
  router.invalidate();
});

// Export the t function for use outside React components
export const t = i18n.t.bind(i18n);

export default i18n;
