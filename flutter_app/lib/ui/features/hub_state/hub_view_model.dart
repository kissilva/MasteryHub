import 'package:flutter/foundation.dart';
import '../../../data/repositories/mastery_repository.dart';
import '../../../domain/models/hub_content_models.dart';
import '../../../domain/models/user_progress_models.dart';

class HubViewModel extends ChangeNotifier {
  HubViewModel({required this.repository});

  final MasteryRepository repository;

  HubSeedContent? _seed;
  UserProgressState? _progress;
  bool _isLoading = true;
  String? _errorMessage;

  HubSeedContent? get seed => _seed;
  UserProgressState? get progress => _progress;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;
  bool get isRemoteSyncEnabled => repository.isRemoteSyncEnabled;

  List<PlaybookEntry> get allPlaybooks {
    final s = _seed;
    final p = _progress;
    if (s == null || p == null) return const [];
    return [...p.customPlaybooks, ...s.playbooks];
  }

  Future<void> initialize() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();
    try {
      final (loadedSeed, loadedProgress) = await repository.loadInitialData();
      _seed = loadedSeed;
      _progress = loadedProgress;
    } catch (e) {
      _errorMessage = 'No se pudo cargar Mastery Hub: $e';
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> _commit(
    UserProgressState next, {
    Map<String, dynamic>? remoteAction,
  }) async {
    _progress = next;
    notifyListeners();
    await repository.persistProgress(next, remoteHubAction: remoteAction);
  }

  Future<void> toggleModuleMastered(String trackId, String moduleId) async {
    final current = _progress;
    if (current == null) return;
    final nextMap = Map<String, List<String>>.from(
      current.masteredModulesByTrack,
    );
    final list = List<String>.from(nextMap[trackId] ?? const []);
    if (list.contains(moduleId)) {
      list.remove(moduleId);
    } else {
      list.add(moduleId);
    }
    nextMap[trackId] = list;
    await _commit(current.copyWith(masteredModulesByTrack: nextMap));
  }

  Future<void> logStudyMinutes(int minutes) async {
    final current = _progress;
    if (current == null) return;
    final nextStreak = current.streakDays == 0 ? 1 : current.streakDays;
    await _commit(
      current.copyWith(
        dailyMinutesToday: current.dailyMinutesToday + minutes,
        streakDays: nextStreak,
      ),
    );
  }

  Future<void> toggleProgramSession(String sessionId) async {
    final current = _progress;
    if (current == null) return;
    final list = List<String>.from(current.programCompletedSessions);
    if (list.contains(sessionId)) {
      list.remove(sessionId);
    } else {
      list.add(sessionId);
    }
    await _commit(
      current.copyWith(programCompletedSessions: list),
      remoteAction: {
        'action': 'toggleProgramSession',
        'sessionId': sessionId,
      },
    );
  }

  Future<void> toggleProgramCheck(String itemId) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.programCheckedItems);
    map[itemId] = !(map[itemId] ?? false);
    await _commit(
      current.copyWith(programCheckedItems: map),
      remoteAction: {'action': 'toggleProgramCheck', 'itemId': itemId},
    );
  }

  Future<void> setCareerTaskStatus(String taskId, String status) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, String>.from(current.careerTaskStatus);
    map[taskId] = status;
    await _commit(
      current.copyWith(careerTaskStatus: map),
      remoteAction: {
        'action': 'setCareerTaskStatus',
        'taskId': taskId,
        'status': status,
      },
    );
  }

  Future<void> setDemoProjectStatus(String projectId, String status) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, String>.from(current.demoProjectStatus);
    map[projectId] = status;
    await _commit(
      current.copyWith(demoProjectStatus: map),
      remoteAction: {
        'action': 'setDemoProjectStatus',
        'projectId': projectId,
        'status': status,
      },
    );
  }

  Future<void> toggleExpressSprintCheck(String itemId) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.expressSprintChecked);
    map[itemId] = !(map[itemId] ?? false);
    await _commit(
      current.copyWith(expressSprintChecked: map),
      remoteAction: {'action': 'toggleExpressSprintCheck', 'itemId': itemId},
    );
  }

  Future<void> setCourseStatus(String courseId, String status) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, String>.from(current.courseStatus);
    map[courseId] = status;
    await _commit(
      current.copyWith(courseStatus: map),
      remoteAction: {
        'action': 'setCourseStatus',
        'courseId': courseId,
        'status': status,
      },
    );
  }

  Future<void> addCustomPlaybook({
    required String title,
    required String subtitle,
    required String category,
    required List<String> tags,
    required String contentMarkdown,
    String? commandLabel,
    String? commandText,
  }) async {
    final current = _progress;
    if (current == null || title.trim().isEmpty) return;
    final entry = PlaybookEntry(
      id: 'pb-custom-${DateTime.now().millisecondsSinceEpoch}',
      title: title.trim(),
      subtitle: subtitle.trim().isEmpty ? 'Playbook propio' : subtitle.trim(),
      category: category,
      tags: tags,
      contentMarkdown: contentMarkdown,
      commands: (commandText != null && commandText.trim().isNotEmpty)
          ? [
              PlaybookCommand(
                label: (commandLabel ?? '').trim().isEmpty
                    ? 'Comando'
                    : commandLabel!.trim(),
                command: commandText.trim(),
              ),
            ]
          : const [],
      isCustom: true,
    );
    await _commit(
      current.copyWith(customPlaybooks: [entry, ...current.customPlaybooks]),
      remoteAction: {
        'action': 'upsertCustomPlaybook',
        'playbook': entry.toJson(),
      },
    );
  }

  Future<void> deleteCustomPlaybook(String playbookId) async {
    final current = _progress;
    if (current == null) return;
    await _commit(
      current.copyWith(
        customPlaybooks: current.customPlaybooks
            .where((p) => p.id != playbookId)
            .toList(),
      ),
      remoteAction: {
        'action': 'deleteCustomPlaybook',
        'playbookId': playbookId,
      },
    );
  }

  Future<void> toggleLanguageHabit(String habitKey) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.languageHabits);
    map[habitKey] = !(map[habitKey] ?? false);
    await _commit(
      current.copyWith(languageHabits: map),
      remoteAction: {'action': 'toggleLanguageHabit', 'habitKey': habitKey},
    );
  }

  Future<void> toggleLanguageMilestone(String milestoneId) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.languageMilestones);
    map[milestoneId] = !(map[milestoneId] ?? false);
    await _commit(
      current.copyWith(languageMilestones: map),
      remoteAction: {
        'action': 'toggleLanguageMilestone',
        'milestoneId': milestoneId,
      },
    );
  }

  Future<void> toggleLanguageWeeklyCheck(String checkId) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.languageWeeklyChecks);
    map[checkId] = !(map[checkId] ?? false);
    await _commit(
      current.copyWith(languageWeeklyChecks: map),
      remoteAction: {'action': 'toggleLanguageWeeklyCheck', 'checkId': checkId},
    );
  }

  Future<void> saveLanguageReflection(
    LanguageMonthlyReflection reflection,
  ) async {
    final current = _progress;
    if (current == null) return;
    await _commit(
      current.copyWith(languageMonthlyReflection: reflection),
      remoteAction: {
        'action': 'updateLanguageMonthlyReflection',
        'reflection': reflection.toJson(),
      },
    );
  }

  Future<void> togglePodcastFavorite(String podcastId) async {
    final current = _progress;
    if (current == null) return;
    final list = List<String>.from(current.podcastFavorites);
    if (list.contains(podcastId)) {
      list.remove(podcastId);
    } else {
      list.add(podcastId);
    }
    await _commit(
      current.copyWith(podcastFavorites: list),
      remoteAction: {'action': 'togglePodcastFavorite', 'podcastId': podcastId},
    );
  }

  Future<void> toggleLeadershipItem(String itemId) async {
    final current = _progress;
    if (current == null) return;
    final map = Map<String, bool>.from(current.leadershipCheckedItems);
    map[itemId] = !(map[itemId] ?? false);
    await _commit(
      current.copyWith(leadershipCheckedItems: map),
      remoteAction: {'action': 'toggleLeadershipItem', 'itemId': itemId},
    );
  }

  Future<void> setLeadershipMonthlyTheme(String competencyId) async {
    final current = _progress;
    if (current == null) return;
    await _commit(
      current.copyWith(leadershipMonthlyThemeId: competencyId),
      remoteAction: {
        'action': 'setLeadershipMonthlyTheme',
        'competencyId': competencyId,
      },
    );
  }

  Future<void> addLeadershipReflection({
    required String competencyId,
    required String applied,
    required String toStrengthen,
  }) async {
    final current = _progress;
    if (current == null) return;
    if (applied.trim().isEmpty && toStrengthen.trim().isEmpty) return;
    final today = DateTime.now().toIso8601String().substring(0, 10);
    final item = LeadershipReflection(
      id: 'lead-ref-${DateTime.now().millisecondsSinceEpoch}',
      date: today,
      competencyId: competencyId,
      applied: applied.trim(),
      toStrengthen: toStrengthen.trim(),
    );
    await _commit(
      current.copyWith(
        leadershipReflections: [item, ...current.leadershipReflections],
      ),
      remoteAction: {
        'action': 'addLeadershipReflection',
        'competencyId': competencyId,
        'applied': item.applied,
        'toStrengthen': item.toStrengthen,
      },
    );
  }

  Future<void> deleteLeadershipReflection(String reflectionId) async {
    final current = _progress;
    if (current == null) return;
    await _commit(
      current.copyWith(
        leadershipReflections: current.leadershipReflections
            .where((r) => r.id != reflectionId)
            .toList(),
      ),
      remoteAction: {
        'action': 'deleteLeadershipReflection',
        'reflectionId': reflectionId,
      },
    );
  }

  Future<CornellNote> upsertCornellNote({
    String? id,
    required String title,
    required String date,
    required List<String> tags,
    required String recall,
    required String notes,
    required String summary,
    required String linkType,
    String? linkId,
    String? linkLabel,
  }) async {
    final current = _progress!;
    final nowIso = DateTime.now().toIso8601String();
    final existingIdx =
        id == null ? -1 : current.cornellNotes.indexWhere((n) => n.id == id);

    final note = CornellNote(
      id: existingIdx >= 0
          ? current.cornellNotes[existingIdx].id
          : (id ?? 'cornell-${DateTime.now().millisecondsSinceEpoch}'),
      title: title.trim(),
      date: date.isEmpty ? nowIso.substring(0, 10) : date,
      tags: tags,
      recall: recall,
      notes: notes,
      summary: summary,
      linkType: linkType,
      linkId: linkId,
      linkLabel: linkLabel,
      createdAt: existingIdx >= 0
          ? current.cornellNotes[existingIdx].createdAt
          : nowIso,
      updatedAt: nowIso,
    );

    final nextList = existingIdx >= 0
        ? current.cornellNotes.map((n) => n.id == note.id ? note : n).toList()
        : [note, ...current.cornellNotes];

    await _commit(
      current.copyWith(cornellNotes: nextList),
      remoteAction: {'action': 'upsertCornellNote', 'note': note.toJson()},
    );
    return note;
  }

  Future<void> deleteCornellNote(String noteId) async {
    final current = _progress;
    if (current == null) return;
    await _commit(
      current.copyWith(
        cornellNotes:
            current.cornellNotes.where((n) => n.id != noteId).toList(),
      ),
      remoteAction: {'action': 'deleteCornellNote', 'noteId': noteId},
    );
  }

  List<GlobalSearchResult> searchAll(String query) {
    final s = _seed;
    final p = _progress;
    if (s == null || p == null) return const [];

    final items = <GlobalSearchResult>[];

    for (final track in s.tracks) {
      items.add(
        GlobalSearchResult(
          id: 'track-${track.id}',
          areaLabel: 'Ruta Mastery',
          title: track.title,
          subtitle: track.subtitle,
          routePath: '/tracks/${track.id}',
          keywords: '${track.title} ${track.subtitle}',
        ),
      );
    }

    for (final mod in s.automationProgram.modules) {
      for (final sess in mod.sessions) {
        items.add(
          GlobalSearchResult(
            id: 'prog-${sess.id}',
            areaLabel: 'Programa · ${mod.code}',
            title: 'Sesión ${sess.code} — ${sess.title}',
            subtitle: sess.topics.join(' · '),
            routePath: '/programs',
            keywords:
                '${mod.title} ${sess.code} ${sess.title} ${sess.topics.join(' ')} ${sess.tools.join(' ')}',
          ),
        );
      }
    }

    for (final pb in allPlaybooks) {
      final cmds = pb.commands.map((c) => '${c.label} ${c.command}').join(' ');
      items.add(
        GlobalSearchResult(
          id: 'pb-${pb.id}',
          areaLabel: 'Playbook',
          title: pb.title,
          subtitle: pb.subtitle,
          routePath: '/playbooks?id=${pb.id}',
          keywords:
              '${pb.title} ${pb.subtitle} ${pb.tags.join(' ')} ${pb.contentMarkdown} $cmds',
        ),
      );
    }

    for (final lang in s.languageGuides) {
      items.add(
        GlobalSearchResult(
          id: 'lang-${lang.id}',
          areaLabel: 'Idiomas',
          title: '${lang.flag} ${lang.name} (${lang.levelRange})',
          subtitle: lang.goal,
          routePath: '/languages',
          keywords: '${lang.name} ${lang.levelRange} ${lang.goal}',
        ),
      );
    }

    for (final comp in s.leadershipCompetencies) {
      final res = comp.allItems.map((i) => i.label).join(' ');
      items.add(
        GlobalSearchResult(
          id: 'lead-${comp.id}',
          areaLabel: 'Liderazgo',
          title: '${comp.number}. ${comp.title}',
          subtitle: comp.objective,
          routePath: '/leadership',
          keywords: '${comp.title} ${comp.objective} $res',
        ),
      );
    }

    for (final note in p.cornellNotes) {
      items.add(
        GlobalSearchResult(
          id: 'note-${note.id}',
          areaLabel: 'Nota Cornell',
          title: note.title,
          subtitle: note.linkLabel ?? note.date,
          routePath: '/cornell?id=${note.id}',
          keywords:
              '${note.title} ${note.tags.join(' ')} ${note.recall} ${note.notes} ${note.summary}',
        ),
      );
    }

    final q = query.trim().toLowerCase();
    if (q.isEmpty) return items.take(15).toList();
    final tokens = q.split(RegExp(r'\s+')).where((t) => t.isNotEmpty).toList();
    return items
        .where((item) {
          final hay = '${item.title} ${item.keywords}'.toLowerCase();
          return tokens.every(hay.contains);
        })
        .take(25)
        .toList();
  }
}
