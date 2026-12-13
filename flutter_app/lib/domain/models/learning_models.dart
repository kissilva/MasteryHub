class OfficialResource {
  const OfficialResource({required this.title, required this.url});

  final String title;
  final String url;

  factory OfficialResource.fromJson(Map<String, dynamic> json) {
    return OfficialResource(
      title: (json['title'] as String?) ?? '',
      url: (json['url'] as String?) ?? '',
    );
  }

  Map<String, dynamic> toJson() => {'title': title, 'url': url};
}

class LearningModule {
  const LearningModule({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.cognitiveLevel,
    required this.objectives,
    required this.officialResources,
    required this.theoryMarkdown,
    required this.assessmentPrompt,
    required this.isDraft,
  });

  final String id;
  final String title;
  final String subtitle;
  final String cognitiveLevel;
  final List<String> objectives;
  final List<OfficialResource> officialResources;
  final String theoryMarkdown;
  final String assessmentPrompt;
  final bool isDraft;

  factory LearningModule.fromJson(Map<String, dynamic> json) {
    return LearningModule(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      cognitiveLevel: (json['cognitiveLevel'] as String?) ?? '',
      objectives: ((json['objectives'] as List<dynamic>?) ?? const [])
          .map((e) => e.toString())
          .toList(),
      officialResources:
          ((json['officialResources'] as List<dynamic>?) ?? const [])
              .whereType<Map<String, dynamic>>()
              .map(OfficialResource.fromJson)
              .toList(),
      theoryMarkdown: (json['theoryMarkdown'] as String?) ?? '',
      assessmentPrompt: (json['assessmentPrompt'] as String?) ?? '',
      isDraft: (json['isDraft'] as bool?) ?? false,
    );
  }
}

class TrackLevel {
  const TrackLevel({
    required this.id,
    required this.code,
    required this.title,
    required this.description,
    required this.modules,
  });

  final String id;
  final String code;
  final String title;
  final String description;
  final List<LearningModule> modules;

  factory TrackLevel.fromJson(Map<String, dynamic> json) {
    return TrackLevel(
      id: (json['id'] as String?) ?? '',
      code: (json['code'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      description: (json['description'] as String?) ?? '',
      modules: ((json['modules'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(LearningModule.fromJson)
          .toList(),
    );
  }
}

class LearningTrack {
  const LearningTrack({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.accentColor,
    required this.levels,
  });

  final String id;
  final String title;
  final String subtitle;
  final String icon;
  final String accentColor;
  final List<TrackLevel> levels;

  int get totalModules =>
      levels.fold<int>(0, (sum, level) => sum + level.modules.length);

  List<LearningModule> get allModules =>
      levels.expand((level) => level.modules).toList();

  factory LearningTrack.fromJson(Map<String, dynamic> json) {
    return LearningTrack(
      id: (json['id'] as String?) ?? '',
      title: (json['title'] as String?) ?? '',
      subtitle: (json['subtitle'] as String?) ?? '',
      icon: (json['icon'] as String?) ?? 'sparkles',
      accentColor: (json['accentColor'] as String?) ?? 'violet',
      levels: ((json['levels'] as List<dynamic>?) ?? const [])
          .whereType<Map<String, dynamic>>()
          .map(TrackLevel.fromJson)
          .toList(),
    );
  }
}
