"use client"

import { Check, ChevronDown, ChevronLeft, ChevronRight, Loader2, Paperclip, RefreshCw, Send, Sparkles, X } from "lucide-react"

import { cn } from "@/lib/utils"
import type { DraftDetail, DraftVersion, Segment } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const REWRITE_CHIPS = ["Shorter", "More formal", "Friendlier", "More apologetic", "Ask for missing details"]

export const HAND_TO = ["Pricing team", "Claims team", "Account manager (Daniel Osei)"]

function Mark({ seg }: { seg: Segment }) {
  if (!seg.mark) return <>{seg.text}</>
  return (
    <span
      title={seg.tip}
      className={cn(
        seg.mark === "amber" &&
          "rounded-[0.1875em] bg-amber-highlight px-0.5 py-[0.0625em] shadow-[inset_0_-0.125em_0_var(--amber-line)]",
        seg.mark === "red" &&
          "rounded-[0.1875em] bg-red-highlight px-0.5 py-[0.0625em] underline decoration-red-line decoration-wavy underline-offset-4 shadow-[inset_0_-0.125em_0_var(--red-line)]",
        seg.mark === "ref" && "border-b border-dotted border-muted-foreground"
      )}
    >
      {seg.text}
    </span>
  )
}

export interface DraftPaneProps {
  draft: DraftDetail
  version: DraftVersion
  versionNumber: number
  versionCount: number
  onVersionChange: (n: number) => void
  generating: boolean
  regenerating: boolean
  edited: boolean
  onEdit: () => void
  editorRef: React.Ref<HTMLDivElement>
  /** Changes when the draft text is replaced, so the editor resets. */
  editorKey: string
  attachments: { name: string; size: string }[]
  onRemoveAttachment: (name: string) => void
  instruction: string
  onInstructionChange: (v: string) => void
  onRegenerate: (instruction?: string) => void
  shadow: boolean
  canAct: boolean
  onSend: () => void
  onDiscard: () => void
  onSaveAndClose: () => void
  onHandTo: (team: string) => void
  onRate: (good: boolean) => void
}

