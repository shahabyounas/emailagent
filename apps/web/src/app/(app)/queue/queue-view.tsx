"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowDownWideNarrow, CircleCheck, Inbox, Loader2, PanelRight, RefreshCw } from "lucide-react"

import { cn } from "@/lib/utils"
import { isTypingTarget } from "@/lib/keyboard"
import { drafts } from "@/lib/sample-data/drafts"
import { queueCategories, queueItems, queueMailboxes, workCounts } from "@/lib/sample-data/queue"
import type { QueueItem } from "@/lib/types"
import { FilterChip } from "@/components/app/controls"
import { GridCells, GridHead, GridTable } from "@/components/app/grid-table"
import { InitialsAvatar } from "@/components/app/initials-avatar"
import { Kbd } from "@/components/app/kbd"
import { PageBody } from "@/components/app/page"
import {
  CategoryChip,
  FlagBadge,
  MailboxLabel,
  StatusPill,
  UrgencyIcon,
  statusLabel,
} from "@/components/app/pills"
import { Button, buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export type QueueVariant = "ready" | "empty" | "loading" | "preparing"

const LABELS = ["Urgency", "Sender · customer", "Subject", "Category", "Flags", "Mailbox", "Age", "Handled by", "Status"]
const COLUMNS = "1.5rem 11rem minmax(0, 1fr) 8.5rem 9.75rem 5.25rem 3.25rem 2rem 6.5rem"

const filterOptions = {
  mailbox: ["All my mailboxes", ...queueMailboxes],
  category: ["All", ...queueCategories],
  urgency: ["All", "High", "Normal", "Low"],
  flags: ["Any", "Red flags", "Amber flags only", "No flags"],
  assigned: ["All", "Unassigned", "Someone is handling"],
}

type Filters = { [K in keyof typeof filterOptions]: string }

const initialFilters: Filters = {
  mailbox: filterOptions.mailbox[0],
  category: "All",
  urgency: "All",
  flags: "Any",
  assigned: "All",
}

function matches(item: QueueItem, f: Filters) {
  if (f.mailbox !== filterOptions.mailbox[0] && item.mailbox !== f.mailbox) return false
  if (f.category !== "All" && item.category !== f.category) return false
  if (f.urgency !== "All" && item.urgency !== f.urgency.toLowerCase()) return false
  const hasRed = item.flags.some((x) => x.kind === "red")
  if (f.flags === "Red flags" && !hasRed) return false
  if (f.flags === "Amber flags only" && (hasRed || item.flags.length === 0)) return false
  if (f.flags === "No flags" && item.flags.length > 0) return false
  if (f.assigned === "Unassigned" && item.handler) return false
  if (f.assigned === "Someone is handling" && !item.handler) return false
  return true
}

export function QueueView() {
  const params = useSearchParams()
  const variant = (params.get("state") as QueueVariant | null) ?? "ready"
  return <QueueScreen variant={variant} />
}

export function QueueScreen({ variant }: { variant: QueueVariant }) {
  const router = useRouter()
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [selected, setSelected] = useState(queueItems[0].id)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const activeFilterCount = (Object.keys(filters) as (keyof Filters)[]).filter(key => filters[key] !== initialFilters[key]).length
  const [preview, setPreview] = useState(false)
  const rowRefs = useRef(new Map<string, HTMLAnchorElement>())

  const rows = useMemo(() => queueItems.filter((i) => matches(i, filters)), [filters])
  const selectedItem = rows.find((r) => r.id === selected) ?? rows[0]

  useEffect(() => {
    if (variant !== "ready") return
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return
      if (!rows.length) return
      const idx = Math.max(0, rows.findIndex((r) => r.id === selected))
      if (e.key === "j" || e.key === "k") {
        e.preventDefault()
        const next = rows[Math.min(rows.length - 1, Math.max(0, idx + (e.key === "j" ? 1 : -1)))]
        setSelected(next.id)
        rowRefs.current.get(next.id)?.scrollIntoView({ block: "nearest" })
      } else if (e.key === "Enter" && document.activeElement === document.body) {
        e.preventDefault()
        router.push(`/queue/${rows[idx].id}`)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [rows, selected, router, variant])

  const countLabel =
    variant === "ready"
      ? `${rows.length} ${rows.length === 1 ? "draft" : "drafts"} waiting`
      : variant === "loading"
        ? "Loading…"
        : "0 drafts waiting"

  const set = (key: keyof Filters) => (value: string) => setFilters((f) => ({ ...f, [key]: value }))

  return (
    <PageBody className="pb-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-xl leading-7 font-semibold">Queue</h1>
        <span className="text-sm text-muted-foreground">{countLabel}</span>
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] text-faint">
          <RefreshCw className="size-3.5" strokeWidth={2} aria-hidden />
          Refreshed just now
        </span>
        <div className="flex-1" />
        {(variant === "ready" || variant === "loading") && (
          <Button className="filter-toggle" variant="outline" size="md" aria-expanded={filtersOpen}
            aria-controls="queue-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
            Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </Button>
        )}
        <Button
          variant="outline"
          size="md"
          aria-pressed={preview}
          onClick={() => setPreview((p) => !p)}
          className={cn("gap-2 font-medium text-muted-foreground", preview && "border-accent-border bg-accent text-foreground")}
        >
          <PanelRight className="size-4" strokeWidth={1.75} aria-hidden />
          Preview pane
        </Button>
      </div>

      {(variant === "ready" || variant === "loading") && (
        <div id="queue-filters" data-open={filtersOpen} role="toolbar" aria-label="Filters" className="flex flex-wrap items-center gap-2">
          <FilterChip label="Mailbox" value={filters.mailbox} options={filterOptions.mailbox} onChange={set("mailbox")} />
          <FilterChip label="Category" value={filters.category} options={filterOptions.category} onChange={set("category")} />
          <FilterChip label="Urgency" value={filters.urgency} options={filterOptions.urgency} onChange={set("urgency")} />
          <FilterChip label="Flags" value={filters.flags} options={filterOptions.flags} onChange={set("flags")} />
          <FilterChip label="Assigned" value={filters.assigned} options={filterOptions.assigned} onChange={set("assigned")} />
          <div className="flex-1" />
          <Button variant="quiet" size="md" className="gap-1.5 px-2.5 font-normal">
            <ArrowDownWideNarrow className="size-3.5" strokeWidth={2} aria-hidden />
            Sort: <span className="font-medium text-foreground">Urgency, then oldest</span>
          </Button>
        </div>
      )}

      {variant === "ready" && (
        <div className={cn("grid gap-4", preview && "grid-cols-1 xl:grid-cols-[minmax(0,1.6fr)_minmax(20em,1fr)]")}>
          <GridTable wide className="queue-list">
            <GridHead columns={COLUMNS} labels={LABELS} />
            {rows.map((r) => (
              <QueueRow
                key={r.id}
                item={r}
                selected={r.id === selectedItem?.id}
                ref={(el) => {
                  if (el) rowRefs.current.set(r.id, el)
                  else rowRefs.current.delete(r.id)
                }}
                onFocus={() => setSelected(r.id)}
              />
            ))}
            {rows.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">No drafts match these filters.</p>
            )}
          </GridTable>
          {preview && selectedItem && <QueuePreview item={selectedItem} />}
        </div>
      )}

      {variant === "loading" && <QueueSkeleton />}
      {variant === "empty" && <AllCaughtUp />}
      {variant === "preparing" && <InboxPreparing />}

      {variant === "ready" && (
        <div className="mt-auto flex flex-wrap gap-4 text-xs text-faint">
          <span>
            <Kbd>J</Kbd> <Kbd>K</Kbd> move
          </span>
          <span>
            <Kbd>Enter</Kbd> open
          </span>
          <span>
            <Kbd>/</Kbd> search
          </span>
          <span>
            <Kbd>?</Kbd> all shortcuts
          </span>
        </div>
      )}
    </PageBody>
  )
}

function QueueRow({
  item: r,
  selected,
  ref,
  onFocus,
}: {
  item: QueueItem
  selected: boolean
  ref: React.Ref<HTMLAnchorElement>
  onFocus: () => void
}) {
  const [first, ...more] = r.flags
  const strong = r.status === "ready"
  return (
    <Link
      ref={ref}
      href={`/queue/${r.id}`}
      role="row"
      data-handled={Boolean(r.handler)}
      onFocus={onFocus}
      aria-label={`${r.subject}, from ${r.sender}, ${statusLabel(r.status)}`}
      style={{ "--columns": COLUMNS } as React.CSSProperties}
      className={cn(
        "grid min-h-14 items-center gap-3 border-b border-border px-4 text-foreground outline-none last:border-b-0 hover:bg-row-selected/60",
        selected && "bg-row-selected outline-2 -outline-offset-2 outline-primary hover:bg-row-selected"
      )}
    >
      <GridCells labels={LABELS}>
        <UrgencyIcon urgency={r.urgency} />
        <span className="flex min-w-0 flex-col">
          <span className={cn("truncate text-sm", strong ? "font-semibold" : "font-medium")}>{r.sender}</span>
          <span className={cn("truncate text-[0.8125rem]", r.unknownSender ? "text-amber" : "text-muted-foreground")}>
            {r.customer}
          </span>
        </span>
        <span className="flex min-w-0 flex-col">
          <span className={cn("truncate text-sm", strong ? "font-semibold" : "font-medium")}>{r.subject}</span>
          <span className="truncate text-[0.8125rem] text-muted-foreground">{r.preview}</span>
        </span>
        <CategoryChip className="justify-self-start">{r.category}</CategoryChip>
        <span className="flex min-w-0 items-center gap-1">
          {first ? (
            <FlagBadge kind={first.kind} label={first.label} />
          ) : (
            <span className="text-[0.8125rem] text-faint">—</span>
          )}
          {more.length > 0 && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <span
                    className={cn(
                      "inline-flex h-6 shrink-0 items-center rounded-md border px-1.5 text-xs font-semibold",
                      more[0].kind === "red"
                        ? "border-red-border bg-red-bg text-red"
                        : "border-amber-border bg-amber-bg text-amber"
                    )}
                  />
                }
              >
                +{more.length}
              </TooltipTrigger>
              <TooltipContent>{more.map((m) => m.label).join(", ")}</TooltipContent>
            </Tooltip>
          )}
        </span>
        <MailboxLabel mailbox={r.mailbox} className="truncate text-[0.8125rem] text-muted-foreground" />
        <span className="text-[0.8125rem] whitespace-nowrap text-muted-foreground">{r.age}</span>
        <span className="flex justify-center">
          {r.handler && (
            <InitialsAvatar
              initials={r.handler.initials}
              ring
              className="size-[1.625em]"
              label={`${r.handler.name} is handling this`}
            />
          )}
        </span>
        <StatusPill status={r.status} />
      </GridCells>
    </Link>
  )
}

