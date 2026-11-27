"use client"

import { useState } from "react"
import { OctagonAlert, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { mailboxes as initialMailboxes, type Health } from "@/lib/sample-data/admin"
import { GridCells, GridHead, GridTable } from "@/components/app/grid-table"
import { PageHeader } from "@/components/app/page"
import { StatePill } from "@/components/app/pills"
import { showInfoToast } from "@/components/app/toasts"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"

const LABELS = ["Address", "Type", "Branch", "Access group", "Health", "Last sync", "Shadow", "Enabled"]
const COLUMNS = "minmax(0, 1fr) 5rem 3.5rem 9.375rem 8.125rem 5.75rem 4.375rem 4rem"

const healthPill: Record<Health, { tone: "green" | "neutral" | "red"; icon: "check" | "refresh" | "alert" }> = {
  Healthy: { tone: "green", icon: "check" },
  Renewing: { tone: "neutral", icon: "refresh" },
  Failing: { tone: "red", icon: "alert" },
}

const STEPS = ["Mailbox", "Branch and access", "History and shadow", "Review"]
const HISTORY = ["None", "7 days", "30 days", "90 days"]

export function MailboxesView() {
  const [rows, setRows] = useState(initialMailboxes)
  const [wizardOpen, setWizardOpen] = useState(false)
  const [step, setStep] = useState(2)
  const [history, setHistory] = useState("30 days")
  const [shadow, setShadow] = useState(true)

  return (
    <>
      <PageHeader
        title="Mailboxes"
        description="Connected Outlook mailboxes and their health."
        actions={
          <Button onClick={() => setWizardOpen(true)}>
            <Plus className="size-[0.9375em]" strokeWidth={2.25} aria-hidden />
            Add mailbox
          </Button>
        }
      />
      <GridTable wide>
        <GridHead columns={COLUMNS} labels={LABELS} />
        {rows.map((r) => (
          <div key={r.address} role="row" className="border-b border-border last:border-b-0">
            <div style={{ "--columns": COLUMNS } as React.CSSProperties} className="grid min-h-[3.25em] items-center gap-3 px-4">
              <GridCells labels={LABELS}>
                <span className="truncate font-mono text-[0.8125rem]">{r.address}</span>
                <span className="text-[0.8125rem] text-muted-foreground">{r.type}</span>
                <span className="text-[0.8125rem] text-muted-foreground">US</span>
                <span className="truncate text-[0.8125rem]">{r.group}</span>
                <StatePill {...healthPill[r.health]}>{r.health}</StatePill>
                <span className="text-[0.8125rem] text-muted-foreground">{r.lastSync}</span>
                <span className={cn("text-[0.8125rem]", r.shadow ? "font-semibold" : "text-muted-foreground")}>
                  {r.shadow ? "On" : "Off"}
                </span>
                <Switch
                  aria-label={`Enabled: ${r.address}`}
                  checked={r.enabled}
                  onCheckedChange={(c) =>
                    setRows((list) => list.map((x) => (x.address === r.address ? { ...x, enabled: c } : x)))
                  }
                  className="data-[size=default]:h-5 data-[size=default]:w-9"
                />
              </GridCells>
            </div>
            {r.health === "Failing" && (
              <div className="mx-4 mb-3 flex items-center gap-2.5 rounded-lg border border-red-border bg-red-bg px-3 py-2.5 text-[0.8125rem] text-red">
                <OctagonAlert className="size-[0.9375em] shrink-0" strokeWidth={2.25} aria-hidden />
                <span className="flex-1">
                  Access to this mailbox was removed in Microsoft 365 on 26 Nov. New emails are not being read.
                </span>
                <Button variant="destructive" size="sm">
                  Reconnect
                </Button>
              </div>
            )}
          </div>
        ))}
      </GridTable>

      <Sheet open={wizardOpen} onOpenChange={setWizardOpen}>
        <SheetContent className="w-[28.75em] gap-0 border-border p-0 data-[side=right]:sm:max-w-[28.75em]">
          <div className="flex flex-col gap-3 border-b border-border px-6 py-5">
            <SheetTitle className="text-[1.0625rem] font-semibold">Add mailbox</SheetTitle>
            <ol aria-label="Steps" className="grid grid-cols-4 gap-1.5">
              {STEPS.map((label, i) => (
                <li key={label} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-1.5">
                  <span className={cn("h-1 rounded-full", i <= step ? "bg-primary" : "bg-border")} />
                  <span className={cn("text-xs", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>
                    {i + 1}. {label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
            <div className="flex flex-col gap-0.5 rounded-lg bg-subtle px-3 py-2.5 text-[0.8125rem]">
              <span className="font-mono">claims@sepatra.ai</span>
              <span className="text-muted-foreground">Shared · US · SEP-US-Claims</span>
            </div>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold">How much history to import?</legend>
              <span className="-mt-1 text-[0.8125rem] text-muted-foreground">
                Used for context and to find similar past replies. Old emails don’t get drafts.
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {HISTORY.map((h) => (
                  <label
                    key={h}
                    className={cn(
                      "flex h-[2.375em] cursor-pointer items-center justify-center rounded-lg border text-[0.8125rem] has-focus-visible:ring-3 has-focus-visible:ring-ring/40",
                      h === history ? "border-primary bg-accent font-semibold" : "border-border bg-card"
                    )}
                  >
                    <input
                      type="radio"
                      name="history"
                      value={h}
                      checked={h === history}
                      onChange={() => setHistory(h)}
                      className="sr-only"
                    />
                    {h}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold">Shadow mode</span>
              <label
                htmlFor="shadow-on"
                className="flex cursor-pointer gap-3 rounded-[0.625em] border border-accent-border bg-ai-strip p-3"
              >
                <Checkbox
                  id="shadow-on"
                  checked={shadow}
                  onCheckedChange={(c) => setShadow(c === true)}
                  className="mt-0.5 size-[1.125em]"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-semibold">
                    Start in shadow mode{" "}
                    <span className="ml-1 rounded bg-accent px-1.5 py-0.5 text-[0.6875rem] font-semibold text-accent-foreground">
                      Recommended
                    </span>
                  </span>
                  <span className="text-[0.8125rem] leading-[1.125rem] text-muted-foreground">
                    Drafts appear only in this app, not in Outlook. Staff rate them until you’re happy, then turn shadow
                    mode off in Settings.
                  </span>
                </span>
              </label>
            </div>
          </div>
          <div className="flex gap-2 border-t border-border px-6 py-4">
            <Button variant="outline" size="lg" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
              Back
            </Button>
            <Button
              size="lg"
              className="ml-auto"
              onClick={() => {
                if (step < STEPS.length - 1) setStep((s) => s + 1)
                else {
                  setWizardOpen(false)
                  setStep(2)
                  showInfoToast("claims@sepatra.ai added · reading history")
                }
              }}
            >
              {step < STEPS.length - 1 ? `Next: ${STEPS[step + 1].toLowerCase()}` : "Add mailbox"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
