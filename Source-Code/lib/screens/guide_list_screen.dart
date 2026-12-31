import 'package:material_ui/material_ui.dart';

import '../core/civic_guides.dart';
import '../models/civic_guide.dart';
import '../theme/app_theme.dart';

class GuideListScreen extends StatefulWidget {
  const GuideListScreen({
    super.key,
    this.guides = kCivicGuides,
    this.onSelectGuide,
    this.isSaved,
    this.onToggleSave,
  });

  final List<CivicGuide> guides;
  final ValueChanged<CivicGuide>? onSelectGuide;
  final bool Function(CivicGuide guide)? isSaved;
  final ValueChanged<CivicGuide>? onToggleSave;

  @override
  State<GuideListScreen> createState() => _GuideListScreenState();
}

class _GuideListScreenState extends State<GuideListScreen> {
  final TextEditingController _searchController = TextEditingController();
  String _query = '';
  String? _selectedCategory;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  List<String> get _categories {
    final unique = <String>{for (final g in widget.guides) g.category};
    return unique.toList()..sort();
  }

  List<CivicGuide> get _filteredGuides {
    final q = _query.trim().toLowerCase();
    return widget.guides.where((guide) {
      if (_selectedCategory != null && guide.category != _selectedCategory) {
        return false;
      }
      if (q.isEmpty) return true;
      return guide.title.toLowerCase().contains(q) ||
          guide.category.toLowerCase().contains(q) ||
          guide.summary.toLowerCase().contains(q);
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final guides = _filteredGuides;
    final categories = _categories;

    return Scaffold(
      appBar: AppBar(title: const Text('Civic Guides')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: TextField(
              controller: _searchController,
              onChanged: (value) => setState(() => _query = value),
              decoration: InputDecoration(
                hintText: 'Search guides...',
                prefixIcon: const Icon(Icons.search),
                suffixIcon: _query.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          _searchController.clear();
                          setState(() => _query = '');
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
                    selected: _selectedCategory == null,
                    onSelected: (_) => setState(() => _selectedCategory = null),
                  ),
                ),
                for (final category in categories)
                  Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(
                      label: Text(category),
                      selected: _selectedCategory == category,
                      onSelected: (selected) => setState(
                        () => _selectedCategory = selected ? category : null,
                      ),
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          Expanded(
            child: guides.isEmpty
                ? const Center(
                    child: Text('No guides match your search.'),
                  )
                : ListView.builder(
                    padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                    itemCount: guides.length,
                    itemBuilder: (context, index) {
                      final guide = guides[index];
                      return Card(
                        margin: const EdgeInsets.only(bottom: 12),
                        child: InkWell(
                          borderRadius:
                              const BorderRadius.all(Radius.circular(20)),
                          onTap: () => widget.onSelectGuide?.call(guide),
                          child: Padding(
                            padding: const EdgeInsets.all(16),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                        horizontal: 10,
                                        vertical: 4,
                                      ),
                                      decoration: BoxDecoration(
                                        color: AppTheme.teal
                                            .withValues(alpha: 0.14),
                                        borderRadius: const BorderRadius.all(
                                          Radius.circular(20),
                                        ),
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
                                    const Spacer(),
                                    if (widget.onToggleSave != null)
                                      IconButton(
                                        visualDensity: VisualDensity.compact,
                                        tooltip: (widget.isSaved?.call(guide) ??
                                                false)
                                            ? 'Remove bookmark'
                                            : 'Save guide',
                                        icon: Icon(
                                          (widget.isSaved?.call(guide) ?? false)
                                              ? Icons.bookmark
                                              : Icons.bookmark_border,
                                          color: (widget.isSaved?.call(guide) ??
                                                  false)
                                              ? AppTheme.teal
                                              : AppTheme.navyLight,
                                        ),
                                        onPressed: () =>
                                            widget.onToggleSave?.call(guide),
                                      ),
                                    const Icon(
                                      Icons.chevron_right,
                                      color: AppTheme.navyLight,
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 10),
                                Text(
                                  guide.title,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: Theme.of(context)
                                      .textTheme
                                      .titleMedium
                                      ?.copyWith(fontWeight: FontWeight.bold),
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  guide.summary,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: Theme.of(context).textTheme.bodyMedium,
                                ),
                              ],
                            ),
                          ),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
