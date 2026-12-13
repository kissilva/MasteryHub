import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../../domain/models/user_progress_models.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class LanguagesScreen extends StatefulWidget {
  const LanguagesScreen({super.key, required this.viewModel});

  final HubViewModel viewModel;

  @override
  State<LanguagesScreen> createState() => _LanguagesScreenState();
}

class _LanguagesScreenState extends State<LanguagesScreen> {
  int _selectedGuideIndex = 0;
  bool _onlyFavPodcasts = false;

  late final TextEditingController _goalCtrl;
  late final TextEditingController _achievedCtrl;
  late final TextEditingController _diffCtrl;
  late final TextEditingController _nextCtrl;

  @override
  void initState() {
    super.initState();
    final ref = widget.viewModel.progress?.languageMonthlyReflection;
    _goalCtrl = TextEditingController(text: ref?.goal ?? '');
    _achievedCtrl = TextEditingController(text: ref?.achieved ?? '');
    _diffCtrl = TextEditingController(text: ref?.difficulties ?? '');
    _nextCtrl = TextEditingController(text: ref?.nextFocus ?? '');
  }

  @override
  void dispose() {
    _goalCtrl.dispose();
    _achievedCtrl.dispose();
    _diffCtrl.dispose();
    _nextCtrl.dispose();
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
    return DefaultTabController(
      length: 4,
      child: ListenableBuilder(
        listenable: widget.viewModel,
        builder: (context, _) {
          if (widget.viewModel.seed == null ||
              widget.viewModel.progress == null) {
            return const SizedBox.shrink();
          }
          return Column(
            children: [
              const Material(
                color: AppColors.bg,
                child: TabBar(
                  isScrollable: true,
                  tabAlignment: TabAlignment.start,
                  tabs: [
                    Tab(text: 'Plan y Hábitos'),
                    Tab(text: 'Guías (4)'),
                    Tab(text: 'Podcasts'),
                    Tab(text: 'Autodiálogo'),
                  ],
                ),
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _buildPlanTab(context),
                    _buildGuidesTab(context),
                    _buildPodcastsTab(context),
                    _buildSelfTalkTab(context),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  Widget _buildPlanTab(BuildContext context) {
    final seed = widget.viewModel.seed!;
    final progress = widget.viewModel.progress!;

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 1120),
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            Semantics(
              header: true,
              child: const Text(
                'Horario Semanal Multilingüe',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: seed.multilingualSchedule
                  .map(
                    (slot) => ConstrainedBox(
                      constraints: const BoxConstraints(
                        minWidth: 150,
                        maxWidth: 240,
                      ),
                      child: MergeSemantics(
                        child: Card(
                          child: Padding(
                            padding: const EdgeInsets.all(12),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  slot.day,
                                  style: const TextStyle(
                                    fontSize: 11,
                                    color: AppColors.textMuted,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  '${slot.flag} ${slot.language}',
                                  style: const TextStyle(
                                    fontSize: 13,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  slot.focus,
                                  style: const TextStyle(
                                    fontSize: 12,
                                    color: AppColors.textSecondary,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  slot.duration,
                                  style: const TextStyle(
                                    fontSize: 11,
                                    color: AppColors.sky,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ),
                  )
                  .toList(),
            ),
            const SizedBox(height: 20),
            Semantics(
              header: true,
              child: const Text(
                'Habit Tracker Mensual (4 Semanas)',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 8),
            Card(
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.all(12),
                child: DataTable(
                  columns: [
                    const DataColumn(label: Text('Semana')),
                    for (final slot in seed.multilingualSchedule)
                      DataColumn(label: Text('${slot.day.substring(0, 3)} ${slot.flag}')),
                  ],
                  rows: [
                    for (var wk = 1; wk <= 4; wk++)
                      DataRow(
                        cells: [
                          DataCell(Text('Sem $wk')),
                          for (final slot in seed.multilingualSchedule)
                            DataCell(
                              Checkbox(
                                value: progress.languageHabits[
                                        'w$wk-${slot.dayKey}'] ??
                                    false,
                                semanticLabel:
                                    'Semana $wk ${slot.day} ${slot.language}',
                                onChanged: (_) => widget.viewModel
                                    .toggleLanguageHabit(
                                  'w$wk-${slot.dayKey}',
                                ),
                              ),
                            ),
                        ],
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),
            Semantics(
              header: true,
              child: const Text(
                'Metas de Seguimiento General',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 8),
            Card(
              child: Column(
                children: [
                  for (final ms in seed.multilingualMilestones)
                    CheckboxListTile(
                      controlAffinity: ListTileControlAffinity.leading,
                      value: progress.languageMilestones[ms.id] ?? false,
                      onChanged: (_) =>
                          widget.viewModel.toggleLanguageMilestone(ms.id),
                      title: Text(ms.label, style: const TextStyle(fontSize: 13)),
                    ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Expanded(
                          child: Text(
                            'Dashboard Mensual de Idiomas',
                            style: TextStyle(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        FilledButton.icon(
                          onPressed: () async {
                            await widget.viewModel.saveLanguageReflection(
                              LanguageMonthlyReflection(
                                monthLabel: progress
                                    .languageMonthlyReflection.monthLabel,
                                goal: _goalCtrl.text.trim(),
                                achieved: _achievedCtrl.text.trim(),
                                difficulties: _diffCtrl.text.trim(),
                                nextFocus: _nextCtrl.text.trim(),
                              ),
                            );
                            if (context.mounted) {
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(
                                  content: Text('Dashboard mensual guardado'),
                                  duration: Duration(seconds: 1),
                                ),
                              );
                            }
                          },
                          icon: const Icon(Icons.save_outlined, size: 16),
                          label: const Text('Guardar'),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: _goalCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Meta del mes',
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _achievedCtrl,
                      decoration: const InputDecoration(labelText: 'Logros'),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _diffCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Dificultades',
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _nextCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Próximo foco',
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildGuidesTab(BuildContext context) {
    final guides = widget.viewModel.seed!.languageGuides;
    final progress = widget.viewModel.progress!;
    final active = guides[_selectedGuideIndex.clamp(0, guides.length - 1)];

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 1120),
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (var i = 0; i < guides.length; i++)
                  ChoiceChip(
                    label: Text(
                      '${guides[i].flag} ${guides[i].name} (${guides[i].levelRange})',
                    ),
                    selected: _selectedGuideIndex == i,
                    onSelected: (_) =>
                        setState(() => _selectedGuideIndex = i),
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
                              '${active.flag} ${active.name} (${active.levelRange})',
                              style: const TextStyle(
                                fontSize: 17,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                        ),
                        if (active.linkedTrackId != null)
                          FilledButton(
                            onPressed: () =>
                                context.go('/tracks/${active.linkedTrackId}'),
                            child: const Text('Abrir Track Mastery'),
                          ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      active.goal,
                      style: const TextStyle(
                        fontSize: 13,
                        color: AppColors.textSecondary,
                      ),
                    ),
                    const SizedBox(height: 14),
                    Semantics(
                      header: true,
                      child: const Text(
                        'Accesos rápidos y Gym / Trayecto',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    const SizedBox(height: 6),
                    for (final item in active.quickAccess)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 4),
                        child: Text(
                          '• ${item['title']} (${item['purpose']})',
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: active.websites
                          .map(
                            (site) => OutlinedButton.icon(
                              onPressed: () => _openUrl(site.url),
                              icon: const Icon(Icons.open_in_new, size: 14),
                              label: Text(site.title),
                            ),
                          )
                          .toList(),
                    ),
                    const SizedBox(height: 14),
                    Semantics(
                      header: true,
                      child: const Text(
                        'Checklist semanal',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    for (final item in active.weeklyChecklist)
                      CheckboxListTile(
                        contentPadding: EdgeInsets.zero,
                        controlAffinity: ListTileControlAffinity.leading,
                        value: progress.languageWeeklyChecks[item.id] ?? false,
                        onChanged: (_) => widget.viewModel
                            .toggleLanguageWeeklyCheck(item.id),
                        title: Text(
                          item.label,
                          style: const TextStyle(fontSize: 13),
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildPodcastsTab(BuildContext context) {
    final categories = widget.viewModel.seed!.podcastLibrary;
    final favs = widget.viewModel.progress!.podcastFavorites.toSet();

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 1120),
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            Align(
              alignment: Alignment.centerLeft,
              child: FilterChip(
                label: const Text('Solo favoritos'),
                selected: _onlyFavPodcasts,
                onSelected: (v) => setState(() => _onlyFavPodcasts = v),
              ),
            ),
            const SizedBox(height: 14),
            for (final cat in categories) ...[
              if (!_onlyFavPodcasts ||
                  cat.items.any((i) => favs.contains(i.id))) ...[
                Semantics(
                  header: true,
                  child: Text(
                    cat.title,
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                Text(
                  cat.subtitle,
                  style: const TextStyle(
                    fontSize: 12,
                    color: AppColors.textMuted,
                  ),
                ),
                const SizedBox(height: 8),
                for (final pod in cat.items)
                  if (!_onlyFavPodcasts || favs.contains(pod.id))
                    Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: Card(
                        child: ListTile(
                          title: Text(
                            pod.title,
                            style: const TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          subtitle: Text(
                            '${pod.format} · ${pod.note}',
                            style: const TextStyle(
                              fontSize: 12,
                              color: AppColors.textMuted,
                            ),
                          ),
                          trailing: IconButton(
                            tooltip: favs.contains(pod.id)
                                ? 'Quitar ${pod.title} de favoritos'
                                : 'Marcar ${pod.title} como favorito',
                            onPressed: () =>
                                widget.viewModel.togglePodcastFavorite(pod.id),
                            icon: Icon(
                              favs.contains(pod.id)
                                  ? Icons.star
                                  : Icons.star_border,
                              color: favs.contains(pod.id)
                                  ? AppColors.amber
                                  : AppColors.textMuted,
                            ),
                          ),
                        ),
                      ),
                    ),
                const SizedBox(height: 12),
              ],
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildSelfTalkTab(BuildContext context) {
    final phases = widget.viewModel.seed!.selfTalkPhases;
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 1120),
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            for (final phase in phases)
              Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Semantics(
                          header: true,
                          child: Text(
                            phase.phase,
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Objetivo: ${phase.objective}',
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.rose,
                          ),
                        ),
                        const SizedBox(height: 12),
                        for (final mantra in phase.mantras)
                          Container(
                            width: double.infinity,
                            margin: const EdgeInsets.only(bottom: 8),
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              color: AppColors.bg,
                              borderRadius: BorderRadius.circular(10),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Text(
                              mantra,
                              style: const TextStyle(
                                fontSize: 13,
                                fontStyle: FontStyle.italic,
                                color: AppColors.textPrimary,
                              ),
                            ),
                          ),
                        if (phase.breathingTip != null)
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              color: AppColors.amber.withValues(alpha: 0.12),
                              borderRadius: BorderRadius.circular(10),
                              border: Border.all(
                                color: AppColors.amber.withValues(alpha: 0.4),
                              ),
                            ),
                            child: Text(
                              phase.breathingTip!,
                              style: const TextStyle(
                                fontSize: 12,
                                color: AppColors.amber,
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
