import { z } from "zod";
import { isoDate, sourceRecordSchema } from "@/lib/validation/schemas";

/**
 * Programmatic page families ("plantilla + datos").
 *
 * Each page is ONE JSON file under src/content/programmatic/<family>/<slug>.json.
 * `pnpm gen` (also run automatically before `build`) validates every file with
 * these schemas and writes `generated.ts`, which the content registry, source
 * registry, sitemap, search and the family's dynamic route read from.
 *
 * The factory adds pages by adding JSON — never by copying page components.
 * Every rule in AGENTS.md still applies: each number traces to a source declared
 * in the file (`sources`) or already in src/data/sources/registry.ts, and a page
 * must answer a genuinely different search than every other page (no
 * near-duplicates with a word swapped).
 */

const text = z.string().min(1).max(1200);
const kebab = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase kebab-case");

export const relatedLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().regex(/^\/[a-z0-9/-]*$/, "internal root-relative path"),
});

export const sectionSchema = z.object({
  /** Short, unique heading (becomes an H2 with an id). */
  heading: z.string().min(1).max(90),
  paragraphs: z.array(text).default([]),
  bullets: z.array(z.string().min(1).max(300)).default([]),
});

const pageBase = z.object({
  slug: kebab,
  title: z.string().min(10).max(90),
  metaTitle: z.string().min(10).max(65),
  description: z.string().min(70).max(165),
  primaryKeyword: z.string().min(3),
  aliases: z.array(z.string()).default([]),
  publishedAt: isoDate,
  updatedAt: isoDate,
  status: z.enum(["draft", "published-noindex", "published-index"]),
  noindexReason: z.string().nullable().default(null),
  /** Direct answer shown at the top (2-4 sentences, no invented figures). */
  answer: text,
  sections: z.array(sectionSchema).min(2),
  tips: z.array(z.string().min(1).max(300)).default([]),
  related: z.array(relatedLinkSchema).min(2),
  /** New source records this page introduces (merged into the source registry). */
  sources: z.array(sourceRecordSchema).default([]),
  /** Every source the page cites (new or existing ids). */
  sourceIds: z.array(z.string().min(1)).min(1),
});

/** One typical power/usage profile for an appliance, each with its own source. */
export const usagePresetSchema = z.object({
  label: z.string().min(1).max(60),
  watts: z.number().positive().max(50000),
  hoursPerDay: z.number().min(0).max(24),
  daysPerWeek: z.number().min(0).max(7).default(7),
  sourceId: z.string().min(1),
  /** What exactly the source says (scope), e.g. "rated input power of a 2.4 kW panel heater". */
  note: z.string().min(1).max(240),
});

/**
 * Per-cycle profile for appliances that sources measure per load (dishwasher,
 * washing machine, clothes dryer): energy per cycle, never invented watts × hours.
 */
export const cyclePresetSchema = z.object({
  label: z.string().min(1).max(60),
  kWhPerCycle: z.number().positive().max(20),
  /** Example only (the user edits it); copy the source's own assumption when it has one. */
  cyclesPerWeek: z.number().min(0).max(21),
  sourceId: z.string().min(1),
  /** What exactly the source says and how kWh per cycle was derived from it. */
  note: z.string().min(1).max(240),
});
export type CyclePreset = z.infer<typeof cyclePresetSchema>;

/** Family 1: "How much does it cost to run a <appliance> in Australia?" */
export const runningCostPageSchema = pageBase.extend({
  family: z.literal("running-costs"),
  /** Singular appliance name, e.g. "Electric heater". */
  appliance: z.string().min(2).max(60),
  /** Power-based presets (watts × hours). Exactly one of presets / cyclePresets is filled. */
  presets: z.array(usagePresetSchema).max(8).default([]),
  /** Per-cycle presets (kWh per load × loads per week). */
  cyclePresets: z.array(cyclePresetSchema).max(8).default([]),
});
export type RunningCostPage = z.infer<typeof runningCostPageSchema>;

export const programmaticPageSchema = z
  .discriminatedUnion("family", [runningCostPageSchema])
  .superRefine((p, ctx) => {
    if (p.family === "running-costs" && (p.presets.length > 0) === (p.cyclePresets.length > 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["presets"],
        message: "fill exactly one of presets (watts) or cyclePresets (kWh per cycle)",
      });
    }
  });
export type ProgrammaticPage = z.infer<typeof programmaticPageSchema>;

/** Families and their URL prefix / hub. */
export const FAMILIES = {
  "running-costs": {
    hub: "/running-costs",
    hubTitle: "Appliance Running Costs",
  },
} as const;

export function pageHref(p: ProgrammaticPage): string {
  return `${FAMILIES[p.family].hub}/${p.slug}`;
}
