import 'learning_models.dart';

class ChecklistItem {
  const ChecklistItem({required this.id, required this.label});

  final String id;
  final String label;

  factory ChecklistItem.fromJson(Map<String, dynamic> json) {
    return ChecklistItem(
      id: (json['id'] as String?) ?? '',
      label: (json['label'] as String?) ?? '',
    );
  }
}

class ProgramSession {
  const ProgramSession({
    required this.id,
    required this.code,
    required this.title,
    required this.audience,
    required this.topics,
    required this.tools,
    required this.practicalExercise,
    required this.deliverables,
    required this.prepChecklist,
    required this.moodleMaterials,
  });

  final String id;
  final String code;
  final String title;
  final String audience;
  final List<String> topics;
  final List<String> tools;
  final String practicalExercise;
  final List<String> deliverables;
  final List<ChecklistItem> prepChecklist;
  final List<ChecklistItem> moodleMaterials;

  factory ProgramSession.fromJson(Map<String, dynamic> json) {
    return ProgramSession(
      id: (json['id'] as String?) ?? '',
      code: (json['code'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      audience: (json['audience'] as String?) ?? 'J + SS',
      topics: ((json['topics'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      tools: ((json['tools'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      practicalExercise: (json['practicalExercise'] as String?) ?? '',
      deliverables: ((json['deliverables'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      prepChecklist: ((json['prepChecklist'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ChecklistItem.fromJson)
          .toList(),
      moodleMaterials: ((json['moodleMaterials'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ChecklistItem.fromJson)
          .toList(),
    );
  }
}

class ProgramModule {
  const ProgramModule({
    required this.id,
    required this.number,
    required this.code,
    required this.title,
    required this.subtitle,
    required this.certificationTier,
    required this.sessions,
  });

  final String id;
  final int number;
  final String code;
  final String title;
  final String subtitle;
  final String certificationTier;
  final List<ProgramSession> sessions;

  factory ProgramModule.fromJson(Map<String, dynamic> json) {
    return ProgramModule(
      id: (json['id'] as String?) ?? '',
      number: (json['number'] as num?)?.toInt() ?? 0,
      code: (json['code'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      certificationTier: (json['certificationTier'] as String?) ?? 'Junior',
      sessions: ((json['sessions'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ProgramSession.fromJson)
          .toList(),
    );
  }
}

class AutomationProgram {
  const AutomationProgram({
    required this.id,
    required this.title,
    required this.stack,
    required this.modality,
    required this.sharedTools,
    required this.modules,
  });

  final String id;
  final String title;
  final List<String> stack;
  final String modality;
  final List<String> sharedTools;
  final List<ProgramModule> modules;

  List<ProgramSession> get allSessions =>
      modules.expand((m) => m.sessions).toList();

  factory AutomationProgram.fromJson(Map<String, dynamic> json) {
    return AutomationProgram(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      stack: ((json['stack'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      modality: (json['modality'] as String?) ?? '',
      sharedTools: ((json['sharedTools'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      modules: ((json['modules'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ProgramModule.fromJson)
          .toList(),
    );
  }
}

class CareerPillar {
  const CareerPillar({
    required this.id,
    required this.order,
    required this.title,
    required this.subtitle,
    required this.bullets,
  });

  final String id;
  final int order;
  final String title;
  final String subtitle;
  final List<String> bullets;

  factory CareerPillar.fromJson(Map<String, dynamic> json) {
    return CareerPillar(
      id: (json['id'] as String?) ?? '',
      order: (json['order'] as num?)?.toInt() ?? 0,
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      bullets: ((json['bullets'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
    );
  }
}

class ExpressSprintDay {
  const ExpressSprintDay({
    required this.id,
    required this.day,
    required this.title,
    required this.tasks,
  });

  final String id;
  final String day;
  final String title;
  final List<ChecklistItem> tasks;

  factory ExpressSprintDay.fromJson(Map<String, dynamic> json) {
    return ExpressSprintDay(
      id: (json['id'] as String?) ?? '',
      day: (json['day'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      tasks: ((json['tasks'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(ChecklistItem.fromJson)
          .toList(),
    );
  }
}

class DemoProject {
  const DemoProject({
    required this.id,
    required this.title,
    required this.description,
    required this.tags,
  });

  final String id;
  final String title;
  final String description;
  final List<String> tags;

  factory DemoProject.fromJson(Map<String, dynamic> json) {
    return DemoProject(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      description: (json['description'] as String?) ?? '',
      tags: ((json['tags'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
    );
  }
}

class CareerRoadmapTask {
  const CareerRoadmapTask({
    required this.id,
    required this.title,
    required this.area,
    required this.priority,
    required this.milestone,
  });

  final String id;
  final String title;
  final String area;
  final String priority;
  final String milestone;

  factory CareerRoadmapTask.fromJson(Map<String, dynamic> json) {
    return CareerRoadmapTask(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      area: (json['area'] as String?) ?? '',
      priority: (json['priority'] as String?) ?? 'Media',
      milestone: (json['milestone'] as String?) ?? '',
    );
  }
}

class ExternalCourse {
  const ExternalCourse({
    required this.id,
    required this.title,
    required this.category,
    required this.defaultStatus,
    this.url,
  });

  final String id;
  final String title;
  final String category;
  final String defaultStatus;
  final String? url;

  factory ExternalCourse.fromJson(Map<String, dynamic> json) {
    return ExternalCourse(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      category: (json['category'] as String?) ?? 'Automation',
      defaultStatus: (json['defaultStatus'] as String?) ?? 'todo',
      url: json['url'] as String?,
    );
  }
}

class PlaybookCommand {
  const PlaybookCommand({required this.label, required this.command});

  final String label;
  final String command;

  factory PlaybookCommand.fromJson(Map<String, dynamic> json) {
    return PlaybookCommand(
      label: (json['label'] as String?) ?? '',
      command: (json['command'] as String?) ?? '',
    );
  }

  Map<String, dynamic> toJson() => {'label': label, 'command': command};
}

class PlaybookEntry {
  const PlaybookEntry({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.category,
    required this.tags,
    required this.contentMarkdown,
    this.commands = const [],
    this.links = const [],
    this.isCustom = false,
  });

  final String id;
  final String title;
  final String subtitle;
  final String category;
  final List<String> tags;
  final String contentMarkdown;
  final List<PlaybookCommand> commands;
  final List<OfficialResource> links;
  final bool isCustom;

  factory PlaybookEntry.fromJson(Map<String, dynamic> json) {
    return PlaybookEntry(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      category: (json['category'] as String?) ?? 'troubleshooting',
      tags: ((json['tags'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      contentMarkdown: (json['contentMarkdown'] as String?) ?? '',
      commands: ((json['commands'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(PlaybookCommand.fromJson)
          .toList(),
      links: ((json['links'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(OfficialResource.fromJson)
          .toList(),
      isCustom: (json['isCustom'] as bool?) ?? false,
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'subtitle': subtitle,
        'category': category,
        'tags': tags,
        'contentMarkdown': contentMarkdown,
        'commands': commands.map((c) => c.toJson()).toList(),
        'links': links.map((l) => l.toJson()).toList(),
        'isCustom': isCustom,
      };
}

class WeeklyLanguageSlot {
  const WeeklyLanguageSlot({
    required this.dayKey,
    required this.day,
    required this.language,
    required this.flag,
    required this.focus,
    required this.duration,
  });

  final String dayKey;
  final String day;
  final String language;
  final String flag;
  final String focus;
  final String duration;

  factory WeeklyLanguageSlot.fromJson(Map<String, dynamic> json) {
    return WeeklyLanguageSlot(
      dayKey: (json['dayKey'] as String?) ?? '',
      day: (json['day'] as String?) ?? '',
      language: (json['language'] as String?) ?? '',
      flag: (json['flag'] as String?) ?? '',
      focus: (json['focus'] as String?) ?? '',
      duration: (json['duration'] as String?) ?? '',
    );
  }
}

class LanguageGuide {
  const LanguageGuide({
    required this.id,
    required this.name,
    required this.flag,
    required this.levelRange,
    required this.goal,
    required this.weeklyStructure,
    required this.quickAccess,
    required this.commuteGym,
    required this.apps,
    required this.websites,
    required this.weeklyChecklist,
    this.linkedTrackId,
  });

  final String id;
  final String name;
  final String flag;
  final String levelRange;
  final String goal;
  final String? linkedTrackId;
  final List<Map<String, String>> weeklyStructure;
  final List<Map<String, String>> quickAccess;
  final List<String> commuteGym;
  final List<Map<String, String>> apps;
  final List<OfficialResource> websites;
  final List<ChecklistItem> weeklyChecklist;

  factory LanguageGuide.fromJson(Map<String, dynamic> json) {
    return LanguageGuide(
      id: (json['id'] as String?) ?? '',
      name: (json['name'] as String?) ?? '',
      flag: (json['flag'] as String?) ?? '',
      levelRange: (json['levelRange'] as String?) ?? '',
      goal: (json['goal'] as String?) ?? '',
      linkedTrackId: json['linkedTrackId'] as String?,
      weeklyStructure: ((json['weeklyStructure'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(
            (m) => {
              'day': (m['day'] as String?) ?? '',
              'activity': (m['activity'] as String?) ?? '',
              'resources': (m['resources'] as String?) ?? '',
            },
          )
          .toList(),
      quickAccess: ((json['quickAccess'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(
            (m) => {
              'title': (m['title'] as String?) ?? '',
              'purpose': (m['purpose'] as String?) ?? '',
            },
          )
          .toList(),
      commuteGym: ((json['commuteGym'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      apps: ((json['apps'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(
            (m) => {
              'name': (m['name'] as String?) ?? '',
              'usage': (m['usage'] as String?) ?? '',
              'frequency': (m['frequency'] as String?) ?? '',
            },
          )
          .toList(),
      websites: ((json['websites'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(OfficialResource.fromJson)
          .toList(),
      weeklyChecklist:
          ((json['weeklyChecklist'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(ChecklistItem.fromJson)
              .toList(),
    );
  }
}

class PodcastItem {
  const PodcastItem({
    required this.id,
    required this.title,
    required this.note,
    required this.format,
  });

  final String id;
  final String title;
  final String note;
  final String format;

  factory PodcastItem.fromJson(Map<String, dynamic> json) {
    return PodcastItem(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      note: (json['note'] as String?) ?? '',
      format: (json['format'] as String?) ?? '',
    );
  }
}

class PodcastCategory {
  const PodcastCategory({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.items,
  });

  final String id;
  final String title;
  final String subtitle;
  final List<PodcastItem> items;

  factory PodcastCategory.fromJson(Map<String, dynamic> json) {
    return PodcastCategory(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      items: ((json['items'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(PodcastItem.fromJson)
          .toList(),
    );
  }
}

class SelfTalkPhase {
  const SelfTalkPhase({
    required this.id,
    required this.phase,
    required this.objective,
    required this.mantras,
    this.breathingTip,
  });

  final String id;
  final String phase;
  final String objective;
  final List<String> mantras;
  final String? breathingTip;

  factory SelfTalkPhase.fromJson(Map<String, dynamic> json) {
    return SelfTalkPhase(
      id: (json['id'] as String?) ?? '',
      phase: (json['phase'] as String?) ?? '',
      objective: (json['objective'] as String?) ?? '',
      mantras: ((json['mantras'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      breathingTip: json['breathingTip'] as String?,
    );
  }
}

class LeadershipResourceItem {
  const LeadershipResourceItem({
    required this.id,
    required this.label,
    this.authorOrDetail,
    this.url,
  });

  final String id;
  final String label;
  final String? authorOrDetail;
  final String? url;

  factory LeadershipResourceItem.fromJson(Map<String, dynamic> json) {
    return LeadershipResourceItem(
      id: (json['id'] as String?) ?? '',
      label: (json['label'] as String?) ?? '',
      authorOrDetail: json['authorOrDetail'] as String?,
      url: json['url'] as String?,
    );
  }
}

class LeadershipCompetency {
  const LeadershipCompetency({
    required this.id,
    required this.number,
    required this.title,
    required this.objective,
    required this.accent,
    required this.books,
    required this.movies,
    required this.tedTalks,
    required this.microActions,
  });

  final String id;
  final int number;
  final String title;
  final String objective;
  final String accent;
  final List<LeadershipResourceItem> books;
  final List<LeadershipResourceItem> movies;
  final List<LeadershipResourceItem> tedTalks;
  final List<LeadershipResourceItem> microActions;

  List<LeadershipResourceItem> get allItems => [
        ...books,
        ...movies,
        ...tedTalks,
        ...microActions,
      ];

  factory LeadershipCompetency.fromJson(Map<String, dynamic> json) {
    return LeadershipCompetency(
      id: (json['id'] as String?) ?? '',
      number: (json['number'] as num?)?.toInt() ?? 0,
      title: (json['title'] as String?) ?? '',
      objective: (json['objective'] as String?) ?? '',
      accent: (json['accent'] as String?) ?? 'violet',
      books: ((json['books'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LeadershipResourceItem.fromJson)
          .toList(),
      movies: ((json['movies'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LeadershipResourceItem.fromJson)
          .toList(),
      tedTalks: ((json['tedTalks'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LeadershipResourceItem.fromJson)
          .toList(),
      microActions: ((json['microActions'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LeadershipResourceItem.fromJson)
          .toList(),
    );
  }
}
