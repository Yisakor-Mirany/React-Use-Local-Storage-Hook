/**
 * Test suite for useLocalStorage custom hook
 * AD312 Assignment — covers 3 normal cases + 3 edge cases
 */
import { renderHook, act } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import useLocalStorage from '../hooks/useLocalStorage';

// Clear localStorage between every test so they don't interfere with each other
afterEach(() => {
  localStorage.clear();
});

// ─────────────────────────────────────────────────────────────────
// NORMAL TEST CASES
// ─────────────────────────────────────────────────────────────────
describe('Normal test cases', () => {
  /**
   * Normal Case 1 — String preference
   * The hook should store and retrieve a plain string value correctly.
   */
  it('saves and loads a string preference', () => {
    const { result } = renderHook(() =>
      useLocalStorage('theme', 'light')
    );

    // Initial value comes from initialValue argument
    expect(result.current[0]).toBe('light');

    // Update to a new string
    act(() => {
      result.current[1]('dark');
    });

    expect(result.current[0]).toBe('dark');
    // Confirm the raw localStorage entry is the JSON-encoded string
    expect(localStorage.getItem('theme')).toBe('"dark"');
  });

  /**
   * Normal Case 2 — Boolean dark-mode value
   * The hook must handle booleans (stored as "true"/"false" JSON).
   */
  it('saves and loads a boolean dark-mode value', () => {
    const { result } = renderHook(() =>
      useLocalStorage('darkMode', false)
    );

    expect(result.current[0]).toBe(false);

    act(() => {
      result.current[1](true);
    });

    expect(result.current[0]).toBe(true);
    expect(localStorage.getItem('darkMode')).toBe('true');
  });

  /**
   * Normal Case 3 — Object setting
   * The hook should serialise and deserialise a plain JS object via JSON.
   */
  it('saves and loads an object setting', () => {
    const defaultSettings = { fontSize: 16, language: 'en' };
    const { result } = renderHook(() =>
      useLocalStorage('settings', defaultSettings)
    );

    expect(result.current[0]).toEqual(defaultSettings);

    const updated = { fontSize: 20, language: 'fr' };
    act(() => {
      result.current[1](updated);
    });

    expect(result.current[0]).toEqual(updated);
    expect(JSON.parse(localStorage.getItem('settings'))).toEqual(updated);
  });
});

// ─────────────────────────────────────────────────────────────────
// EDGE TEST CASES
// ─────────────────────────────────────────────────────────────────
describe('Edge test cases', () => {
  /**
   * Edge Case 1 — Missing key uses the default value
   * When the key does not exist in localStorage, the hook must return
   * the caller-supplied initialValue without throwing.
   */
  it('returns the default value when the key is missing from localStorage', () => {
    // localStorage is empty (cleared by afterEach)
    const { result } = renderHook(() =>
      useLocalStorage('nonExistentKey', 'default')
    );

    expect(result.current[0]).toBe('default');
  });

  /**
   * Edge Case 2 — Invalid JSON falls back to the default value
   * If the stored string cannot be parsed as JSON, the hook must catch
   * the error and return initialValue instead of crashing.
   */
  it('falls back to the default value when localStorage contains invalid JSON', () => {
    // Plant a broken value that JSON.parse cannot handle
    localStorage.setItem('badKey', 'not-valid-json{{{');

    const { result } = renderHook(() =>
      useLocalStorage('badKey', 'fallback')
    );

    // Must gracefully recover and return the initialValue
    expect(result.current[0]).toBe('fallback');
  });

  /**
   * Edge Case 3 — Value persists across simulated page refreshes
   * Re-mounting the hook (simulating a reload) should read the
   * previously saved value out of localStorage instead of using
   * the initialValue.
   */
  it('persists the value across simulated page refreshes (hook re-mounts)', () => {
    // First "session": mount the hook and set a value
    const { result: firstSession, unmount } = renderHook(() =>
      useLocalStorage('persistKey', 'original')
    );

    act(() => {
      firstSession.current[1]('persisted-value');
    });

    // Unmount simulates closing/refreshing the page
    unmount();

    // Second "session": re-mount with the same key but a different default
    const { result: secondSession } = renderHook(() =>
      useLocalStorage('persistKey', 'original')
    );

    // Should load the previously stored value, not the default
    expect(secondSession.current[0]).toBe('persisted-value');
  });
});
