import type { Metadata } from "next";
import { ArticleLayout } from "@/components/templates/ArticleLayout";
import { CostRangeCard } from "@/components/content/CostRangeCard";
import { DataTable } from "@/components/content/DataTable";
import { Callout } from "@/components/content/callouts";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("/trades/switchboard-upgrade-cost");

export default function Page() {
  return (
    <ArticleLayout
      slug="/trades/switchboard-upgrade-cost"
      breadcrumbs={[
        { name: "Tradie Costs", href: "/trades" },
        { name: "Switchboard Upgrade Cost", href: "/trades/switchboard-upgrade-cost" },
      ]}
      answer={
        <p>
          The NSW Government lists a switchboard upgrade (switchboard and installation) at
          A$1,500–A$4,000, depending on the scope of work and the board&apos;s capacity. A 2026
          hipages guide puts a typical installed 12-pole replacement lower, around
          A$900–A$1,200, and jobs needing extra cabling or rewiring around A$2,000–A$2,500.
          These are different sources and scopes, kept separate below.
        </p>
      }
      related={[
        { label: "Electrician cost", href: "/trades/electrician-cost" },
        { label: "Electric cooktop running cost", href: "/running-costs/electric-cooktop" },
        { label: "Air conditioning repair cost", href: "/air-conditioning/air-conditioning-repair-cost" },
        { label: "Tradie costs hub", href: "/trades" },
      ]}
    >
      <h2 id="nsw-government">Government figure: A$1,500–A$4,000</h2>
      <p>
        NSW Climate and Energy Action (updated December 2026) gives one installed range for a
        switchboard upgrade and notes that the cost varies with the scope of the work and the
        complexity and capacity of the model. It also says there is currently no Australian
        Government incentive or rebate for switchboard upgrades.
      </p>
      <DataTable
        caption="Switchboard upgrade cost (NSW Government)"
        columns={[
          { key: "scope", header: "Scope" },
          { key: "range", header: "Cited figure", numeric: true },
          { key: "note", header: "What it means" },
        ]}
        rows={[
          { scope: "Switchboard upgrade — supply and install", range: "A$1,500–A$4,000", note: "Varies with scope, model complexity and capacity" },
        ]}
        sourceId="energy-nsw-switchboard-2026"
        footnote="A single government range. Do not average it with the hipages figures below, which come from a different source and split the job by scope."
      />

      <h2 id="scopes">Cost by scope (hipages 2026)</h2>
      <p>
        Switchboard figures mean very different things depending on scope. We keep them
        separate rather than blending them into one number:
      </p>
      <DataTable
        caption="Switchboard cost by scope (2026 national guide)"
        columns={[
          { key: "scope", header: "Scope" },
          { key: "range", header: "Cited figure", numeric: true },
          { key: "note", header: "What it means" },
        ]}
        rows={[
          { scope: "160A board — hardware", range: "A$300–A$600", note: "Unit only, excludes installation" },
          { scope: "250A unit — hardware", range: "up to A$2,000", note: "Higher-capacity unit, excludes installation" },
          { scope: "Installed 12-pole replacement", range: "A$900–A$1,200", note: "Board plus typical installation" },
          { scope: "With extra cabling/rewiring", range: "A$2,000–A$2,500", note: "Larger project scope" },
        ]}
        sourceId="hipages-switchboard-2026"
        footnote="Hardware, installed replacement and rewiring are different scopes — do not add them together or average them."
      />

      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <CostRangeCard datumId="switchboard-installed-12pole" />
        <CostRangeCard datumId="switchboard-rewiring-project" />
      </div>

      <h2 id="when-to-upgrade">Signs you may need an upgrade</h2>
      <p>The NSW Government suggests considering an upgrade when:</p>
      <ul>
        <li>You still have an old fuse box, or a 60 or 100 amp panel that needs to move to 200 amps.</li>
        <li>You are adding a major electrical load such as an EV charger, induction cooktop or central heat pump system.</li>
        <li>Your home is 25 years or older and still has its original panel or fuse box.</li>
        <li>Lights flicker often, the board buzzes, or it shows other faults.</li>
      </ul>
      <p>
        In Western Australia, a government fact sheet notes that electricians must not replace
        old semi-enclosed rewireable fuses like for like: they must fit a circuit breaker
        instead. There is no requirement to upgrade fuses when a repair does not involve
        fuse work.
      </p>

      <h2 id="safety-switches">Safety switches</h2>
      <p>
        Safety switches cut the power quickly when they detect a fault. The South Australian
        Government says they are required by law on power point and lighting circuits in new
        homes and wherever circuits are added or altered, so adding circuits during an upgrade
        usually brings safety switches with it. It recommends testing them twice a year, for
        example when the clocks change for daylight saving. Rules for existing homes differ
        between states, so ask your electrician what applies to your job.
      </p>

      <h2 id="variables">What drives the cost</h2>
      <ul>
        <li>Whether the board is replaced or just modified.</li>
        <li>Number of circuits and safety switches added.</li>
        <li>Condition and age of existing wiring.</li>
        <li>Whether capacity (supply) needs increasing.</li>
        <li>Access and whether temporary disconnection is required.</li>
        <li>Planned upgrades (solar, battery, EV charger, induction) that need spare capacity.</li>
      </ul>

      <h2 id="labour">Labour reference</h2>
      <p>For hourly labour context, our electrician cost guide lists sourced rates:</p>
      <div className="my-6">
        <CostRangeCard datumId="electrician-hourly" />
      </div>

      <Callout tone="warning" title="Licensed work only">
        Switchboard work is licensed electrical work. Always use a licensed electrician and
        confirm the compliance certificate.
      </Callout>
    </ArticleLayout>
  );
}
