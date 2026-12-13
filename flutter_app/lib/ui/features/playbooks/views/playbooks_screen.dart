import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../../domain/models/hub_content_models.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class PlaybooksScreen extends StatefulWidget {
  const PlaybooksScreen({
    super.key,
    required this.viewModel,
    this.initialPlaybookId,
  });

  final HubViewModel viewModel;
  final String? initialPlaybookId;

  @override
  State<PlaybooksScreen> createState() => _PlaybooksScreenState();
}

class _PlaybooksScreenState extends State<PlaybooksScreen> {
  String _query = '';
  String _category = 'all';
  String? _selectedId;

  static const Map<String, String> _categoryLabels = {
    'all': 'Todos',
    'troubleshooting': 'Troubleshooting',
    'tooling': 'Tooling',
    'copilot': 'Copilot',
    'architecture': 'Arquitectura QA',
    'strategy': 'Estrategia',
  };

  @override
  void initState() {
    super.initState();
    _selectedId = widget.initialPlaybookId;
  }

  @override
  void didUpdateWidget(covariant PlaybooksScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.initialPlaybookId != null &&
        widget.initialPlaybookId != oldWidget.initialPlaybookId) {
      _selectedId = widget.initialPlaybookId;
    }
  }

  Future<void> _copyText(BuildContext context, String text) async {
    await Clipboard.setData(ClipboardData(text: text));
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Copiado al portapapeles'),
          duration: Duration(seconds: 1),
        ),
      );
    }
  }

  Future<void> _showCreateDialog(BuildContext context) async {
    final titleCtrl = TextEditingController();
    final subCtrl = TextEditingController();
    final bodyCtrl = TextEditingController();
    final cmdCtrl = TextEditingController();
    var selectedCategory = 'troubleshooting';
    String? titleError;

    await showDialog<void>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          backgroundColor: AppColors.surface,
          title: const Text('Nuevo Playbook Técnico'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titleCtrl,
                  onChanged: (_) {
                    if (titleError != null) {
                      setDialogState(() => titleError = null);
                    }
                  },
                  decoration: InputDecoration(
                    labelText: 'Título *',
                    errorText: titleError,
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: subCtrl,
                  decoration: const InputDecoration(labelText: 'Subtítulo'),
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  initialValue: selectedCategory,
                  decoration: const InputDecoration(labelText: 'Categoría'),
                  items: _categoryLabels.entries
                      .where((e) => e.key != 'all')
                      .map(
                        (e) => DropdownMenuItem(
                          value: e.key,
                          child: Text(e.value),
                        ),
                      )
                      .toList(),
                  onChanged: (v) {
                    if (v != null) setDialogState(() => selectedCategory = v);
                  },
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: bodyCtrl,
                  maxLines: 4,
                  decoration: const InputDecoration(
                    labelText: 'Causa raíz y solución',
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: cmdCtrl,
                  decoration: const InputDecoration(
                    labelText: 'Comando o prompt rápido (opcional)',
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: const Text('Cancelar'),
            ),
            FilledButton(
              onPressed: () async {
                if (titleCtrl.text.trim().isEmpty) {
                  setDialogState(
                    () => titleError = 'El título es obligatorio.',
                  );
                  return;
                }
                await widget.viewModel.addCustomPlaybook(
                  title: titleCtrl.text,
                  subtitle: subCtrl.text,
                  category: selectedCategory,
                  tags: [selectedCategory],
                  contentMarkdown: bodyCtrl.text,
                  commandText: cmdCtrl.text,
                );
                if (dialogContext.mounted) Navigator.of(dialogContext).pop();
              },
              child: const Text('Guardar'),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: widget.viewModel,
      builder: (context, _) {
        final all = widget.viewModel.allPlaybooks;
        final filtered = all.where((pb) {
          if (_category != 'all' && pb.category != _category) return false;
          final q = _query.trim().toLowerCase();
          if (q.isEmpty) return true;
          final cmds = pb.commands.map((c) => '${c.label} ${c.command}').join();
          return '${pb.title} ${pb.subtitle} ${pb.tags.join(' ')} ${pb.contentMarkdown} $cmds'
              .toLowerCase()
              .contains(q);
        }).toList();

        final selected = filtered.where((p) => p.id == _selectedId).firstOrNull ??
            filtered.firstOrNull;

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1160),
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          onChanged: (v) => setState(() => _query = v),
                          decoration: const InputDecoration(
                            labelText: 'Buscar error o comando',
                            hintText:
                                'WRITE_SECURITY_SETTINGS, relaxed-caps, pip, Copilot...',
                            prefixIcon: Icon(Icons.search),
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      FilledButton.icon(
                        onPressed: () => _showCreateDialog(context),
                        icon: const Icon(Icons.add, size: 18),
                        label: const Text('Nuevo'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: _categoryLabels.entries
                          .map(
                            (e) => Padding(
                              padding: const EdgeInsets.only(right: 8),
                              child: ChoiceChip(
                                label: Text(e.value),
                                selected: _category == e.key,
                                onSelected: (_) =>
                                    setState(() => _category = e.key),
                              ),
                            ),
                          )
                          .toList(),
                    ),
                  ),
                  const SizedBox(height: 14),
                  Expanded(
                    child: LayoutBuilder(
                      builder: (context, constraints) {
                        final isWide = constraints.maxWidth >= 820;
                        if (isWide) {
                          return Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              FocusTraversalGroup(
                                child: SizedBox(
                                  width: 320,
                                  child: _buildList(filtered, selected),
                                ),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: FocusTraversalGroup(
                                  child: selected == null
                                      ? const Center(
                                          child: Text(
                                            'Sin playbooks para este filtro.',
                                          ),
                                        )
                                      : _buildDetail(context, selected),
                                ),
                              ),
                            ],
                          );
                        }
                        return ListView(
                          children: [
                            for (final pb in filtered)
                              Padding(
                                padding: const EdgeInsets.only(bottom: 12),
                                child: _buildDetail(context, pb),
                              ),
                          ],
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildList(List<PlaybookEntry> items, PlaybookEntry? selected) {
    return ListView.separated(
      itemCount: items.length,
      separatorBuilder: (_, _) => const SizedBox(height: 8),
      itemBuilder: (context, index) {
        final pb = items[index];
        final isSelected = pb.id == selected?.id;
        return Card(
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
            side: BorderSide(
              color: isSelected ? AppColors.emerald : AppColors.border,
            ),
          ),
          child: ListTile(
            selected: isSelected,
            selectedTileColor: AppColors.surfaceElevated,
            title: Text(
              pb.title,
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
            ),
            subtitle: Text(
              pb.subtitle,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 12, color: AppColors.textMuted),
            ),
            trailing: isSelected
                ? const Icon(Icons.check, size: 16, color: AppColors.emerald)
                : null,
            onTap: () => setState(() => _selectedId = pb.id),
          ),
        );
      },
    );
  }

  Widget _buildDetail(BuildContext context, PlaybookEntry pb) {
    return Card(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Semantics(
                        header: true,
                        child: Text(
                          pb.title,
                          style: const TextStyle(
                            fontSize: 17,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        pb.subtitle,
                        style: const TextStyle(
                          fontSize: 13,
                          color: AppColors.textMuted,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: 'Crear nota Cornell desde este playbook',
                  onPressed: () {
                    final uri = Uri(
                      path: '/cornell',
                      queryParameters: {
                        'draftTitle': 'Playbook · ${pb.title}',
                        'linkType': 'playbook',
                        'linkId': pb.id,
                        'linkLabel': pb.title,
                      },
                    );
                    context.go(uri.toString());
                  },
                  icon: const Icon(Icons.book_outlined),
                ),
                if (pb.isCustom)
                  IconButton(
                    tooltip: 'Eliminar playbook propio',
                    onPressed: () =>
                        widget.viewModel.deleteCustomPlaybook(pb.id),
                    icon: const Icon(
                      Icons.delete_outline,
                      color: AppColors.rose,
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: pb.tags.map((t) => Chip(label: Text('#$t'))).toList(),
            ),
            const SizedBox(height: 14),
            SelectableText(
              pb.contentMarkdown,
              style: const TextStyle(
                fontSize: 13,
                height: 1.55,
                color: AppColors.textSecondary,
              ),
            ),
            if (pb.commands.isNotEmpty) ...[
              const SizedBox(height: 16),
              Semantics(
                header: true,
                child: const Text(
                  'Comandos y Prompts rápidos',
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700),
                ),
              ),
              const SizedBox(height: 8),
              for (final cmd in pb.commands)
                Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.bg,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                cmd.label,
                                style: const TextStyle(
                                  fontSize: 12,
                                  color: AppColors.textMuted,
                                ),
                              ),
                            ),
                            Semantics(
                              button: true,
                              label: 'Copiar ${cmd.label}',
                              child: TextButton.icon(
                                onPressed: () =>
                                    _copyText(context, cmd.command),
                                icon: const Icon(Icons.copy, size: 15),
                                label: const Text('Copiar'),
                              ),
                            ),
                          ],
                        ),
                        SelectableText(
                          cmd.command,
                          style: const TextStyle(
                            fontFamily: 'monospace',
                            fontSize: 12,
                            color: AppColors.emerald,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
            if (pb.links.isNotEmpty) ...[
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: pb.links
                    .map(
                      (link) => OutlinedButton.icon(
                        onPressed: () async {
                          final uri = Uri.tryParse(link.url);
                          if (uri != null) {
                            await launchUrl(
                              uri,
                              mode: LaunchMode.externalApplication,
                            );
                          }
                        },
                        icon: const Icon(Icons.open_in_new, size: 14),
                        label: Text(link.title),
                      ),
                    )
                    .toList(),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
