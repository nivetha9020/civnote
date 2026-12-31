import 'package:material_ui/material_ui.dart';

import '../models/civic_entry.dart';
import '../providers/app_state.dart';
import '../theme/app_theme.dart';
import '../utils/date_status_helpers.dart';
import '../widgets/status_badge.dart';
import 'discovery_form_screen.dart';

enum _SummaryFilter { all, saved, upcoming, completed }

class SavedCollectionScreen extends StatefulWidget {
  const SavedCollectionScreen({
    super.key,
    required this.appState,
  });

  final AppState appState;

  @override
  State<SavedCollectionScreen> createState() => _SavedCollectionScreenState();
}

class _SavedCollectionScreenState extends State<SavedCollectionScreen> {
  late final TextEditingController _searchController;
  _SummaryFilter _summaryFilter = _SummaryFilter.all;

  @override
  void initState() {
    super.initState();
    _searchController =
        TextEditingController(text: widget.appState.searchQuery);
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _openCreateForm() async {
    final created = await Navigator.of(context).push<CivicEntry>(
      MaterialPageRoute<CivicEntry>(
        builder: (_) => const DiscoveryFormScreen(),
      ),
    );
    if (created != null) {
      widget.appState.addEntry(created);
    }
  }

  Future<void> _openEditForm(CivicEntry entry) async {
    final updated = await Navigator.of(context).push<CivicEntry>(
      MaterialPageRoute<CivicEntry>(
        builder: (_) => DiscoveryFormScreen(initialEntry: entry),
      ),
    );
    if (updated != null) {
      widget.appState.updateEntry(updated);
    }
  }

  Future<void> _confirmDelete(CivicEntry entry) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Delete Discovery?'),
        content: Text('Are you sure you want to delete "${entry.title}"?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: AppTheme.error),
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (confirmed == true) {
      widget.appState.deleteEntry(entry.id);
    }
  }

  List<CivicEntry> _sortByDate(List<CivicEntry> items) {
    final copy = List<CivicEntry>.from(items);
    copy.sort((a, b) {
      final ad = a.followUpDate;
      final bd = b.followUpDate;
      if (ad == null && bd == null) return 0;
      if (ad == null) return 1;
      if (bd == null) return -1;
      return ad.compareTo(bd);
    });
    return copy;
  }

  List<Widget> _buildGroupedSections(List<CivicEntry> entries) {
    final upcoming = <CivicEntry>[];
    final dueToday = <CivicEntry>[];
    final completed = <CivicEntry>[];

    for (final entry in entries) {
      final isDone = entry.status == CivicStatus.resolved ||
          entry.status == CivicStatus.closed;
      if (isDone) {
        completed.add(entry);
      } else if (isUpcoming(entry.followUpDate)) {
        upcoming.add(entry);
      } else {
        dueToday.add(entry);
      }
    }

    final sections = <({String title, Color color, List<CivicEntry> items})>[
      (title: 'Due Today', color: AppTheme.warning, items: _sortByDate(dueToday)),
      (title: 'Upcoming', color: AppTheme.info, items: _sortByDate(upcoming)),
      (
        title: 'Completed / Reviewed',
        color: AppTheme.success,
        items: _sortByDate(completed),
      ),
    ];

    final widgets = <Widget>[];
    for (final section in sections) {
      if (section.items.isEmpty) continue;
      widgets.add(
        Padding(
          padding: const EdgeInsets.only(top: 8, bottom: 8),
          child: Row(
            children: [
              Container(
                width: 10,
                height: 10,
                decoration: BoxDecoration(
                  color: section.color,
                  shape: BoxShape.circle,
                ),
              ),
              const SizedBox(width: 8),
              Text(
                '${section.title} (${section.items.length})',
                style: Theme.of(context).textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: AppTheme.navy,
                    ),
              ),
            ],
          ),
        ),
      );
      for (final entry in section.items) {
        widgets.add(
          _SavedEntryCard(
            entry: entry,
            onTap: () => _openEditForm(entry),
            onCycleStatus: () => widget.appState.cycleStatus(entry.id),
            onDelete: () => _confirmDelete(entry),
          ),
        );
      }
    }
    return widgets;
  }

  void _toggleSummaryFilter(_SummaryFilter filter) {
    setState(() {
      _summaryFilter =
          _summaryFilter == filter ? _SummaryFilter.all : filter;
    });
  }

