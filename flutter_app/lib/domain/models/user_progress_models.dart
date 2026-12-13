import 'hub_content_models.dart';
import 'learning_models.dart';

class CornellNote {
  const CornellNote({
    required this.id,
    required this.title,
    required this.date,
    required this.tags,
    required this.recall,
    required this.notes,
    required this.summary,
    required this.linkType,
    this.linkId,
    this.linkLabel,
    required this.createdAt,
    required this.updatedAt,
  });

  final String id;
  final String title;
  final String date;
  final List<String> tags;
  final String recall;
  final String notes;
  final String summary;
  final String linkType;
  final String? linkId;
  final String? linkLabel;
  final String createdAt;
  final String updatedAt;

  CornellNote copyWith({
    String? title,
    String? date,
    List<String>? tags,
    String? recall,
    String? notes,
    String? summary,
    String? linkType,
    String? linkId,
    String? linkLabel,
    String? updatedAt,
  }) {
    return CornellNote(
      id: id,
      title: title ?? this.title,
      date: date ?? this.date,
      tags: tags ?? this.tags,
      recall: recall ?? this.recall,
      notes: notes ?? this.notes,
      summary: summary ?? this.summary,
      linkType: linkType ?? this.linkType,
      linkId: linkId ?? this.linkId,
      linkLabel: linkLabel ?? this.linkLabel,
      createdAt: createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  factory CornellNote.fromJson(Map<String, dynamic> json) {
    final now = DateTime.now().toIso8601String();
    return CornellNote(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      date: (json['date'] as String?) ?? now.substring(0, 10),
      tags: ((json['tags'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      recall: (json['recall'] as String?) ?? '',
      notes: (json['notes'] as String?) ?? '',
      summary: (json['summary'] as String?) ?? '',
      linkType: (json['linkType'] as String?) ?? 'general',
      linkId: json['linkId'] as String?,
      linkLabel: json['linkLabel'] as String?,
      createdAt: (json['createdAt'] as String?) ?? now,
      updatedAt: (json['updatedAt'] as String?) ?? now,
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'date': date,
        'tags': tags,
        'recall': recall,
        'notes': notes,
        'summary': summary,
        'linkType': linkType,
        if (linkId != null) 'linkId': linkId,
        if (linkLabel != null) 'linkLabel': linkLabel,
        'createdAt': createdAt,
        'updatedAt': updatedAt,
      };
}

class LanguageMonthlyReflection {
  const LanguageMonthlyReflection({
    required this.monthLabel,
    required this.goal,
    required this.achieved,
    required this.difficulties,
    required this.nextFocus,
  });

  final String monthLabel;
  final String goal;
  final String achieved;
  final String difficulties;
  final String nextFocus;

  factory LanguageMonthlyReflection.fromJson(Map<String, dynamic> json) {
    return LanguageMonthlyReflection(
      monthLabel: (json['monthLabel'] as String?) ?? '',
      goal: (json['goal'] as String?) ?? '',
      achieved: (json['achieved'] as String?) ?? '',
      difficulties: (json['difficulties'] as String?) ?? '',
      nextFocus: (json['nextFocus'] as String?) ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
        'monthLabel': monthLabel,
        'goal': goal,
        'achieved': achieved,
        'difficulties': difficulties,
        'nextFocus': nextFocus,
      };
}

class LeadershipReflection {
  const LeadershipReflection({
    required this.id,
    required this.date,
    required this.competencyId,
    required this.applied,
    required this.toStrengthen,
  });

  final String id;
  final String date;
  final String competencyId;
  final String applied;
  final String toStrengthen;

  factory LeadershipReflection.fromJson(Map<String, dynamic> json) {
    return LeadershipReflection(
      id: (json['id'] as String?) ?? '',
      date: (json['date'] as String?) ?? '',
      competencyId: (json['competencyId'] as String?) ?? 'comp-eq',
      applied: (json['applied'] as String?) ?? '',
      toStrengthen: (json['toStrengthen'] as String?) ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'date': date,
        'competencyId': competencyId,
        'applied': applied,
        'toStrengthen': toStrengthen,
      };
}

class HubSeedContent {
  const HubSeedContent({
    required this.tracks,
    required this.automationProgram,
    required this.careerPillars,
    required this.careerPriorityOrder,
    required this.expressWeekSprint,
    required this.demoProjects,
    required this.careerRoadmapTasks,
    required this.externalCourses,
    required this.playbooks,
    required this.multilingualSchedule,
    required this.multilingualTips,
    required this.multilingualMilestones,
    required this.languageGuides,
    required this.podcastLibrary,
    required this.selfTalkPhases,
    required this.leadershipPurpose,
    required this.leadershipIntegrationHabits,
    required this.leadershipCompetencies,
    required this.cornellSeedNotes,
  });

  final List<LearningTrack> tracks;
  final AutomationProgram automationProgram;
  final List<CareerPillar> careerPillars;
  final List<String> careerPriorityOrder;
  final List<ExpressSprintDay> expressWeekSprint;
  final List<DemoProject> demoProjects;
  final List<CareerRoadmapTask> careerRoadmapTasks;
  final List<ExternalCourse> externalCourses;
  final List<PlaybookEntry> playbooks;
  final List<WeeklyLanguageSlot> multilingualSchedule;
  final List<String> multilingualTips;
  final List<ChecklistItem> multilingualMilestones;
  final List<LanguageGuide> languageGuides;
  final List<PodcastCategory> podcastLibrary;
  final List<SelfTalkPhase> selfTalkPhases;
  final String leadershipPurpose;
  final List<String> leadershipIntegrationHabits;
  final List<LeadershipCompetency> leadershipCompetencies;
  final List<CornellNote> cornellSeedNotes;

  factory HubSeedContent.fromJson(Map<String, dynamic> json) {
    return HubSeedContent(
      tracks: ((json['tracks'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LearningTrack.fromJson)
          .toList(),
      automationProgram: AutomationProgram.fromJson(
        (json['automationProgram'] as Map<String, dynamic>?) ?? const {},
      ),
      careerPillars: ((json['careerPillars'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(CareerPillar.fromJson)
          .toList(),
      careerPriorityOrder:
          ((json['careerPriorityOrder'] as List<dynamic>?) ?? const [])
              .map((e) => e.toString())
              .toList(),
      expressWeekSprint:
          ((json['expressWeekSprint'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(ExpressSprintDay.fromJson)
              .toList(),
      demoProjects: ((json['demoProjects'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(DemoProject.fromJson)
          .toList(),
      careerRoadmapTasks:
          ((json['careerRoadmapTasks'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(CareerRoadmapTask.fromJson)
              .toList(),
      externalCourses: ((json['externalCourses'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ExternalCourse.fromJson)
          .toList(),
      playbooks: ((json['playbooks'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(PlaybookEntry.fromJson)
          .toList(),
      multilingualSchedule:
          ((json['multilingualSchedule'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(WeeklyLanguageSlot.fromJson)
              .toList(),
      multilingualTips:
          ((json['multilingualTips'] as List<dynamic>?) ?? const [])
              .map((e) => e.toString())
              .toList(),
      multilingualMilestones:
          ((json['multilingualMilestones'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(ChecklistItem.fromJson)
              .toList(),
      languageGuides: ((json['languageGuides'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LanguageGuide.fromJson)
          .toList(),
      podcastLibrary: ((json['podcastLibrary'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(PodcastCategory.fromJson)
          .toList(),
      selfTalkPhases: ((json['selfTalkPhases'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(SelfTalkPhase.fromJson)
          .toList(),
      leadershipPurpose: (json['leadershipPurpose'] as String?) ?? '',
      leadershipIntegrationHabits:
          ((json['leadershipIntegrationHabits'] as List<dynamic>?) ?? const [])
              .map((e) => e.toString())
              .toList(),
      leadershipCompetencies:
          ((json['leadershipCompetencies'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(LeadershipCompetency.fromJson)
              .toList(),
      cornellSeedNotes:
          ((json['cornellSeedNotes'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(CornellNote.fromJson)
              .toList(),
    );
  }
}

class UserProgressState {
  const UserProgressState({
    required this.masteredModulesByTrack,
    required this.programCompletedSessions,
    required this.programCheckedItems,
    required this.careerTaskStatus,
    required this.demoProjectStatus,
    required this.expressSprintChecked,
    required this.courseStatus,
    required this.customPlaybooks,
    required this.languageHabits,
    required this.languageMilestones,
    required this.languageWeeklyChecks,
    required this.languageMonthlyReflection,
    required this.podcastFavorites,
    required this.leadershipCheckedItems,
    required this.leadershipMonthlyThemeId,
    required this.leadershipReflections,
    required this.cornellNotes,
    required this.dailyMinutesToday,
    required this.streakDays,
  });

  final Map<String, List<String>> masteredModulesByTrack;
  final List<String> programCompletedSessions;
  final Map<String, bool> programCheckedItems;
  final Map<String, String> careerTaskStatus;
  final Map<String, String> demoProjectStatus;
  final Map<String, bool> expressSprintChecked;
  final Map<String, String> courseStatus;
  final List<PlaybookEntry> customPlaybooks;
  final Map<String, bool> languageHabits;
  final Map<String, bool> languageMilestones;
  final Map<String, bool> languageWeeklyChecks;
  final LanguageMonthlyReflection languageMonthlyReflection;
  final List<String> podcastFavorites;
  final Map<String, bool> leadershipCheckedItems;
  final String leadershipMonthlyThemeId;
  final List<LeadershipReflection> leadershipReflections;
  final List<CornellNote> cornellNotes;
  final int dailyMinutesToday;
  final int streakDays;

  factory UserProgressState.initial(HubSeedContent seed) {
    final defaults = <String, String>{};
    for (final c in seed.externalCourses) {
      defaults[c.id] = c.defaultStatus;
    }
    return UserProgressState(
      masteredModulesByTrack: const {},
      programCompletedSessions: const [],
      programCheckedItems: const {},
      careerTaskStatus: const {},
      demoProjectStatus: const {},
      expressSprintChecked: const {},
      courseStatus: defaults,
      customPlaybooks: const [],
      languageHabits: const {},
      languageMilestones: const {},
      languageWeeklyChecks: const {},
      languageMonthlyReflection: const LanguageMonthlyReflection(
        monthLabel: 'Mes actual',
        goal: 'Consolidar listening B1–B2 y consistencia semanal',
        achieved: '',
        difficulties: '',
        nextFocus: 'Speaking + shadowing diario',
      ),
      podcastFavorites: const [],
      leadershipCheckedItems: const {},
      leadershipMonthlyThemeId: 'comp-eq',
      leadershipReflections: const [],
      cornellNotes: seed.cornellSeedNotes,
      dailyMinutesToday: 0,
      streakDays: 0,
    );
  }

  UserProgressState copyWith({
    Map<String, List<String>>? masteredModulesByTrack,
    List<String>? programCompletedSessions,
    Map<String, bool>? programCheckedItems,
    Map<String, String>? careerTaskStatus,
    Map<String, String>? demoProjectStatus,
    Map<String, bool>? expressSprintChecked,
    Map<String, String>? courseStatus,
    List<PlaybookEntry>? customPlaybooks,
    Map<String, bool>? languageHabits,
    Map<String, bool>? languageMilestones,
    Map<String, bool>? languageWeeklyChecks,
    LanguageMonthlyReflection? languageMonthlyReflection,
    List<String>? podcastFavorites,
    Map<String, bool>? leadershipCheckedItems,
    String? leadershipMonthlyThemeId,
    List<LeadershipReflection>? leadershipReflections,
    List<CornellNote>? cornellNotes,
    int? dailyMinutesToday,
    int? streakDays,
  }) {
    return UserProgressState(
      masteredModulesByTrack:
          masteredModulesByTrack ?? this.masteredModulesByTrack,
      programCompletedSessions:
          programCompletedSessions ?? this.programCompletedSessions,
      programCheckedItems: programCheckedItems ?? this.programCheckedItems,
      careerTaskStatus: careerTaskStatus ?? this.careerTaskStatus,
      demoProjectStatus: demoProjectStatus ?? this.demoProjectStatus,
      expressSprintChecked: expressSprintChecked ?? this.expressSprintChecked,
      courseStatus: courseStatus ?? this.courseStatus,
      customPlaybooks: customPlaybooks ?? this.customPlaybooks,
      languageHabits: languageHabits ?? this.languageHabits,
      languageMilestones: languageMilestones ?? this.languageMilestones,
      languageWeeklyChecks: languageWeeklyChecks ?? this.languageWeeklyChecks,
      languageMonthlyReflection:
          languageMonthlyReflection ?? this.languageMonthlyReflection,
      podcastFavorites: podcastFavorites ?? this.podcastFavorites,
      leadershipCheckedItems:
          leadershipCheckedItems ?? this.leadershipCheckedItems,
      leadershipMonthlyThemeId:
          leadershipMonthlyThemeId ?? this.leadershipMonthlyThemeId,
      leadershipReflections:
          leadershipReflections ?? this.leadershipReflections,
      cornellNotes: cornellNotes ?? this.cornellNotes,
      dailyMinutesToday: dailyMinutesToday ?? this.dailyMinutesToday,
      streakDays: streakDays ?? this.streakDays,
    );
  }

  factory UserProgressState.fromJson(
    Map<String, dynamic> json,
    HubSeedContent seed,
  ) {
    final defaults = UserProgressState.initial(seed);
    final rawTracks = json['masteredModulesByTrack'];
    final masteredByTrack = <String, List<String>>{};
    if (rawTracks is Map<String, dynamic>) {
      for (final entry in rawTracks.entries) {
        if (entry.value is List<dynamic>) {
          masteredByTrack[entry.key] =
              (entry.value as List<dynamic>).map((e) => e.toString()).toList();
        }
      }
    }

    Map<String, bool> parseBoolMap(Object? raw) {
      if (raw is! Map<String, dynamic>) return const {};
      return raw.map((k, v) => MapEntry(k, v == true));
    }

    Map<String, String> parseStringMap(Object? raw) {
      if (raw is! Map<String, dynamic>) return const {};
      return raw.map((k, v) => MapEntry(k, v.toString()));
    }

    final mergedCourses = <String, String>{
      ...defaults.courseStatus,
      ...parseStringMap(json['courseStatus']),
    };

    final rawNotes = json['cornellNotes'];
    final notes = rawNotes is List<dynamic>
        ? rawNotes
            .whereType<Map<String, dynamic>>()
            .map(CornellNote.fromJson)
            .toList()
        : defaults.cornellNotes;

    return UserProgressState(
      masteredModulesByTrack: masteredByTrack,
      programCompletedSessions:
          ((json['programCompletedSessions'] as List<dynamic>?) ?? const [])
              .map((e) => e.toString())
              .toList(),
      programCheckedItems: parseBoolMap(json['programCheckedItems']),
      careerTaskStatus: parseStringMap(json['careerTaskStatus']),
      demoProjectStatus: parseStringMap(json['demoProjectStatus']),
      expressSprintChecked: parseBoolMap(json['expressSprintChecked']),
      courseStatus: mergedCourses,
      customPlaybooks:
          ((json['customPlaybooks'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(PlaybookEntry.fromJson)
              .toList(),
      languageHabits: parseBoolMap(json['languageHabits']),
      languageMilestones: parseBoolMap(json['languageMilestones']),
      languageWeeklyChecks: parseBoolMap(json['languageWeeklyChecks']),
      languageMonthlyReflection:
          json['languageMonthlyReflection'] is Map<String, dynamic>
              ? LanguageMonthlyReflection.fromJson(
                  json['languageMonthlyReflection'] as Map<String, dynamic>,
                )
              : defaults.languageMonthlyReflection,
      podcastFavorites:
          ((json['podcastFavorites'] as List<dynamic>?) ?? const [])
              .map((e) => e.toString())
              .toList(),
      leadershipCheckedItems: parseBoolMap(json['leadershipCheckedItems']),
      leadershipMonthlyThemeId:
          (json['leadershipMonthlyThemeId'] as String?) ?? 'comp-eq',
      leadershipReflections:
          ((json['leadershipReflections'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(LeadershipReflection.fromJson)
              .toList(),
      cornellNotes: notes,
      dailyMinutesToday: (json['dailyMinutesToday'] as num?)?.toInt() ?? 0,
      streakDays: (json['streakDays'] as num?)?.toInt() ?? 0,
    );
  }

  Map<String, dynamic> toJson() => {
        'version': 3,
        'masteredModulesByTrack': masteredModulesByTrack,
        'programCompletedSessions': programCompletedSessions,
        'programCheckedItems': programCheckedItems,
        'careerTaskStatus': careerTaskStatus,
        'demoProjectStatus': demoProjectStatus,
        'expressSprintChecked': expressSprintChecked,
        'courseStatus': courseStatus,
        'customPlaybooks': customPlaybooks.map((p) => p.toJson()).toList(),
        'languageHabits': languageHabits,
        'languageMilestones': languageMilestones,
        'languageWeeklyChecks': languageWeeklyChecks,
        'languageMonthlyReflection': languageMonthlyReflection.toJson(),
        'podcastFavorites': podcastFavorites,
        'leadershipCheckedItems': leadershipCheckedItems,
        'leadershipMonthlyThemeId': leadershipMonthlyThemeId,
        'leadershipReflections':
            leadershipReflections.map((r) => r.toJson()).toList(),
        'cornellNotes': cornellNotes.map((n) => n.toJson()).toList(),
        'dailyMinutesToday': dailyMinutesToday,
        'streakDays': streakDays,
      };
}

class GlobalSearchResult {
  const GlobalSearchResult({
    required this.id,
    required this.areaLabel,
    required this.title,
    required this.subtitle,
    required this.routePath,
    required this.keywords,
  });

  final String id;
  final String areaLabel;
  final String title;
  final String subtitle;
  final String routePath;
  final String keywords;
}
