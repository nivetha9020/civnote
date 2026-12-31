import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../theme/app_theme.dart';
import '../utils/download_helper.dart';
import '../widgets/app_button.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({
    super.key,
    required this.onExploreGuides,
    required this.onOpenSavedCollection,
  });

  final VoidCallback onExploreGuides;
  final VoidCallback onOpenSavedCollection;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 32),
          child: Column(
            children: [
              const Spacer(),
              Container(
                width: 88,
                height: 88,
                decoration: BoxDecoration(
                  color: AppTheme.teal.withValues(alpha: 0.14),
                  borderRadius: const BorderRadius.all(Radius.circular(24)),
                  border: Border.all(
                    color: AppTheme.teal.withValues(alpha: 0.35),
                  ),
                ),
                child: const Icon(
                  Icons.account_balance_outlined,
                  size: 44,
                  color: AppTheme.navy,
                ),
              ),
              const SizedBox(height: 24),
              Text(
                'civnote',
                style: textTheme.headlineLarge?.copyWith(
                  fontWeight: FontWeight.bold,
                  color: AppTheme.navy,
                ),
              ),
              const SizedBox(height: 10),
              Text(
                'Explore civics. Build your participation journal.',
                textAlign: TextAlign.center,
                style: textTheme.bodyLarge?.copyWith(
                  color: Theme.of(context).colorScheme.onSurfaceVariant,
                ),
              ),
              const Spacer(),
              AppButton(
                label: 'Explore Guides',
                icon: Icons.menu_book_outlined,
                onPressed: onExploreGuides,
              ),
              const SizedBox(height: 12),
              AppButton(
                label: 'My Saved Collection',
                icon: Icons.bookmarks_outlined,
                isSecondary: true,
                onPressed: onOpenSavedCollection,
              ),
              if (kIsWeb) ...[
                const SizedBox(height: 12),
                AppButton(
                  label: 'Download Android APK',
                  icon: Icons.download_outlined,
                  isSecondary: true,
                  onPressed: () => triggerFileDownload(
                    '/Civnote-1.0.0.apk',
                    'Civnote-1.0.0.apk',
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