function QueuePreview({ item }: { item: QueueItem }) {
  const draft = drafts[item.id]
  return (
    <aside
      aria-label="Preview"
      className="order-first xl:order-last flex min-h-0 flex-col self-start overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex flex-col gap-1 border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">{item.subject}</h2>
        <span className="text-xs text-muted-foreground">
          {item.customer} · <MailboxLabel mailbox={item.mailbox} />
        </span>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3 text-[0.8125rem] leading-5">
        {draft?.initial.paragraphs.length ? (
          draft.initial.paragraphs.slice(0, 3).map((para, i) => (
            <p key={i} className="whitespace-pre-line">
              {para.map((s) => s.text).join("")}
            </p>
          ))
        ) : (
          <p className="inline-flex items-center gap-2 text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden /> The agent is writing this draft…
          </p>
        )}
      </div>
      <div className="border-t border-border px-4 py-3">
        <Link href={`/queue/${item.id}`} className={buttonVariants({ size: "sm" })}>
          Open draft
        </Link>
      </div>
    </aside>
  )
}

export function QueueSkeleton() {
  const widths = [
    ["70%", "62%"],
    ["58%", "74%"],
    ["76%", "55%"],
    ["64%", "68%"],
    ["52%", "80%"],
    ["68%", "60%"],
    ["60%", "72%"],
    ["72%", "58%"],
  ]
  const cols = "1.5rem 11rem minmax(0, 1fr) 8.5rem 9.75rem 5.25rem 3.25rem 6.5rem"
  return (
    <div aria-busy="true" aria-label="Loading drafts" className="queue-skeleton overflow-hidden rounded-xl border border-border bg-card">
      <div className="h-9 border-b border-border" />
      {widths.map(([a, b], i) => (
        <div
          key={i}
          style={{ gridTemplateColumns: cols }}
          className="grid h-14 items-center gap-3 border-b border-border px-4 last:border-b-0"
        >
          <span className="size-3.5 rounded bg-skeleton" />
          <span className="flex flex-col gap-1.5">
            <span className="h-2.5 rounded-full bg-skeleton" style={{ width: a }} />
            <span className="h-2 w-3/5 rounded-full bg-skeleton" />
          </span>
          <span className="flex flex-col gap-1.5">
            <span className="h-2.5 rounded-full bg-skeleton" style={{ width: b }} />
            <span className="h-2 w-4/5 rounded-full bg-skeleton" />
          </span>
          <span className="h-5 w-24 rounded-md bg-skeleton" />
          <span className="h-5 w-[6.875em] rounded-md bg-skeleton" />
          <span className="h-2.5 w-12 rounded-full bg-skeleton" />
          <span className="h-2.5 w-9 rounded-full bg-skeleton" />
          <span className="h-5 w-[4.375em] rounded-full bg-skeleton" />
        </div>
      ))}
    </div>
  )
}

