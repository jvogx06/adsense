import type { Metadata } from "next";
import { LinkCard } from "@/components/ui/primitives";
import { HubLayout } from "@/components/templates/HubLayout";
import { pageMetadata } from "@/lib/seo/metadata";
import { programmaticPages } from "@/content/programmatic/generated";
import { pageHref, type RunningCostPage } from "@/content/programmatic/schema";

export const metadata: Metadata = pageMetadata("/running-costs");

const pages = programmaticPages.filter(
  (p): p is RunningCostPage => p.family === "running-costs" && p.status !== "draft",
);

export default function RunningCostsHub() {
  return (
    <HubLayout
      slug="/running-costs"
      breadcrumbs={[{ name: "Appliance Running Costs", href: "/running-costs" }]}
      intro="What common household appliances cost to run in Australia. Each page has a calculator that uses your own electricity rate, plus a measured or rated power figure with its source and date — no invented averages."
      sourceIds={[...new Set(pages.flatMap((p) => p.sourceIds))]}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...pages]
          .sort((a, b) => a.appliance.localeCompare(b.appliance))
          .map((p) => (
            <LinkCard key={p.slug} href={pageHref(p)} title={`${p.appliance} running cost`} description={p.description} />
          ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Adding up several appliances? Use the <a href="/calculators/electricity-usage">electricity usage calculator</a>.
      </p>
    </HubLayout>
  );
}
