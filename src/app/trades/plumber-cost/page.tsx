import type { Metadata } from "next";
import { ArticleLayout } from "@/components/templates/ArticleLayout";
import { CostRangeCard } from "@/components/content/CostRangeCard";
import { DataTable } from "@/components/content/DataTable";
import { Checklist, Callout } from "@/components/content/callouts";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("/trades/plumber-cost");

export default function Page() {
  return (
    <ArticleLayout
      slug="/trades/plumber-cost"
      breadcrumbs={[
        { name: "Tradie Costs", href: "/trades" },
        { name: "Plumber Cost", href: "/trades/plumber-cost" },
      ]}
      answer={
        <p>
          Plumbers in Australia usually charge about A$80–A$200 per hour, according to two
          2026 national cost guides, plus a call-out fee of roughly A$60–A$250. Emergency and
          after-hours work costs more: Yellow Pages lists A$120–A$250+ per hour. Small jobs such
          as a leaking tap or toilet are listed at A$80–A$150, while a new hot water system runs
          into the thousands.
        </p>
      }
      related={[
        { label: "Electrician cost", href: "/trades/electrician-cost" },
        { label: "Hot water system replacement cost", href: "/renovations/hot-water-system-replacement-cost" },
        { label: "Electric hot water running cost", href: "/running-costs/electric-hot-water-system" },
        { label: "Bathroom renovation cost", href: "/renovations/bathroom-renovation-cost" },
        { label: "Tradie costs hub", href: "/trades" },
      ]}
    >
      <h2 id="ranges">Sourced ranges</h2>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <CostRangeCard datumId="plumber-hourly" />
        <CostRangeCard datumId="plumber-callout" />
      </div>

      <h2 id="emergency">Emergency and after-hours rates</h2>
      <p>
        Short-notice and out-of-hours call-outs are priced higher than standard visits. The
        2026 Yellow Pages guide lists these ranges:
      </p>
      <DataTable
        caption="Plumber rates: standard vs emergency (Yellow Pages, April 2026)"
        columns={[
          { key: "item", header: "Charge" },
          { key: "standard", header: "Standard", numeric: true },
          { key: "emergency", header: "Emergency", numeric: true },
        ]}
        rows={[
          { item: "Hourly rate", standard: "A$80–A$200", emergency: "A$120–A$250+" },
          { item: "Call-out fee", standard: "A$80–A$250", emergency: "A$150–A$250+" },
        ]}
        sourceId="yellowpages-plumbing-2026"
        footnote="Published ranges, not averages. The hipages call-out range above (A$60–A$250) comes from a different guide."
      />

      <h2 id="job-prices">Typical plumbing job prices</h2>
      <p>
        Many common jobs are quoted as a fixed price or a short labour period plus parts.
        Yellow Pages gives these 2026 ranges:
      </p>
      <DataTable
        caption="Common plumbing jobs (Yellow Pages, April 2026)"
        columns={[
          { key: "job", header: "Job" },
          { key: "range", header: "Cited range", numeric: true },
        ]}
        rows={[
          { job: "Leaking tap or toilet repair", range: "A$80–A$150" },
          { job: "Blocked drain repair", range: "A$150–A$600" },
          { job: "Water heater installation or replacement", range: "A$1,200–A$4,500" },
          { job: "Solar hot water system installation", range: "A$3,000–A$12,000" },
        ]}
        sourceId="yellowpages-plumbing-2026"
        footnote="Ranges depend on access, parts and the system chosen. Hot water figures include the unit and installation as the guide describes them."
      />

      <h2 id="factors">What affects the final quote</h2>
      <ul>
        <li>Job complexity and time on site.</li>
        <li>Parts and fixtures required.</li>
        <li>Access (under-floor, upper storey, tight spaces).</li>
        <li>Emergency or after-hours attendance.</li>
      </ul>

      <h2 id="scenarios">Typical scenarios</h2>
      <p>
        A quick tap repair may be close to a call-out plus a short labour period; a hot-water
        replacement or blocked drain can involve parts, several hours and specialised
        equipment. Ask for a fixed quote where possible so you can compare like for like.
      </p>

      <Checklist
        title="Comparing plumbing quotes"
        items={[
          "Is the call-out fee separate from hourly labour?",
          "Are parts and fixtures included?",
          "Is it a fixed quote or an estimate?",
          "What warranty applies?",
        ]}
      />

      <Callout tone="warning" title="Licensed work">
        Plumbing work must be done by a licensed plumber. Confirm current licensing
        requirements with your state regulator before making legal claims about scope.
      </Callout>
    </ArticleLayout>
  );
}
