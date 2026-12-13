import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
import 'package:mastery_hub/data/repositories/mastery_repository.dart';
import 'package:mastery_hub/data/services/local_storage_service.dart';
import 'package:mastery_hub/data/services/mastery_api_service.dart';
import 'package:mastery_hub/data/services/seed_asset_service.dart';
import 'package:mastery_hub/domain/models/user_progress_models.dart';
import 'package:mastery_hub/ui/features/hub_state/hub_view_model.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _FileSeedService extends SeedAssetService {
  const _FileSeedService();

  @override
  Future<HubSeedContent> loadSeedContent() async {
    final raw = await File('assets/data/seed_content.json').readAsString();
    return HubSeedContent.fromJson(jsonDecode(raw) as Map<String, dynamic>);
  }
}

void main() {
  group('Seed content integrity & privacy', () {
    test('loads all tracks, 32 program sessions, 5 competencies, and zero sensitive data', () async {
      final raw = await File('assets/data/seed_content.json').readAsString();
      final lower = raw.toLowerCase();

      const forbidden = [
        'rimac',
        'towerbank',
        'nutresa',
        'leonisa',
        'davivienda',
        'serenity2023',
        'andres1234',
        'asilval@',
        '[internal]',
      ];
      for (final term in forbidden) {
        expect(lower.contains(term), isFalse, reason: 'Found forbidden term: $term');
      }

      final seed = HubSeedContent.fromJson(
        jsonDecode(raw) as Map<String, dynamic>,
      );
      expect(seed.tracks.length, equals(7));
      expect(seed.automationProgram.modules.length, equals(8));
      expect(seed.automationProgram.allSessions.length, equals(32));
      expect(seed.leadershipCompetencies.length, equals(5));
      expect(seed.languageGuides.length, equals(4));
      expect(seed.playbooks.length, equals(6));
      expect(seed.cornellSeedNotes.length, equals(1));
    });
  });

  group('Model serialization & HubViewModel persistence', () {
    setUp(() {
      SharedPreferences.setMockInitialValues({});
    });

    test('CornellNote round-trip serialization', () {
      const note = CornellNote(
        id: 'n-1',
        title: 'Screenplay Pattern',
        date: '2026-12-11',
        tags: ['java', 'serenity'],
        recall: '¿Qué es un Actor?',
        notes: '- Ejecuta Tasks y consulta Questions.',
        summary: 'Separación clara de responsabilidades.',
        linkType: 'program',
        linkId: 'corporate-qa-automation',
        linkLabel: 'Módulo 2',
        createdAt: '2026-12-11T00:00:00Z',
        updatedAt: '2026-12-11T00:00:00Z',
      );

      final parsed = CornellNote.fromJson(note.toJson());
      expect(parsed.id, equals(note.id));
      expect(parsed.title, equals(note.title));
      expect(parsed.tags, equals(note.tags));
      expect(parsed.recall, equals(note.recall));
      expect(parsed.summary, equals(note.summary));
      expect(parsed.linkLabel, equals('Módulo 2'));
    });

    test('HubViewModel persists checklists, Cornell notes, and supports global search', () async {
      final repo = MasteryRepository(
        seedService: const _FileSeedService(),
        localStorage: LocalStorageService(),
        apiService: MasteryApiService(baseUrl: ''),
      );
      final vm = HubViewModel(repository: repo);
      await vm.initialize();

      expect(vm.isLoading, isFalse);
      expect(vm.errorMessage, isNull);

      await vm.toggleProgramSession('prog-s-1-1');
      await vm.toggleLanguageHabit('w1-mon');
      await vm.toggleLeadershipItem('eq-b1');
      await vm.upsertCornellNote(
        title: 'Nota de prueba Appium',
        date: '2026-12-11',
        tags: ['appium'],
        recall: '¿Cómo arreglar relaxed-caps?',
        notes: 'Instalar plugin relaxed-caps.',
        summary: 'Usar appium --use-plugins=relaxed-caps',
        linkType: 'playbook',
        linkId: 'pb-appium-inspector',
        linkLabel: 'Appium Inspector',
      );

      // Search across migrated playbooks & newly created Cornell note
      final relaxedResults = vm.searchAll('relaxed-caps');
      expect(relaxedResults, isNotEmpty);
      expect(
        relaxedResults.any((r) => r.routePath.contains('pb-appium-inspector')),
        isTrue,
      );

      // Reload a fresh ViewModel from SharedPreferences to verify offline persistence
      final vmReloaded = HubViewModel(repository: repo);
      await vmReloaded.initialize();

      expect(
        vmReloaded.progress!.programCompletedSessions,
        contains('prog-s-1-1'),
      );
      expect(vmReloaded.progress!.languageHabits['w1-mon'], isTrue);
      expect(vmReloaded.progress!.leadershipCheckedItems['eq-b1'], isTrue);
      expect(vmReloaded.progress!.cornellNotes.length, equals(2));
      expect(
        vmReloaded.progress!.cornellNotes.first.title,
        equals('Nota de prueba Appium'),
      );
    });
  });
}
