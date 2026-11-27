import type { Metadata } from "next"
import { ArrowUp, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"
import { insights } from "@/lib/sample-data/admin"
import { FilterChip } from "@/components/app/controls"
import { PageBody, Panel } from "@/components/app/page"

import { MailboxTable } from "./mailbox-table"

export const metadata: Metadata = { title: "Insights · Email Agent" }

const legend = [
  { name: "Unchanged", className: "bg-chart-1" },
  { name: "Light edit", className: "bg-chart-2" },
  { name: "Heavy edit", className: "bg-chart-3" },
  { name: "Discarded", className: "bg-chart-4" },
]

const CHART_MAX_MINUTES = 240
const chartHeight = "11.25em"

export default function InsightsPage() {
  const maxReason = Math.max(...insights.discardReasons.map((r) => r.count))
  const baselineTop = 100 - (insights.baselineMinutes / CHART_MAX_MINUTES) * 100

  return (
    <PageBody>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-xl leading-7 font-semibold">Insights</h1>
        <span className="inline-flex h-[1.375em] items-center rounded-md border border-dashed border-border-strong px-2 text-[0.6875rem] font-semibold text-muted-foreground">
          Illustrative numbers
        </span>
        <div className="flex-1" />
        <FilterChip shape="square" label="Dates" value="Last 30 days" options={["Last 30 days", "Last 7 days", "This month"]} />
        <FilterChip shape="square" label="Mailbox" value="All" options={["All", "ops@", "quote@", "daniel.osei@"]} />
        <FilterChip shape="square" label="Category" value="All" options={["All", ...insights.categories.map((c) => c.name)]} />
        <FilterChip shape="square" label="Person" value="All" options={["All", "Amira Khan", "Ben", "Daniel Osei"]} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {insights.tiles.map((k) => (
          <div key={k.label} className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-card px-4 py-3.5">
            <span className="min-h-8 text-xs leading-4 text-muted-foreground">{k.label}</span>
            <span className="text-2xl leading-[1.875rem] font-semibold tracking-[-0.01em]">{k.value}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs",
                k.good ? "font-semibold text-green" : "text-muted-foreground"
              )}
            >
              {k.good && <ArrowUp className="size-3" strokeWidth={2.5} aria-hidden />}
              {k.note}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-4">
        <Panel className="flex flex-col gap-3.5 px-5 py-[1.125em]">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-sm font-semibold">Median time to first response, by week</h2>
            <span className="text-xs text-muted-foreground">Customer emails only · business hours</span>
          </div>
          <figure
            role="img"
            aria-label={`Median time to first response by week: ${insights.weeks.map((w) => `${w.label} ${w.text}`).join(", ")}. Pre-launch baseline 3 h 40 min.`}
            className="relative grid h-[13.125em] grid-cols-[2.5em_minmax(0,1fr)] gap-2"
          >
            <div aria-hidden className="relative text-faint" style={{ height: chartHeight }}>
              {["4 h", "3 h", "2 h", "1 h", "0"].map((t, i) => (
                <span key={t} className="absolute right-0 text-[0.6875rem]" style={{ top: `${i * 25}%`, transform: "translateY(-50%)" }}>
                  {t}
                </span>
              ))}
            </div>
            <div aria-hidden className="relative border-b border-chart-baseline" style={{ height: chartHeight }}>
              {[25, 50, 75].map((top) => (
                <div key={top} className="absolute inset-x-0 border-t border-divider" style={{ top: `${top}%` }} />
              ))}
              <div className="absolute inset-x-0 border-t-2 border-dashed border-muted-foreground" style={{ top: `${baselineTop}%` }} />
              <span className="absolute right-0 -top-0.5 bg-card px-1 text-[0.6875rem] font-semibold text-foreground/85">
                Pre-launch baseline · 3 h 40 min
              </span>
              <div className="absolute inset-0 grid grid-cols-4 items-end gap-1 px-1 sm:gap-4 sm:px-3">
                {insights.weeks.map((w) => (
                  <div key={w.label} title={`${w.label}: ${w.text}`} className="flex h-full flex-col items-center justify-end gap-1">
                    <span className="text-xs font-semibold">{w.text}</span>
                    <div
                      className="w-full max-w-14 rounded-t bg-chart-1"
                      style={{ height: `${(w.minutes / CHART_MAX_MINUTES) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <span />
            <div aria-hidden className="grid grid-cols-4 gap-1 px-1 sm:gap-4 sm:px-3 text-center text-[0.6875rem] text-muted-foreground">
              {insights.weeks.map((w) => (
                <span key={w.label}>{w.label}</span>
              ))}
            </div>
          </figure>
        </Panel>

        <Panel className="flex flex-col gap-3 px-5 py-[1.125em]">
          <div className="flex flex-wrap items-start gap-3">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-sm font-semibold">Acceptance by category</h2>
              <span className="text-xs text-muted-foreground">Share of drafts · number of drafts on the right</span>
            </div>
            <div className="ml-auto flex flex-wrap gap-3 text-xs text-foreground/85">
              {legend.map((l) => (
                <span key={l.name} className="inline-flex items-center gap-1.5">
                  <span aria-hidden className={cn("size-2.5 rounded-[0.125em]", l.className)} />
                  {l.name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            {insights.categories.map((c) => {
              const [u, l, h, d] = c.split
              const lowest = c.name === "Complaint or claim"
              return (
                <div key={c.name} className="grid grid-cols-[8.125em_minmax(0,1fr)_3.25em] items-center gap-2.5">
                  <span className={cn("truncate text-[0.8125rem]", lowest && "font-semibold")}>{c.name}</span>
                  <div
                    role="img"
                    aria-label={`${c.name}: ${u}% unchanged, ${l}% light, ${h}% heavy, ${d}% discarded`}
                    title={`${c.name}: ${u}% unchanged, ${l}% light, ${h}% heavy, ${d}% discarded`}
                    className="flex h-[1.125em] gap-0.5"
                  >
                    <div className="rounded-l bg-chart-1" style={{ flex: `${u} 1 0` }} />
                    <div className="bg-chart-2" style={{ flex: `${l} 1 0` }} />
                    <div className="bg-chart-3" style={{ flex: `${h} 1 0` }} />
                    <div className="rounded-r bg-chart-4" style={{ flex: `${d} 1 0` }} />
                  </div>
                  <span className="text-right text-xs text-muted-foreground">{c.drafts}</span>
                </div>
              )
            })}
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-amber-border bg-amber-bg px-3 py-2.5 text-[0.8125rem] text-amber">
            <TriangleAlert className="size-[0.9375em] shrink-0" strokeWidth={2.25} aria-hidden />
            <span className="flex-1">
              <strong>Complaint or claim</strong> has the lowest acceptance: 30% sent unchanged or lightly edited.
            </span>
            <a href="#" className="font-semibold text-foreground underline">
              See 66 discarded drafts
            </a>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-4">
        <Panel className="flex flex-col gap-3 px-5 py-[1.125em]">
          <h2 className="text-sm font-semibold">Discard reasons</h2>
          {insights.discardReasons.map((r) => (
            <div key={r.name} title={`${r.name}: ${r.count}`} className="grid grid-cols-[8.125em_minmax(0,1fr)_2.5em] items-center gap-2.5">
              <span className="text-[0.8125rem]">{r.name}</span>
              <div className="h-3.5">
                <div className="h-full rounded-r bg-chart-1" style={{ width: `${Math.round((r.count / maxReason) * 100)}%` }} />
              </div>
              <span className="text-right text-xs text-muted-foreground">{r.count}</span>
            </div>
          ))}
        </Panel>
        <MailboxTable />
      </div>
    </PageBody>
  )
}
