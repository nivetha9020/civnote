import 'package:material_ui/material_ui.dart';

import '../models/civic_guide.dart';
import '../theme/app_theme.dart';
import '../widgets/app_button.dart';

class GuideDetailScreen extends StatelessWidget {
  const GuideDetailScreen({
    super.key,
    required this.guide,
    required this.onSaveToJournal,
    this.isSaved = false,
  });

  final CivicGuide guide;
  final VoidCallback onSaveToJournal;
  final bool isSaved;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(
        title: Text(guide.title),
        actions: [
          IconButton(
            tooltip: isSaved ? 'Saved in journal' : 'Save to journal',
            icon: Icon(isSaved ? Icons.bookmark : Icons.bookmark_border),
            onPressed: onSaveToJournal,
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Align(
            alignment: Alignment.centerLeft,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppTheme.teal.withValues(alpha: 0.14),
                borderRadius: const BorderRadius.all(Radius.circular(20)),
              ),
              child: Text(
                guide.category,
                style: const TextStyle(
                  color: AppTheme.teal,
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ),
          const SizedBox(height: 12),
          Text(
            guide.title,
            style: textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
              color: AppTheme.navy,
            ),
          ),
          const SizedBox(height: 12),
          _SectionCard(
            title: 'Summary',
            icon: Icons.info_outline,
            child: Text(guide.summary, style: textTheme.bodyMedium),
          ),
          if (guide.requirements.isNotEmpty) ...[
            const SizedBox(height: 12),
            _SectionCard(
              title: 'Requirements',
              icon: Icons.checklist_outlined,
              child: _BulletList(items: guide.requirements),
            ),
          ],
          if (guide.steps.isNotEmpty) ...[
            const SizedBox(height: 12),
            _SectionCard(
              title: 'Step-by-Step Guidance',
              icon: Icons.format_list_numbered_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  for (var i = 0; i < guide.steps.length; i++)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          CircleAvatar(
                            radius: 12,
                            backgroundColor:
                                AppTheme.navy.withValues(alpha: 0.1),
                            child: Text(
                              '${i + 1}',
                              style: const TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.bold,
                                color: AppTheme.navy,
                              ),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Text(
                              guide.steps[i],
                              style: textTheme.bodyMedium,
                            ),
                          ),
                        ],
                      ),
                    ),
                ],
              ),
            ),
          ],
          if (guide.examples.isNotEmpty) ...[
            const SizedBox(height: 12),
            _SectionCard(
              title: 'Illustrative Examples',
              icon: Icons.lightbulb_outline,
              child: _BulletList(items: guide.examples),
            ),
          ],
          if (guide.references.isNotEmpty) ...[
            const SizedBox(height: 12),
            _SectionCard(
              title: 'References',
              icon: Icons.link_outlined,
              child: _BulletList(items: guide.references),
            ),
          ],
          if (guide.contact.isNotEmpty) ...[
            const SizedBox(height: 12),
            _SectionCard(
              title: 'Contact Point',
              icon: Icons.support_agent_outlined,
              child: Text(guide.contact, style: textTheme.bodyMedium),
            ),
          ],
          const SizedBox(height: 20),
          AppButton(
            label: isSaved ? 'Saved in Journal' : 'Save to Journal',
            icon: isSaved ? Icons.bookmark : Icons.bookmark_add_outlined,
            isSecondary: isSaved,
            onPressed: onSaveToJournal,
          ),
          const SizedBox(height: 16),
        ],
      ),
    );
  }
}

class _SectionCard extends StatelessWidget {
  const _SectionCard({
    required this.title,
    required this.icon,
    required this.child,
  });

  final String title;
  final IconData icon;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 18, color: AppTheme.teal),
                const SizedBox(width: 8),
                Text(
                  title,
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            child,
          ],
        ),
      ),
    );
  }
}

class _BulletList extends StatelessWidget {
  const _BulletList({required this.items});

  final List<String> items;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        for (final item in items)
          Padding(
            padding: const EdgeInsets.only(bottom: 6),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('•  ', style: TextStyle(fontWeight: FontWeight.bold)),
                Expanded(
                  child: Text(
                    item,
                    style: Theme.of(context).textTheme.bodyMedium,
                  ),
                ),
              ],
            ),
          ),
      ],
    );
  }
}
