# Prompt Usage Report — Civnote

This report summarizes the incremental prompts used to build **Civnote** inside `Source-Code`:

| # | Prompt Goal | Primary Output |
|---|-------------|----------------|
| 1 | Workspace check & project setup | Located existing Flutter project in `Source-Code` with `shared_preferences` already configured. |
| 2 | Civic navy/teal theme | Updated `lib/theme/app_theme.dart` with palette and status colors (`light` and `dark`). |
| 3 | Core data models | Created `lib/models/civic_entry.dart` (`CivicStatus`, `CivicEntry`) and `lib/models/civic_guide.dart` (`CivicGuide`). |
| 4 | 6 civic participation guide topics | Extended `CivicGuide` and added `lib/core/civic_guides.dart` with 6 structured guides. |
| 5 | 6 sample saved discoveries | Added `followUpDate` to `CivicEntry` and created `lib/core/sample_entries.dart`. |
| 6 | Date & status helpers | Created `lib/utils/date_status_helpers.dart` (`startOfDay`, `isDueToday`, `isUpcoming`, `formatDueLabel`, `statusLabel`, `statusColor`). |
| 7 | `ChangeNotifier` state management | Created `lib/providers/app_state.dart` managing entries, saved IDs, search, category filter, CRUD, and counts. |
| 8 | `SharedPreferences` JSON storage | Created `lib/services/storage_service.dart` with `try/catch` error handling and wired it into `AppState`. |
| 9 | Form validation helpers | Created `lib/utils/validators.dart` (`CivicValidators`). |
| 10 | Shared UI components | Created `app_text_input.dart`, `app_button.dart` (44px), and `status_badge.dart`. |
| 11 | Welcome screen | Created `lib/screens/welcome_screen.dart`. |
| 12 | Guide list screen | Created `lib/screens/guide_list_screen.dart` with search and category chips. |
| 13 | Guide detail screen | Created `lib/screens/guide_detail_screen.dart` with all sections and Save to Journal button. |
| 14 | `MaterialPageRoute` navigation | Wired `Welcome → GuideList → GuideDetail → SavedCollection → back` in `lib/app.dart`. |
| 15 | Saved collection screen | Built `lib/screens/saved_collection_screen.dart` with search, category filter, follow-up badges, and empty state. |
| 16 | Add / Edit discovery form | Created `lib/screens/discovery_form_screen.dart` with validation and create/edit modes. |
| 17 | Date picker defaults | Defaulted new entry follow-up date to tomorrow and blocked past dates. |
| 18 | Edit & delete wiring | Wired card tap to edit pre-filled and delete with confirmation `AlertDialog`. |
| 19 | Quick reference view | Created `lib/screens/guide_summary_screen.dart` with expandable checklists. |
| 20 | Bookmark toggles | Added bookmark indicators and toggles across guide list, detail, and collection wiring. |
| 21 | Grouped sections | Added *Due Today*, *Upcoming*, and *Completed / Reviewed* sections sorted by earliest date. |
| 22 | Summary chips & polish | Added `"X of Y discoveries saved"`, summary filter chips, pull-to-refresh, `AnimatedSwitcher`, and portrait lock in `main.dart`. |
| 23 | Bug review & fixes | Added double-tap submission guard, title overflow ellipsis, and inline storage error banner. |
| 24 | Unit tests | Created `test/date_helpers_and_grouping_test.dart`. |
| 25 | Documentation | Updated `README.md` and generated this `PROMPT_USAGE_REPORT.md`. |

## Environment Note
`flutter` was not available in `PATH` in this session, so `flutter analyze` and `flutter test` could not be executed automatically. Run them locally inside `c:\civnote\greatest\Source-Code` after ensuring Flutter is installed and added to `PATH`.
