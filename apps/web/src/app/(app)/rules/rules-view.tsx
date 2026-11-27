"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Check, Eye, GripVertical } from "lucide-react"

import { cn } from "@/lib/utils"
import { rulePreviewSamples, rules, type RuleType } from "@/lib/sample-data/admin"
import { Segmented } from "@/components/app/controls"
import { GridHead, GridRow, GridTable } from "@/components/app/grid-table"
import { PageHeader } from "@/components/app/page"
import { showInfoToast } from "@/components/app/toasts"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

const LABELS = ["Order", "Type", "Match", "Value", "Scope", "7 days", "On"]
const COLUMNS = "2.75rem 6.5rem 6.875rem minmax(0, 1fr) 5.25rem 4.5rem 3.5rem"
const TYPES: readonly RuleType[] = ["Allow", "Block", "Force include", "Force skip"]
const FIELDS = ["Sender domain", "Sender", "Subject", "Body keyword", "Header"]
const SCOPES = ["Global", "US branch", "One mailbox"]

const selectClass =
  "h-[2.375em] rounded-lg border border-border bg-card px-2.5 text-sm text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"

export function RulesView() {
  const router = useRouter()
  const params = useSearchParams()
  const prefill = params.get("new")
  const [open, setOpen] = useState(prefill != null)
  const [type, setType] = useState<RuleType>(prefill === "allow" ? "Allow" : "Block")
  const [value, setValue] = useState(params.get("value") ?? "promo-mailer.example")

  function close() {
    setOpen(false)
    if (prefill != null) router.replace("/rules")
  }

  return (
    <>
      <PageHeader
        title="Rules"
        description="Checked in order before the AI. First match wins. Drag to reorder."
        actions={<Button onClick={() => setOpen(true)}>New rule</Button>}
      />
      <GridTable>
        <GridHead columns={COLUMNS} labels={LABELS} />
        {rules.map((r) => (
          <GridRow labels={LABELS} key={r.order} columns={COLUMNS} className={cn("min-h-[3.125em]", r.order === 1 && "bg-ai-strip")}>
            <span className="inline-flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
              <GripVertical className="size-3.5 cursor-grab text-border-strong" aria-label="Drag to reorder" />
              {r.order}
            </span>
            <span className="inline-flex h-[1.375em] items-center justify-self-start rounded-md border border-border bg-subtle px-2 text-xs font-semibold">
              {r.type}
            </span>
            <span className="text-[0.8125rem] text-muted-foreground">{r.field}</span>
            <span className="truncate font-mono text-[0.8125rem]">{r.value}</span>
            <span className="text-[0.8125rem] text-muted-foreground">{r.scope}</span>
            <span className="text-[0.8125rem]">{r.hits}</span>
            <span className={cn("text-xs font-semibold", r.enabled ? "text-green" : "text-muted-foreground")}>
              {r.enabled ? "On" : "Off"}
            </span>
          </GridRow>
        ))}
      </GridTable>

      <Sheet open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
        <SheetContent className="w-[31.25em] gap-0 border-border p-0 data-[side=right]:sm:max-w-[31.25em]">
          <div className="flex items-center border-b border-border px-6 py-5">
            <SheetTitle className="text-[1.0625rem] font-semibold">New rule</SheetTitle>
          </div>
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-5">
            <div className="flex flex-col gap-1.5">
              <span className="text-[0.8125rem] font-semibold">Type</span>
              <Segmented label="Rule type" value={type} options={TYPES} onChange={setType} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="rf" className="text-[0.8125rem] font-semibold">
                  Match field
                </label>
                <select id="rf" className={selectClass} defaultValue="Sender domain">
                  {FIELDS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="rs" className="text-[0.8125rem] font-semibold">
                  Scope
                </label>
                <select id="rs" className={selectClass}>
                  {SCOPES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="rv" className="text-[0.8125rem] font-semibold">
                Value
              </label>
              <input
                id="rv"
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="h-[2.375em] rounded-lg border border-border bg-card px-3 font-mono text-sm text-foreground focus-visible:border-2 focus-visible:border-primary focus-visible:outline-none"
              />
            </div>
            <section aria-label="Preview" className="overflow-hidden rounded-[0.625em] border border-border">
              <div className="flex items-center gap-2 border-b border-border bg-subtle px-3.5 py-3">
                <Eye className="size-[0.9375em] text-accent-foreground" strokeWidth={2} aria-hidden />
                <span className="text-sm">
                  <strong>Would have matched 37</strong> of the last 500 emails
                </span>
              </div>
              {rulePreviewSamples.map((s) => (
                <div
                  key={s.subject}
                  className="grid grid-cols-[minmax(0,1fr)_4em] gap-2 border-b border-divider px-3.5 py-[0.5625em] text-[0.8125rem]"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">{s.subject}</span>
                    <span className="text-xs text-muted-foreground">{s.from}</span>
                  </span>
                  <span className="text-right text-xs text-muted-foreground">{s.when}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-green">
                <Check className="size-[0.8125em]" strokeWidth={2.5} aria-hidden />
                None of the 37 were customer emails with a sent reply
              </div>
            </section>
          </div>
          <div className="flex gap-2 border-t border-border px-6 py-4">
            <Button variant="outline" size="lg" onClick={close}>
              Cancel
            </Button>
            <Button
              size="lg"
              className="ml-auto"
              onClick={() => {
                close()
                showInfoToast(`Rule saved · ${type} ${value}`)
              }}
            >
              Save rule
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
