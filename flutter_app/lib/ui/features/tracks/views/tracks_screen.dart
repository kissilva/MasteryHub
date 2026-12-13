import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class TracksScreen extends StatelessWidget {
  const TracksScreen({super.key, required this.viewModel});

  final HubViewModel viewModel;

  IconData _iconForTrack(String name) {
    return switch (name) {
      'languages' => Icons.translate,
      'shield-check' => Icons.verified_user_outlined,
      'cpu' => Icons.memory,
      'layers' => Icons.layers_outlined,
      _ => Icons.auto_awesome_outlined,
    };
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        final seed = viewModel.seed;
        final progress = viewModel.progress;
        if (seed == null || progress == null) {
          return const SizedBox.shrink();
        }

        final tracks = seed.tracks;
        final textScale = MediaQuery.textScalerOf(context).scale(1.0);

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1120),
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Semantics(
                  header: true,
                  child: const Text(
                    'Rutas de Dominio Aisladas',
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w700,
                      color: AppColors.textPrimary,
                    ),
                  ),
                ),
                const SizedBox(height: 6),
                const Text(
                  'Selecciona una ruta para explorar sus niveles, leer la teoría offline, marcar dominio y vincular notas Cornell.',
                  style: TextStyle(
                    fontSize: 13,
                    color: AppColors.textMuted,
                  ),
                ),
                const SizedBox(height: 20),
                LayoutBuilder(
                  builder: (context, constraints) {
                    final cols = constraints.maxWidth >= 900
                        ? 3
                        : constraints.maxWidth >= 560
                            ? 2
                            : 1;
                    const spacing = 14.0;
                    final cardWidth =
                        (constraints.maxWidth - spacing * (cols - 1)) / cols;

                    return Wrap(
                      spacing: spacing,
                      runSpacing: spacing,
                      children: [
                        for (final track in tracks)
                          SizedBox(
                            width: cardWidth,
                            child: _TrackCard(
                              title: track.title,
                              subtitle: track.subtitle,
                              levelsCount: track.levels.length,
                              masteredCount: progress
                                      .masteredModulesByTrack[track.id]
                                      ?.length ??
                                  0,
                              totalModules: track.totalModules,
                              accent:
                                  AppColors.accentFromName(track.accentColor),
                              icon: _iconForTrack(track.icon),
                              minHeight: 196 * textScale.clamp(1.0, 2.2),
                              onTap: () => context.go('/tracks/${track.id}'),
                            ),
                          ),
                      ],
                    );
                  },
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _TrackCard extends StatelessWidget {
  const _TrackCard({
    required this.title,
    required this.subtitle,
    required this.levelsCount,
    required this.masteredCount,
    required this.totalModules,
    required this.accent,
    required this.icon,
    required this.minHeight,
    required this.onTap,
  });

  final String title;
  final String subtitle;
  final int levelsCount;
  final int masteredCount;
  final int totalModules;
  final Color accent;
  final IconData icon;
  final double minHeight;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final ratio = totalModules > 0 ? masteredCount / totalModules : 0.0;
    final pct = (ratio * 100).round();

    return MergeSemantics(
      child: Semantics(
        button: true,
        label:
            '$title. $subtitle. $masteredCount de $totalModules módulos dominados ($pct por ciento).',
        child: Card(
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: onTap,
            child: ConstrainedBox(
              constraints: BoxConstraints(minHeight: minHeight),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: accent.withValues(alpha: 0.14),
                                borderRadius: BorderRadius.circular(10),
                                border: Border.all(
                                  color: accent.withValues(alpha: 0.4),
                                ),
                              ),
                              child: Icon(icon, color: accent, size: 20),
                            ),
                            const Spacer(),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                                vertical: 4,
                              ),
                              decoration: BoxDecoration(
                                color: AppColors.bg,
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(
                                  color: AppColors.borderInteractive,
                                ),
                              ),
                              child: Text(
                                '$levelsCount niveles',
                                style: const TextStyle(
                                  fontSize: 11,
                                  color: AppColors.textSecondary,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Text(
                          title,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                            color: AppColors.textPrimary,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          subtitle,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 12,
                            color: AppColors.textMuted,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                '$masteredCount/$totalModules dominados',
                                style: const TextStyle(
                                  fontSize: 11,
                                  color: AppColors.textMuted,
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Text(
                              '$pct%',
                              style: TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w700,
                                color: accent,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        ExcludeSemantics(
                          child: ClipRRect(
                            borderRadius: BorderRadius.circular(4),
                            child: LinearProgressIndicator(
                              value: ratio,
                              minHeight: 6,
                              backgroundColor: AppColors.borderInteractive,
                              valueColor: AlwaysStoppedAnimation<Color>(accent),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
