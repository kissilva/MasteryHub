import { describe, expect, it } from "vitest";
import { ENGLISH_CEFR_CURRICULUM } from "@/tracks/english-cefr-curriculum";
import { enqueueMapSrsCard } from "@/lib/mastery-repo";

describe("English CEFR Full Curriculum (A1 -> C2)", () => {
  it("cubre los 6 niveles A1-C2 con temas, canciones relacionadas, recursos HTTPS y rúbrica de 4 habilidades", () => {
    expect(ENGLISH_CEFR_CURRICULUM.guiasMetodologicas).toHaveLength(3);
    expect(ENGLISH_CEFR_CURRICULUM.niveles.map((n) => n.nivel)).toEqual([
      "A1",
      "A2",
      "B1",
      "B2",
      "C1",
      "C2",
    ]);

    const topicIds = new Set<string>();
    for (const lvl of ENGLISH_CEFR_CURRICULUM.niveles) {
      expect(lvl.temasDetallados.length).toBeGreaterThanOrEqual(2);
      expect(lvl.recursos.length).toBeGreaterThanOrEqual(2);

      for (const topic of lvl.temasDetallados) {
        expect(topicIds.has(topic.id)).toBe(false);
        topicIds.add(topic.id);
        expect(topic.explicacion.trim().length).toBeGreaterThan(30);
        expect(topic.estructura.trim().length).toBeGreaterThan(10);
        expect(topic.ejemplo.trim().length).toBeGreaterThan(10);
        expect(topic.cancionRelacionada.titulo.trim().length).toBeGreaterThan(2);
        expect(topic.cancionRelacionada.artista.trim().length).toBeGreaterThan(1);
        expect(topic.cancionRelacionada.porQueSirve.trim().length).toBeGreaterThan(15);
      }

      for (const rec of lvl.recursos) {
        expect(rec.url.startsWith("https://")).toBe(true);
      }

      expect(lvl.criteriosEvaluacion.listening.length).toBeGreaterThan(20);
      expect(lvl.criteriosEvaluacion.reading.length).toBeGreaterThan(20);
      expect(lvl.criteriosEvaluacion.speaking.length).toBeGreaterThan(20);
      expect(lvl.criteriosEvaluacion.writing.length).toBeGreaterThan(20);
    }
  });

  it("permite enviar temas del currículo A1-C2 a SRS Caja 1 sin duplicados", () => {
    const topic = ENGLISH_CEFR_CURRICULUM.niveles[3].temasDetallados[0];
    const now = new Date("2026-12-20T12:00:00.000Z");

    const first = enqueueMapSrsCard(
      [],
      {
        trackId: "english-progressive",
        mapId: topic.id,
        mapTitle: `B2 · ${topic.tema}`,
        front: `[B2] ${topic.tema}`,
        back: topic.ejemplo,
      },
      now
    );
    expect(first.added).toBe(true);
    expect(first.card.box).toBe(1);

    const dup = enqueueMapSrsCard(
      first.cards,
      {
        trackId: "english-progressive",
        mapId: topic.id,
        mapTitle: `B2 · ${topic.tema}`,
        front: "Otro texto",
        back: topic.ejemplo,
      },
      now
    );
    expect(dup.added).toBe(false);
    expect(dup.cards).toHaveLength(1);
  });
});
