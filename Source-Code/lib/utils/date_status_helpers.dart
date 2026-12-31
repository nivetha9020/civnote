/// Date comparison, formatting, and status color helpers.
import 'package:material_ui/material_ui.dart';

import '../models/civic_entry.dart';
import '../theme/app_theme.dart';

DateTime startOfDay(DateTime date) {
  return DateTime(date.year, date.month, date.day);
}

bool isDueToday(DateTime? dueDate, {DateTime? now}) {
  if (dueDate == null) return false;
  final today = startOfDay(now ?? DateTime.now());
  return startOfDay(dueDate) == today;
}

bool isUpcoming(DateTime? dueDate, {DateTime? now}) {
  if (dueDate == null) return false;
  final today = startOfDay(now ?? DateTime.now());
  return startOfDay(dueDate).isAfter(today);
}

String formatDueLabel(DateTime? dueDate, {DateTime? now}) {
  if (dueDate == null) return 'No due date';
  final today = startOfDay(now ?? DateTime.now());
  final target = startOfDay(dueDate);
  final diffDays = target.difference(today).inDays;

  if (diffDays == 0) return 'Due today';
  if (diffDays == 1) return 'Due tomorrow';
  if (diffDays > 1) return 'Due in $diffDays days';
  if (diffDays == -1) return 'Overdue by 1 day';
  return 'Overdue by ${diffDays.abs()} days';
}

String statusLabel(CivicStatus status) {
  return switch (status) {
    CivicStatus.open => 'Open',
    CivicStatus.inProgress => 'In Progress',
    CivicStatus.resolved => 'Resolved',
    CivicStatus.closed => 'Closed',
  };
}

Color statusColor(CivicStatus status) {
  return switch (status) {
    CivicStatus.open => AppTheme.info,
    CivicStatus.inProgress => AppTheme.warning,
    CivicStatus.resolved => AppTheme.success,
    CivicStatus.closed => AppTheme.navyLight,
  };
}
