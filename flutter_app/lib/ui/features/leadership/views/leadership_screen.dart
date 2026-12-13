import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class LeadershipScreen extends StatefulWidget {
  const LeadershipScreen({super.key, required this.viewModel});

  final HubViewModel viewModel;

  @override
  State<LeadershipScreen> createState() => _LeadershipScreenState();
}

class _LeadershipScreenState extends State<LeadershipScreen> {
  int _selectedIndex = 0;
  String? _reflectionError;
  final TextEditingController _appliedCtrl = TextEditingController();
  final TextEditingController _strengthenCtrl = TextEditingController();

  @override
  void dispose() {
    _appliedCtrl.dispose();
    _strengthenCtrl.dispose();
    super.dispose();
  }

  Future<void> _openUrl(String rawUrl) async {
    final uri = Uri.tryParse(rawUrl);
    if (uri != null) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: widget.viewModel,
      builder: (context, _) {
        final seed = widget.viewModel.seed;
        final progress = widget.viewModel.progress;
        if (seed == null || progress == null) return const SizedBox.shrink();

        final competencies = seed.leadershipCompetencies;
        final active =
            competencies[_selectedIndex.clamp(0, competencies.length - 1)];
        final accent = AppColors.accentFromName(active.accent);

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1120),
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Semantics(
                          header: true,
                          child: const Text(
                            'Ruta de Competencias Blandas y Liderazgo (5 secciones)',
                            style: TextStyle(
                              fontSize: 17,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          seed.leadershipPurpose,
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.textMuted,
                          ),
                        ),
                        const SizedBox(height: 12),
                        DropdownButtonFormField<String>(
                          isExpanded: true,
                          initialValue: progress.leadershipMonthlyThemeId,
                          decoration: const InputDecoration(
                            labelText: 'Tema del mes activo',
                          ),
                          items: competencies
                              .map(
                                (c) => DropdownMenuItem(
                                  value: c.id,
                                  child: Text('${c.number}. ${c.title}'),
                                ),
                              )
                              .toList(),
                          onChanged: (value) {
                            if (value != null) {
                              widget.viewModel
                                  .setLeadershipMonthlyTheme(value);
                            }
                          },
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 14),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    for (var i = 0; i < competencies.length; i++)
                      ChoiceChip(
                        label: Text(
                          '${competencies[i].number}. ${competencies[i].title}',
                        ),
                        selected: _selectedIndex == i,
                        onSelected: (_) => setState(() => _selectedIndex = i),
                      ),
                  ],
                ),
                const SizedBox(height: 14),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Semantics(
                                header: true,
                                child: Text(
                                  '${active.number}. ${active.title}',
                                  style: TextStyle(
                                    fontSize: 17,
                                    fontWeight: FontWeight.w700,
                                    color: accent,
                                  ),
                                ),
                              ),
                            ),
                            OutlinedButton.icon(
                              onPressed: () {
                                final uri = Uri(
                                  path: '/cornell',
                                  queryParameters: {
                                    'draftTitle': 'Liderazgo · ${active.title}',
                                    'linkType': 'leadership',
                                    'linkId': active.id,
                                    'linkLabel': active.title,
                                  },
                                );
                                context.go(uri.toString());
                              },
                              icon: const Icon(Icons.book_outlined, size: 16),
                              label: const Text('Nota Cornell'),
                            ),
                          ],
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Objetivo: ${active.objective}',
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.textSecondary,
                          ),
                        ),
                        const SizedBox(height: 14),
                        Semantics(
                          header: true,
                          child: const Text(
                            'Libros recomendados',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        for (final book in active.books)
                          CheckboxListTile(
                            contentPadding: EdgeInsets.zero,
                            controlAffinity: ListTileControlAffinity.leading,
                            value: progress.leadershipCheckedItems[book.id] ??
                                false,
                            onChanged: (_) =>
                                widget.viewModel.toggleLeadershipItem(book.id),
                            title: Text(
                              book.authorOrDetail != null
                                  ? '${book.label} — ${book.authorOrDetail}'
                                  : book.label,
                              style: const TextStyle(fontSize: 13),
                            ),
                          ),
                        const SizedBox(height: 10),
                        Semantics(
                          header: true,
                          child: const Text(
                            'Charlas TED y Videos',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        for (final talk in active.tedTalks)
                          ListTile(
                            contentPadding: EdgeInsets.zero,
                            onTap: () => widget.viewModel
                                .toggleLeadershipItem(talk.id),
                            leading: Checkbox(
                              value:
                                  progress.leadershipCheckedItems[talk.id] ??
                                      false,
                              semanticLabel: 'Marcar charla ${talk.label}',
                              onChanged: (_) => widget.viewModel
                                  .toggleLeadershipItem(talk.id),
                            ),
                            title: Text(
                              talk.label,
                              style: const TextStyle(fontSize: 13),
                            ),
                            trailing: talk.url != null
                                ? IconButton(
                                    tooltip: 'Abrir charla ${talk.label}',
                                    onPressed: () => _openUrl(talk.url!),
                                    icon: const Icon(
                                      Icons.open_in_new,
                                      size: 18,
                                      color: AppColors.sky,
                                    ),
                                  )
                                : null,
                          ),
                        const SizedBox(height: 10),
                        Semantics(
                          header: true,
                          child: const Text(
                            'Películas',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        for (final movie in active.movies)
                          CheckboxListTile(
                            contentPadding: EdgeInsets.zero,
                            controlAffinity: ListTileControlAffinity.leading,
                            value: progress.leadershipCheckedItems[movie.id] ??
                                false,
                            onChanged: (_) =>
                                widget.viewModel.toggleLeadershipItem(movie.id),
                            title: Text(
                              movie.label,
                              style: const TextStyle(fontSize: 13),
                            ),
                          ),
                        const SizedBox(height: 10),
                        Semantics(
                          header: true,
                          child: const Text(
                            'Microacciones prácticas',
                            style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        for (final act in active.microActions)
                          CheckboxListTile(
                            contentPadding: EdgeInsets.zero,
                            controlAffinity: ListTileControlAffinity.leading,
                            value: progress.leadershipCheckedItems[act.id] ??
                                false,
                            onChanged: (_) =>
                                widget.viewModel.toggleLeadershipItem(act.id),
                            title: Text(
                              act.label,
                              style: const TextStyle(fontSize: 13),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Semantics(
                          header: true,
                          child: const Text(
                            'Reflexión Dominical',
                            style: TextStyle(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        const SizedBox(height: 10),
                        TextField(
                          controller: _appliedCtrl,
                          maxLines: 2,
                          onChanged: (_) {
                            if (_reflectionError != null) {
                              setState(() => _reflectionError = null);
                            }
                          },
                          decoration: InputDecoration(
                            labelText: '¿Qué competencia apliqué esta semana?',
                            errorText: _reflectionError,
                          ),
                        ),
                        const SizedBox(height: 10),
                        TextField(
                          controller: _strengthenCtrl,
                          maxLines: 2,
                          onChanged: (_) {
                            if (_reflectionError != null) {
                              setState(() => _reflectionError = null);
                            }
                          },
                          decoration: const InputDecoration(
                            labelText: '¿Cuál quiero fortalecer?',
                          ),
                        ),
                        const SizedBox(height: 12),
                        Align(
                          alignment: Alignment.centerRight,
                          child: FilledButton.icon(
                            onPressed: () async {
                              if (_appliedCtrl.text.trim().isEmpty &&
                                  _strengthenCtrl.text.trim().isEmpty) {
                                setState(
                                  () => _reflectionError =
                                      'Escribe al menos una reflexión antes de guardar.',
                                );
                                return;
                              }
                              setState(() => _reflectionError = null);
                              await widget.viewModel.addLeadershipReflection(
                                competencyId: active.id,
                                applied: _appliedCtrl.text,
                                toStrengthen: _strengthenCtrl.text,
                              );
                              _appliedCtrl.clear();
                              _strengthenCtrl.clear();
                              if (context.mounted) {
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(
                                    content: Text('Reflexión dominical guardada'),
                                    duration: Duration(seconds: 1),
                                  ),
                                );
                              }
                            },
                            icon: const Icon(Icons.add, size: 16),
                            label: const Text('Guardar reflexión'),
                          ),
                        ),
                        if (progress.leadershipReflections.isNotEmpty) ...[
                          const Divider(height: 24),
                          for (final ref in progress.leadershipReflections)
                            ListTile(
                              contentPadding: EdgeInsets.zero,
                              title: Text(
                                '${ref.date} · ${ref.applied}',
                                style: const TextStyle(fontSize: 13),
                              ),
                              subtitle: ref.toStrengthen.isNotEmpty
                                  ? Text(
                                      'Fortalecer: ${ref.toStrengthen}',
                                      style: const TextStyle(
                                        fontSize: 12,
                                        color: AppColors.textMuted,
                                      ),
                                    )
                                  : null,
                              trailing: IconButton(
                                tooltip: 'Eliminar reflexión del ${ref.date}',
                                onPressed: () => widget.viewModel
                                    .deleteLeadershipReflection(ref.id),
                                icon: const Icon(
                                  Icons.delete_outline,
                                  size: 18,
                                  color: AppColors.rose,
                                ),
                              ),
                            ),
                        ],
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
