import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/templates/ArticleLayout";
import { DataTable } from "@/components/content/DataTable";
import { Checklist } from "@/components/content/callouts";
import { SourceBadge } from "@/components/content/sources";
import { RunningCostCalculator } from "@/components/calculator/tools/RunningCostCalculator";
import { CycleCostCalculator } from "@/components/calculator/tools/CycleCostCalculator";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatNumber } from "@/lib/format";
import { programmaticPages } from "@/content/programmatic/generated";
import { pageHref, type RunningCostPage } from "@/content/programmatic/schema";

/**
 * Template for every page of the "running-costs" family. Content comes only
 * from the page's validated JSON (src/content/programmatic/running-costs).
 */
const pages = programmaticPages.filter(
  (p): p is RunningCostPage => p.family === "running-costs" && p.status !== "draft",
);

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

function find(slug: string) {
  return pages.find((p) => p.slug === slug);
}

const headingId = (h: string) =>
  h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return pageMetadata(pageHref(p));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();
  const href = pageHref(p);
  const perCycle = p.cyclePresets.length > 0;

  return (
    <ArticleLayout
      slug={href}
      breadcrumbs={[
        { name: "Appliance Running Costs", href: "/running-costs" },
        { name: `${p.appliance} running cost`, href },
      ]}
      answer={<p>{p.answer}</p>}
      related={[...p.related, { label: "All appliance running costs", href: "/running-costs" }]}
      toc={[
        { id: "calculator", label: "Calculator" },
        { id: "power-figures", label: p.cyclePresets.length > 0 ? "Energy per cycle and sources" : "Power figures and sources" },
        ...p.sections.map((s) => ({ id: headingId(s.heading), label: s.heading })),
      ]}
    >
      <h2 id="calculator">{p.appliance} running cost calculator</h2>
      <div className="my-6">
        {perCycle ? (
          <CycleCostCalculator
            calcId={`running-cost-${p.slug}`}
            presets={p.cyclePresets.map(({ label, kWhPerCycle, cyclesPerWeek }) => ({ label, kWhPerCycle, cyclesPerWeek }))}
          />
        ) : (
          <RunningCostCalculator
            calcId={`running-cost-${p.slug}`}
            appliance={p.appliance}
            presets={p.presets.map(({ label, watts, hoursPerDay, daysPerWeek }) => ({ label, watts, hoursPerDay, daysPerWeek }))}
          />
        )}
      </div>

      <h2 id="power-figures">{perCycle ? "Energy per cycle and sources" : "Power figures and sources"}</h2>
      {perCycle ? (
        <DataTable
          caption={`${p.appliance}: energy per cycle used by the calculator`}
          columns={[
            { key: "type", header: "Type" },
            { key: "kwh", header: "kWh per cycle", numeric: true },
            { key: "cycles", header: "Example cycles/week", numeric: true },
            { key: "source", header: "Source" },
          ]}
          rows={p.cyclePresets.map((pr) => ({
            type: (
              <>
                <strong>{pr.label}</strong>
                <br />
                <span className="text-xs text-muted">{pr.note}</span>
              </>
            ),
            kwh: formatNumber(pr.kWhPerCycle, 2),
            cycles: formatNumber(pr.cyclesPerWeek, 0),
            source: <SourceBadge sourceId={pr.sourceId} />,
          }))}
        />
      ) : (
        <DataTable
          caption={`${p.appliance}: power draw used by the calculator`}
          columns={[
            { key: "type", header: "Type" },
            { key: "watts", header: "Power (W)", numeric: true },
            { key: "kwh", header: "kWh per hour", numeric: true },
            { key: "hours", header: "Example hours/day", numeric: true },
            { key: "source", header: "Source" },
          ]}
          rows={p.presets.map((pr) => ({
            type: (
              <>
                <strong>{pr.label}</strong>
                <br />
                <span className="text-xs text-muted">{pr.note}</span>
              </>
            ),
            watts: formatNumber(pr.watts, 0),
            kwh: formatNumber(pr.watts / 1000, 2),
            hours: formatNumber(pr.hoursPerDay, 1),
            source: <SourceBadge sourceId={pr.sourceId} />,
          }))}
        />
      )}

      {p.sections.map((s) => (
        <section key={s.heading}>
          <h2 id={headingId(s.heading)}>{s.heading}</h2>
          {s.paragraphs.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
          {s.bullets.length > 0 && (
            <ul>
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {p.tips.length > 0 && <Checklist title={`Ways to cut what your ${p.appliance.toLowerCase()} costs`} items={p.tips} />}
    </ArticleLayout>
  );
}
