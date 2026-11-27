"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import { handedOff, type HandedOffItem } from "@/lib/sample-data/work"
import { getCurrentUser } from "@/lib/session"
import { FilterChip, ToggleChip } from "@/components/app/controls"
import { GridHead, GridRow, GridTable, TwoLine } from "@/components/app/grid-table"
import { showInfoToast } from "@/components/app/toasts"
import { Button, buttonVariants } from "@/components/ui/button"

const COLUMNS = "200px minmax(0, 1fr) 260px 64px 300px"
const reasons = ["All", ...Array.from(new Set(handedOff.map((h) => h.reason)))]

export function HandedOffView() {
  const [items, setItems] = useState<HandedOffItem[]>(handedOff)
  const [show, setShow] = useState<"open" | "done">("open")
  const [reason, setReason] = useState("All")

  const open = items.filter((i) => !i.doneBy)
  const done = items.filter((i) => i.doneBy)
  const rows = (show === "open" ? open : done).filter((i) => reason === "All" || i.reason === reason)

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <ToggleChip pressed={show === "open"} onClick={() => setShow("open")}>
          Open · {open.length}
        </ToggleChip>
        <ToggleChip pressed={show === "done"} onClick={() => setShow("done")}>
          Done · {done.length}
        </ToggleChip>
        <FilterChip label="Reason" value={reason} options={reasons} onChange={setReason} />
      </div>
      <GridTable minWidth={960}>
        <GridHead columns={COLUMNS} className="gap-4">
          <span>Sender · customer</span>
          <span>Subject</span>
          <span>Why it was handed off</span>
          <span>Age</span>
          <span>Actions</span>
        </GridHead>
        {rows.map((r) => (
          <GridRow key={r.id} columns={COLUMNS} className="min-h-[68px] gap-4 py-2">
            <TwoLine primary={r.sender} secondary={r.customer} />
            <TwoLine primary={r.subject} secondary={r.preview} primaryClassName="font-normal" />
            <span className="flex min-w-0 flex-col gap-1">
              <span
                className={cn(
                  "inline-flex h-[22px] items-center self-start rounded-md border px-2 text-xs font-semibold",
                  r.tone === "red" && "border-red-border bg-red-bg text-red",
                  r.tone === "amber" && "border-amber-border bg-amber-bg text-amber",
                  r.tone === "neutral" && "border-border bg-subtle text-foreground/85"
                )}
              >
                {r.reason}
              </span>
              <span className="text-xs leading-4 text-muted-foreground">{r.detail}</span>
            </span>
            <span className="text-[13px] text-muted-foreground">{r.age}</span>
            <span className="flex flex-wrap gap-1.5">
              {r.doneBy ? (
                <span className="text-[13px] text-muted-foreground">Done by {r.doneBy}</span>
              ) : (
                <>
                  <a
                    href="https://outlook.office.com/mail/"
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ size: "sm" })}
                  >
                    Open in Outlook
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-2.5"
                    onClick={() => showInfoToast("Draft requested · it will appear in the Queue")}
                  >
                    Draft it anyway
                  </Button>
                  <Button
                    variant="quiet"
                    size="sm"
                    className="px-2.5"
                    onClick={() =>
                      setItems((list) =>
                        list.map((i) => (i.id === r.id ? { ...i, doneBy: getCurrentUser().firstName } : i))
                      )
                    }
                  >
                    Mark done
                  </Button>
                </>
              )}
            </span>
          </GridRow>
        ))}
        {rows.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">Nothing here.</p>
        )}
      </GridTable>
    </>
  )
}
