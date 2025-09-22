import i18n from 'i18next'
import Backend from 'i18next-http-backend'
import mergeWith from 'lodash/mergeWith'
import { initReactI18next } from 'react-i18next'
import { z } from 'zod'

import en from '../locales/en.json'
import Storage from './storage'

// ===== Hybrid - Local + Backend translations (ACTIVE) =====
// This approach uses local translations as fallback and loads additional translations from backend
// Currently using public folder to mimic backend API - change URL when real backend is ready

const hybridResources = {
  en: {
    translation: en, // Local fallback translations
  },
}

// Language schema for validation
const languageSchema = z.enum(['en'])

// Get stored language with fallback to default 'en'
const getStoredLanguage = (): string => {
  // Check if user has manually selected a language
  const storedLanguage = Storage.get('language', languageSchema)
  if (storedLanguage) {
    return storedLanguage
  }

  // Default to English
  return 'en'
}

// Save language to storage
export const saveLanguageToStorage = (language: string) => {
  Storage.set('language', language)
}

// Custom merge function: backend takes priority, local fills missing keys
const customMerge = (localValue: unknown, backendValue: unknown): unknown => {
  // If both are objects, let lodash continue the deep merge
  if (
    localValue &&
    backendValue &&
    typeof localValue === 'object' &&
    typeof backendValue === 'object' &&
    !Array.isArray(localValue) &&
    !Array.isArray(backendValue)
  ) {
    return undefined // Let lodash continue merging
  }

  // If backend has a value, use it (backend takes priority)
  if (backendValue !== undefined) {
    return backendValue
  }

  // Otherwise use local value as fallback
  return localValue
}

// Initialize without local resources first - force backend loading
i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: getStoredLanguage(),
    fallbackLng: 'en',
    debug: true,

    // Load from backend first
    backend: {
      loadPath: '/translations/{{lng}}.json', // Using public folder for now
      // TO SWITCH TO REAL BACKEND: Change above to 'https://your-api.com/translations/{{lng}}.json'
      // and set crossDomain: true if different domain

      allowMultiLoading: false,
      crossDomain: false, // Set to true when using external API
      requestOptions: {
        mode: 'cors',
        credentials: 'same-origin',
        cache: 'default',
      },
    },

    interpolation: {
      escapeValue: false,
    },
  })

// After backend loads successfully, merge with local translations
i18n.on('loaded', loaded => {
  Object.keys(loaded).forEach(lng => {
    if (hybridResources[lng as keyof typeof hybridResources]) {
      const backendTranslations =
        i18n.getResourceBundle(lng, 'translation') || {}
      const localTranslations =
        hybridResources[lng as keyof typeof hybridResources]?.translation || {}

      // Merge: backend takes priority, but local fills in missing keys
      const mergedTranslations = mergeWith(
        localTranslations,
        backendTranslations,
        customMerge,
      )

      // Replace the resource bundle with merged translations
      i18n.addResourceBundle(lng, 'translation', mergedTranslations, true, true)
    }
  })
})

// Add local resources as fallback if backend completely fails
i18n.on('failedLoading', (lng, ns, _msg) => {
  i18n.addResourceBundle(
    lng,
    ns,
    hybridResources[lng as keyof typeof hybridResources]?.translation || {},
    true,
    false,
  )
})

// Listen for language changes and save to storage
i18n.on('languageChanged', lng => {
  saveLanguageToStorage(lng)
})

// Export the t function for use outside React components
export const t = i18n.t.bind(i18n)

export default i18n
