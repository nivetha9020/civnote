/// Data model representing a civic participation guide topic.
class CivicGuide {
  const CivicGuide({
    required this.id,
    required this.title,
    required this.category,
    required this.summary,
    required this.steps,
    this.requirements = const [],
    this.examples = const [],
    this.references = const [],
    this.contact = '',
  });

  final String id;
  final String title;
  final String category;
  final String summary;
  final List<String> requirements;
  final List<String> steps;
  final List<String> examples;
  final List<String> references;
  final String contact;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'category': category,
      'summary': summary,
      'requirements': requirements,
      'steps': steps,
      'examples': examples,
      'references': references,
      'contact': contact,
    };
  }

  factory CivicGuide.fromJson(Map<String, dynamic> json) {
    List<String> readStringList(String key) {
      final raw = json[key];
      return raw is List
          ? raw.map((item) => item.toString()).toList()
          : const <String>[];
    }

    return CivicGuide(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? '',
      category: json['category'] as String? ?? '',
      summary: json['summary'] as String? ?? '',
      requirements: readStringList('requirements'),
      steps: readStringList('steps'),
      examples: readStringList('examples'),
      references: readStringList('references'),
      contact: json['contact'] as String? ?? '',
    );
  }
}
