import 'package:flutter_test/flutter_test.dart';
import 'package:rainwater_calculator/models/civic_entry.dart';
import 'package:rainwater_calculator/utils/date_status_helpers.dart';

void main() {
  final fixedNow = DateTime(2026, 12, 31, 14, 30);

  group('date helpers', () {
    test('startOfDay strips time component', () {
      final result = startOfDay(DateTime(2026, 12, 31, 23, 59, 59));
      expect(result, DateTime(2026, 12, 31));
    });

    test('isDueToday handles same day, past, future, and null', () {
      expect(isDueToday(DateTime(2026, 12, 31, 0, 1), now: fixedNow), isTrue);
      expect(isDueToday(DateTime(2026, 12, 31, 23, 59), now: fixedNow), isTrue);
      expect(isDueToday(DateTime(2027, 1, 1), now: fixedNow), isFalse);
      expect(isDueToday(DateTime(2026, 12, 30), now: fixedNow), isFalse);
      expect(isDueToday(null, now: fixedNow), isFalse);
    });

    test('isUpcoming handles future, today, past, and null', () {
      expect(isUpcoming(DateTime(2027, 1, 1), now: fixedNow), isTrue);
      expect(isUpcoming(DateTime(2026, 12, 31, 23, 59), now: fixedNow), isFalse);
      expect(isUpcoming(DateTime(2026, 12, 30), now: fixedNow), isFalse);
      expect(isUpcoming(null, now: fixedNow), isFalse);
    });

    test('formatDueLabel returns expected labels', () {
      expect(formatDueLabel(null, now: fixedNow), 'No due date');
      expect(formatDueLabel(DateTime(2026, 12, 31), now: fixedNow), 'Due today');
      expect(formatDueLabel(DateTime(2027, 1, 1), now: fixedNow), 'Due tomorrow');
      expect(formatDueLabel(DateTime(2027, 1, 5), now: fixedNow), 'Due in 5 days');
      expect(
        formatDueLabel(DateTime(2026, 12, 30), now: fixedNow),
        'Overdue by 1 day',
      );
      expect(
        formatDueLabel(DateTime(2026, 12, 28), now: fixedNow),
        'Overdue by 3 days',
      );
    });
  });

  group('entry grouping with mocked data', () {
    test('groups into dueToday, upcoming, and completed sorted by date', () {
      final mocked = <CivicEntry>[
        CivicEntry(
          id: 'u2',
          title: 'Upcoming Later',
          description: '',
          category: 'Elections',
          location: '',
          createdAt: fixedNow,
          followUpDate: DateTime(2027, 1, 10),
          status: CivicStatus.open,
        ),
        CivicEntry(
          id: 'u1',
          title: 'Upcoming Sooner',
          description: '',
          category: 'Transparency',
          location: '',
          createdAt: fixedNow,
          followUpDate: DateTime(2027, 1, 3),
          status: CivicStatus.inProgress,
        ),
        CivicEntry(
          id: 'd1',
          title: 'Due Today Item',
          description: '',
          category: 'Community Dialogue',
          location: '',
          createdAt: fixedNow,
          followUpDate: DateTime(2026, 12, 31, 9, 0),
          status: CivicStatus.open,
        ),
        CivicEntry(
          id: 'c1',
          title: 'Resolved Item',
          description: '',
          category: 'Local Governance',
          location: '',
          createdAt: fixedNow,
          followUpDate: DateTime(2026, 12, 25),
          status: CivicStatus.resolved,
        ),
        CivicEntry(
          id: 'c2',
          title: 'Closed Item',
          description: '',
          category: 'Civic Action',
          location: '',
          createdAt: fixedNow,
          followUpDate: DateTime(2026, 12, 20),
          status: CivicStatus.closed,
        ),
      ];

      final upcoming = <CivicEntry>[];
      final dueToday = <CivicEntry>[];
      final completed = <CivicEntry>[];

      for (final entry in mocked) {
        final isDone = entry.status == CivicStatus.resolved ||
            entry.status == CivicStatus.closed;
        if (isDone) {
          completed.add(entry);
        } else if (isUpcoming(entry.followUpDate, now: fixedNow)) {
          upcoming.add(entry);
        } else {
          dueToday.add(entry);
        }
      }

      upcoming.sort((a, b) => a.followUpDate!.compareTo(b.followUpDate!));
      completed.sort((a, b) => a.followUpDate!.compareTo(b.followUpDate!));

      expect(dueToday.map((e) => e.id).toList(), ['d1']);
      expect(upcoming.map((e) => e.id).toList(), ['u1', 'u2']);
      expect(completed.map((e) => e.id).toList(), ['c2', 'c1']);
    });
  });
}
