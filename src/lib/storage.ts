import type { ZodSchema } from 'zod';

import { getParsedData } from './utils';

type ItemKey = 'theme' | 'accessToken' | 'refreshToken' | 'language';

/**
 * Utility class for interacting with localStorage using type-safe methods.
 */
class Storage {
  /**
   * Retrieves and validates a value from localStorage.
   * @template T - The expected type of the stored value.
   * @param {ItemKey} key - The key to retrieve from localStorage.
   * @param {ZodSchema<T>} schema - The Zod schema to validate the value.
   * @returns {T | null} - The validated value, or null if invalid or not found.
   *
   * @example
   * ```ts
   * const schema = z.string()
   * const value = Storage.get('accessToken', schema)
   * ```
   */
  static get<T>(key: ItemKey, schema: ZodSchema<T>): T | null {
    const unsafeData = getParsedData(localStorage.getItem(key));
    const { success, data } = schema.safeParse(unsafeData);

    if (!success) return null;

    return data;
  }

  /**
   * Stores a value in localStorage after serializing it to JSON.
   * @template K
   * @param {K} key - The key under which to store the value.
   * @param {unknown} value - The value to store.
   *
   * @example
   * ```ts
   * Storage.set('language', 'en')
   * ```
   */
  static set<K extends ItemKey>(key: K, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /**
   * Removes a value from localStorage.
   * @param {ItemKey} key - The key to remove from localStorage.
   *
   * @example
   * ```ts
   * Storage.remove('refreshToken')
   * ```
   */
  static remove(key: ItemKey) {
    localStorage.removeItem(key);
  }
}

export default Storage;
