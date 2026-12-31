import 'package:material_ui/material_ui.dart';

import '../models/civic_entry.dart';
import '../theme/app_theme.dart';
import '../utils/date_status_helpers.dart';
import '../utils/validators.dart';
import '../widgets/app_button.dart';
import '../widgets/app_text_input.dart';

class DiscoveryFormScreen extends StatefulWidget {
  const DiscoveryFormScreen({
    super.key,
    this.initialEntry,
    this.categories = const [
      'Elections',
      'Community Dialogue',
      'Policy & Planning',
      'Transparency',
      'Local Governance',
      'Civic Action',
    ],
  });

  final CivicEntry? initialEntry;
  final List<String> categories;

  bool get isEditing => initialEntry != null;

  @override
  State<DiscoveryFormScreen> createState() => _DiscoveryFormScreenState();
}

class _DiscoveryFormScreenState extends State<DiscoveryFormScreen> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _titleController;
  late final TextEditingController _categoryController;
  late final TextEditingController _notesController;

  late CivicStatus _status;
  DateTime? _followUpDate;
  String? _dateError;
  bool _isSubmitting = false;

  @override
  void initState() {
    super.initState();
    final entry = widget.initialEntry;
    final tomorrow = startOfDay(DateTime.now()).add(const Duration(days: 1));
    _titleController = TextEditingController(text: entry?.title ?? '');
    _categoryController = TextEditingController(text: entry?.category ?? '');
    _notesController = TextEditingController(text: entry?.notes ?? '');
    _status = entry?.status ?? CivicStatus.open;
    _followUpDate = entry != null ? entry.followUpDate : tomorrow;
  }

  @override
  void dispose() {
    _titleController.dispose();
    _categoryController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _pickFollowUpDate() async {
    final today = startOfDay(DateTime.now());
    final tomorrow = today.add(const Duration(days: 1));
    final firstDate = widget.isEditing ? DateTime(2000) : tomorrow;
    final candidate = _followUpDate ?? tomorrow;
    final initial = candidate.isBefore(firstDate) ? firstDate : candidate;

    final picked = await showDatePicker(
      context: context,
      initialDate: initial,
      firstDate: firstDate,
      lastDate: today.add(const Duration(days: 365 * 5)),
    );

    if (picked != null) {
      setState(() {
        _followUpDate = picked;
        _dateError = widget.isEditing
            ? null
            : CivicValidators.validateFutureFollowUp(picked);
      });
    }
  }

  void _save() {
    if (_isSubmitting) return;
    final formValid = _formKey.currentState?.validate() ?? false;
    final dateError = widget.isEditing && _followUpDate == widget.initialEntry?.followUpDate
        ? null
        : CivicValidators.validateFutureFollowUp(_followUpDate);

    setState(() => _dateError = dateError);

    if (!formValid || dateError != null) return;

    setState(() => _isSubmitting = true);
    final existing = widget.initialEntry;
    final entry = CivicEntry(
      id: existing?.id ?? 'entry-${DateTime.now().millisecondsSinceEpoch}',
      title: _titleController.text.trim(),
      description: existing?.description ?? '',
      category: _categoryController.text.trim(),
      location: existing?.location ?? '',
      createdAt: existing?.createdAt ?? DateTime.now(),
      followUpDate: _followUpDate,
      status: _status,
      notes: _notesController.text.trim(),
    );

    Navigator.of(context).pop(entry);
  }

  @override
  Widget build(BuildContext context) {
    final title = widget.isEditing ? 'Edit Discovery' : 'Add Discovery';

    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            AppTextInput(
              label: 'Title',
              hint: 'e.g., Ward 4 Voter Roll Update',
              controller: _titleController,
              validator: CivicValidators.validateTitle,
            ),
            const SizedBox(height: 16),
            AppTextInput(
              label: 'Category',
              hint: 'e.g., Elections',
              controller: _categoryController,
              validator: CivicValidators.validateCategory,
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 4,
              children: [
                for (final category in widget.categories)
                  ActionChip(
                    label: Text(category),
                    onPressed: () {
                      setState(() => _categoryController.text = category);
                    },
                  ),
              ],
            ),
            const SizedBox(height: 16),
            AppTextInput(
              label: 'Notes',
              hint: 'Add context, reference numbers, or next steps...',
              controller: _notesController,
              maxLines: 4,
              maxLength: CivicValidators.maxNotesLength,
              validator: CivicValidators.validateNotes,
            ),
            const SizedBox(height: 16),
            DropdownButtonFormField<CivicStatus>(
              initialValue: _status,
              decoration: const InputDecoration(
                labelText: 'Status',
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.all(Radius.circular(12)),
                ),
                contentPadding: EdgeInsets.symmetric(
                  horizontal: 14,
                  vertical: 12,
                ),
              ),
              items: [
                for (final status in CivicStatus.values)
                  DropdownMenuItem(
                    value: status,
                    child: Text(statusLabel(status)),
                  ),
              ],
              onChanged: (value) {
                if (value != null) setState(() => _status = value);
              },
            ),
            const SizedBox(height: 16),
            InkWell(
              borderRadius: const BorderRadius.all(Radius.circular(12)),
              onTap: _pickFollowUpDate,
              child: InputDecorator(
                decoration: InputDecoration(
                  labelText: 'Follow-up Date',
                  errorText: _dateError,
                  suffixIcon: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      if (_followUpDate != null)
                        IconButton(
                          icon: const Icon(Icons.clear),
                          onPressed: () => setState(() {
                            _followUpDate = null;
                            _dateError = null;
                          }),
                        ),
                      const Padding(
                        padding: EdgeInsets.only(right: 12),
                        child: Icon(Icons.calendar_today_outlined),
                      ),
                    ],
                  ),
                  border: const OutlineInputBorder(
                    borderRadius: BorderRadius.all(Radius.circular(12)),
                  ),
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 12,
                  ),
                ),
                child: Text(
                  _followUpDate != null
                      ? '${_followUpDate!.year}-${_followUpDate!.month.toString().padLeft(2, '0')}-${_followUpDate!.day.toString().padLeft(2, '0')} (${formatDueLabel(_followUpDate)})'
                      : 'Select a future date (optional)',
                  style: TextStyle(
                    color: _followUpDate != null ? null : AppTheme.navyLight,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 24),
            AppButton(
              label: widget.isEditing ? 'Save Changes' : 'Save Discovery',
              icon: Icons.check,
              isLoading: _isSubmitting,
              onPressed: _save,
            ),
            const SizedBox(height: 10),
            AppButton(
              label: 'Cancel',
              isSecondary: true,
              onPressed: () => Navigator.of(context).pop(),
            ),
          ],
        ),
      ),
    );
  }
}
