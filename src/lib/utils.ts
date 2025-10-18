import type { ClassValue } from 'clsx';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Attempts to parse a string value as JSON
 * @param value - The string value to parse
 * @returns The parsed JSON object or null if parsing fails or input is null/empty
 */
export const getParsedData = (value: string | null) => {
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

/**
 * Returns the initials from the provided string arguments.
 * Accepts multiple strings (e.g., first name, last name), ignores empty or non-string values,
 * and returns up to two uppercase initials.
 *
 * @param {...(string | undefined | null)} args - The strings to extract initials from.
 * @returns {string} The concatenated initials (up to 2 characters).
 *
 * @example
 * getInitials('John', 'Doe'); // "JD"
 * getInitials('alice', ''); // "A"
 * getInitials('Bob', null, 'Smith'); // "BS"
 * getInitials(); // ""
 */
export function getInitials(...args: (string | undefined | null)[]): string {
  return args
    .filter(arg => typeof arg === 'string' && arg.trim())
    .map(arg => (arg as string).trim()[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

/**
 * Creates a new array with the specified count, filled with the results of calling
 * a provided function or, if no function is given, with undefined values.
 *
 * @param {number} count - The number of elements to generate.
 * @param {(index: number) => T} [fn] - Optional. A function that returns the value for each index.
 * @returns {T[]} The generated array.
 *
 * @example
 * loop(3); // [undefined, undefined, undefined]
 * loop(3, i => i * 2); // [0, 2, 4]
 */
export function loop<T = undefined>(
  count: number,
  fn?: (index: number) => T,
): T[] {
  return Array.from({ length: count }, (_, i) =>
    fn ? fn(i) : (undefined as T),
  );
}
