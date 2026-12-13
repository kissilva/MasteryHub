import 'package:material_ui/material_ui.dart';
import 'package:flutter_web_plugins/url_strategy.dart';
import 'app/app.dart';
import 'data/repositories/mastery_repository.dart';
import 'ui/features/hub_state/hub_view_model.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  usePathUrlStrategy();

  final repository = MasteryRepository();
  final viewModel = HubViewModel(repository: repository);
  await viewModel.initialize();

  runApp(MasteryHubFlutterApp(viewModel: viewModel));
}
