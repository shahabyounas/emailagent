import Link from "next/link"
import {
  Calendar,
  Check,
  ExternalLink,
  FileText,
  OctagonAlert,
  Package,
  PanelRight,
  Receipt,
  Reply,
  User,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { DraftVersion, SourceKind } from "@/lib/types"
import { Eyebrow } from "@/components/app/page"
import { ConfidenceMeter, FlagIcon } from "@/components/app/pills"
import { Button } from "@/components/ui/button"

const sourceIcon: Record<SourceKind, typeof User> = {
  customer: User,
  shipment: Package,
  booking: Calendar,
  policy: FileText,
  reply: Reply,
  rateCard: Receipt,
}

export function WhyPane({
  version,
  generating,
  traceHref,
  onCollapse,
}: {
  version: DraftVersion
  generating: boolean
  /** Link to the agent trace, when one is stored for this draft. */
  traceHref?: string
  onCollapse: () => void
}) {
  const flags = generating ? [] : version.flags
  const checks = generating ? [] : version.checks
  const sources = generating ? version.sources.slice(0, 2) : version.sources

  return (
    <section
      aria-label="Why this draft"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border pr-2 pl-4">
        <h2 className="text-[13px] font-semibold">Why this draft</h2>
        <Button variant="quiet" size="icon-sm" className="ml-auto" aria-label="Collapse panel" onClick={onCollapse}>
          <PanelRight className="size-4" strokeWidth={1.75} aria-hidden />
        </Button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
        {(flags.length > 0 || checks.length > 0) && (
          <div className="flex flex-col gap-1.5">
            <Eyebrow>Check these first</Eyebrow>
            {flags.map((f) => (
              <div
                key={f.title}
                className={cn(
                  "flex gap-2 rounded-lg border px-2.5 py-[9px]",
                  f.kind === "red" ? "border-red-border bg-red-bg text-red" : "border-amber-border bg-amber-bg text-amber"
                )}
              >
                <FlagIcon kind={f.kind} className="mt-0.5 size-[15px] shrink-0" />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[13px] font-semibold">
                    {f.kind === "red" ? "Must check" : "Worth checking"}: {f.title}
                  </span>
                  <span className="text-xs leading-[17px] text-foreground">{f.note}</span>
                </span>
              </div>
            ))}
            {checks.map((c) => (
              <span
                key={c.label}
                className={cn(
                  "flex items-center gap-1.5 pl-0.5 text-xs",
                  c.result === "pass" ? "text-green" : "text-red"
                )}
              >
                {c.result === "pass" ? (
                  <Check className="size-[13px] shrink-0" strokeWidth={2.5} aria-hidden />
                ) : (
                  <X className="size-[13px] shrink-0" strokeWidth={2.5} aria-hidden />
                )}
                <span className="sr-only">{c.result === "pass" ? "Check passed:" : "Check failed:"}</span>
                {c.label}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-1.5 rounded-lg border border-border px-3 py-2.5">
          <span className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Confidence</span>
            <ConfidenceMeter level={version.confidence.level} />
            <span className="text-[13px] font-semibold">{version.confidence.level}</span>
          </span>
          <span className="text-xs leading-[17px] text-muted-foreground">“{version.confidence.note}”</span>
        </div>

        <Eyebrow className="mt-0.5">Sources used</Eyebrow>
        {sources.map((c) => {
          const Icon = sourceIcon[c.kind]
          const badge = generating ? undefined : c.badge
          return (
            <article key={c.title} className="flex flex-col gap-2 rounded-[10px] border border-border px-3 py-2.5">
              <header className="flex min-w-0 items-center gap-2">
                <span className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-[7px] bg-subtle text-muted-foreground">
                  <Icon className="size-3.5" strokeWidth={2} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] font-medium text-faint">{c.type}</span>
                  <span className="truncate text-[13px] font-semibold">{c.title}</span>
                </span>
              </header>
              {badge && (
                <span
                  className={cn(
                    "inline-flex h-[22px] items-center gap-1 self-start rounded-md border px-2 text-[11px] font-semibold",
                    badge.result === "pass"
                      ? "border-green-border bg-green-bg text-green"
                      : "border-red-border bg-red-bg text-red"
                  )}
                >
                  {badge.result === "pass" ? (
                    <Check className="size-[11px]" strokeWidth={2.5} aria-hidden />
                  ) : (
                    <OctagonAlert className="size-[11px]" strokeWidth={2.5} aria-hidden />
                  )}
                  {badge.label}
                </span>
              )}
              {c.rows && c.rows.length > 0 && (
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 gap-y-[3px] text-xs leading-[17px]">
                  {c.rows.map((r) => (
                    <div key={r.k} className="contents">
                      <dt className="whitespace-nowrap text-faint">{r.k}</dt>
                      <dd className={cn("min-w-0", r.mono && "font-mono", r.bold && "font-semibold")}>{r.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {c.quote && (
                <p className="rounded-md bg-subtle px-2 py-1.5 text-xs leading-[17px] text-muted-foreground">
                  {c.quote}
                </p>
              )}
              <a
                href="#"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent-foreground hover:underline"
              >
                {c.link}
                <ExternalLink className="size-3" strokeWidth={2} aria-hidden />
              </a>
            </article>
          )
        })}
        {generating && (
          <div aria-hidden className="flex flex-col gap-2 rounded-[10px] border border-dashed border-border p-3">
            <span className="h-2.5 w-1/2 rounded-full bg-skeleton" />
            <span className="h-2 w-4/5 rounded-full bg-skeleton" />
            <span className="h-2 w-[70%] rounded-full bg-skeleton" />
          </div>
        )}
        {traceHref && (
          <Link
            href={traceHref}
            className="px-0.5 py-1 text-[13px] font-semibold text-accent-foreground hover:underline"
          >
            View agent steps →
          </Link>
        )}
      </div>
    </section>
  )
}

export function WhyRail({ flagCount, onExpand }: { flagCount: number; onExpand: () => void }) {
  return (
    <div className="flex h-full flex-col items-center gap-2.5 rounded-xl border border-border bg-card pt-2">
      <Button variant="quiet" size="icon-sm" aria-label="Show why this draft" onClick={onExpand}>
        <PanelRight className="size-4" strokeWidth={1.75} aria-hidden />
      </Button>
      <span className="text-xs font-semibold text-muted-foreground [writing-mode:vertical-rl]">
        Why this draft · {flagCount} {flagCount === 1 ? "flag" : "flags"}
      </span>
    </div>
  )
}
