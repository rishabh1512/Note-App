# Note App

A cross-platform notes app built with **Expo** and **React Native**. Create, view, edit, and delete notes stored locally on the device. Search your notes, tag them, and switch between light and dark themes.

## Features

- **Home** — Responsive grid of note cards (2–4 columns by screen width)
- **Search** — Filter notes by title on the home screen
- **Create / edit** — Forms with validation (title, content, tags)
- **Detail** — View a single note with metadata and tags
- **Delete** — Remove notes from the list with automatic refresh
- **Tags** — Multi-select tags (`Work`, `Personal`), up to 3 per note
- **Theme** — Light/dark mode toggle (palette in `src/utils/colors.ts`)

## Tech stack

| Layer | Tools |
|--------|--------|
| Framework | [Expo](https://expo.dev) ~56, [Expo Router](https://docs.expo.dev/router/introduction/) |
| UI | React Native, React 19 |
| Forms | [react-hook-form](https://react-hook-form.com/), [Zod](https://zod.dev/) |
| Storage | [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) (`notes.db`) |
| IDs | [expo-crypto](https://docs.expo.dev/versions/latest/sdk/crypto/) (`randomUUID`) |
| Other | `date-fns`, `react-native-input-select`, `react-native-svg` |

## Requirements

- Node.js 18+
- npm (or yarn/pnpm)
- [Expo Go](https://expo.dev/go) on a physical device, or Android Studio / Xcode for emulators

> **Expo Go:** Use an Expo Go build that matches your project SDK. If you see an SDK mismatch, update Expo Go or align dependencies with `npx expo install --fix`.

## Getting started

From the `note-app` directory:

```bash
npm install
npm start
```

Then press:

- `a` — Android emulator or device
- `i` — iOS simulator (macOS only)
- Scan the QR code — Expo Go on a physical device

### Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start and open on Android |
| `npm run ios` | Start and open on iOS |
| `npm run web` | Run in the browser |
| `npm run lint` | Run ESLint via Expo |

## Routes

File-based routing lives under `src/app/`:

| Route | Screen |
|-------|--------|
| `/` | Home (note list) |
| `/create` | Create note |
| `/[id]` | Note detail |
| `/edit/[id]` | Edit note |

## Project structure

```
note-app/
├── src/
│   ├── app/              # Expo Router screens
│   ├── components/
│   │   ├── home/         # List, cards, search, header
│   │   ├── create/       # Create flow
│   │   ├── edit/         # Edit flow
│   │   ├── details/      # Detail view
│   │   └── common/       # Forms, icons, headers
│   ├── context/          # ThemeProvider (light/dark)
│   ├── hooks/            # useGetNotes, useGetNote, useDeleteNote
│   ├── repo/             # SQLite access (NoteRepository)
│   ├── services/         # NotesService (business logic)
│   └── utils/            # Color palette (getColors)
├── assets/               # Images and icons
└── app.json              # Expo config
```

Path alias: `@/*` → `src/*` (see `tsconfig.json`).

## Data model

Notes are stored in SQLite table `notes`:

| Column | Type | Description |
|--------|------|-------------|
| `id` | TEXT | UUID (primary key) |
| `title` | TEXT | Note title |
| `content` | TEXT | Note body |
| `date` | TEXT | ISO timestamp (updated on save) |
| `tag` | TEXT | JSON-serialized string array |

Flow: **UI → hooks → `NotesService` → `NoteRepository` → SQLite**.

## Theming

- `ThemeContext` — `isDarkMode` and `toggleTheme` (header icon)
- `getColors(isDarkMode)` in `src/utils/colors.ts` — semantic tokens (`background`, `text`, `primary`, etc.)
- Components apply colors via `useTheme()` + `getColors()` or themed form styles

## Forms

Shared form building blocks under `src/components/common/form/`:

- `BaseForm` — react-hook-form + Zod resolver
- `Input`, `Textarea`, `Select` — controlled fields with validation messages
- `SubmitBtn` — themed submit button

Create and edit screens reuse the same field components with different schemas and submit handlers.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
