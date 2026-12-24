import {
  assertValid,
  sourceRecordSchema,
  type SourceRecord,
} from "@/lib/validation/schemas";
import { programmaticPages } from "@/content/programmatic/generated";

/**
 * Source registry — every numeric or regulatory fact traces to one entry here.
 *
 * Each source appears exactly once. `checkedAt` is the date a human last
 * confirmed the source page. Reference/policy sources (referenceOnly) back the
 * trust/legal pages and are allowed to exist without a cost page citing them.
 *
 * Do NOT invent URLs, dates or organisations. When adding a new figure, add its
 * source here first, then reference it by `id` from a CostDatum or page.
 */
const CHECKED = "2026-09-20";

const records: SourceRecord[] = [
  // --- Renovation & trade cost references (hipages, commercial marketplace) ---
  {
    id: "hipages-bathroom-2026",
    title: "How much does a bathroom renovation cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_bathroom_renovation_cost",
    sourceType: "publisher",
    updatedAt: "2026-01-21",
    checkedAt: CHECKED,
    notes:
      "Commercial marketplace guide. National ranges; show date and scope, treat as one dated reference, not an official average.",
  },
  {
    id: "hipages-kitchen-2026",
    title: "How much does a kitchen renovation cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_kitchen_renovation_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
    notes: "Ballpark figures from a commercial marketplace guide.",
  },
  {
    id: "hipages-plumber-2026",
    title: "How much does a plumber cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_a_plumber_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "hipages-electrician-2026",
    title: "How much does an electrician cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_an_electrician_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "hipages-roof-restoration-2026",
    title: "How much does roof restoration cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_roof_restoration_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "hipages-roof-replacement-2026",
    title: "How much does roof replacement cost?",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_roof_replacement_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "hipages-home-renovation-2026",
    title: "The rising cost of home renovations",
    organisation: "hipages",
    url: "https://hipages.com.au/article/the_rising_cost_of_home_renovations",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },

  // --- Air conditioning (hipages, 2026) ---
  {
    id: "hipages-split-install-2026",
    title: "How much does it cost to install a split system air conditioner? [2026]",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_it_cost_to_install_a_split_system_air_conditioner",
    sourceType: "publisher",
    updatedAt: "2026-01-28",
    checkedAt: CHECKED,
    notes:
      "Commercial marketplace guide. Distinguishes system totals (supplied and installed) by system type from installation-only labour; keep scopes separate.",
  },
  {
    id: "hipages-ac-installation-2026",
    title: "How much does air conditioning installation cost? [2026]",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_air_conditioning_installation_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
    notes: "Installation-only labour context; not hardware price.",
  },
  {
    id: "hipages-ducted-ac-2026",
    title: "How much does ducted air conditioning cost? [2026]",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_ducted_air_conditioning_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "hipages-ac-service-2026",
    title: "How much does an air conditioning service cost? [2026]",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_an_air_conditioning_service_cost",
    sourceType: "publisher",
    publishedAt: "2026",
    checkedAt: CHECKED,
    notes: "Service/diagnosis context — distinct from repair or component replacement.",
  },
  {
    id: "hipages-switchboard-2026",
    title: "How much does it cost to replace a switchboard? [2026]",
    organisation: "hipages",
    url: "https://hipages.com.au/article/how_much_does_it_cost_to_replace_a_switchboard",
    sourceType: "publisher",
    updatedAt: "2026-01-23",
    checkedAt: CHECKED,
    notes: "Distinguishes hardware/unit context from installed replacement and rewiring scope.",
  },
  {
    id: "yellowpages-plumbing-2026",
    title: "Australian Plumbing Cost Guide [2026]",
    organisation: "Yellow Pages Australia",
    url: "https://www.yellowpages.com.au/articles/plumbers-gasfitters/australian-plumbing-cost-guide",
    sourceType: "publisher",
    publishedAt: "2025-01-06",
    updatedAt: "2026-04-30",
    checkedAt: "2026-12-16",
    notes: "Hourly rate $80–$200; call-out fee $80–$250; emergency call-out $150–$250+; emergency hourly $120–$250+; leaking taps or toilet repairs $80–$150; blocked drain repairs $150–$600; water heater installation or replacement $1,200–$4,500; solar hot water installation $3,000–$12,000. Ranges as published, not averages.",
  },
  {
    id: "yellowpages-hot-water-prices-2026",
    title: "Hot water system prices and installation costs [2026]",
    organisation: "Yellow Pages Australia",
    url: "https://www.yellowpages.com.au/articles/plumbers-gasfitters/hot-water-system-prices",
    sourceType: "publisher",
    publishedAt: "2025-05-08",
    updatedAt: "2026-05-01",
    checkedAt: "2026-12-24",
    notes: "Unit prices excluding installation (table headed 2025): electric storage $525–$2,000; electric instantaneous $750–$1,500; gas storage $880–$1,525; gas instantaneous $785–$1,625; solar roof-mounted with electric booster $3,650–$5,050+; solar split with gas booster $4,950–$6,560+; heat pump $3,000–$4,000. Installation: electric replacement $500–$800, electric new $1,000–$3,000; gas replacement $300–$700, gas new $1,000–$2,000; solar new $3,000–$7,000; heat pump new $1,000–$2,600 (no replacement figure for solar or heat pump).",
  },
  {
    id: "solar-vic-hot-water-rebate-2026",
    title: "Hot water rebate",
    organisation: "Solar Victoria (Victorian Government)",
    url: "https://www.solar.vic.gov.au/hot-water",
    sourceType: "government",
    updatedAt: "2026-10-20",
    checkedAt: "2026-12-24",
    notes: "Rebate of up to $1,000 for eligible heat pump and solar hot water products (up to $1,400 for locally made), 50% of the purchase price after STCs/VEECs, capped. Owner-occupiers, combined taxable income under $150,000, property under $3 million, existing system at least 3 years old, authorised retailer. With the rebate and a VEU discount upfront cost can fall by up to $1,960 (local) or $1,630 (other). Switching from gas to efficient electric hot water can save around $400 a year; water heating is 15–30% of household energy use.",
  },
  {
    id: "airtasker-insulation-cost-2025",
    title: "How much does insulation cost?",
    organisation: "Airtasker",
    url: "https://airtasker.com/au/costs/insulation/insulation-cost",
    sourceType: "publisher",
    updatedAt: "2025-02-19",
    checkedAt: "2026-12-24",
    notes: "Loft (ceiling) insulation per m² table: glass wool batts $7–$10; reflective foil $12; roof sarking $2.5–$13; acoustic $10. Text says loft insulation costs $7–$15 per m². Roof insulation $1,000–$1,500 for a 100 m² roof. Overall home insulation $1,300–$14,900 (median $8,100). Labour $40–$150 per hour. Page shows 'Last Updated on 19 February 2025'.",
  },
  {
    id: "veu-insulation-discounts-2026",
    title: "Insulation discounts",
    organisation: "Victorian Energy Upgrades (Victorian Government)",
    url: "https://www.energy.vic.gov.au/victorian-energy-upgrades/products/insulation-discounts",
    sourceType: "government",
    updatedAt: "2026-12-22",
    checkedAt: "2026-12-24",
    notes: "Ceiling insulation discounts of up to $1,500 in metropolitan Melbourne and $2,100 in regional Victoria (average 150 m² house); expected to cut installation cost by roughly 30–50%; minimum customer contribution $200 incl. GST. Eligible: uninsulated or under-insulated ceilings (below R2.0, about 90 mm or less); homes with hazards such as halogen downlights or unsafe wiring are ineligible until fixed. Upgrading ceiling insulation can save households more than $400 a year.",
  },
  {
    id: "act-ceiling-insulation-guide",
    title: "Making homes healthy all year – a guide to ceiling insulation",
    organisation: "ACT Government (Climate Choices)",
    url: "https://www.climatechoices.act.gov.au/policy-programs/sustainable-household-scheme/buyers-guides/making-homes-healthy-all-year-a-guide-to-ceiling-insulation",
    sourceType: "government",
    updatedAt: "2022-09-13",
    checkedAt: "2026-12-24",
    notes: "In Canberra, ceiling insulation should have an R-value of at least R5. An electrical safety inspection before installation may be in the range of $200–$500.",
  },
  {
    id: "energy-nsw-switchboard-2026",
    title: "Switchboard upgrades",
    organisation: "NSW Climate and Energy Action (NSW Government)",
    url: "https://energy.nsw.gov.au/households/upgrades/switchboard",
    sourceType: "government",
    updatedAt: "2026-12-03",
    checkedAt: "2026-12-16",
    notes: "Lists a switchboard upgrade at $1,500–$4,000 (switchboard and installation, varies with scope, model complexity and capacity). Reasons to upgrade: replacing an outdated fuse box, moving from a 60 or 100 amp panel to 200 amp, adding an EV charger, induction cooktop or central heat pump, homes 25+ years old with the original panel, flickering lights or buzzing. States there is no Australian Government incentive or rebate for switchboard upgrades.",
  },
  {
    id: "sa-gov-safety-switches-2023",
    title: "Safety switches",
    organisation: "Government of South Australia",
    url: "https://www.sa.gov.au/topics/energy-and-environment/safe-energy-use/using-electricity-safely/safety-switches",
    sourceType: "government",
    updatedAt: "2023-08-14",
    checkedAt: "2026-12-16",
    notes: "Safety switches cut supply quickly when a fault is detected; they are a back-up and do not prevent all shocks. Required by law for power points and lighting circuits in new homes and where circuits are added or altered. Test twice a year.",
  },
  {
    id: "wa-gov-switchboard-fuses-2024",
    title: "Switchboard panel repair work and asbestos safety – Fact sheet",
    organisation: "Government of Western Australia",
    url: "https://www.wa.gov.au/government/publications/switchboard-panel-repair-work-and-asbestos-safety-fact-sheet",
    sourceType: "government",
    updatedAt: "2024-11-25",
    checkedAt: "2026-12-16",
    notes: "Electrical workers must not replace semi-enclosed rewireable fuses with the same type and must fit a circuit breaker instead; there is no requirement to upgrade fuses when the repair does not involve fuse work. Title flags asbestos safety in switchboard panel work.",
  },

  // --- Solar & battery ---
  {
    id: "solarquotes-price-explorer",
    title: "Solar & battery Price Explorer",
    organisation: "SolarQuotes",
    url: "https://www.solarquotes.com.au/price-explorer/",
    sourceType: "publisher",
    updatedAt: "2026",
    checkedAt: CHECKED,
    notes:
      "Specialist publisher tool based on a large set of actual Australian installed-system observations, segmented by state and system size. Summarise with attribution; do not reproduce the database.",
  },
  {
    id: "solarquotes-battery-cost-2026",
    title: "Solar battery prices and system costs",
    organisation: "SolarQuotes",
    url: "https://www.solarquotes.com.au/battery-storage/cost/",
    sourceType: "publisher",
    updatedAt: "2026-05",
    checkedAt: CHECKED,
    notes:
      "Specialist publisher. Market context only; note rebate/GST and installation caveats. Never present as a generic quote.",
  },
  {
    id: "dcceew-battery-program",
    title: "Cheaper Home Batteries Program",
    organisation:
      "Department of Climate Change, Energy, the Environment and Water (DCCEEW)",
    url: "https://www.dcceew.gov.au/energy/programs/cheaper-home-batteries",
    sourceType: "government",
    checkedAt: CHECKED,
    notes:
      "Primary source for federal battery program rules, eligibility and effective dates.",
  },
  {
    id: "cer-battery-changes-dec-2026",
    title: "Changes announced to Cheaper Home Batteries Program (December 2026)",
    organisation: "Clean Energy Regulator (CER)",
    url: "https://cer.gov.au/news-and-media/news/2026/december/changes-announced-to-cheaper-home-batteries-program",
    sourceType: "regulator",
    publishedAt: "2026-12-11",
    checkedAt: "2026-12-15",
    notes:
      "Announced 11 December 2026, subject to regulations being made: 30% STC factor for 14–28 kWh from 1 March 2027; from 1 April 2027 only the first 25 kWh of usable capacity is eligible and the STC factor reduces quarterly; program finishes 31 December 2029.",
  },
  {
    id: "cer-record-growth-2026",
    title:
      "Record solar and battery growth shows clean energy transition accelerating (August 2026)",
    organisation: "Clean Energy Regulator (CER)",
    url: "https://cer.gov.au/news-and-media/media/2026/august/record-solar-and-battery-growth-shows-clean-energy-transition-accelerating",
    sourceType: "regulator",
    publishedAt: "2026-08",
    checkedAt: CHECKED,
  },
  {
    id: "cer-q2-2026",
    title: "Consumer energy resources — quarterly report, June quarter 2026",
    organisation: "Clean Energy Regulator (CER)",
    url: "https://cer.gov.au/markets/reports-and-data/quarterly-carbon-market-reports/quarterly-carbon-market-report-june-quarter-2026/consumer-energy-resources",
    sourceType: "regulator",
    publishedAt: "2026",
    checkedAt: CHECKED,
  },
  {
    id: "rec-registry-stc-calculator",
    title: "REC Registry — Small-scale Technology Certificate calculators",
    organisation: "Clean Energy Regulator — REC Registry",
    url: "https://www.rec-registry.gov.au/rec-registry/app/calculators/systemcalc",
    sourceType: "regulator",
    checkedAt: CHECKED,
    notes:
      "Official STC calculator. Users should confirm their real entitlement here with an accredited installer.",
  },
  {
    id: "energy-gov-au-batteries",
    title: "energy.gov.au — Batteries and the Cheaper Home Batteries Program",
    organisation: "Australian Government — energy.gov.au",
    url: "https://www.energy.gov.au/households/batteries",
    sourceType: "government",
    checkedAt: CHECKED,
    referenceOnly: true,
  },

  // --- Reference / policy (back the trust & legal pages) ---
  {
    id: "iab-au-fy26",
    title:
      "Internet advertising records strongest growth in four years, reaching $19.8 billion in FY26",
    organisation: "IAB Australia",
    url: "https://www.iabaustralia.com.au/news/internet-advertising-records-strongest-growth-in-four-years-reaching-19-8-billion-in-fy26/",
    sourceType: "industry",
    publishedAt: "2026",
    checkedAt: CHECKED,
    referenceOnly: true,
    notes: "Market-sizing context for positioning; not shown as a consumer cost.",
  },
  {
    id: "oaic-app-guidelines",
    title: "Australian Privacy Principles guidelines",
    organisation: "Office of the Australian Information Commissioner (OAIC)",
    url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines",
    sourceType: "government",
    checkedAt: CHECKED,
    referenceOnly: true,
  },
  {
    id: "google-adsense-policies",
    title: "AdSense Program policies",
    organisation: "Google",
    url: "https://support.google.com/adsense/answer/48182",
    sourceType: "policy",
    checkedAt: CHECKED,
    referenceOnly: true,
  },
  {
    id: "google-cmp-eea",
    title: "CMP requirements for serving ads in the EEA, UK and Switzerland",
    organisation: "Google",
    url: "https://support.google.com/adsense/answer/13554116",
    sourceType: "policy",
    checkedAt: CHECKED,
    referenceOnly: true,
  },
];

// Sources introduced by programmatic (JSON) pages — see src/content/programmatic.
for (const page of programmaticPages) {
  for (const src of page.sources) records.push(src);
}

// Validate every record and guard against duplicate ids at module load.
const seen = new Set<string>();
for (const record of records) {
  assertValid(sourceRecordSchema, record, `source "${record.id}"`);
  if (seen.has(record.id)) {
    throw new Error(`Duplicate source id: ${record.id}`);
  }
  seen.add(record.id);
}

export const sources: readonly SourceRecord[] = records;

const sourceById = new Map(records.map((r) => [r.id, r]));

export function getSource(id: string): SourceRecord | undefined {
  return sourceById.get(id);
}

/** Throwing lookup for build-time use where a missing source is a hard error. */
export function requireSource(id: string): SourceRecord {
  const record = sourceById.get(id);
  if (!record) {
    throw new Error(`Unknown source id: ${id}`);
  }
  return record;
}
