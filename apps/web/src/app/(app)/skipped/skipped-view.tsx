"use client"

import { useState } from "react"
import Link from "next/link"
import { List, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"
import { skipped, type SkippedItem } from "@/lib/sample-data/work"
import { ToggleChip } from "@/components/app/controls"
import { GridHead, GridRow, GridTable } from "@/components/app/grid-table"
import { showInfoToast } from "@/components/app/toasts"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

const LABELS = ["Select", "Sender", "Subject", "Reason", "Time", "Actions"]
const COLUMNS = "1.5rem 13.75rem minmax(0, 1fr) 17.5rem 4rem 18.125rem"
const groups = ["All reasons", "Bulk mail headers", "Newsletter", "Auto-reply", "Blocklist", "Delivery failure"] as const

const ruleHref = (r: SkippedItem) => `/rules?new=allow&value=${encodeURIComponent(r.sender.split("@")[1] ?? r.sender)}`

export function SkippedView() {
  const [items, setItems] = useState(skipped)
  const [group, setGroup] = useState<(typeof groups)[number]>("All reasons")
  const [selected, setSelected] = useState<Set<string>>(new Set([skipped[0].id]))

  const rows = items.filter((r) => group === "All reasons" || r.group === group)
  const firstSelected = items.find((r) => selected.has(r.id))

  function rescue(ids: string[]) {
    setItems((list) => list.filter((r) => !ids.includes(r.id)))
    setSelected(new Set())
    showInfoToast(ids.length === 1 ? "Draft requested · correction logged" : `${ids.length} drafts requested · corrections logged`)
  }

  return (
    <>
      <div role="toolbar" aria-label="Filter by reason" className="flex flex-wrap items-center gap-2">
        {groups.map((g) => (
          <ToggleChip key={g} pressed={group === g} onClick={() => setGroup(g)}>
            {g}
          </ToggleChip>
        ))}
        <span className="ml-auto text-[0.8125rem] text-muted-foreground">Today · {items.length} skipped</span>
      </div>

      {selected.size > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 rounded-[0.625em] bg-inverse px-3 py-2 text-sm text-inverse-foreground">
          <span className="font-semibold">{selected.size} selected</span>
          <span aria-hidden className="h-[1.125em] w-[0.0625em] bg-inverse-foreground/25" />
          <Button
            size="sm"
            className="bg-[#6EA8F5] text-[#04203F] hover:bg-[#6EA8F5]/90 dark:bg-primary dark:text-primary-foreground"
            onClick={() => rescue([...selected])}
          >
            This needs a reply
          </Button>
          {firstSelected && (
            <Link
              href={ruleHref(firstSelected)}
              className="inline-flex h-[1.875em] items-center rounded-[0.4375em] border border-inverse-foreground/30 px-3 text-[0.8125rem] font-semibold"
            >
              Create rule from this
            </Link>
          )}
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="ml-auto h-[1.875em] cursor-pointer px-2.5 text-[0.8125rem]"
          >
            Clear
          </button>
        </div>
      )}

      <GridTable wide>
        <GridHead columns={COLUMNS} labels={LABELS} className="gap-3.5" />
        {rows.map((r) => {
          const sel = selected.has(r.id)
          return (
            <GridRow labels={LABELS} key={r.id} columns={COLUMNS} className={cn("gap-3.5", sel && "bg-row-selected")}>
              <Checkbox
                checked={sel}
                aria-label={`Select ${r.subject}`}
                onCheckedChange={(c) =>
                  setSelected((s) => {
                    const next = new Set(s)
                    if (c) next.add(r.id)
                    else next.delete(r.id)
                    return next
                  })
                }
              />
              <span className="truncate text-sm">{r.sender}</span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{r.subject}</span>
                <span className="truncate text-[0.8125rem] text-muted-foreground">{r.preview}</span>
              </span>
              <span className="inline-flex min-w-0 items-center gap-1.5 text-[0.8125rem] text-foreground/85">
                {r.kind === "Rule" ? (
                  <List className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={2} aria-hidden />
                ) : (
                  <Sparkles className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={2} aria-hidden />
                )}
                <span className="shrink-0 text-faint">{r.kind}</span>
                <span className="truncate font-medium">{r.reason}</span>
              </span>
              <span className="text-[0.8125rem] text-muted-foreground">{r.time}</span>
              <span className="flex gap-1.5">
                <Button variant="outline" size="sm" className="px-2.5" onClick={() => rescue([r.id])}>
                  This needs a reply
                </Button>
                <Link href={ruleHref(r)} className={buttonVariants({ variant: "link", size: "sm", className: "px-2.5" })}>
                  Create rule
                </Link>
              </span>
            </GridRow>
          )
        })}
      </GridTable>
      <p className="text-xs text-faint">
        “This needs a reply” creates a draft in the Queue and logs a correction. “Create rule” opens the Rule editor
        prefilled, for example “Always allow sender domain halden-outdoor.example”.
      </p>
    </>
  )
}
