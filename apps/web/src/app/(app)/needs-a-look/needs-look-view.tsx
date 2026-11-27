"use client"

import { useRef, useState } from "react"
import { ExternalLink, Sparkles } from "lucide-react"

import { focusDetailOnNarrowScreen } from "@/lib/focus-detail"
import { cn } from "@/lib/utils"
import { needsALook } from "@/lib/sample-data/work"
import { Panel } from "@/components/app/page"
import { MailboxLabel } from "@/components/app/pills"
import { showInfoToast } from "@/components/app/toasts"
import { Button, buttonVariants } from "@/components/ui/button"

export function NeedsLookView({ isAdmin }: { isAdmin: boolean }) {
  const detailRef = useRef<HTMLElement>(null)
  const [items, setItems] = useState(needsALook)
  const [selectedId, setSelectedId] = useState(needsALook[0].id)
  const current = items.find((i) => i.id === selectedId) ?? items[0]

  function resolve(id: string, message: string) {
    showInfoToast(message)
    setItems((list) => {
      const next = list.filter((i) => i.id !== id)
      if (next.length) setSelectedId(next[0].id)
      return next
    })
  }

  if (!current) {
    return <p className="py-16 text-center text-sm text-muted-foreground">Nothing needs a look right now.</p>
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4">
      <Panel className="self-start" aria-label="Emails">
        {items.map((r) => {
          const sel = r.id === current.id
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                  setSelectedId(r.id)
                  focusDetailOnNarrowScreen(detailRef.current)
                }}
              aria-current={sel ? "true" : undefined}
              className={cn(
                "flex w-full cursor-pointer flex-col gap-1.5 border-b border-border px-4 py-3.5 text-left last:border-b-0 hover:bg-row-selected/60",
                sel && "bg-row-selected outline-2 -outline-offset-2 outline-primary hover:bg-row-selected"
              )}
            >
              <span className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">{r.sender}</span>
                <span className="text-xs whitespace-nowrap text-faint">{r.age}</span>
              </span>
              <span className="truncate text-sm">{r.subject}</span>
              <span className="truncate text-[0.8125rem] text-muted-foreground">{r.preview}</span>
              <span className="mt-0.5 flex items-start gap-2 rounded-lg bg-ai-strip px-2.5 py-2 text-xs leading-[1.0625rem] text-foreground/85">
                <Sparkles className="mt-0.5 size-[0.8125em] shrink-0 text-accent-foreground" strokeWidth={2} aria-hidden />
                <span className="flex-1">{r.reason}</span>
                <span className="font-semibold whitespace-nowrap">Confidence: {r.confidence}</span>
              </span>
            </button>
          )
        })}
      </Panel>

      <Panel ref={detailRef} tabIndex={-1} aria-label="Preview" className="flex flex-col">
        <div className="flex flex-col gap-1 border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold">{current.subject}</h2>
          <span className="text-[0.8125rem] text-muted-foreground">
            {current.sender} · {current.time} · to <MailboxLabel mailbox={current.mailbox} className="text-xs" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-4 px-5 py-[1.125em]">
          <p className="text-sm leading-[1.3125rem] whitespace-pre-line">{current.body}</p>
          <div className="flex gap-2.5 rounded-[0.625em] border border-avatar bg-ai-strip px-3.5 py-3">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-accent-foreground" strokeWidth={2} aria-hidden />
            <span className="flex flex-col gap-1 text-[0.8125rem] leading-[1.125rem]">
              <strong>Why it’s here</strong>
              <span>{current.reason}</span>
              <span className="text-muted-foreground">Confidence: {current.confidence} · Rules matched: none</span>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3.5">
          <Button size="lg" onClick={() => resolve(current.id, "Draft requested · it will appear in the Queue")}>
            <Sparkles className="size-[0.9375em]" strokeWidth={2} aria-hidden />
            Draft it
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => resolve(current.id, "Moved to Skipped · correction recorded")}
          >
            No reply needed
          </Button>
          <a
            href="https://outlook.office.com/mail/"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg", className: "gap-1.5 font-medium" })}
          >
            Handle myself
            <ExternalLink className="size-3.5" strokeWidth={2} aria-hidden />
          </a>
          {isAdmin && (
            <Button variant="quiet" size="lg" className="ml-auto px-3">
              Block sender <span className="text-[0.6875rem] text-faint">(admin)</span>
            </Button>
          )}
        </div>
        <p className="px-5 pb-3.5 text-xs text-faint">
          “No reply needed” moves the email to Skipped and records it as a correction.
        </p>
      </Panel>
    </div>
  )
}
