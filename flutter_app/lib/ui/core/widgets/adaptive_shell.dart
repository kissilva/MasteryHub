import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import '../../features/hub_state/hub_view_model.dart';
import '../theme/app_theme.dart';
import 'global_search_sheet.dart';

class _HubNavDestination {
  const _HubNavDestination({
    required this.branchIndex,
    required this.label,
    required this.shortLabel,
    required this.icon,
    required this.selectedIcon,
  });

  final int branchIndex;
  final String label;
  final String shortLabel;
  final IconData icon;
  final IconData selectedIcon;
}

const List<_HubNavDestination> _allDestinations = [
  _HubNavDestination(
    branchIndex: 0,
    label: 'Rutas Mastery',
    shortLabel: 'Rutas',
    icon: Icons.layers_outlined,
    selectedIcon: Icons.layers,
  ),
  _HubNavDestination(
    branchIndex: 1,
    label: 'Programas y Carrera',
    shortLabel: 'Programas',
    icon: Icons.school_outlined,
    selectedIcon: Icons.school,
  ),
  _HubNavDestination(
    branchIndex: 2,
    label: 'Playbooks Técnicos',
    shortLabel: 'Playbooks',
    icon: Icons.build_outlined,
    selectedIcon: Icons.build,
  ),
  _HubNavDestination(
    branchIndex: 3,
    label: 'Idiomas y Recursos',
    shortLabel: 'Idiomas',
    icon: Icons.translate_outlined,
    selectedIcon: Icons.translate,
  ),
  _HubNavDestination(
    branchIndex: 4,
    label: 'Liderazgo y Blandas',
    shortLabel: 'Liderazgo',
    icon: Icons.explore_outlined,
    selectedIcon: Icons.explore,
  ),
  _HubNavDestination(
    branchIndex: 5,
    label: 'Notas Cornell',
    shortLabel: 'Cornell',
    icon: Icons.book_outlined,
    selectedIcon: Icons.book,
  ),
];

/// Material 3 NavigationBar recommends at most 5 primary destinations.
/// All 6 areas remain accessible via the Mobile NavigationDrawer & Desktop NavigationRail.
const List<int> _mobilePrimaryBranchIndices = [0, 1, 2, 3, 5];

class AdaptiveHubShell extends StatelessWidget {
  const AdaptiveHubShell({
    super.key,
    required this.navigationShell,
    required this.viewModel,
  });

  final StatefulNavigationShell navigationShell;
  final HubViewModel viewModel;

