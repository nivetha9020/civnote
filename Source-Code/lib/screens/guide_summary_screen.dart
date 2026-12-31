import 'package:material_ui/material_ui.dart';

import '../core/civic_guides.dart';
import '../models/civic_guide.dart';
import '../theme/app_theme.dart';

class GuideSummaryScreen extends StatefulWidget {
  const GuideSummaryScreen({
    super.key,
    this.guides = kCivicGuides,
  });

  final List<CivicGuide> guides;

  @override
  State<GuideSummaryScreen> createState() => _GuideSummaryScreenState();
}

class _GuideSummaryScreenState extends State<GuideSummaryScreen> {
  final Map<String, Set<int>> _completedSteps = {};

  bool _isChecked(String guideId, int stepIndex) {
    return _completedSteps[guideId]?.contains(stepIndex) ?? false;
  }

  void _toggleStep(String guideId, int stepIndex, bool value) {
    setState(() {
      final set = _completedSteps.putIfAbsent(guideId, () => <int>{});
      if (value) {
        set.add(stepIndex);
      } else {
        set.remove(stepIndex);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Quick Reference')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: widget.guides.length,
        itemBuilder: (context, index) {
          final guide = widget.guides[index];
          final doneCount = _completedSteps[guide.id]?.length ?? 0;
          final totalSteps = guide.steps.length;

          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: ExpansionTile(
              shape: const Border(),
              collapsedShape: const Border(),
              title: Text(
                guide.title,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
              subtitle: Text(
                '${guide.category} · $doneCount/$totalSteps steps done',
                style: Theme.of(context).textTheme.bodySmall,
              ),
              childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
              expandedCrossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  guide.summary,
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                if (guide.requirements.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  const Text(
                    'Key Requirements',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: AppTheme.navy,
                    ),
                  ),
                  const SizedBox(height: 6),
                  for (final req in guide.requirements)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 4),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Icon(
                            Icons.check_circle_outline,
                            size: 16,
                            color: AppTheme.teal,
                          ),
                          const SizedBox(width: 8),
                          Expanded(child: Text(req)),
                        ],
                      ),
                    ),
                ],
                if (guide.steps.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  const Text(
                    'Next-Step Checklist',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: AppTheme.navy,
                    ),
                  ),
                  const SizedBox(height: 4),
                  for (var i = 0; i < guide.steps.length; i++)
                    CheckboxListTile(
                      dense: true,
                      contentPadding: EdgeInsets.zero,
                      controlAffinity: ListTileControlAffinity.leading,
                      value: _isChecked(guide.id, i),
                      onChanged: (value) =>
                          _toggleStep(guide.id, i, value ?? false),
                      title: Text(
                        guide.steps[i],
                        style: TextStyle(
                          decoration: _isChecked(guide.id, i)
                              ? TextDecoration.lineThrough
                              : null,
                        ),
                      ),
                    ),
                ],
                if (guide.references.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  const Text(
                    'References',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: AppTheme.navy,
                    ),
                  ),
                  const SizedBox(height: 4),
                  for (final ref in guide.references)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 4),
                      child: Text(
                        '• $ref',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ),
                ],
              ],
            ),
          );
        },
      ),
    );
  }
}
