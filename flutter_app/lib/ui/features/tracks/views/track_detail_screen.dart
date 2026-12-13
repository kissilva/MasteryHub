import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class TrackDetailScreen extends StatelessWidget {
  const TrackDetailScreen({
    super.key,
    required this.trackId,
    required this.viewModel,
  });

  final String trackId;
  final HubViewModel viewModel;

  Future<void> _openUrl(String rawUrl) async {
    final uri = Uri.tryParse(rawUrl);
    if (uri != null) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        final seed = viewModel.seed;
        final progress = viewModel.progress;
        if (seed == null || progress == null) return const SizedBox.shrink();

        final track = seed.tracks.where((t) => t.id == trackId).firstOrNull;
        if (track == null) {
          return Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('Ruta no encontrada.'),
                const SizedBox(height: 12),
                FilledButton(
                  onPressed: () => context.go('/tracks'),
                  child: const Text('Volver a Rutas'),
                ),
              ],
            ),
          );
        }

        final accent = AppColors.accentFromName(track.accentColor);
        final masteredSet =
            (progress.masteredModulesByTrack[track.id] ?? const []).toSet();
        final linkedNotes =
            progress.cornellNotes.where((n) => n.linkId == track.id).toList();

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1080),
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Wrap(
                  spacing: 12,
                  runSpacing: 12,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    OutlinedButton.icon(
                      onPressed: () => context.go('/tracks'),
                      icon: const Icon(Icons.arrow_back, size: 16),
                      label: const Text('Todas las rutas'),
                    ),
                    FilledButton.icon(
                      onPressed: () {
                        final params = Uri(
                          path: '/cornell',
                          queryParameters: {
                            'draftTitle': 'Notas · ${track.title}',
                            'linkType': 'track',
                            'linkId': track.id,
                            'linkLabel': track.title,
                          },
                        );
                        context.go(params.toString());
                      },
                      icon: const Icon(Icons.book_outlined, size: 16),
                      label: Text(
                        'Nueva Nota Cornell (${linkedNotes.length})',
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(18),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Semantics(
                          header: true,
                          child: Text(
                            track.title,
                            style: const TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          track.subtitle,
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.textMuted,
                          ),
                        ),
                        const SizedBox(height: 12),
                        Text(
                          '${masteredSet.length} de ${track.totalModules} módulos dominados',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: accent,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 18),
                for (final level in track.levels) ...[
                  Padding(
                    padding: const EdgeInsets.only(bottom: 10, top: 6),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: accent.withValues(alpha: 0.14),
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(
                              color: accent.withValues(alpha: 0.35),
                            ),
                          ),
                          child: Text(
                            level.code,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w700,
                              color: accent,
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Semantics(
                            header: true,
                            child: Text(
                              level.title,
                              style: const TextStyle(
                                fontSize: 15,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  for (final mod in level.modules)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Card(
                        child: ExpansionTile(
                          shape: const Border(),
                          leading: Checkbox(
                            value: masteredSet.contains(mod.id),
                            semanticLabel:
                                'Marcar módulo ${mod.title} como dominado',
                            onChanged: (_) => viewModel.toggleModuleMastered(
                              track.id,
                              mod.id,
                            ),
                          ),
                          title: Text(
                            mod.title,
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                              decoration: masteredSet.contains(mod.id)
                                  ? TextDecoration.lineThrough
                                  : null,
                            ),
                          ),
                          subtitle: mod.subtitle.isNotEmpty
                              ? Text(
                                  mod.subtitle,
                                  style: const TextStyle(
                                    fontSize: 12,
                                    color: AppColors.textMuted,
                                  ),
                                )
                              : null,
                          childrenPadding:
                              const EdgeInsets.fromLTRB(16, 0, 16, 16),
                          children: [
                            if (mod.objectives.isNotEmpty) ...[
                              const Align(
                                alignment: Alignment.centerLeft,
                                child: Text(
                                  'Objetivos de dominio',
                                  style: TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w700,
                                    color: AppColors.textSecondary,
                                  ),
                                ),
                              ),
                              const SizedBox(height: 6),
                              for (final obj in mod.objectives)
                                Padding(
                                  padding: const EdgeInsets.only(bottom: 4),
                                  child: Row(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      const Text('• '),
                                      Expanded(
                                        child: Text(
                                          obj,
                                          style: const TextStyle(
                                            fontSize: 13,
                                            color: AppColors.textSecondary,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                            ],
                            if (mod.theoryMarkdown.isNotEmpty) ...[
                              const SizedBox(height: 12),
                              Container(
                                width: double.infinity,
                                padding: const EdgeInsets.all(12),
                                decoration: BoxDecoration(
                                  color: AppColors.bg,
                                  borderRadius: BorderRadius.circular(12),
                                  border: Border.all(color: AppColors.border),
                                ),
                                child: SelectableText(
                                  mod.theoryMarkdown,
                                  style: const TextStyle(
                                    fontSize: 13,
                                    height: 1.5,
                                    color: AppColors.textSecondary,
                                  ),
                                ),
                              ),
                            ],
                            if (mod.officialResources.isNotEmpty) ...[
                              const SizedBox(height: 12),
                              Wrap(
                                spacing: 8,
                                runSpacing: 8,
                                children: mod.officialResources
                                    .map(
                                      (res) => OutlinedButton.icon(
                                        onPressed: () => _openUrl(res.url),
                                        icon: const Icon(
                                          Icons.open_in_new,
                                          size: 14,
                                        ),
                                        label: Text(res.title),
                                      ),
                                    )
                                    .toList(),
                              ),
                            ],
                          ],
                        ),
                      ),
                    ),
                ],
              ],
            ),
          ),
        );
      },
    );
  }
}
