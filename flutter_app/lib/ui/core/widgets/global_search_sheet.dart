import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import '../../features/hub_state/hub_view_model.dart';
import '../theme/app_theme.dart';

Future<void> showGlobalSearchDialog(
  BuildContext context,
  HubViewModel viewModel,
) {
  return showDialog<void>(
    context: context,
    builder: (dialogContext) => _GlobalSearchDialog(viewModel: viewModel),
  );
}

class _GlobalSearchDialog extends StatefulWidget {
  const _GlobalSearchDialog({required this.viewModel});

  final HubViewModel viewModel;

  @override
  State<_GlobalSearchDialog> createState() => _GlobalSearchDialogState();
}

class _GlobalSearchDialogState extends State<_GlobalSearchDialog> {
  final TextEditingController _controller = TextEditingController();
  String _query = '';

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final results = widget.viewModel.searchAll(_query);
    return Semantics(
      namesRoute: true,
      label: 'Buscar en Mastery Hub',
      child: Dialog(
        backgroundColor: AppColors.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(18),
          side: const BorderSide(color: AppColors.borderInteractive),
        ),
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 640, maxHeight: 540),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _controller,
                        autofocus: true,
                        onChanged: (value) => setState(() => _query = value),
                        decoration: const InputDecoration(
                          labelText: 'Buscar en Mastery Hub',
                          hintText:
                              'Rutas, sesiones M1–M8, relaxed-caps, MobSF, podcasts, Cornell...',
                          prefixIcon: Icon(Icons.search),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    IconButton(
                      tooltip: 'Cerrar buscador',
                      onPressed: () => Navigator.of(context).pop(),
                      icon: const Icon(Icons.close),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Expanded(
                  child: results.isEmpty
                      ? Semantics(
                          container: true,
                          liveRegion: true,
                          child: const Center(
                            child: Text(
                              'Sin coincidencias para esta búsqueda.',
                              style: TextStyle(color: AppColors.textMuted),
                            ),
                          ),
                        )
                      : ListView.separated(
                          itemCount: results.length,
                          separatorBuilder: (_, _) =>
                              const Divider(height: 1, color: AppColors.border),
                          itemBuilder: (context, index) {
                            final item = results[index];
                            return ListTile(
                              contentPadding: const EdgeInsets.symmetric(
                                horizontal: 8,
                                vertical: 4,
                              ),
                              title: Text(
                                item.title,
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  color: AppColors.textPrimary,
                                  fontWeight: FontWeight.w600,
                                  fontSize: 14,
                                ),
                              ),
                              subtitle: Text(
                                '${item.areaLabel} · ${item.subtitle}',
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  color: AppColors.textMuted,
                                  fontSize: 12,
                                ),
                              ),
                              trailing: const Icon(
                                Icons.arrow_forward_ios,
                                size: 14,
                                color: AppColors.textMuted,
                              ),
                              onTap: () {
                                Navigator.of(context).pop();
                                context.go(item.routePath);
                              },
                            );
                          },
                        ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