  List<CivicEntry> _applySummaryFilter(
    List<CivicEntry> entries,
    Set<String> savedIds,
  ) {
    return switch (_summaryFilter) {
      _SummaryFilter.all => entries,
      _SummaryFilter.saved =>
        entries.where((e) => savedIds.contains(e.id)).toList(),
      _SummaryFilter.upcoming => entries
          .where(
            (e) =>
                e.status != CivicStatus.resolved &&
                e.status != CivicStatus.closed &&
                isUpcoming(e.followUpDate),
          )
          .toList(),
      _SummaryFilter.completed => entries
          .where(
            (e) =>
                e.status == CivicStatus.resolved ||
                e.status == CivicStatus.closed,
          )
          .toList(),
    };
  }

  @override
  Widget build(BuildContext context) {
    final appState = widget.appState;

    return ListenableBuilder(
      listenable: appState,
      builder: (context, _) {
        final savedIds = appState.savedIds;
        final categories = appState.categories;
        final allSaved = appState.entries
            .where((entry) => savedIds.contains(entry.id))
            .toList();
        final upcomingCount = allSaved
            .where(
              (e) =>
                  e.status != CivicStatus.resolved &&
                  e.status != CivicStatus.closed &&
                  isUpcoming(e.followUpDate),
            )
            .length;
        final completedCount = allSaved
            .where(
              (e) =>
                  e.status == CivicStatus.resolved ||
                  e.status == CivicStatus.closed,
            )
            .length;
        final entries = _applySummaryFilter(
          appState.filteredEntries
              .where((entry) => savedIds.contains(entry.id))
              .toList(),
          savedIds,
        );
        final hasFilters = appState.searchQuery.trim().isNotEmpty ||
            appState.selectedCategory != null ||
            _summaryFilter != _SummaryFilter.all;

        return Scaffold(
          appBar: AppBar(
            title: Text('Saved Collection (${appState.savedCount})'),
          ),
          floatingActionButton: FloatingActionButton(
            onPressed: _openCreateForm,
            tooltip: 'Add discovery',
            child: const Icon(Icons.add),
          ),
          body: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (appState.storageError != null)
                Container(
                  width: double.infinity,
                  margin: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 10,
                  ),
                  decoration: BoxDecoration(
                    color: AppTheme.error.withValues(alpha: 0.12),
                    borderRadius: const BorderRadius.all(Radius.circular(12)),
                    border: Border.all(
                      color: AppTheme.error.withValues(alpha: 0.35),
                    ),
                  ),
                  child: Row(
                    children: [
                      const Icon(
                        Icons.error_outline,
                        size: 18,
                        color: AppTheme.error,
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          appState.storageError!,
                          style: const TextStyle(
                            color: AppTheme.error,
                            fontSize: 12,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 14, 16, 4),
                child: Text(
                  '${appState.savedCount} of ${appState.totalCount} discoveries saved',
                  style: Theme.of(context).textTheme.titleSmall?.copyWith(
                        color: AppTheme.navy,
                        fontWeight: FontWeight.w600,
                      ),
                ),
              ),
              SizedBox(
                height: 44,
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  children: [
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: FilterChip(
                        label: Text('All (${allSaved.length})'),
                        selected: _summaryFilter == _SummaryFilter.all,
                        onSelected: (_) =>
                            _toggleSummaryFilter(_SummaryFilter.all),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: FilterChip(
                        label: Text('Saved (${appState.savedCount})'),
                        selected: _summaryFilter == _SummaryFilter.saved,
                        onSelected: (_) =>
                            _toggleSummaryFilter(_SummaryFilter.saved),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: FilterChip(
                        label: Text('Upcoming ($upcomingCount)'),
                        selected: _summaryFilter == _SummaryFilter.upcoming,
                        onSelected: (_) =>
                            _toggleSummaryFilter(_SummaryFilter.upcoming),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: FilterChip(
                        label: Text('Completed ($completedCount)'),
                        selected: _summaryFilter == _SummaryFilter.completed,
                        onSelected: (_) =>
                            _toggleSummaryFilter(_SummaryFilter.completed),
                      ),
                    ),
                  ],
                ),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
                child: TextField(
                  controller: _searchController,
                  onChanged: appState.setSearchQuery,
                  decoration: InputDecoration(
                    hintText: 'Search saved discoveries...',
                    prefixIcon: const Icon(Icons.search),
                    suffixIcon: appState.searchQuery.isNotEmpty
                        ? IconButton(
                            icon: const Icon(Icons.clear),
                            onPressed: () {
                              _searchController.clear();
                              appState.setSearchQuery('');
                            },
                          )
                        : null,
                    border: const OutlineInputBorder(
                      borderRadius: BorderRadius.all(Radius.circular(12)),
                    ),
                    contentPadding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 12,
                    ),
                  ),
                ),
              ),
              if (categories.isNotEmpty)
                SizedBox(
                  height: 44,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    children: [
                      Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: ChoiceChip(
                          label: const Text('All'),
                          selected: appState.selectedCategory == null,
                          onSelected: (_) => appState.setCategory(null),
                        ),
                      ),
                      for (final category in categories)
                        Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: ChoiceChip(
                            label: Text(category),
                            selected: appState.selectedCategory == category,
                            onSelected: (selected) => appState
                                .setCategory(selected ? category : null),
                          ),
                        ),
                    ],
                  ),
                ),
              const SizedBox(height: 8),
              Expanded(
                child: RefreshIndicator(
                  onRefresh: appState.loadFromStorage,
                  child: AnimatedSwitcher(
                    duration: const Duration(milliseconds: 220),
                    child: entries.isEmpty
                        ? ListView(
                            key: const ValueKey('empty-state'),
                            physics: const AlwaysScrollableScrollPhysics(),
                            children: [
                              const SizedBox(height: 80),
                              Padding(
                                padding: const EdgeInsets.all(24),
                                child: Column(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(
                                      hasFilters
                                          ? Icons.search_off_outlined
                                          : Icons.bookmarks_outlined,
                                      size: 48,
                                      color: AppTheme.navyLight,
                                    ),
                                    const SizedBox(height: 12),
                                    Text(
                                      hasFilters
                                          ? 'No saved discoveries match your filters.'
                                          : 'No saved discoveries yet. Explore guides and save one to your journal.',
                                      textAlign: TextAlign.center,
                                      style: Theme.of(context)
                                          .textTheme
                                          .bodyMedium,
                                    ),
                                    if (hasFilters) ...[
                                      const SizedBox(height: 12),
                                      TextButton(
                                        onPressed: () {
                                          _searchController.clear();
                                          setState(() => _summaryFilter =
                                              _SummaryFilter.all);
                                          appState.clearFilters();
                                        },
                                        child: const Text('Clear filters'),
                                      ),
                                    ],
                                  ],
                                ),
                              ),
                            ],
                          )
                        : ListView(
                            key: const ValueKey('entries-list'),
                            physics: const AlwaysScrollableScrollPhysics(),
                            padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                            children: _buildGroupedSections(entries),
                          ),
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}

class _SavedEntryCard extends StatelessWidget {
  const _SavedEntryCard({
    required this.entry,
    required this.onTap,
    required this.onCycleStatus,
    required this.onDelete,
  });

  final CivicEntry entry;
  final VoidCallback onTap;
  final VoidCallback onCycleStatus;
  final VoidCallback onDelete;

  Color _followUpColor(DateTime? dueDate) {
    if (dueDate == null) return AppTheme.navyLight;
    if (isDueToday(dueDate)) return AppTheme.warning;
    if (isUpcoming(dueDate)) return AppTheme.info;
    return AppTheme.error;
  }

  @override
  Widget build(BuildContext context) {
    final dueColor = _followUpColor(entry.followUpDate);

    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        borderRadius: const BorderRadius.all(Radius.circular(20)),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  GestureDetector(
                    onTap: onCycleStatus,
                    child: StatusBadge(status: entry.status),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      entry.category,
                      style: Theme.of(context).textTheme.labelMedium,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  IconButton(
                    icon: const Icon(
                      Icons.delete_outline,
                      color: AppTheme.error,
                    ),
                    tooltip: 'Delete discovery',
                    onPressed: onDelete,
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Text(
                entry.title,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
              if (entry.notes.isNotEmpty) ...[
                const SizedBox(height: 6),
                Text(
                  entry.notes,
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
              ],
              const SizedBox(height: 10),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: dueColor.withValues(alpha: 0.12),
                  borderRadius: const BorderRadius.all(Radius.circular(20)),
                  border: Border.all(color: dueColor.withValues(alpha: 0.35)),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.event_outlined, size: 14, color: dueColor),
                    const SizedBox(width: 6),
                    Text(
                      formatDueLabel(entry.followUpDate),
                      style: TextStyle(
                        color: dueColor,
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
