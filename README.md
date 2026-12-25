# CivNote — Civic Participation Journal

A responsive **React + JavaScript + HTML + CSS** civic participation journal and government services app configured for **Web (PWA)** and **Android (Capacitor)** — no Flutter or Dart required.

## Quick Commands

| Task | Command |
|---|---|
| Fast dev server (`:5173`) | `npm.cmd run start:fast` |
| Standard dev server (`:5173`) | `npm.cmd run dev` |
| Production web build | `npm.cmd run build` |
| Preview production build | `npm.cmd run preview` |
| Build & sync to Android | `npm.cmd run build:android` |
| Open Android project in Android Studio | `npm.cmd run cap:open:android` |

> On Windows PowerShell, use `npm.cmd` / `npx.cmd` if execution policy blocks `.ps1` wrappers.

## Folder Structure

```text
├── public/
│   ├── icon.svg
│   ├── manifest.webmanifest     # PWA install & mobile metadata
│   └── sw.js                    # Offline-ready service worker (prod web)
├── src/
│   ├── components/
│   │   ├── common/              # Badge, ChecklistItem, EmptyState, PageHeader, ProgressBar, SearchBar, Toast
│   │   ├── layout/              # AppHeader, BottomNav, Sidebar
│   │   ├── JournalModal.jsx
│   │   ├── Modal.jsx
│   │   ├── OutreachModal.jsx
│   │   └── ReportIssueModal.jsx
│   ├── context/
│   │   └── CivicContext.jsx     # Centralized state + localStorage persistence
│   ├── data/
│   │   └── civicData.js         # Gov services, events, reps, polls, ballots
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── usePlatform.js       # Web vs Android runtime detection
│   ├── screens/                 # Home, Journal, Services, Engage, Profile
│   ├── styles/                  # theme.css (light/dark tokens) & app.css
│   ├── utils/                   # dateUtils.js & exportUtils.js
│   ├── App.jsx
│   └── main.jsx
├── android/                     # Native Capacitor Android project
├── capacitor.config.json
├── jsconfig.json
└── vite.config.js
```

## Android Setup Notes

To compile an `.apk` or `.aab` from `android/`, open it in **Android Studio** (`npm.cmd run cap:open:android`) with an Android SDK + JDK installed, or run Gradle inside `android/`.
