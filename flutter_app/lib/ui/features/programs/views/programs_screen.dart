import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class ProgramsScreen extends StatefulWidget {
  const ProgramsScreen({super.key, required this.viewModel});

  final HubViewModel viewModel;

  @override
  State<ProgramsScreen> createState() => _ProgramsScreenState();
}

class _ProgramsScreenState extends State<ProgramsScreen> {
  int _selectedModuleIndex = 0;
  String _selectedCourseCategory = 'Todos';
  String _courseQuery = '';

  Future<void> _openUrl(String url) async {
    final uri = Uri.tryParse(url);
    if (uri != null) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 3,
      child: ListenableBuilder(
        listenable: widget.viewModel,
        builder: (context, _) {
          final seed = widget.viewModel.seed;
          final progress = widget.viewModel.progress;
          if (seed == null || progress == null) return const SizedBox.shrink();

          return Column(
            children: [
              const Material(
                color: AppColors.bg,
                child: TabBar(
                  isScrollable: true,
                  tabAlignment: TabAlignment.start,
                  tabs: [
                    Tab(text: 'Programa Auto (M1–M8)'),
                    Tab(text: 'Formación Profesional'),
                    Tab(text: 'Catálogo de Cursos'),
                  ],
                ),
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _buildAutomationTab(context),
                    _buildCareerTab(context),
                    _buildCoursesTab(context),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  Widget _buildAutomationTab(BuildContext context) {
    final program = widget.viewModel.seed!.automationProgram;
    final progress = widget.viewModel.progress!;
    final completedSet = progress.programCompletedSessions.toSet();
    final totalSessions = program.allSessions.length;
    final activeModule = program.modules[
        _selectedModuleIndex.clamp(0, program.modules.length - 1)];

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
                    Row(
                      children: [
                        Expanded(
                          child: Semantics(
                            header: true,
                            child: Text(
                              program.title,
                              style: const TextStyle(
                                fontSize: 17,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                        ),
                        Chip(
                          label: Text(
                            '${completedSet.length}/$totalSessions sesiones',
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      program.modality,
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppColors.textMuted,
                      ),
                    ),
                    const SizedBox(height: 10),
                    Wrap(
                      spacing: 6,
                      runSpacing: 6,
                      children: program.stack
                          .map((tech) => Chip(label: Text(tech)))
                          .toList(),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  for (var i = 0; i < program.modules.length; i++) ...[
                    Tooltip(
                      message:
                          '${program.modules[i].code}: ${program.modules[i].title}',
                      child: ChoiceChip(
                        label: Text('M${program.modules[i].number}'),
                        selected: _selectedModuleIndex == i,
                        onSelected: (_) =>
                            setState(() => _selectedModuleIndex = i),
                      ),
                    ),
                    const SizedBox(width: 8),
                  ],
                ],
              ),
            ),
            const SizedBox(height: 14),
            Semantics(
              header: true,
              child: Text(
                '${activeModule.code} — ${activeModule.title}',
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            const SizedBox(height: 4),
            Text(
              '${activeModule.subtitle} · Nivel ${activeModule.certificationTier}',
              style: const TextStyle(fontSize: 12, color: AppColors.textMuted),
            ),
            const SizedBox(height: 12),
            for (final sess in activeModule.sessions)
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Checkbox(
                              value: completedSet.contains(sess.id),
                              semanticLabel:
                                  'Completar sesión ${sess.code} ${sess.title}',
                              onChanged: (_) => widget.viewModel
                                  .toggleProgramSession(sess.id),
                            ),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    'Sesión ${sess.code} · ${sess.audience}',
                                    style: const TextStyle(
                                      fontSize: 11,
                                      color: AppColors.sky,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  Text(
                                    sess.title,
                                    style: TextStyle(
                                      fontSize: 15,
                                      fontWeight: FontWeight.w700,
                                      decoration:
                                          completedSet.contains(sess.id)
                                              ? TextDecoration.lineThrough
                                              : null,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            IconButton(
                              tooltip: 'Crear nota Cornell de esta sesión',
                              onPressed: () {
                                final uri = Uri(
                                  path: '/cornell',
                                  queryParameters: {
                                    'draftTitle':
                                        'Sesión ${sess.code} — ${sess.title}',
                                    'linkType': 'program',
                                    'linkId': program.id,
                                    'linkLabel':
                                        '${activeModule.code} · ${sess.code}',
                                  },
                                );
                                context.go(uri.toString());
                              },
                              icon: const Icon(Icons.book_outlined),
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        for (final topic in sess.topics)
                          Padding(
                            padding: const EdgeInsets.only(left: 12, bottom: 2),
                            child: Text(
                              '• $topic',
                              style: const TextStyle(
                                fontSize: 13,
                                color: AppColors.textSecondary,
                              ),
                            ),
                          ),
                        if (sess.practicalExercise.isNotEmpty) ...[
                          const SizedBox(height: 8),
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: AppColors.bg,
                              borderRadius: BorderRadius.circular(10),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Text(
                              'Ejercicio: ${sess.practicalExercise}',
                              style: const TextStyle(
                                fontSize: 12,
                                color: AppColors.textSecondary,
                              ),
                            ),
                          ),
                        ],
                        if (sess.prepChecklist.isNotEmpty) ...[
                          const SizedBox(height: 10),
                          Semantics(
                            header: true,
                            child: const Text(
                              'Debo tener preparado',
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: AppColors.textMuted,
                              ),
                            ),
                          ),
                          for (final item in sess.prepChecklist)
                            CheckboxListTile(
                              contentPadding: EdgeInsets.zero,
                              controlAffinity: ListTileControlAffinity.leading,
                              value:
                                  progress.programCheckedItems[item.id] ??
                                      false,
                              onChanged: (_) => widget.viewModel
                                  .toggleProgramCheck(item.id),
                              title: Text(
                                item.label,
                                style: const TextStyle(fontSize: 13),
                              ),
                            ),
                        ],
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

  Widget _buildCareerTab(BuildContext context) {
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
                'Los 5 Pilares y Priorización',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 10),
            for (final pillar in seed.careerPillars)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${pillar.order}. ${pillar.title}',
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        const SizedBox(height: 6),
                        for (final b in pillar.bullets)
                          Padding(
                            padding: const EdgeInsets.only(bottom: 3),
                            child: Text(
                              '• $b',
                              style: const TextStyle(
                                fontSize: 13,
                                color: AppColors.textSecondary,
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
            const SizedBox(height: 16),
            Semantics(
              header: true,
              child: const Text(
                'Plan Express Semana 1',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 8),
            for (final day in seed.expressWeekSprint)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Card(
                  child: ExpansionTile(
                    shape: const Border(),
                    title: Text(
                      '${day.day} · ${day.title}',
                      style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    children: [
                      for (final t in day.tasks)
                        CheckboxListTile(
                          controlAffinity: ListTileControlAffinity.leading,
                          value:
                              progress.expressSprintChecked[t.id] ?? false,
                          onChanged: (_) => widget.viewModel
                              .toggleExpressSprintCheck(t.id),
                          title: Text(
                            t.label,
                            style: const TextStyle(fontSize: 13),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            const SizedBox(height: 16),
            Semantics(
              header: true,
              child: Text(
                'Proyectos Demo QA & AI (${seed.demoProjects.length})',
                style: const TextStyle(
                  fontSize: 17,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            const SizedBox(height: 8),
            for (final demo in seed.demoProjects)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Card(
                  child: ListTile(
                    title: Text(
                      demo.title,
                      style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    subtitle: Text(
                      demo.description,
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppColors.textMuted,
                      ),
                    ),
                    trailing: Semantics(
                      label: 'Estado de ${demo.title}',
                      child: DropdownButton<String>(
                        value: progress.demoProjectStatus[demo.id] ?? 'todo',
                        underline: const SizedBox.shrink(),
                        items: const [
                          DropdownMenuItem(
                            value: 'todo',
                            child: Text('Por hacer'),
                          ),
                          DropdownMenuItem(
                            value: 'in_progress',
                            child: Text('En curso'),
                          ),
                          DropdownMenuItem(value: 'done', child: Text('Hecho')),
                        ],
                        onChanged: (value) {
                          if (value != null) {
                            widget.viewModel
                                .setDemoProjectStatus(demo.id, value);
                          }
                        },
                      ),
                    ),
                  ),
                ),
              ),
            const SizedBox(height: 16),
            Semantics(
              header: true,
              child: Text(
                'Roadmap de Formación (${seed.careerRoadmapTasks.length} hitos)',
                style: const TextStyle(
                  fontSize: 17,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            const SizedBox(height: 8),
            for (final task in seed.careerRoadmapTasks)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Card(
                  child: ListTile(
                    title: Text(
                      task.title,
                      style: const TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    subtitle: Text(
                      '${task.area} · ${task.milestone} · Prioridad ${task.priority}',
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppColors.textMuted,
                      ),
                    ),
                    trailing: Semantics(
                      label: 'Estado de ${task.title}',
                      child: DropdownButton<String>(
                        value: progress.careerTaskStatus[task.id] ?? 'todo',
                        underline: const SizedBox.shrink(),
                        items: const [
                          DropdownMenuItem(
                            value: 'todo',
                            child: Text('Por hacer'),
                          ),
                          DropdownMenuItem(
                            value: 'in_progress',
                            child: Text('En curso'),
                          ),
                          DropdownMenuItem(value: 'done', child: Text('Hecho')),
                        ],
                        onChanged: (value) {
                          if (value != null) {
                            widget.viewModel
                                .setCareerTaskStatus(task.id, value);
                          }
                        },
                      ),
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildCoursesTab(BuildContext context) {
    final courses = widget.viewModel.seed!.externalCourses;
    final progress = widget.viewModel.progress!;
    final categories = <String>[
      'Todos',
      ...{for (final c in courses) c.category},
    ];

    final filtered = courses.where((c) {
      if (_selectedCourseCategory != 'Todos' &&
          c.category != _selectedCourseCategory) {
        return false;
      }
      if (_courseQuery.trim().isNotEmpty &&
          !c.title.toLowerCase().contains(_courseQuery.trim().toLowerCase())) {
        return false;
      }
      return true;
    }).toList();

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 1120),
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            TextField(
              onChanged: (v) => setState(() => _courseQuery = v),
              decoration: const InputDecoration(
                labelText: 'Filtrar cursos',
                hintText: 'Serenity, Playwright, MobSF, Kobiton...',
                prefixIcon: Icon(Icons.search),
              ),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: categories
                  .map(
                    (cat) => ChoiceChip(
                      label: Text(cat),
                      selected: _selectedCourseCategory == cat,
                      onSelected: (_) =>
                          setState(() => _selectedCourseCategory = cat),
                    ),
                  )
                  .toList(),
            ),
            const SizedBox(height: 14),
            for (final course in filtered)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Card(
                  child: ListTile(
                    title: Text(
                      course.title,
                      style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    subtitle: Text(
                      course.category,
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppColors.textMuted,
                      ),
                    ),
                    trailing: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        if (course.url != null)
                          IconButton(
                            tooltip: 'Abrir curso ${course.title}',
                            onPressed: () => _openUrl(course.url!),
                            icon: const Icon(
                              Icons.open_in_new,
                              size: 18,
                              color: AppColors.sky,
                            ),
                          ),
                        Semantics(
                          label: 'Estado de ${course.title}',
                          child: DropdownButton<String>(
                            value: progress.courseStatus[course.id] ??
                                course.defaultStatus,
                            underline: const SizedBox.shrink(),
                            items: const [
                              DropdownMenuItem(
                                value: 'todo',
                                child: Text('Por hacer'),
                              ),
                              DropdownMenuItem(
                                value: 'in_progress',
                                child: Text('En curso'),
                              ),
                              DropdownMenuItem(
                                value: 'done',
                                child: Text('Hecho'),
                              ),
                            ],
                            onChanged: (value) {
                              if (value != null) {
                                widget.viewModel
                                    .setCourseStatus(course.id, value);
                              }
                            },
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
