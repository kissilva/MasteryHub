import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import '../ui/core/theme/app_theme.dart';
import '../ui/features/hub_state/hub_view_model.dart';
import 'router.dart';

class MasteryHubFlutterApp extends StatefulWidget {
  const MasteryHubFlutterApp({super.key, required this.viewModel});

  final HubViewModel viewModel;

  @override
  State<MasteryHubFlutterApp> createState() => _MasteryHubFlutterAppState();
}

class _MasteryHubFlutterAppState extends State<MasteryHubFlutterApp> {
  late final GoRouter _router;

  @override
  void initState() {
    super.initState();
    _router = buildMasteryRouter(widget.viewModel);
  }

  @override
  void dispose() {
    _router.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Mastery Hub',
      debugShowCheckedModeBanner: false,
      theme: buildMasteryHubTheme(),
      routerConfig: _router,
    );
  }
}
