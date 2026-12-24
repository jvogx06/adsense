import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/templates/ArticleLayout";
import { DataTable } from "@/components/content/DataTable";
import { Checklist, Callout } from "@/components/content/callouts";
import { pageMetadata } from "@/lib/seo/metadata";

const SLUG = "/renovations/hot-water-system-replacement-cost";

export const metadata: Metadata = pageMetadata(SLUG);

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      breadcrumbs={[
        { name: "Renovations", href: "/renovations" },
        { name: "Hot Water System Replacement Cost", href: SLUG },
      ]}
      answer={
        <p>
          A like-for-like electric or gas storage unit is the cheapest swap: Yellow Pages lists
          units at about A$525–A$2,000 plus A$300–A$800 to install as a replacement. A heat pump
          unit is listed at A$3,000–A$4,000 plus A$1,000–A$2,600 to install, and solar systems at
          A$3,650–A$6,560+ plus A$3,000–A$7,000. Government discounts, such as Victoria&apos;s
          rebate of up to A$1,000, can cut the heat pump or solar price.
        </p>
      }
      related={[
        { label: "Electric hot water running cost", href: "/running-costs/electric-hot-water-system" },
        { label: "Plumber cost", href: "/trades/plumber-cost" },
        { label: "Switchboard upgrade cost", href: "/trades/switchboard-upgrade-cost" },
        { label: "Renovation costs hub", href: "/renovations" },
      ]}
    >
      <h2 id="unit-prices">Unit prices by system type</h2>
      <p>
        These are prices for the hot water unit itself, before installation. They are the
        published ranges, not averages, and the source labels its price table 2025 even though
        the article was updated in May 2026.
      </p>
      <DataTable
        caption="Hot water unit prices, excluding installation (Yellow Pages, updated May 2026)"
        columns={[
          { key: "system", header: "System" },
          { key: "type", header: "Type" },
          { key: "price", header: "Unit price", numeric: true },
        ]}
        rows={[
          { system: "Electric", type: "Storage tank", price: "A$525–A$2,000" },
          { system: "Electric", type: "Instantaneous (continuous flow)", price: "A$750–A$1,500" },
          { system: "Gas", type: "Storage tank", price: "A$880–A$1,525" },
          { system: "Gas", type: "Instantaneous (continuous flow)", price: "A$785–A$1,625" },
          { system: "Heat pump", type: "Integrated or split", price: "A$3,000–A$4,000" },
          { system: "Solar", type: "Roof-mounted, electric booster", price: "A$3,650–A$5,050+" },
          { system: "Solar", type: "Split system, gas booster", price: "A$4,950–A$6,560+" },
        ]}
        sourceId="yellowpages-hot-water-prices-2026"
        footnote="Unit only. Installation, removal of the old unit and any electrical or gas work are extra."
      />

      <h2 id="installation">Installation: replacement vs new installation</h2>
      <p>
        Swapping a unit into the same spot with the same fuel is the cheap case. Changing fuel or
        location counts as a new installation and costs more, because pipes, a gas line or a new
        electrical circuit may be needed.
      </p>
      <DataTable
        caption="Estimated installation cost (Yellow Pages, updated May 2026)"
        columns={[
          { key: "system", header: "System" },
          { key: "replacement", header: "Like-for-like replacement", numeric: true },
          { key: "newInstall", header: "New installation", numeric: true },
        ]}
        rows={[
          { system: "Electric", replacement: "A$500–A$800", newInstall: "A$1,000–A$3,000" },
          { system: "Gas", replacement: "A$300–A$700", newInstall: "A$1,000–A$2,000" },
          { system: "Heat pump", replacement: "Not listed", newInstall: "A$1,000–A$2,600" },
          { system: "Solar", replacement: "Not listed", newInstall: "A$3,000–A$7,000" },
        ]}
        sourceId="yellowpages-hot-water-prices-2026"
        footnote="The source gives no like-for-like figure for heat pump or solar systems."
      />
      <p>
        Adding the two published ranges together gives a rough before-discount budget: about
        A$1,025–A$2,800 for an electric storage swap, A$1,180–A$2,225 for a gas storage swap and
        A$4,000–A$6,600 for a heat pump. This is simple addition of the source&apos;s ranges, not
        a quote; real prices depend on the job.
      </p>

      <h2 id="rebates">Discounts that lower heat pump and solar prices</h2>
      <p>
        Heat pump and solar water heaters can earn federal small-scale technology certificates
        (STCs), and some states add their own discount. In Victoria, Solar Victoria offers a
        rebate of up to A$1,000 (up to A$1,400 for locally made products), set at 50% of the
        purchase price after STC and VEEC discounts. With a VEU discount as well, it says upfront
        costs can fall by up to A$1,960 for a locally made system or A$1,630 for others.
      </p>
      <Checklist
        title="Victorian rebate conditions (Solar Victoria, October 2026)"
        items={[
          "You own and live in the existing home.",
          "Combined taxable income of all owners is under A$150,000 a year.",
          "The property is worth under A$3 million.",
          "The system being replaced is at least 3 years old.",
          "You use an authorised retailer and an eligible product.",
        ]}
      />
      <p>
        Solar Victoria also estimates that switching from gas to an efficient electric hot water
        system can save around A$400 a year, and that water heating is 15–30% of household energy
        use. Other states run different schemes, so check your state&apos;s energy website before
        you buy.
      </p>

      <h2 id="choosing">Questions to ask before you replace</h2>
      <ul>
        <li>Is it a like-for-like swap, or are you changing fuel or location (a new installation)?</li>
        <li>Does the quote include removing and disposing of the old unit?</li>
        <li>For a heat pump: has the installer checked your switchboard and outdoor space?</li>
        <li>Has the discount (STCs and any state rebate) already been taken off the price?</li>
        <li>What tank size does your household need, and is the warranty for the tank and the parts?</li>
      </ul>

      <Callout tone="info" title="Running cost is a separate question">
        The purchase price is only half the story. See{" "}
        <Link href="/running-costs/electric-hot-water-system">electric hot water running cost</Link> to
        compare what each system costs to run each year.
      </Callout>
    </ArticleLayout>
  );
}
