import { describe, expect, it } from "vitest";
import { istqbPathTrack } from "@/tracks/istqb-path";
import {
  findIstqbRoadmapModule,
  istqbCtflV4Roadmap,
} from "@/tracks/istqb-ctfl-v4-roadmap";

describe("ISTQB CTFL v4.0 evaluated roadmap", () => {
  it("integrates all five modules into the existing ISTQB track with matching rubrics", () => {
    const trackModules = istqbPathTrack.levels.flatMap((level) => level.modules);
    const moduleIds = [
      "istqb-ctfl-1",
      "ctfl-v4-m2-sdlc",
      "ctfl-v4-m3-static",
      "istqb-ctfl-2",
      "istqb-ctfl-3",
    ];

    expect(istqbCtflV4Roadmap).toHaveLength(5);
    for (const [index, moduleId] of moduleIds.entries()) {
      const trackModule = trackModules.find((module) => module.id === moduleId);
      const roadmapModule = findIstqbRoadmapModule(moduleId);

      expect(trackModule?.rubricCriteria).toEqual(roadmapModule?.rubricCriteria);
      expect(
        roadmapModule?.rubricCriteria.reduce(
          (total, criterion) => total + criterion.weightPercent,
          0
        )
      ).toBe(100);
      expect(roadmapModule).toBe(istqbCtflV4Roadmap[index]);
    }
  });
});
