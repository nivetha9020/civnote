/// Form validation helpers for civic discovery entries.
import 'date_status_helpers.dart';

abstract final class CivicValidators {
  static const int minTitleLength = 3;
  static const int maxNotesLength = 500;

  static String? validateTitle(String? value) {
    final trimmed = value?.trim() ?? '';
    if (trimmed.isEmpty) {
      return 'Title is required.';
    }
    if (trimmed.length < minTitleLength) {
      return 'Title must be at least $minTitleLength characters.';
    }
    return null;
  }

  static String? validateCategory(String? value) {
    final trimmed = value?.trim() ?? '';
    if (trimmed.isEmpty) {
      return 'Category is required.';
    }
    return null;
  }

  static String? validateNotes(
    String? value, {
    int maxLength = maxNotesLength,
  }) {
    final text = value ?? '';
    if (text.length > maxLength) {
      return 'Notes must be $maxLength characters or fewer.';
    }
    return null;
  }

  static String? validateFutureFollowUp(
    DateTime? date, {
    DateTime? now,
    bool required = false,
  }) {
    if (date == null) {
      return required ? 'Follow-up date is required.' : null;
    }
    final today = startOfDay(now ?? DateTime.now());
    if (!startOfDay(date).isAfter(today)) {
      return 'Follow-up date must be in the future.';
    }
    return null;
  }
}
