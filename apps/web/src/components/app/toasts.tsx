"use client"

import { useEffect, useState } from "react"
import { Check, OctagonAlert, X } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"

/*
 * Toasts confirm; dialogs are only for red flags and discard reasons.
 * Built on Sonner with custom markup so they match the design: an inverse
 * bar for confirmations, a red bar for errors.
 */

const UNDO_SECONDS = 10

function ToastShell({
  tone = "inverse",
  children,
  onDismiss,
}: {
  tone?: "inverse" | "error"
  children: React.ReactNode
  onDismiss: () => void
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-[0.625em] border py-1.5 pr-2 pl-3.5 text-sm whitespace-nowrap shadow-[0_0.75em_1.75em_rgba(0,0,0,0.22)]",
        tone === "inverse" && "border-transparent bg-inverse text-inverse-foreground",
        tone === "error" && "border-red-border bg-red-bg text-red"
      )}
    >
      {children}
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md opacity-80 hover:opacity-100"
      >
        <X className="size-3.5" strokeWidth={2} aria-hidden />
      </button>
    </div>
  )
}

const SuccessIcon = () => (
  <Check className="size-4 text-[#75E0A7] dark:text-[#067647]" strokeWidth={2.25} aria-hidden />
)

function UndoToast({
  id,
  sendingText,
  sentText,
  onUndo,
}: {
  id: string | number
  sendingText: string
  sentText: string
  onUndo: () => void
}) {
  const [count, setCount] = useState(UNDO_SECONDS)

  useEffect(() => {
    if (count <= 0) {
      const t = setTimeout(() => toast.dismiss(id), 4000)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [count, id])

  return (
    <ToastShell onDismiss={() => toast.dismiss(id)}>
      <SuccessIcon />
      <span>{count > 0 ? sendingText : sentText}</span>
      {count > 0 && (
        <button
          type="button"
          onClick={() => {
            toast.dismiss(id)
            onUndo()
          }}
          className="h-[1.875em] cursor-pointer rounded-[0.4375em] border border-white/30 px-2.5 text-[0.8125rem] font-semibold dark:border-black/20"
        >
          Undo · {count}s
        </button>
      )}
    </ToastShell>
  )
}

/** "Sending from ops@ · Undo 10s", then "Sent from ops@". */
export function showSendToast(opts: { sendingText: string; sentText: string; onUndo: () => void }) {
  return toast.custom((id) => <UndoToast id={id} {...opts} />, { duration: Infinity })
}

export function showInfoToast(text: string) {
  return toast.custom(
    (id) => (
      <ToastShell onDismiss={() => toast.dismiss(id)}>
        <SuccessIcon />
        <span>{text}</span>
      </ToastShell>
    ),
    { duration: 6000 }
  )
}

export function showErrorToast(text: string, onRetry?: () => void) {
  return toast.custom(
    (id) => (
      <ToastShell tone="error" onDismiss={() => toast.dismiss(id)}>
        <OctagonAlert className="size-4" strokeWidth={2.25} aria-hidden />
        <span>{text}</span>
        {onRetry && (
          <button
            type="button"
            onClick={() => {
              toast.dismiss(id)
              onRetry()
            }}
            className="h-[1.875em] cursor-pointer rounded-[0.4375em] border border-red-border bg-card px-2.5 text-[0.8125rem] font-semibold text-red"
          >
            Retry
          </button>
        )}
      </ToastShell>
    ),
    { duration: Infinity }
  )
}
