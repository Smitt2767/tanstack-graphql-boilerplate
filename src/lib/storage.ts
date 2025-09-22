import type { ZodSchema } from 'zod'

import { getParsedData } from './utils'

type ItemKey = 'theme' | 'accessToken' | 'refreshToken' | 'language'

class Storage {
  static get<T>(key: ItemKey, schema: ZodSchema<T>): T | null {
    const unsafeData = getParsedData(localStorage.getItem(key))
    const { success, data } = schema.safeParse(unsafeData)

    if (!success) return null

    return data
  }

  static set<K extends ItemKey>(key: K, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value))
  }

  static remove(key: ItemKey) {
    localStorage.removeItem(key)
  }
}

export default Storage
