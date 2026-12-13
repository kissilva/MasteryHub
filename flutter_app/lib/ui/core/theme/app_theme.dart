import 'package:material_ui/material_ui.dart';

abstract final class AppColors {
  static const Color bg = Color(0xFF09090B);
  static const Color surface = Color(0xFF111115);
  static const Color surfaceElevated = Color(0xFF1C1C24);
  static const Color navIndicator = Color(0xFF2B3445);
  static const Color border = Color(0xFF27272A);
  // ≥ 3.9:1 non-text contrast against bg (#09090B) and surface (#111115) for WCAG 1.4.11
  static const Color borderInteractive = Color(0xFF71717A);
  static const Color textPrimary = Color(0xFFFAFAFA);
  static const Color textSecondary = Color(0xFFD4D4D8);
  static const Color textMuted = Color(0xFFA1A1AA);

  static const Color emerald = Color(0xFF34D399);
  static const Color sky = Color(0xFF38BDF8);
  static const Color amber = Color(0xFFFBBF24);
  static const Color violet = Color(0xFFA78BFA);
  static const Color rose = Color(0xFFFB7185);

  static Color accentFromName(String name) {
    return switch (name) {
      'emerald' => emerald,
      'sky' => sky,
      'amber' => amber,
      'rose' => rose,
      _ => violet,
    };
  }
}

ThemeData buildMasteryHubTheme() {
  const colorScheme = ColorScheme.dark(
    primary: Color(0xFFFAFAFA),
    onPrimary: Color(0xFF09090B),
    secondary: AppColors.sky,
    onSecondary: Color(0xFF09090B),
    surface: AppColors.surface,
    onSurface: AppColors.textPrimary,
    surfaceContainerHighest: AppColors.surfaceElevated,
    outline: AppColors.borderInteractive,
    outlineVariant: AppColors.border,
    error: AppColors.rose,
    onError: Color(0xFF09090B),
  );

  return ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    colorScheme: colorScheme,
    scaffoldBackgroundColor: AppColors.bg,
    dividerColor: AppColors.border,
    materialTapTargetSize: MaterialTapTargetSize.padded,
    appBarTheme: const AppBarTheme(
      backgroundColor: AppColors.bg,
      foregroundColor: AppColors.textPrimary,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      scrolledUnderElevation: 0,
    ),
    cardTheme: CardThemeData(
      color: AppColors.surface,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: const BorderSide(color: AppColors.border),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: AppColors.bg,
      labelStyle: const TextStyle(color: AppColors.textSecondary),
      hintStyle: const TextStyle(color: AppColors.textMuted),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(color: AppColors.borderInteractive),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(color: AppColors.borderInteractive),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(color: AppColors.sky, width: 2),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(color: AppColors.rose, width: 1.5),
      ),
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AppColors.surface,
      indicatorColor: AppColors.navIndicator,
      labelTextStyle: WidgetStateProperty.resolveWith((states) {
        final selected = states.contains(WidgetState.selected);
        return TextStyle(
          fontSize: 12,
          fontWeight: selected ? FontWeight.w600 : FontWeight.w500,
          color: selected ? AppColors.textPrimary : AppColors.textSecondary,
        );
      }),
    ),
    navigationRailTheme: const NavigationRailThemeData(
      backgroundColor: AppColors.surface,
      indicatorColor: AppColors.navIndicator,
      selectedIconTheme: IconThemeData(color: AppColors.textPrimary),
      unselectedIconTheme: IconThemeData(color: AppColors.textSecondary),
      selectedLabelTextStyle: TextStyle(
        color: AppColors.textPrimary,
        fontWeight: FontWeight.w600,
        fontSize: 13,
      ),
      unselectedLabelTextStyle: TextStyle(
        color: AppColors.textSecondary,
        fontSize: 13,
      ),
    ),
  );
}
