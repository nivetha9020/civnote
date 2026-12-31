/// Application state controller managing discoveries and filters.
import 'package:flutter/foundation.dart';

import '../core/sample_entries.dart';
import '../models/civic_entry.dart';
import '../services/storage_service.dart';
import '../utils/date_status_helpers.dart';

class AppState extends ChangeNotifier {
  AppState({
    List<CivicEntry>? initialEntries,
    StorageService? storage,
  })  : _storage = storage ?? StorageService(),
        _entries = List<CivicEntry>.from(initialEntries ?? kSampleCivicEntries),
        _savedIds = {
          for (final entry in initialEntries ?? kSampleCivicEntries) entry.id,
        };

  final StorageService _storage;
  final List<CivicEntry> _entries;
  final Set<String> _savedIds;
  String _searchQuery = '';
  String? _selectedCategory;
  bool _isLoading = false;
  String? _storageError;

  List<CivicEntry> get entries => List.unmodifiable(_entries);
  Set<String> get savedIds => Set.unmodifiable(_savedIds);
  String get searchQuery => _searchQuery;
  String? get selectedCategory => _selectedCategory;
  bool get isLoading => _isLoading;
  String? get storageError => _storageError;

  List<String> get categories {
    final unique = <String>{for (final entry in _entries) entry.category};
    final sorted = unique.toList()..sort();
    return sorted;
  }

  List<CivicEntry> get filteredEntries {
    final query = _searchQuery.trim().toLowerCase();
    return _entries.where((entry) {
      final matchesCategory =
          _selectedCategory == null || entry.category == _selectedCategory;
      if (!matchesCategory) return false;
      if (query.isEmpty) return true;
      return entry.title.toLowerCase().contains(query) ||
          entry.description.toLowerCase().contains(query) ||
          entry.category.toLowerCase().contains(query) ||
          entry.location.toLowerCase().contains(query) ||
          entry.notes.toLowerCase().contains(query);
    }).toList();
  }

  List<CivicEntry> get savedEntries =>
      _entries.where((entry) => _savedIds.contains(entry.id)).toList();

  bool isSaved(String id) => _savedIds.contains(id);

  // Counts
  int get totalCount => _entries.length;
  int get savedCount => _savedIds.length;
  int get openCount =>
      _entries.where((e) => e.status == CivicStatus.open).length;
  int get inProgressCount =>
      _entries.where((e) => e.status == CivicStatus.inProgress).length;
  int get resolvedCount =>
      _entries.where((e) => e.status == CivicStatus.resolved).length;
  int get closedCount =>
      _entries.where((e) => e.status == CivicStatus.closed).length;
  int get dueTodayCount =>
      _entries.where((e) => isDueToday(e.followUpDate)).length;
  int get upcomingCount =>
      _entries.where((e) => isUpcoming(e.followUpDate)).length;

  void setSearchQuery(String query) {
    if (_searchQuery == query) return;
    _searchQuery = query;
    notifyListeners();
  }

  void setCategory(String? category) {
    if (_selectedCategory == category) return;
    _selectedCategory = category;
    notifyListeners();
  }

  void clearFilters() {
    if (_searchQuery.isEmpty && _selectedCategory == null) return;
    _searchQuery = '';
    _selectedCategory = null;
    notifyListeners();
  }

  Future<void> loadFromStorage() async {
    _isLoading = true;
    _storageError = null;
    notifyListeners();

    final result = await _storage.load();
    if (result.hasError) {
      _storageError = result.error;
    } else if (result.entries.isNotEmpty) {
      _entries
        ..clear()
        ..addAll(result.entries);
      _savedIds
        ..clear()
        ..addAll(result.savedIds);
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<void> _persist() async {
    final error = await _storage.save(entries: _entries, savedIds: _savedIds);
    if (error != null) {
      _storageError = error;
      notifyListeners();
    } else if (_storageError != null) {
      _storageError = null;
      notifyListeners();
    }
  }

  void addEntry(CivicEntry entry, {bool save = true}) {
    _entries.insert(0, entry);
    if (save) {
      _savedIds.add(entry.id);
    }
    notifyListeners();
    _persist();
  }

  void updateEntry(CivicEntry updated) {
    final index = _entries.indexWhere((e) => e.id == updated.id);
    if (index == -1) return;
    _entries[index] = updated;
    notifyListeners();
    _persist();
  }

  void deleteEntry(String id) {
    final before = _entries.length;
    _entries.removeWhere((e) => e.id == id);
    _savedIds.remove(id);
    if (_entries.length != before) {
      notifyListeners();
      _persist();
    }
  }

  void toggleSaved(String id) {
    if (!_savedIds.add(id)) {
      _savedIds.remove(id);
    }
    notifyListeners();
    _persist();
  }

  void setStatus(String id, CivicStatus status) {
    final index = _entries.indexWhere((e) => e.id == id);
    if (index == -1 || _entries[index].status == status) return;
    _entries[index] = _entries[index].copyWith(status: status);
    notifyListeners();
    _persist();
  }

  void cycleStatus(String id) {
    final index = _entries.indexWhere((e) => e.id == id);
    if (index == -1) return;
    const order = CivicStatus.values;
    final nextIndex = (order.indexOf(_entries[index].status) + 1) % order.length;
    _entries[index] = _entries[index].copyWith(status: order[nextIndex]);
    notifyListeners();
    _persist();
  }
}
