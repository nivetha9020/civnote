/// Data model representing a saved civic discovery entry.
enum CivicStatus { open, inProgress, resolved, closed }

class CivicEntry {
  const CivicEntry({
    required this.id,
    required this.title,
    required this.description,
    required this.category,
    required this.location,
    required this.createdAt,
    this.status = CivicStatus.open,
    this.notes = '',
    this.followUpDate,
  });

  final String id;
  final String title;
  final String description;
  final String category;
  final String location;
  final DateTime createdAt;
  final CivicStatus status;
  final String notes;
  final DateTime? followUpDate;

  CivicEntry copyWith({
    String? id,
    String? title,
    String? description,
    String? category,
    String? location,
    DateTime? createdAt,
    CivicStatus? status,
    String? notes,
    DateTime? followUpDate,
  }) {
    return CivicEntry(
      id: id ?? this.id,
      title: title ?? this.title,
      description: description ?? this.description,
      category: category ?? this.category,
      location: location ?? this.location,
      createdAt: createdAt ?? this.createdAt,
      status: status ?? this.status,
      notes: notes ?? this.notes,
      followUpDate: followUpDate ?? this.followUpDate,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'category': category,
      'location': location,
      'createdAt': createdAt.toIso8601String(),
      'status': status.name,
      'notes': notes,
      'followUpDate': followUpDate?.toIso8601String(),
    };
  }

  factory CivicEntry.fromJson(Map<String, dynamic> json) {
    final statusName = json['status'] as String? ?? CivicStatus.open.name;
    final status = CivicStatus.values.firstWhere(
      (value) => value.name == statusName,
      orElse: () => CivicStatus.open,
    );
    final rawFollowUp = json['followUpDate'] as String?;

    return CivicEntry(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      category: json['category'] as String? ?? '',
      location: json['location'] as String? ?? '',
      createdAt: DateTime.tryParse(json['createdAt'] as String? ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0),
      status: status,
      notes: json['notes'] as String? ?? '',
      followUpDate:
          rawFollowUp != null ? DateTime.tryParse(rawFollowUp) : null,
    );
  }
}
