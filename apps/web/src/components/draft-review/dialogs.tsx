"use client"

import { OctagonAlert, Send } from "lucide-react"

import { cn } from "@/lib/utils"
import type { DraftFlag } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

/** S4: every red flag must be ticked before Send unlocks. */
export function SendCheckDialog({
  open,
  onOpenChange,
  redFlags,
  ticks,
  onTick,
  onSend,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  redFlags: DraftFlag[]
  ticks: Record<number, boolean>
  onTick: (index: number, checked: boolean) => void
  onSend: () => void
}) {
  const allTicked = redFlags.every((_, i) => ticks[i])
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="flex w-[30em] max-w-[calc(100%-2rem)] flex-col gap-4 rounded-2xl border border-border p-6 shadow-[0_1.5em_3em_rgba(0,0,0,0.2)] ring-0 data-[size=default]:max-w-[30em] data-[size=default]:sm:max-w-[30em]">
        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="text-lg leading-[1.625rem] font-semibold">Check before sending</AlertDialogTitle>
          <AlertDialogDescription className="text-sm text-muted-foreground">
            This draft has red flags. Tick each one once you’ve checked it. Send unlocks when all are ticked.
          </AlertDialogDescription>
        </div>
        {redFlags.map((f, i) => (
          <div key={f.title} className="flex flex-col gap-2 rounded-[0.625em] border border-red-border bg-red-bg p-3">
            <span className="flex items-center gap-2 text-[0.8125rem] font-semibold text-red">
              <OctagonAlert className="size-[0.9375em]" strokeWidth={2.25} aria-hidden />
              {f.title}
            </span>
            <span className="text-[0.8125rem] leading-[1.125rem] text-foreground">{f.note}</span>
            <label
              htmlFor={`chk-${i}`}
              className="flex min-h-8 cursor-pointer items-center gap-2.5 text-sm font-medium"
            >
              <Checkbox
                id={`chk-${i}`}
                checked={!!ticks[i]}
                onCheckedChange={(c) => onTick(i, c === true)}
                className="size-[1.125em] bg-card"
              />
              {f.confirm}
            </label>
          </div>
        ))}
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button size="lg" disabled={!allTicked} onClick={onSend}>
            <Send className="size-[0.9375em]" strokeWidth={2} aria-hidden />
            Send
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const DISCARD_REASONS = ["Wrong facts", "Wrong tone", "No reply needed", "I’ll write it myself", "Other"]

/** S5: discard needs a reason so the agent learns. */
export function DiscardDialog({
  open,
  onOpenChange,
  reason,
  onReasonChange,
  note,
  onNoteChange,
  onDiscard,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  reason: string | null
  onReasonChange: (reason: string) => void
  note: string
  onNoteChange: (note: string) => void
  onDiscard: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex w-[28.75em] max-w-[calc(100%-2rem)] flex-col gap-4 rounded-2xl border border-border p-6 shadow-[0_1.5em_3em_rgba(0,0,0,0.2)] ring-0 sm:max-w-[28.75em]"
      >
        <div className="flex flex-col gap-1.5">
          <DialogTitle className="text-lg leading-[1.625rem] font-semibold">Discard this draft?</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Tell us why so the agent learns. The customer’s email stays in Outlook.
          </DialogDescription>
        </div>
        <fieldset className="flex flex-col gap-1">
          <legend className="mb-1.5 text-[0.8125rem] font-semibold">Reason</legend>
          <RadioGroup value={reason ?? ""} onValueChange={(v) => onReasonChange(v as string)} className="gap-1">
            {DISCARD_REASONS.map((r, i) => (
              <label
                key={r}
                htmlFor={`rsn-${i}`}
                className={cn(
                  "flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 text-sm",
                  reason === r ? "border-accent-border-strong bg-accent" : "border-border bg-card"
                )}
              >
                <RadioGroupItem id={`rsn-${i}`} value={r} />
                {r}
              </label>
            ))}
          </RadioGroup>
        </fieldset>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dsc-note" className="text-[0.8125rem] font-semibold">
            Note <span className="font-normal text-faint">(optional)</span>
          </label>
          <textarea
            id="dsc-note"
            rows={2}
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="What was wrong?"
            className="w-full resize-y rounded-lg border border-border bg-card px-2.5 py-2 text-sm text-foreground placeholder:text-faint focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="inverse" size="lg" disabled={reason == null} onClick={onDiscard}>
            Discard draft
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