export function DraftPane({ editorRef, ...props }: DraftPaneProps) {
  const {
    draft,
    version,
    versionNumber,
    versionCount,
    generating,
    regenerating,
    edited,
    shadow,
    canAct,
  } = props
  const busy = generating || regenerating
  const steps = regenerating
    ? ([
        { state: "done", label: "Read your instruction" },
        { state: "done", label: "Re-used the facts already looked up" },
        { state: "doing", label: "Rewriting the draft" },
        { state: "todo", label: "Checking prices, dates and references" },
      ] as const)
    : draft.steps

  return (
    <section
      aria-label="Reply draft"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-border bg-ai-strip px-4">
        <Sparkles className="size-[0.9375em] text-accent-foreground" strokeWidth={2} aria-hidden />
        <h2 className="text-[0.8125rem] font-semibold text-accent-foreground">AI draft · version {versionNumber}</h2>
        {versionCount > 1 && (
          <span className="inline-flex h-[1.625em] items-center gap-0.5 rounded-md border border-border bg-card px-0.5">
            <button
              type="button"
              aria-label="Previous version"
              disabled={versionNumber <= 1}
              onClick={() => props.onVersionChange(versionNumber - 1)}
              className="inline-flex size-[1.375em] cursor-pointer items-center justify-center text-muted-foreground disabled:opacity-40"
            >
              <ChevronLeft className="size-3.5" strokeWidth={2} aria-hidden />
            </button>
            <span className="px-1 text-xs text-muted-foreground">
              Version {versionNumber} of {versionCount}
            </span>
            <button
              type="button"
              aria-label="Next version"
              disabled={versionNumber >= versionCount}
              onClick={() => props.onVersionChange(versionNumber + 1)}
              className="inline-flex size-[1.375em] cursor-pointer items-center justify-center text-muted-foreground disabled:opacity-40"
            >
              <ChevronRight className="size-3.5" strokeWidth={2} aria-hidden />
            </button>
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          {busy ? (
            <Loader2 className="size-[0.8125em] animate-spin" strokeWidth={2.25} aria-hidden />
          ) : (
            <Check className="size-[0.8125em]" strokeWidth={2.25} aria-hidden />
          )}
          {busy ? "Writing…" : edited ? "Edited · saved" : "Saved"}
        </span>
      </div>

      <dl className="grid shrink-0 grid-cols-[2.75em_minmax(0,1fr)] gap-y-1 border-b border-border px-4 py-2.5 text-[0.8125rem]">
        <dt className="text-faint">To</dt>
        <dd className="truncate">{draft.to}</dd>
        <dt className="text-faint">From</dt>
        <dd className="font-mono text-xs leading-5">{draft.from}</dd>
      </dl>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 text-sm leading-[1.375rem]">
        {busy ? (
          <div role="status" aria-live="polite" className="flex flex-col gap-3.5 pt-1">
            <span className="text-sm font-semibold">
              {regenerating ? "Rewriting with your instruction…" : "The agent is writing this draft…"}
            </span>
            <ol className="flex flex-col gap-3">
              {steps.map((s) => (
                <li
                  key={s.label}
                  className={cn("flex items-center gap-2.5 text-[0.8125rem]", s.state === "todo" && "text-faint")}
                >
                  {s.state === "done" && <Check className="size-4 text-green" strokeWidth={2.25} aria-hidden />}
                  {s.state === "doing" && (
                    <Loader2 className="size-4 animate-spin text-primary" strokeWidth={2.25} aria-hidden />
                  )}
                  {s.state === "todo" && <span aria-hidden className="size-4 rounded-full border-2 border-current" />}
                  <span className={cn(s.state === "doing" && "font-semibold")}>{s.label}</span>
                </li>
              ))}
            </ol>
            <div aria-hidden className="mt-2.5 flex flex-col gap-2.5">
              <span className="h-2.5 w-[30%] rounded-full bg-skeleton" />
              <span className="h-2.5 w-[92%] rounded-full bg-skeleton" />
              <span className="h-2.5 w-[86%] rounded-full bg-skeleton" />
              <span className="h-2.5 w-[64%] rounded-full bg-skeleton" />
            </div>
          </div>
        ) : (
          <div
            key={props.editorKey}
            ref={editorRef}
            role="textbox"
            aria-multiline="true"
            aria-label="Draft reply, editable"
            tabIndex={0}
            contentEditable={canAct}
            suppressContentEditableWarning
            onInput={props.onEdit}
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            {version.paragraphs.map((para, i) => (
              <p key={i} className="mb-3.5 whitespace-pre-line">
                {para.map((seg, j) => (
                  <Mark key={j} seg={seg} />
                ))}
              </p>
            ))}
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border px-4 py-2.5">
        <Paperclip className="size-[0.9375em] text-faint" strokeWidth={2} aria-hidden />
        {props.attachments.map((a) => (
          <span
            key={a.name}
            className="inline-flex h-[1.875em] items-center gap-2 rounded-[0.4375em] border border-dashed border-accent-border-strong bg-accent pr-1.5 pl-2.5 text-xs"
          >
            <span className="font-medium">{a.name}</span>
            <span className="text-faint">{a.size}</span>
            <span className="inline-flex items-center gap-[0.1875em] font-semibold text-accent-foreground">
              <Sparkles className="size-[0.6875em]" strokeWidth={2.25} aria-hidden />
              Suggested by AI
            </span>
            <button
              type="button"
              aria-label={`Remove ${a.name}`}
              onClick={() => props.onRemoveAttachment(a.name)}
              className="inline-flex size-[1.375em] cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="size-[0.8125em]" strokeWidth={2} aria-hidden />
            </button>
          </span>
        ))}
        {props.attachments.length === 0 && <span className="text-xs text-faint">No attachments</span>}
        <Button variant="ghost" size="sm" className="px-2.5 text-xs font-semibold text-accent-foreground">
          Add from library
        </Button>
        <Button variant="ghost" size="sm" className="px-2.5 text-xs font-semibold text-accent-foreground">
          Upload
        </Button>
      </div>

      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-subtle px-4 pt-2.5 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-0.5 text-xs font-semibold text-muted-foreground">Rewrite:</span>
          {REWRITE_CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              disabled={busy || !canAct}
              onClick={() => props.onRegenerate(c)}
              className="h-[1.625em] cursor-pointer rounded-full border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-background disabled:cursor-not-allowed disabled:opacity-60"
            >
              {c}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            props.onRegenerate(props.instruction)
          }}
        >
          <label htmlFor="rewrite-input" className="sr-only">
            Rewrite instruction
          </label>
          <input
            id="rewrite-input"
            type="text"
            value={props.instruction}
            onChange={(e) => props.onInstructionChange(e.target.value)}
            disabled={!canAct}
            placeholder="Or tell the agent what to change, e.g. “offer a call to discuss weekly volumes”"
            className="h-[2.125em] min-w-0 flex-1 rounded-lg border border-border bg-card px-3 text-[0.8125rem] text-foreground placeholder:text-faint focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
          />
          <Button type="submit" variant="outline" size="sm" className="h-[2.125em] font-semibold" disabled={busy || !canAct}>
            <RefreshCw className="size-3.5" strokeWidth={2} aria-hidden />
            Regenerate <kbd className="font-sans text-[0.6875rem] font-medium text-faint">R</kbd>
          </Button>
        </form>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border px-4 py-3">
        {shadow ? (
          <>
            <Button size="lg" onClick={() => props.onRate(true)}>
              <Check className="size-[0.9375em]" strokeWidth={2.25} aria-hidden />
              Mark as good
            </Button>
            <Button variant="outline" size="lg" onClick={() => props.onRate(false)}>
              Mark as needs work
            </Button>
            <span className="ml-auto text-xs text-faint">Send is hidden in shadow mode</span>
          </>
        ) : (
          <>
            <Button size="lg" onClick={props.onSend} disabled={busy || !canAct}>
              <Send className="size-[0.9375em]" strokeWidth={2} aria-hidden />
              Send
              <kbd className="rounded bg-white/20 px-[0.3125em] py-[0.0625em] font-sans text-[0.6875rem] font-medium">⌘ ↵</kbd>
            </Button>
            <Button variant="outline" size="lg" onClick={props.onDiscard} disabled={!canAct}>
              Discard
            </Button>
            <Button variant="ghost" size="lg" onClick={props.onSaveAndClose}>
              Save and close
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="quiet" size="lg" className="ml-auto gap-1 px-3" disabled={!canAct} />}
              >
                Hand to…
                <ChevronDown className="size-3.5" strokeWidth={2} aria-hidden />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                {HAND_TO.map((t) => (
                  <DropdownMenuItem key={t} onClick={() => props.onHandTo(t)}>
                    {t}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </section>
  )
}
