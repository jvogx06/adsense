import { describe, expect, it } from "vitest";
import { programmaticPages, programmaticHrefs } from "@/content/programmatic/generated";
import { programmaticPageSchema, pageHref } from "@/content/programmatic/schema";
import { getSource } from "@/data/sources/registry";
import { getContent } from "@/lib/content/registry";

describe("programmatic pages", () => {
  it("every page validates and is registered", () => {
    for (const p of programmaticPages) {
      expect(() => programmaticPageSchema.parse(p)).not.toThrow();
      expect(getContent(pageHref(p)).metaTitle).toBe(p.metaTitle);
      expect(programmaticHrefs).toContain(pageHref(p));
    }
  });

  it("every cited source resolves", () => {
    for (const p of programmaticPages) {
      for (const id of p.sourceIds) expect(getSource(id), `${p.slug}: ${id}`).toBeDefined();
      if (p.family === "running-costs") {
        for (const pr of [...p.presets, ...p.cyclePresets]) expect(p.sourceIds).toContain(pr.sourceId);
      }
    }
  });

  it("running-cost pages use exactly one preset mode", () => {
    const base = programmaticPages.find((p) => p.family === "running-costs")!;
    expect(() => programmaticPageSchema.parse({ ...base, cyclePresets: [] , presets: [] })).toThrow();
    expect(() =>
      programmaticPageSchema.parse({
        ...base,
        cyclePresets: [{ label: "x", kWhPerCycle: 1, cyclesPerWeek: 3, sourceId: base.sourceIds[0], note: "n" }],
      }),
    ).toThrow();
  });

  it("no two pages target the same primary keyword", () => {
    const kw = programmaticPages.map((p) => p.primaryKeyword.toLowerCase());
    expect(new Set(kw).size).toBe(kw.length);
  });
});
