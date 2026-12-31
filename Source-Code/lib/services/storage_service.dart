/// JSON persistence service backed by SharedPreferences.
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../models/civic_entry.dart';

class StorageResult {
  const StorageResult({
    required this.entries,
    required this.savedIds,
    this.error,
  });

  final List<CivicEntry> entries;
  final Set<String> savedIds;
  final String? error;

  bool get hasError => error != null;
}

class StorageService {
  StorageService({this._prefs});

  static const String _entriesKey = 'civnote_entries_v1';
  static const String _savedIdsKey = 'civnote_saved_ids_v1';

  SharedPreferences? _prefs;

  Future<SharedPreferences> _instance() async {
    return _prefs ??= await SharedPreferences.getInstance();
  }

  Future<StorageResult> load() async {
    try {
      final prefs = await _instance();
      final rawEntries = prefs.getString(_entriesKey);
      final rawSavedIds = prefs.getStringList(_savedIdsKey);

      final entries = <CivicEntry>[];
      if (rawEntries != null && rawEntries.isNotEmpty) {
        final decoded = jsonDecode(rawEntries);
        if (decoded is List) {
          for (final item in decoded) {
            if (item is Map<String, dynamic>) {
              entries.add(CivicEntry.fromJson(item));
            } else if (item is Map) {
              entries.add(CivicEntry.fromJson(Map<String, dynamic>.from(item)));
            }
          }
        } else {
          return const StorageResult(
            entries: [],
            savedIds: {},
            error: 'Stored entries format is invalid.',
          );
        }
      }

      final savedIds = rawSavedIds != null ? rawSavedIds.toSet() : <String>{};
      return StorageResult(entries: entries, savedIds: savedIds);
    } catch (e, stackTrace) {
      debugPrint('StorageService.load failed: $e\n$stackTrace');
      return StorageResult(
        entries: const [],
        savedIds: const {},
        error: 'Failed to load saved discoveries: $e',
      );
    }
  }

  Future<String?> save({
    required List<CivicEntry> entries,
    required Set<String> savedIds,
  }) async {
    try {
      final prefs = await _instance();
      final encoded = jsonEncode(entries.map((e) => e.toJson()).toList());
      final okEntries = await prefs.setString(_entriesKey, encoded);
      final okIds = await prefs.setStringList(_savedIdsKey, savedIds.toList());
      if (!okEntries || !okIds) {
        return 'Storage did not confirm saving all data.';
      }
      return null;
    } catch (e, stackTrace) {
      debugPrint('StorageService.save failed: $e\n$stackTrace');
      return 'Failed to save discoveries: $e';
    }
  }

  Future<String?> clear() async {
    try {
      final prefs = await _instance();
      await prefs.remove(_entriesKey);
      await prefs.remove(_savedIdsKey);
      return null;
    } catch (e, stackTrace) {
      debugPrint('StorageService.clear failed: $e\n$stackTrace');
      return 'Failed to clear stored discoveries: $e';
    }
  }
}
