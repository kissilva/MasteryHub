import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import '../../../../domain/models/user_progress_models.dart';
import '../../../core/theme/app_theme.dart';
import '../../hub_state/hub_view_model.dart';

class CornellScreen extends StatefulWidget {
  const CornellScreen({
    super.key,
    required this.viewModel,
    this.initialNoteId,
    this.draftTitle,
    this.draftLinkType,
    this.draftLinkId,
    this.draftLinkLabel,
  });

  final HubViewModel viewModel;
  final String? initialNoteId;
  final String? draftTitle;
  final String? draftLinkType;
  final String? draftLinkId;
  final String? draftLinkLabel;

  @override
  State<CornellScreen> createState() => _CornellScreenState();
}

class _CornellScreenState extends State<CornellScreen> {
  String _selectedId = 'new';
  String _search = '';
  String? _titleError;

  final TextEditingController _titleCtrl = TextEditingController();
  final TextEditingController _tagsCtrl = TextEditingController();
  final TextEditingController _recallCtrl = TextEditingController();
  final TextEditingController _notesCtrl = TextEditingController();
  final TextEditingController _summaryCtrl = TextEditingController();

  String _date = DateTime.now().toIso8601String().substring(0, 10);
  String _linkType = 'general';
  String? _linkId;
  String? _linkLabel;

  @override
  void initState() {
    super.initState();
    _syncFromRouteParams();
  }

