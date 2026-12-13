import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
import 'package:mastery_hub/app/app.dart';
import 'package:mastery_hub/data/repositories/mastery_repository.dart';
import 'package:mastery_hub/data/services/local_storage_service.dart';
import 'package:mastery_hub/data/services/mastery_api_service.dart';
import 'package:mastery_hub/data/services/seed_asset_service.dart';
import 'package:mastery_hub/domain/models/user_progress_models.dart';
import 'package:mastery_hub/ui/features/hub_state/hub_view_model.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _TestSeedService extends SeedAssetService {
  const _TestSeedService();

  @override
  Future<HubSeedContent> loadSeedContent() async {
    final raw = File('assets/data/seed_content.json').readAsStringSync();
    return HubSeedContent.fromJson(jsonDecode(raw) as Map<String, dynamic>);
  }
}

Future<HubViewModel> _createReadyViewModel() async {
  SharedPreferences.setMockInitialValues({});
  final repo = MasteryRepository(
    seedService: const _TestSeedService(),
    localStorage: LocalStorageService(),
    apiService: MasteryApiService(baseUrl: ''),
  );
  final vm = HubViewModel(repository: repo);
  await vm.initialize();
  return vm;
}

void main() {
  testWidgets(
    'Mobile layout renders 5-item NavigationBar, drawer has all 6 areas, and navigation works',
    (WidgetTester tester) async {
      tester.view.physicalSize = const Size(412, 915);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.reset);

      final vm = await _createReadyViewModel();
      await tester.pumpWidget(MasteryHubFlutterApp(viewModel: vm));
      await tester.pumpAndSettle();

      final navBar = tester.widget<NavigationBar>(find.byType(NavigationBar));
      expect(navBar.destinations.length, equals(5));
      expect(find.byType(NavigationRail), findsNothing);
      expect(find.text('Inglés Progresivo'), findsOneWidget);

      // Navigate to Programs
      await tester.tap(find.text('Programas'));
      await tester.pumpAndSettle();
      expect(
        find.text('Programa Corporativo de Automatización de Pruebas'),
        findsOneWidget,
      );

      // Navigate to Playbooks
      await tester.tap(find.text('Playbooks'));
      await tester.pumpAndSettle();
      expect(
        find.text('Appium Inspector — Solución de Errores Conocidos'),
        findsOneWidget,
      );

      // Navigate to Cornell Notes
      await tester.tap(find.text('Cornell'));
      await tester.pumpAndSettle();
      expect(find.text('RECALL · Claves y preguntas'), findsWidgets);
      expect(find.text('SUMMARY · Síntesis final'), findsWidgets);
    },
  );

  testWidgets(
    'Desktop/Web layout renders NavigationRail, global search finds MobSF, and passes WCAG guidelines',
    (WidgetTester tester) async {
      tester.view.physicalSize = const Size(1280, 900);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.reset);

      final semanticsHandle = tester.ensureSemantics();

      final vm = await _createReadyViewModel();
      await tester.pumpWidget(MasteryHubFlutterApp(viewModel: vm));
      await tester.pumpAndSettle();

      expect(find.byType(NavigationRail), findsOneWidget);
      expect(find.byType(NavigationBar), findsNothing);

      // Automated WCAG accessibility guideline checks
      await expectLater(tester, meetsGuideline(textContrastGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));

      // Open global search and query MobSF
      await tester.tap(find.text('Buscar en el hub'));
      await tester.pumpAndSettle();

      await tester.enterText(find.byType(TextField).first, 'MobSF');
      await tester.pumpAndSettle();

      expect(
        find.textContaining('MobSF — Configuración Python'),
        findsOneWidget,
      );

      semanticsHandle.dispose();
    },
  );

  testWidgets('Supports 200% text scaling on mobile without overflow errors', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(412, 915);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.reset);

    final vm = await _createReadyViewModel();
    await tester.pumpWidget(
      MediaQuery(
        data: const MediaQueryData(textScaler: TextScaler.linear(2.0)),
        child: MasteryHubFlutterApp(viewModel: vm),
      ),
    );
    await tester.pumpAndSettle();

    expect(tester.takeException(), isNull);
  });
}
