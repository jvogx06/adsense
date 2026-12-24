import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/templates/ArticleLayout";
import { DataTable } from "@/components/content/DataTable";
import { Checklist, Callout } from "@/components/content/callouts";
import { pageMetadata } from "@/lib/seo/metadata";

const SLUG = "/renovations/ceiling-insulation-cost";

export const metadata: Metadata = pageMetadata(SLUG);

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      breadcrumbs={[
        { name: "Renovations", href: "/renovations" },
        { name: "Ceiling Insulation Cost", href: SLUG },
      ]}
      answer={
        <p>
          Airtasker&apos;s cost guide lists ceiling (loft) insulation at about A$7–A$10 per m² for
          glass wool batts and A$12 per m² for reflective foil, or roughly A$1,000–A$1,500 for a
          100 m² roof. In Victoria, the Victorian Energy Upgrades program offers discounts of up to
          A$1,500 in Melbourne and A$2,100 in regional areas for uninsulated or under-insulated
          ceilings.
        </p>
      }
      related={[
        { label: "Electric heater running cost", href: "/running-costs/electric-heater" },
        { label: "Reverse cycle air conditioner running cost", href: "/air-conditioning/reverse-cycle-running-cost" },
        { label: "Roof replacement cost", href: "/renovations/roof-replacement-cost" },
        { label: "Renovation costs hub", href: "/renovations" },
      ]}
    >
      <h2 id="per-m2">Price per square metre by insulation type</h2>
      <p>
        These are per-m² prices for ceiling (loft) insulation from a national cost guide. They are
        published ranges, not quotes, and the guide was last updated in February 2025, so recent
        quotes may be higher.
      </p>
      <DataTable
        caption="Ceiling (loft) insulation cost per m² (Airtasker, updated February 2025)"
        columns={[
          { key: "type", header: "Insulation type" },
          { key: "price", header: "Cost per m²", numeric: true },
        ]}
        rows={[
          { type: "Glass wool batts", price: "A$7–A$10" },
          { type: "Reflective foil", price: "A$12" },
          { type: "Acoustic", price: "A$10" },
          { type: "Roof sarking", price: "A$2.50–A$13" },
        ]}
        sourceId="airtasker-insulation-cost-2025"
        footnote="The same guide's text gives a wider A$7–A$15 per m² for loft insulation. Labour is listed at A$40–A$150 per hour."
      />
      <p>
        For a whole roof, the guide gives A$1,000–A$1,500 for a 100 m² roof. Its figure for
        insulating a whole home (walls and floors included) is far wider, A$1,300–A$14,900,
        because the scope is much bigger than the ceiling alone.
      </p>

      <h2 id="r-value">Which R-value to ask for</h2>
      <p>
        The R-value measures how well insulation resists heat flow: higher is better. The ACT
        Government recommends ceiling insulation of at least R5 in Canberra&apos;s cold climate.
        Victoria treats a ceiling with less than R2.0 (about 90 mm or less) as under-insulated, so
        a thin, old layer can often be topped up rather than left as it is.
      </p>

      <h2 id="discounts">Discounts in Victoria</h2>
      <p>
        Victorian Energy Upgrades offers ceiling insulation discounts of up to A$1,500 in
        metropolitan Melbourne and A$2,100 in regional Victoria, based on an average 150 m² house.
        The program expects the discount to cut installation cost by roughly 30–50%, and you pay a
        minimum of A$200 (incl. GST). It says upgrading ceiling insulation can save a household
        more than A$400 a year on energy bills.
      </p>
      <Checklist
        title="Victorian discount conditions (energy.vic.gov.au, December 2026)"
        items={[
          "The ceiling is uninsulated or under-insulated (below R2.0).",
          "Hazards such as halogen downlights or unsafe wiring are fixed first.",
          "An accredited VEU provider does the installation.",
        ]}
      />

      <h2 id="safety">Extra costs to plan for</h2>
      <ul>
        <li>
          An electrical safety inspection before installation: the ACT Government says this may
          cost about A$200–A$500.
        </li>
        <li>Replacing halogen downlights with insulation-safe LED fittings before work starts.</li>
        <li>Removing old, damaged or contaminated insulation (quoted separately).</li>
        <li>Low or hard-to-reach roof spaces, which take more labour.</li>
      </ul>

      <Callout tone="info" title="Check the savings for your own heating">
        Insulation pays back through lower heating and cooling use. Compare what your heating
        costs now with the{" "}
        <Link href="/running-costs/electric-heater">electric heater running cost</Link> page.
      </Callout>
    </ArticleLayout>
  );
}