  @override
  void didUpdateWidget(covariant CornellScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.initialNoteId != oldWidget.initialNoteId ||
        widget.draftTitle != oldWidget.draftTitle) {
      _syncFromRouteParams();
    }
  }

  void _syncFromRouteParams() {
    final notes = widget.viewModel.progress?.cornellNotes ?? const [];
    if (widget.draftTitle != null && widget.draftTitle!.isNotEmpty) {
      _startNew(
        title: widget.draftTitle!,
        linkType: widget.draftLinkType ?? 'general',
        linkId: widget.draftLinkId,
        linkLabel: widget.draftLinkLabel,
      );
      return;
    }
    if (widget.initialNoteId != null) {
      final found =
          notes.where((n) => n.id == widget.initialNoteId).firstOrNull;
      if (found != null) {
        _loadNote(found);
        return;
      }
    }
    if (notes.isNotEmpty) {
      _loadNote(notes.first);
    } else {
      _startNew();
    }
  }

  void _loadNote(CornellNote note) {
    _selectedId = note.id;
    _titleCtrl.text = note.title;
    _tagsCtrl.text = note.tags.join(', ');
    _recallCtrl.text = note.recall;
    _notesCtrl.text = note.notes;
    _summaryCtrl.text = note.summary;
    _date = note.date;
    _linkType = note.linkType;
    _linkId = note.linkId;
    _linkLabel = note.linkLabel;
  }

  void _startNew({
    String title = '',
    String linkType = 'general',
    String? linkId,
    String? linkLabel,
  }) {
    _selectedId = 'new';
    _titleCtrl.text = title;
    _tagsCtrl.clear();
    _recallCtrl.clear();
    _notesCtrl.clear();
    _summaryCtrl.clear();
    _date = DateTime.now().toIso8601String().substring(0, 10);
    _linkType = linkType;
    _linkId = linkId;
    _linkLabel = linkLabel;
  }

  @override
  void dispose() {
    _titleCtrl.dispose();
    _tagsCtrl.dispose();
    _recallCtrl.dispose();
    _notesCtrl.dispose();
    _summaryCtrl.dispose();
    super.dispose();
  }

  Future<void> _saveNote(BuildContext context) async {
    if (_titleCtrl.text.trim().isEmpty) {
      setState(() => _titleError = 'Ingresa un título antes de guardar.');
      return;
    }
    setState(() => _titleError = null);
    final tags = _tagsCtrl.text
        .split(',')
        .map((e) => e.trim())
        .where((e) => e.isNotEmpty)
        .toList();
    final saved = await widget.viewModel.upsertCornellNote(
      id: _selectedId == 'new' ? null : _selectedId,
      title: _titleCtrl.text,
      date: _date,
      tags: tags,
      recall: _recallCtrl.text,
      notes: _notesCtrl.text,
      summary: _summaryCtrl.text,
      linkType: _linkType,
      linkId: _linkId,
      linkLabel: _linkLabel,
    );
    setState(() => _selectedId = saved.id);
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Nota Cornell guardada localmente'),
          duration: Duration(seconds: 1),
        ),
      );
    }
  }

  Future<void> _copyMarkdown(BuildContext context) async {
    final md = '''# ${_titleCtrl.text.trim()}
- Fecha: $_date
${_linkLabel != null ? '- Vínculo: $_linkLabel\n' : ''}
## Recall
${_recallCtrl.text.trim()}

## Notes
${_notesCtrl.text.trim()}

## Summary
> ${_summaryCtrl.text.trim()}
''';
    await Clipboard.setData(ClipboardData(text: md));
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Nota Cornell copiada en Markdown'),
          duration: Duration(seconds: 1),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: widget.viewModel,
      builder: (context, _) {
        final notes = widget.viewModel.progress?.cornellNotes ?? const [];
        final filtered = notes.where((n) {
          final q = _search.trim().toLowerCase();
          if (q.isEmpty) return true;
          return '${n.title} ${n.recall} ${n.notes} ${n.summary} ${n.tags.join(' ')}'
              .toLowerCase()
              .contains(q);
        }).toList();

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1160),
            child: LayoutBuilder(
              builder: (context, constraints) {
                final isWide = constraints.maxWidth >= 860;
                if (isWide) {
                  return Padding(
                    padding: const EdgeInsets.all(20),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        FocusTraversalGroup(
                          child: SizedBox(
                            width: 300,
                            child: _buildSidebarList(filtered),
                          ),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: FocusTraversalGroup(
                            child: _buildEditor(context, isWideEditor: true),
                          ),
                        ),
                      ],
                    ),
                  );
                }

                return ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: DropdownButtonFormField<String>(
                            isExpanded: true,
                            initialValue:
                                notes.any((n) => n.id == _selectedId)
                                    ? _selectedId
                                    : null,
                            decoration: const InputDecoration(
                              labelText: 'Seleccionar nota Cornell',
                            ),
                            items: notes
                                .map(
                                  (n) => DropdownMenuItem(
                                    value: n.id,
                                    child: Text(
                                      n.title,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                  ),
                                )
                                .toList(),
                            onChanged: (value) {
                              final found = notes
                                  .where((n) => n.id == value)
                                  .firstOrNull;
                              if (found != null) {
                                setState(() => _loadNote(found));
                              }
                            },
                          ),
                        ),
                        const SizedBox(width: 8),
                        FilledButton.icon(
                          onPressed: () => setState(() => _startNew()),
                          icon: const Icon(Icons.add, size: 18),
                          label: const Text('Nueva'),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    _buildEditor(context, isWideEditor: false),
                  ],
                );
              },
            ),
          ),
        );
      },
    );
  }

  Widget _buildSidebarList(List<CornellNote> filtered) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        FilledButton.icon(
          onPressed: () => setState(() => _startNew()),
          icon: const Icon(Icons.add, size: 18),
          label: const Text('Nueva Nota Cornell'),
        ),
        const SizedBox(height: 10),
        TextField(
          onChanged: (v) => setState(() => _search = v),
          decoration: const InputDecoration(
            labelText: 'Buscar notas',
            prefixIcon: Icon(Icons.search),
          ),
        ),
        const SizedBox(height: 10),
        Expanded(
          child: ListView.separated(
            itemCount: filtered.length,
            separatorBuilder: (_, _) => const SizedBox(height: 8),
            itemBuilder: (context, index) {
              final note = filtered[index];
              final isSelected = note.id == _selectedId;
              return Card(
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(14),
                  side: BorderSide(
                    color: isSelected ? AppColors.amber : AppColors.border,
                  ),
                ),
                child: ListTile(
                  selected: isSelected,
                  selectedTileColor: AppColors.surfaceElevated,
                  title: Text(
                    note.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  subtitle: Text(
                    '${note.date}${note.linkLabel != null ? ' · ${note.linkLabel}' : ''}',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 11,
                      color: AppColors.textMuted,
                    ),
                  ),
                  trailing: isSelected
                      ? const Icon(
                          Icons.check,
                          size: 16,
                          color: AppColors.amber,
                        )
                      : null,
                  onTap: () => setState(() {
                    _titleError = null;
                    _loadNote(note);
                  }),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  Widget _buildEditor(BuildContext context, {required bool isWideEditor}) {
    final recallBox = Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.amber.withValues(alpha: 0.05),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.amber.withValues(alpha: 0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'RECALL · Claves y preguntas',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: AppColors.amber,
            ),
          ),
          const SizedBox(height: 8),
          TextField(
            controller: _recallCtrl,
            maxLines: 10,
            decoration: const InputDecoration(
              labelText: 'RECALL · Claves y preguntas',
              hintText: 'Palabras clave y preguntas de recuperación activa...',
            ),
          ),
        ],
      ),
    );

    final notesBox = Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.bg,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'NOTES · Apuntes principales',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
          const SizedBox(height: 8),
          TextField(
            controller: _notesCtrl,
            maxLines: 10,
            decoration: const InputDecoration(
              labelText: 'NOTES · Apuntes principales',
              hintText: 'Apuntes detallados, listas, código y ejemplos...',
            ),
          ),
        ],
      ),
    );

    return Card(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Wrap(
              spacing: 8,
              runSpacing: 8,
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Semantics(
                  header: true,
                  child: Text(
                    _linkLabel != null
                        ? 'Hoja Cornell · $_linkLabel'
                        : 'Hoja Cornell (Walter Pauk)',
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    IconButton(
                      tooltip: 'Copiar nota en Markdown',
                      onPressed: () => _copyMarkdown(context),
                      icon: const Icon(Icons.copy),
                    ),
                    if (_selectedId != 'new')
                      IconButton(
                        tooltip: 'Eliminar nota Cornell',
                        onPressed: () async {
                          final id = _selectedId;
                          await widget.viewModel.deleteCornellNote(id);
                          setState(() => _startNew());
                          if (context.mounted) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(
                                content: Text('Nota Cornell eliminada'),
                                duration: Duration(seconds: 1),
                              ),
                            );
                          }
                        },
                        icon: const Icon(
                          Icons.delete_outline,
                          color: AppColors.rose,
                        ),
                      ),
                    FilledButton.icon(
                      onPressed: () => _saveNote(context),
                      icon: const Icon(Icons.save_outlined, size: 16),
                      label: const Text('Guardar'),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _titleCtrl,
              onChanged: (_) {
                if (_titleError != null) setState(() => _titleError = null);
              },
              decoration: InputDecoration(
                labelText: 'Tema o título *',
                hintText: 'Ej. Screenplay Pattern — Waits explícitos',
                errorText: _titleError,
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _tagsCtrl,
              decoration: const InputDecoration(
                labelText: 'Etiquetas (separadas por coma)',
                hintText: 'screenplay, waits, qa',
              ),
            ),
            const SizedBox(height: 14),
            if (isWideEditor)
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(flex: 4, child: recallBox),
                  const SizedBox(width: 12),
                  Expanded(flex: 8, child: notesBox),
                ],
              )
            else ...[
              recallBox,
              const SizedBox(height: 12),
              notesBox,
            ],
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: AppColors.rose.withValues(alpha: 0.06),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: AppColors.rose.withValues(alpha: 0.35),
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'SUMMARY · Síntesis final',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: AppColors.rose,
                    ),
                  ),
                  const SizedBox(height: 8),
                  TextField(
                    controller: _summaryCtrl,
                    maxLines: 3,
                    decoration: const InputDecoration(
                      labelText: 'SUMMARY · Síntesis final',
                      hintText:
                          'Resume en 2–3 frases lo esencial que debes retener...',
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