  void _onSelectBranch(int branchIndex) {
    navigationShell.goBranch(
      branchIndex,
      initialLocation: branchIndex == navigationShell.currentIndex,
    );
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        if (viewModel.isLoading) {
          return Scaffold(
            body: Center(
              child: Semantics(
                container: true,
                liveRegion: true,
                child: const Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    CircularProgressIndicator(
                      semanticsLabel: 'Cargando Mastery Hub',
                    ),
                    SizedBox(height: 16),
                    Text('Cargando Mastery Hub...'),
                  ],
                ),
              ),
            ),
          );
        }

        if (viewModel.errorMessage != null) {
          return Scaffold(
            body: Center(
              child: Semantics(
                container: true,
                liveRegion: true,
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.error_outline,
                        size: 40,
                        color: AppColors.rose,
                      ),
                      const SizedBox(height: 12),
                      Text(
                        viewModel.errorMessage!,
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 16),
                      FilledButton(
                        onPressed: viewModel.initialize,
                        child: const Text('Reintentar'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        }

        return LayoutBuilder(
          builder: (context, constraints) {
            final isDesktop = constraints.maxWidth >= 1040;
            final isTabletOrWide = constraints.maxWidth >= 680;
            final currentDest = _allDestinations[navigationShell.currentIndex];
            final minutesToday = viewModel.progress?.dailyMinutesToday ?? 0;
            final streakDays = viewModel.progress?.streakDays ?? 0;

            if (isTabletOrWide) {
              return Scaffold(
                body: SafeArea(
                  child: Row(
                    children: [
                      FocusTraversalGroup(
                        child: SingleChildScrollView(
                          child: ConstrainedBox(
                            constraints: BoxConstraints(
                              minHeight: constraints.maxHeight,
                            ),
                            child: IntrinsicHeight(
                              child: NavigationRail(
                                extended: isDesktop,
                                labelType: isDesktop
                                    ? NavigationRailLabelType.none
                                    : NavigationRailLabelType.all,
                                minWidth: 88,
                                minExtendedWidth: 244,
                                selectedIndex: navigationShell.currentIndex,
                                onDestinationSelected: _onSelectBranch,
                                leading: Padding(
                                  padding:
                                      const EdgeInsets.fromLTRB(12, 16, 12, 16),
                                  child: isDesktop
                                      ? SizedBox(
                                          width: 216,
                                          child: Column(
                                            crossAxisAlignment:
                                                CrossAxisAlignment.start,
                                            children: [
                                              Row(
                                                children: [
                                                  Container(
                                                    width: 34,
                                                    height: 34,
                                                    decoration: BoxDecoration(
                                                      color: AppColors
                                                          .surfaceElevated,
                                                      borderRadius:
                                                          BorderRadius.circular(
                                                        10,
                                                      ),
                                                      border: Border.all(
                                                        color: AppColors.border,
                                                      ),
                                                    ),
                                                    child: const Icon(
                                                      Icons.psychology_alt,
                                                      size: 20,
                                                      color:
                                                          AppColors.textPrimary,
                                                    ),
                                                  ),
                                                  const SizedBox(width: 10),
                                                  const Expanded(
                                                    child: Column(
                                                      crossAxisAlignment:
                                                          CrossAxisAlignment
                                                              .start,
                                                      children: [
                                                        Text(
                                                          'Mastery Hub',
                                                          style: TextStyle(
                                                            fontWeight:
                                                                FontWeight.w700,
                                                            fontSize: 15,
                                                          ),
                                                        ),
                                                        Text(
                                                          'Learning OS · Flutter',
                                                          style: TextStyle(
                                                            color: AppColors
                                                                .textMuted,
                                                            fontSize: 11,
                                                          ),
                                                        ),
                                                      ],
                                                    ),
                                                  ),
                                                ],
                                              ),
                                              const SizedBox(height: 14),
                                              SizedBox(
                                                width: 216,
                                                child: OutlinedButton.icon(
                                                  onPressed: () =>
                                                      showGlobalSearchDialog(
                                                    context,
                                                    viewModel,
                                                  ),
                                                  icon: const Icon(
                                                    Icons.search,
                                                    size: 16,
                                                  ),
                                                  label: const Text(
                                                    'Buscar en el hub',
                                                  ),
                                                ),
                                              ),
                                            ],
                                          ),
                                        )
                                      : IconButton(
                                          tooltip: 'Buscar en Mastery Hub',
                                          onPressed: () =>
                                              showGlobalSearchDialog(
                                            context,
                                            viewModel,
                                          ),
                                          icon: const Icon(Icons.search),
                                        ),
                                ),
                                trailing: Padding(
                                  padding: const EdgeInsets.all(12),
                                  child: isDesktop
                                      ? Container(
                                          width: 216,
                                          padding: const EdgeInsets.all(12),
                                          decoration: BoxDecoration(
                                            color: AppColors.bg,
                                            borderRadius:
                                                BorderRadius.circular(12),
                                            border: Border.all(
                                              color: AppColors.border,
                                            ),
                                          ),
                                          child: Column(
                                            mainAxisSize: MainAxisSize.min,
                                            crossAxisAlignment:
                                                CrossAxisAlignment.start,
                                            children: [
                                              Row(
                                                children: [
                                                  const Icon(
                                                    Icons.local_fire_department,
                                                    size: 16,
                                                    color: AppColors.amber,
                                                  ),
                                                  const SizedBox(width: 6),
                                                  Expanded(
                                                    child: Text(
                                                      'Racha: ${streakDays}d · $minutesToday min',
                                                      style: const TextStyle(
                                                        fontSize: 12,
                                                        fontWeight:
                                                            FontWeight.w600,
                                                      ),
                                                    ),
                                                  ),
                                                ],
                                              ),
                                              const SizedBox(height: 8),
                                              SizedBox(
                                                width: double.infinity,
                                                child: TextButton.icon(
                                                  onPressed: () => viewModel
                                                      .logStudyMinutes(15),
                                                  icon: const Icon(
                                                    Icons.add,
                                                    size: 16,
                                                  ),
                                                  label:
                                                      const Text('+15 min hoy'),
                                                ),
                                              ),
                                            ],
                                          ),
                                        )
                                      : IconButton(
                                          tooltip:
                                              'Racha: ${streakDays}d, $minutesToday min hoy. Registrar +15 min',
                                          onPressed: () =>
                                              viewModel.logStudyMinutes(15),
                                          icon: const Icon(
                                            Icons.local_fire_department,
                                            color: AppColors.amber,
                                          ),
                                        ),
                                ),
                                destinations: _allDestinations
                                    .map(
                                      (d) => NavigationRailDestination(
                                        padding: const EdgeInsets.symmetric(
                                          vertical: 4,
                                        ),
                                        icon: Icon(d.icon),
                                        selectedIcon: Icon(d.selectedIcon),
                                        label: Text(
                                          isDesktop ? d.label : d.shortLabel,
                                        ),
                                      ),
                                    )
                                    .toList(),
                              ),
                            ),
                          ),
                        ),
                      ),
                      const VerticalDivider(width: 1),
                      Expanded(
                        child: FocusTraversalGroup(
                          child: Column(
                            children: [
                              _DesktopTopBar(
                                title: currentDest.label,
                                isRemoteSyncEnabled:
                                    viewModel.isRemoteSyncEnabled,
                                showSearchButton: !isDesktop,
                                onSearch: () => showGlobalSearchDialog(
                                  context,
                                  viewModel,
                                ),
                              ),
                              const Divider(height: 1),
                              Expanded(child: navigationShell),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              );
            }

            // Mobile Layout (< 680px): AppBar + Drawer (all 6 areas) + 5-item NavigationBar
            final mobileBarIndex = _mobilePrimaryBranchIndices
                .indexOf(navigationShell.currentIndex);

            return Scaffold(
              appBar: AppBar(
                title: Semantics(
                  header: true,
                  child: Text(
                    currentDest.label,
                    style: const TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                actions: [
                  IconButton(
                    tooltip:
                        'Hoy: $minutesToday min de estudio · Toca para registrar +15 min',
                    onPressed: () => viewModel.logStudyMinutes(15),
                    icon: Badge(
                      label: ExcludeSemantics(child: Text('$minutesToday')),
                      child: const Icon(
                        Icons.local_fire_department,
                        color: AppColors.amber,
                      ),
                    ),
                  ),
                  IconButton(
                    tooltip: 'Buscar en todo el hub',
                    onPressed: () =>
                        showGlobalSearchDialog(context, viewModel),
                    icon: const Icon(Icons.search),
                  ),
                ],
                bottom: const PreferredSize(
                  preferredSize: Size.fromHeight(1),
                  child: Divider(height: 1),
                ),
              ),
              drawer: NavigationDrawer(
                selectedIndex: navigationShell.currentIndex,
                onDestinationSelected: (index) {
                  Navigator.of(context).pop();
                  _onSelectBranch(index);
                },
                children: [
                  const Padding(
                    padding: EdgeInsets.fromLTRB(20, 20, 20, 12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Mastery Hub',
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        SizedBox(height: 2),
                        Text(
                          'Todas las áreas (6)',
                          style: TextStyle(
                            fontSize: 12,
                            color: AppColors.textMuted,
                          ),
                        ),
                      ],
                    ),
                  ),
                  for (final d in _allDestinations)
                    NavigationDrawerDestination(
                      icon: Icon(d.icon),
                      selectedIcon: Icon(d.selectedIcon),
                      label: Text(d.label),
                    ),
                ],
              ),
              body: navigationShell,
              bottomNavigationBar: NavigationBar(
                selectedIndex: mobileBarIndex >= 0 ? mobileBarIndex : 0,
                onDestinationSelected: (idx) =>
                    _onSelectBranch(_mobilePrimaryBranchIndices[idx]),
                destinations: _mobilePrimaryBranchIndices.map((branchIdx) {
                  final d = _allDestinations[branchIdx];
                  return NavigationDestination(
                    icon: Icon(d.icon),
                    selectedIcon: Icon(d.selectedIcon),
                    label: d.shortLabel,
                  );
                }).toList(),
              ),
            );
          },
        );
      },
    );
  }
}

class _DesktopTopBar extends StatelessWidget {
  const _DesktopTopBar({
    required this.title,
    required this.isRemoteSyncEnabled,
    required this.showSearchButton,
    required this.onSearch,
  });

  final String title;
  final bool isRemoteSyncEnabled;
  final bool showSearchButton;
  final VoidCallback onSearch;

  @override
  Widget build(BuildContext context) {
    return Container(
      constraints: const BoxConstraints(minHeight: 60),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 10),
      color: AppColors.bg,
      child: Row(
        children: [
          Expanded(
            child: Semantics(
              header: true,
              child: Text(
                title,
                style: const TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w700,
                  color: AppColors.textPrimary,
                ),
              ),
            ),
          ),
          const SizedBox(width: 12),
          MergeSemantics(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              decoration: BoxDecoration(
                color: AppColors.surface,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: AppColors.borderInteractive),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(
                    isRemoteSyncEnabled ? Icons.cloud_done : Icons.offline_pin,
                    size: 14,
                    color: isRemoteSyncEnabled
                        ? AppColors.emerald
                        : AppColors.sky,
                  ),
                  const SizedBox(width: 6),
                  Text(
                    isRemoteSyncEnabled
                        ? 'Sync API activo'
                        : 'Caché local offline-first',
                    style: const TextStyle(
                      fontSize: 12,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (showSearchButton) ...[
            const SizedBox(width: 10),
            IconButton(
              tooltip: 'Buscar en Mastery Hub',
              onPressed: onSearch,
              icon: const Icon(Icons.search),
            ),
          ],
        ],
      ),
    );
  }
}
