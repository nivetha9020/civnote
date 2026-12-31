import 'package:material_ui/material_ui.dart';

import 'models/civic_entry.dart';
import 'models/civic_guide.dart';
import 'providers/app_state.dart';
import 'screens/guide_detail_screen.dart';
import 'screens/guide_list_screen.dart';
import 'screens/saved_collection_screen.dart';
import 'screens/welcome_screen.dart';
import 'theme/app_theme.dart';

class RainWaterApp extends StatefulWidget {
  const RainWaterApp({super.key});

  @override
  State<RainWaterApp> createState() => _RainWaterAppState();
}

class _RainWaterAppState extends State<RainWaterApp> {
  final AppState _appState = AppState();
  final ThemeMode _themeMode = ThemeMode.system;

  @override
  void initState() {
    super.initState();
    _appState.loadFromStorage();
  }

  @override
  void dispose() {
    _appState.dispose();
    super.dispose();
  }

  void _toggleGuideSaved(CivicGuide guide) {
    final entryId = 'guide-${guide.id}';
    final existing = _appState.entries.any((entry) => entry.id == entryId);
    if (existing) {
      _appState.toggleSaved(entryId);
    } else {
      _appState.addEntry(
        CivicEntry(
          id: entryId,
          title: guide.title,
          description: guide.summary,
          category: guide.category,
          location: guide.contact,
          createdAt: DateTime.now(),
          followUpDate: DateTime.now().add(const Duration(days: 7)),
          status: CivicStatus.open,
          notes: 'Saved from Civic Guides.',
        ),
      );
    }
  }

  void _openGuideList(BuildContext context) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (listContext) => ListenableBuilder(
          listenable: _appState,
          builder: (context, _) => GuideListScreen(
            isSaved: (guide) => _appState.isSaved('guide-${guide.id}'),
            onToggleSave: _toggleGuideSaved,
            onSelectGuide: (guide) => _openGuideDetail(listContext, guide),
          ),
        ),
      ),
    );
  }

  void _openGuideDetail(BuildContext context, CivicGuide guide) {
    final entryId = 'guide-${guide.id}';
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (detailContext) => ListenableBuilder(
          listenable: _appState,
          builder: (context, _) => GuideDetailScreen(
            guide: guide,
            isSaved: _appState.isSaved(entryId),
            onSaveToJournal: () {
              if (!_appState.isSaved(entryId)) {
                final existing =
                    _appState.entries.any((entry) => entry.id == entryId);
                if (existing) {
                  _appState.toggleSaved(entryId);
                } else {
                  _appState.addEntry(
                    CivicEntry(
                      id: entryId,
                      title: guide.title,
                      description: guide.summary,
                      category: guide.category,
                      location: guide.contact,
                      createdAt: DateTime.now(),
                      followUpDate:
                          DateTime.now().add(const Duration(days: 7)),
                      status: CivicStatus.open,
                      notes: 'Saved from Civic Guides.',
                    ),
                  );
                }
              }
              _openSavedCollection(detailContext);
            },
          ),
        ),
      ),
    );
  }

  void _openSavedCollection(BuildContext context) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => SavedCollectionScreen(appState: _appState),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'civnote',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      darkTheme: AppTheme.dark,
      themeMode: _themeMode,
      home: Builder(
        builder: (context) => WelcomeScreen(
          onExploreGuides: () => _openGuideList(context),
          onOpenSavedCollection: () => _openSavedCollection(context),
        ),
      ),
    );
  }
}
