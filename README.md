# useLocalStorage Custom Hook

> **AD312 Assignment** — React Custom Hooks

A production-quality React custom hook that extends `useState` with automatic `localStorage` persistence. Values are serialised to JSON on every update and hydrated from storage on mount, so user preferences survive full page refreshes with zero extra boilerplate.

---

## Features

- **Drop-in `useState` replacement** — same `[value, setValue]` API.
- **Automatic persistence** — writes to `localStorage` via `useEffect` on every state change.
- **Safe initialisation** — uses a lazy `useState` initialiser so `localStorage` is read once, not on every render.
- **Full JSON support** — handles strings, booleans, numbers, arrays, and objects.
- **Error resilient** — `try/catch` around every read and write; falls back to `initialValue` on corrupt data.
- **Clean demo UI** — three live settings (dark mode, username, font size) with a localStorage inspector panel.

---

## Project Structure

```
src/
├── hooks/
│   └── useLocalStorage.js      ← custom hook
├── __tests__/
│   └── useLocalStorage.test.js ← 6 test cases (3 normal + 3 edge)
├── App.jsx                     ← demo application
├── App.css                     ← component styles
├── index.css                   ← global reset
├── main.jsx                    ← React entry point
└── setupTests.js               ← Vitest + jest-dom setup
index.html
vite.config.js
package.json
```

---

## How to Install and Run

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or later

### 1 — Install dependencies
```bash
npm install
```

### 2 — Start the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3 — Run the test suite
```bash
npm test
```

### 4 — Build for production
```bash
npm run build
```

---

## The Hook — `useLocalStorage`

```js
import useLocalStorage from './hooks/useLocalStorage';

// Replaces: const [darkMode, setDarkMode] = useState(false);
const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
```

| Parameter | Type | Description |
|---|---|---|
| `key` | `string` | Key used in `localStorage` |
| `initialValue` | `any` | Default value when the key is absent or unreadable |

**Returns** `[storedValue, setValue]` — identical to the `useState` tuple.

---

## Test Cases

### Normal Cases

| # | Test | What it verifies |
|---|---|---|
| 1 | **Saves a string preference** | `'light'` → `'dark'` stored as `"dark"` in localStorage |
| 2 | **Saves a boolean dark-mode value** | `false` → `true` stored as `true` in localStorage |
| 3 | **Saves an object setting** | `{ fontSize, language }` round-trips correctly via JSON |

### Edge Cases

| # | Test | What it verifies |
|---|---|---|
| 1 | **Missing key uses default value** | Returns `initialValue` when the key does not exist |
| 2 | **Invalid JSON falls back safely** | Corrupt localStorage entry triggers `catch` → returns `initialValue` |
| 3 | **Value persists after page refresh** | Re-mounting the hook reads the previously saved value |

Run all six cases with:
```bash
npm test
```

---

## Demo Video Checklist

Use this checklist when recording your assignment demo:

- [ ] Show the app running in the browser
- [ ] Toggle Dark Mode ON — page switches to dark theme
- [ ] Refresh the page — dark mode is still ON
- [ ] Type a username — the Inspector table updates in real time
- [ ] Refresh the page — username is still there
- [ ] Switch font size — text grows/shrinks
- [ ] Refresh the page — font size is still selected
- [ ] Open DevTools → Application → Local Storage and show the raw stored values
- [ ] Run `npm test` in the terminal and show all 6 tests passing

---

## Submission Note

**GitHub Repository:** `https://github.com/<your-username>/React-Use-Local-Storage-Hook`

> Replace `<your-username>` with your actual GitHub username before submitting.

---

## Technologies Used

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| Vite 5 | Build tool & dev server |
| Vitest | Unit testing framework |
| Testing Library | React hook testing utilities |
| Plain CSS | Styling (no Tailwind) |
