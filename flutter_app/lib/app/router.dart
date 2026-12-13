import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';
import '../ui/core/widgets/adaptive_shell.dart';
import '../ui/features/cornell/views/cornell_screen.dart';
import '../ui/features/hub_state/hub_view_model.dart';
import '../ui/features/languages/views/languages_screen.dart';
import '../ui/features/leadership/views/leadership_screen.dart';
import '../ui/features/playbooks/views/playbooks_screen.dart';
import '../ui/features/programs/views/programs_screen.dart';
import '../ui/features/tracks/views/track_detail_screen.dart';
import '../ui/features/tracks/views/tracks_screen.dart';

GoRouter buildMasteryRouter(HubViewModel viewModel) {
  return GoRouter(
    initialLocation: '/tracks',
    routes: [
      StatefulShellRoute.indexedStack(
        builder: (context, state, navigationShell) {
          return AdaptiveHubShell(
            navigationShell: navigationShell,
            viewModel: viewModel,
          );
        },
        branches: [
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/tracks',
                builder: (context, state) => TracksScreen(viewModel: viewModel),
                routes: [
                  GoRoute(
                    path: ':trackId',
                    builder: (context, state) {
                      final trackId = state.pathParameters['trackId'] ?? '';
                      return TrackDetailScreen(
                        trackId: trackId,
                        viewModel: viewModel,
                      );
                    },
                  ),
                ],
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/programs',
                builder: (context, state) =>
                    ProgramsScreen(viewModel: viewModel),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/playbooks',
                builder: (context, state) => PlaybooksScreen(
                  viewModel: viewModel,
                  initialPlaybookId: state.uri.queryParameters['id'],
                ),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/languages',
                builder: (context, state) =>
                    LanguagesScreen(viewModel: viewModel),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/leadership',
                builder: (context, state) =>
                    LeadershipScreen(viewModel: viewModel),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: '/cornell',
                builder: (context, state) => CornellScreen(
                  viewModel: viewModel,
                  initialNoteId: state.uri.queryParameters['id'],
                  draftTitle: state.uri.queryParameters['draftTitle'],
                  draftLinkType: state.uri.queryParameters['linkType'],
                  draftLinkId: state.uri.queryParameters['linkId'],
                  draftLinkLabel: state.uri.queryParameters['linkLabel'],
                ),
              ),
            ],
          ),
        ],
      ),
    ],
    errorBuilder: (context, state) => Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('Ruta no encontrada'),
            const SizedBox(height: 12),
            FilledButton(
              onPressed: () => context.go('/tracks'),
              child: const Text('Volver a Rutas Mastery'),
            ),
          ],
        ),
      ),
    ),
  );
}