function AllCaughtUp() {
  return (
    <div className="flex min-h-[32.5em] flex-1 items-center justify-center">
      <div className="flex max-w-[26.25em] flex-col items-center gap-3 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Inbox className="size-[1.625em]" strokeWidth={1.75} aria-hidden />
        </div>
        <h2 className="text-xl leading-7 font-semibold">All caught up</h2>
        <p className="text-sm text-muted-foreground">
          0 drafts waiting. New drafts appear here as customer emails arrive.
        </p>
        <div className="mt-2 flex gap-2">
          <Link href="/needs-a-look" className={buttonVariants({ variant: "outline", className: "gap-2" })}>
            Needs a look
            <span className="rounded-full bg-subtle px-[0.4375em] text-xs font-semibold">{workCounts.needsALook}</span>
          </Link>
          <Link href="/skipped" className={buttonVariants({ variant: "outline", className: "gap-2" })}>
            Skipped today
            <span className="rounded-full bg-subtle px-[0.4375em] text-xs font-semibold">{workCounts.skippedToday}</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

function InboxPreparing() {
  return (
    <div className="flex min-h-[32.5em] flex-1 items-center justify-center">
      <div className="flex w-[30em] max-w-full flex-col gap-[1.125em] rounded-xl border border-border bg-card p-7">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg leading-[1.625rem] font-semibold">Your inbox is being prepared</h2>
          <p className="text-sm text-muted-foreground">
            First drafts usually appear within a few minutes. You can leave this page open or come back later.
          </p>
        </div>
        <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-skeleton">
          <div className="h-full w-[45%] rounded-full bg-primary" />
        </div>
        <ol className="flex flex-col gap-3 text-sm">
          <li className="flex items-center gap-2.5">
            <CircleCheck className="size-[1.125em] text-green" strokeWidth={2} aria-hidden />
            <span>
              Mailbox connected — <span className="font-mono text-[0.8125rem]">daniel.osei@</span>
            </span>
            <span className="ml-auto text-xs font-semibold text-green">Done</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Loader2 className="size-[1.125em] animate-spin text-primary" strokeWidth={2} aria-hidden />
            <span>Reading the last 30 days of email</span>
            <span className="ml-auto text-xs text-muted-foreground">In progress</span>
          </li>
          <li className="flex items-center gap-2.5 text-faint">
            <span aria-hidden className="size-[1.125em] rounded-full border-2 border-current" />
            <span>Writing first drafts for emails that need a reply</span>
          </li>
        </ol>
        <p className="text-[0.8125rem] text-faint">
          Nothing is ever sent without you. Drafts also appear in your Outlook threads.
        </p>
      </div>
    </div>
  )
}
