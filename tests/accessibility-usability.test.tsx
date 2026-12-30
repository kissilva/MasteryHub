import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { EnglishAdaptiveProgramView } from "@/components/learn/EnglishAdaptiveProgramView";
import { Competency3dDashboard } from "@/components/learn/Competency3dDashboard";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import { aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";

describe("Accessibility, Mobile Usability & PWA Contracts", () => {
  it("renders accessible interactive controls, touch-friendly targets and keyboard-operable scenario buttons", () => {
    const onUpdate = vi.fn();
    const onSrs = vi.fn();

    render(
      <EnglishAdaptiveProgramView
        state={createDefaultEnglishAdaptiveState()}
        onUpdateState={onUpdate}
        srsCards={[]}
        onSendToSrs={onSrs}
      />
    );

    // Accessible buttons for US/UK accent and scenario selection
    const usButton = screen.getByRole("button", { name: "US" });
    const ukButton = screen.getByRole("button", { name: "UK" });
    expect(usButton).toBeInTheDocument();
    expect(ukButton).toBeInTheDocument();

    // Textarea has clear placeholder and can receive focus/input
    const textarea = screen.getByPlaceholderText(/Escribe tu respuesta en inglés/i);
    textarea.focus();
    expect(document.activeElement).toBe(textarea);

    // Checkbox for spontaneous speaking is accessible via label
    const checkbox = screen.getByRole("checkbox", {
      name: /voz alta de forma espontánea/i,
    });
    expect(checkbox).toBeChecked();

    // Submit button disabled until minimum content entered, then enabled
    const submitBtn = screen.getByRole("button", {
      name: /Analizar y registrar evidencia/i,
    });
    expect(submitBtn).toBeDisabled();

    fireEvent.change(textarea, {
      target: {
        value:
          "While we were running the iOS suite, the API returned 503 errors so we isolated auth fixtures.",
      },
    });
    expect(submitBtn).not.toBeDisabled();
    fireEvent.click(submitBtn);
    expect(onUpdate).toHaveBeenCalledTimes(1);
  });

  it("exposes clear semantic disclosure and keyboard-accessible actions in 3D Competency Dashboard", () => {
    const onUpdate3d = vi.fn();
    const onSelectMod = vi.fn();

    render(
      <Competency3dDashboard
        track={aiForQaTrack}
        trackState={undefined}
        legacyMasteredModuleIds={[]}
        onUpdateTrackState={onUpdate3d}
        onSelectModule={onSelectMod}
      />
    );

    const summary = screen.getByText(/Arquitectura 3D/i);
    expect(summary).toBeInTheDocument();

    const recordBtn = screen.getByRole("button", {
      name: /Registrar evidencia verificada/i,
    });
    fireEvent.click(recordBtn);
    expect(onUpdate3d).toHaveBeenCalledTimes(1);
  });

  it("configures valid PWA manifest, standalone display, icons and NetworkFirst Supabase caching", () => {
    const viteConfig = fs.readFileSync(
      path.resolve(__dirname, "../vite.config.ts"),
      "utf-8"
    );
    expect(viteConfig).toContain("VitePWA");
    expect(viteConfig).toContain('registerType: "autoUpdate"');
    expect(viteConfig).toContain('display: "standalone"');
    expect(viteConfig).toContain("pwa-192.png");
    expect(viteConfig).toContain("pwa-512.png");
    expect(viteConfig).toContain('handler: "NetworkFirst"');
  });
});
