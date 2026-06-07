import { useState, useEffect } from 'react';

/**
 * useLocalStorage — works exactly like useState, but the value is
 * automatically persisted to (and loaded from) localStorage as JSON.
 *
 * @param {string} key          - The localStorage key to read/write.
 * @param {*}      initialValue - Fallback value when the key is absent or unreadable.
 * @returns {[*, Function]}     - [storedValue, setValue] pair, same shape as useState.
 */
function useLocalStorage(key, initialValue) {
  // --- 1. Initialise state from localStorage (runs only once on mount) ---
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);

      // Key not found → use the caller-supplied default
      if (item === null) return initialValue;

      // Key found → parse the stored JSON string back into a JS value
      return JSON.parse(item);
    } catch (error) {
      // Corrupt / non-JSON data in localStorage → fall back to default
      console.warn(`useLocalStorage: could not read key "${key}":`, error);
      return initialValue;
    }
  });

  // --- 2. Sync state → localStorage whenever the value changes ---
  useEffect(() => {
    try {
      // Serialise the current value to a JSON string before storing
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      // Handles quota exceeded, private-browsing restrictions, etc.
      console.warn(`useLocalStorage: could not write key "${key}":`, error);
    }
  }, [key, storedValue]);

  // Expose the same [value, setter] API as useState
  return [storedValue, setStoredValue];
}

export default useLocalStorage;
