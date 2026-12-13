import { getAllTrackModules } from "@/tracks";
import type { LearningTrack, TrackProgress } from "@/types/learning";

function escapePipe(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\n+/g, " ").trim();
}

export function buildTrackMarkdownExport(
  track: LearningTrack,
  progress: TrackProgress
): string {
  const allModules = getAllTrackModules(track);
  const totalCount = allModules.length;
  const masteredSet = new Set(progress.masteredModuleIds);
  const masteredModules = allModules.filter((m) => masteredSet.has(m.module.id));
  const completionPct =
    totalCount > 0 ? Math.round((masteredModules.length / totalCount) * 100) : 0;

  const dueCount = progress.srsCards.filter(
    (c) => new Date(c.nextReviewAt).getTime() <= Date.now()
  ).length;

  // Aggregate recurring concepts
  const conceptCounts = new Map<string, number>();
  for (const entry of progress.gapLog) {
    const key = entry.concept.trim();
    conceptCounts.set(key, (conceptCounts.get(key) ?? 0) + 1);
  }

  const lines: string[] = [
    `# Mastery Hub — ${track.title}`,
    `> ${track.subtitle}`,
    "",
    `- **Fecha de exportación:** ${new Date().toLocaleString("es-ES")}`,
    `- **Nivel estimado:** ${progress.estimatedLevel ?? "Sin diagnóstico aún"}`,
    `- **Progreso de dominio (100% estricto):** ${masteredModules.length} / ${totalCount} módulos (${completionPct}%)`,
    `- **Tarjetas SRS activas:** ${progress.srsCards.length} (${dueCount} pendientes hoy)`,
    "",
    "## Temas Dominados (100%)",
  ];

  if (masteredModules.length === 0) {
    lines.push("_Todavía no hay módulos dominados al 100% en esta ruta._");
  } else {
    for (const item of masteredModules) {
      lines.push(`- [x] **${item.levelCode}** · ${item.module.title}`);
    }
  }

  lines.push("", "## Registro de Brechas y Errores Recurrentes");

  if (progress.gapLog.length === 0) {
    lines.push("_Sin brechas registradas aún. Completa una evaluación para auditar tu dominio._");
  } else {
    lines.push(
      "| Concepto | Repeticiones | Módulo | Explicación | Corrección / Versión Pulida | Estado |",
      "| --- | :---: | --- | --- | --- | :---: |"
    );

    for (const entry of progress.gapLog) {
      const count = conceptCounts.get(entry.concept.trim()) ?? 1;
      lines.push(
        `| ${escapePipe(entry.concept)} | ${count} | ${escapePipe(entry.moduleTitle)} | ${escapePipe(entry.explanation)} | ${escapePipe(entry.correction)} | ${entry.resolved ? "Resuelto" : "Activo"} |`
      );
    }
  }

  lines.push("", "## Tarjetas de Repaso Espaciado (Leitner SRS)");
  if (progress.srsCards.length === 0) {
    lines.push("_Sin tarjetas SRS todavía._");
  } else {
    lines.push(
      "| Pregunta / Reto (Front) | Respuesta Correcta (Back) | Caja | Próximo Repaso |",
      "| --- | --- | :---: | --- |"
    );
    for (const card of progress.srsCards) {
      lines.push(
        `| ${escapePipe(card.front)} | ${escapePipe(card.back)} | Caja ${card.box} | ${new Date(card.nextReviewAt).toLocaleDateString("es-ES")} |`
      );
    }
  }

  return lines.join("\n");
}
