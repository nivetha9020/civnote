/// Civic navy and teal Material 3 theme definitions for Civnote.
import 'package:material_ui/material_ui.dart';

abstract final class AppTheme {
  // Core civic navy & teal palette
  static const navy = Color(0xFF0F2942);
  static const navyLight = Color(0xFF1D4468);
  static const teal = Color(0xFF177B86);
  static const tealLight = Color(0xFF2AA1AD);

  // Status colors
  static const success = Color(0xFF1E7E5C);
  static const warning = Color(0xFFC97A10);
  static const error = Color(0xFFB83232);
  static const info = Color(0xFF1D6FA5);

  static const _cardTheme = CardThemeData(
    elevation: 0,
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.all(Radius.circular(20)),
    ),
  );

  static ThemeData get light {
    final scheme = ColorScheme.fromSeed(
      seedColor: teal,
      brightness: Brightness.light,
      primary: navy,
      secondary: teal,
      error: error,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: const Color(0xFFF3F6F8),
      cardTheme: _cardTheme,
      appBarTheme: const AppBarTheme(
        backgroundColor: navy,
        foregroundColor: Colors.white,
        elevation: 0,
      ),
      navigationBarTheme: NavigationBarThemeData(
        indicatorColor: teal.withValues(alpha: 0.16),
      ),
    );
  }

  static ThemeData get dark {
    final scheme = ColorScheme.fromSeed(
      seedColor: teal,
      brightness: Brightness.dark,
      primary: tealLight,
      secondary: navyLight,
      error: const Color(0xFFE57373),
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: const Color(0xFF0C151D),
      cardTheme: _cardTheme,
      appBarTheme: const AppBarTheme(
        backgroundColor: Color(0xFF0A1926),
        foregroundColor: Colors.white,
        elevation: 0,
      ),
      navigationBarTheme: NavigationBarThemeData(
        indicatorColor: tealLight.withValues(alpha: 0.24),
      ),
    );
  }
}
