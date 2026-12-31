# Civnote

## 1. Application Name
**Civnote** — *"Explore civics. Build your participation journal."*

## 2. Application ID
- **Application ID:** `499`
- **Android Package (`applicationId`):** `com.example.rainwater_calculator` (configured in `android/app/build.gradle.kts`).

## 3. Application Features

### Key Features
- **Interactive Civic Guide Library** — Browse 6 step-by-step civic participation guides with requirements, examples, and official references.
- **Quick Reference Checklists** — Expandable checklists with live step-completion tracking for each guide.
- **Smart Search & Category Filtering** — Instantly filter guides and saved entries by keyword or category chip.
- **Bookmark & Save Anywhere** — Toggle bookmarks directly on guide cards, the detail screen, and your saved collection.
- **Grouped Participation Journal** — Entries automatically organized into *Due Today*, *Upcoming*, and *Completed / Reviewed* sorted by earliest follow-up date.
- **Add, Edit & Delete Discoveries** — Full CRUD form with validation, status tracking, and follow-up date picker (defaults to tomorrow, blocks past dates for new entries).
- **Offline Local Storage** — Automatic JSON persistence via `SharedPreferences` with inline error handling.
- **Web APK Download Button** — Web-only download trigger for `/Civnote-1.0.0.apk` powered by conditional `dart:html` imports.

### Detailed Breakdown
- **Civic Navy/Teal Material 3 Theme** with light/dark modes and semantic status colors (`success`, `warning`, `error`, `info`).
- **6 Civic Participation Guide Topics**: Voter Registration, Town Halls, Public Comments, RTI / Public Records, Local Council Meetings, and Community Volunteering — each with summary, requirements, step-by-step guidance, illustrative examples, and references.
- **Guide Discovery & Quick Reference**: Search bar, category filter chips, detailed guide view, bookmark/save toggles, and an expandable quick-reference checklist (`GuideSummaryScreen`).
- **Saved Collection & Journal**: Grouped sections (*Due Today*, *Upcoming*, *Completed / Reviewed*) sorted by earliest follow-up date with colored dot/count headers, `"X of Y discoveries saved"` summary header, tappable summary count chips, search, category filter, pull-to-refresh, smooth `AnimatedSwitcher` transitions, and empty states.
- **Add / Edit Discovery Form**: Create and edit modes with validation (`CivicValidators`), category quick-pick chips, status dropdown, and follow-up date picker (defaulting to tomorrow and blocking past dates for new entries), plus double-tap submission protection.
- **Local Persistence**: `SharedPreferences` JSON storage (`StorageService`) with error handling and an inline error banner if load/save fails.
- **Polish & Stability**: Portrait orientation lock, debug banner disabled, ellipsis handling for long titles, and unit tests for date helpers and entry grouping.

## 4. End Users
- **Everyday Citizens & Residents** who want a clear, structured guide to participating in local governance, voting, town halls, and public consultations.
- **Students & First-Time Voters** learning how civic processes, public records (RTI), and council meetings work step by step.
- **Community Volunteers & Neighborhood Organizers** tracking follow-up dates, notes, and status for civic initiatives in one lightweight journal.

## 5. Technical Flow
```text
main.dart (Portrait lock, runApp)
  └── RainWaterApp (AppState + MaterialApp, AppTheme.light/dark, no debug banner)
        └── WelcomeScreen
              ├── Explore Guides ──► GuideListScreen (search, category chips, bookmark toggle)
              │                        └── GuideDetailScreen (summary, requirements, steps,
              │                              examples, references, Save to Journal)
              │                              └── SavedCollectionScreen
              └── My Saved Collection ──► SavedCollectionScreen
                                            ├── Summary chips (All, Saved, Upcoming, Completed)
                                            ├── Grouped sections (Due Today, Upcoming, Completed)
                                            ├── Tap card ──► DiscoveryFormScreen (edit mode)
                                            ├── FAB (+)  ──► DiscoveryFormScreen (create mode)
                                            ├── Delete   ──► Confirmation AlertDialog
                                            └── Refresh  ──► StorageService.load()

State & Persistence:
  AppState (ChangeNotifier) ◄──► StorageService (SharedPreferences JSON)
```

---
*Built with Flutter and GitHub Actions (Application ID: 499).*
