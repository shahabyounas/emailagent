import {
  Check,
  ChevronDown,
  ChevronsUp,
  Clock,
  Loader2,
  Minus,
  OctagonAlert,
  Pencil,
  RefreshCw,
  TriangleAlert,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type { ConfidenceLevel, DraftStatus, FlagKind, Urgency } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

/* Every colour also carries an icon or a word, for colour-blind users. */

export const FlagIcon = ({ kind, className }: { kind: FlagKind; className?: string }) =>
  kind === "red" ? (
    <OctagonAlert className={className} strokeWidth={2.25} aria-hidden />
  ) : (
    <TriangleAlert className={className} strokeWidth={2.25} aria-hidden />
  )

export function FlagBadge({ kind, label, className }: { kind: FlagKind; label: string; className?: string }) {
  return (
    <Badge variant={kind} className={cn("min-w-0 gap-1 font-medium", className)}>
      <FlagIcon kind={kind} className="size-[0.8125em]!" />
      <span className="truncate">{label}</span>
    </Badge>
  )
}

export function CategoryChip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Badge variant="neutral" className={cn("max-w-full justify-start font-medium", className)}>
      <span className="truncate">{children}</span>
    </Badge>
  )
}

const urgencyMeta: Record<Urgency, { label: string; Icon: typeof Minus; className: string }> = {
  high: { label: "High urgency", Icon: ChevronsUp, className: "text-foreground" },
  normal: { label: "Normal urgency", Icon: Minus, className: "text-faint" },
  low: { label: "Low urgency", Icon: ChevronDown, className: "text-faint" },
}

export function UrgencyIcon({ urgency, className }: { urgency: Urgency; className?: string }) {
  const { label, Icon, className: tone } = urgencyMeta[urgency]
  return <Icon role="img" aria-label={label} className={cn("size-4", tone, className)} strokeWidth={2.25} />
}

export const urgencyLabel = (u: Urgency) => ({ high: "High", normal: "Normal", low: "Low" })[u]

const statusMeta: Record<DraftStatus, { label: string; className: string }> = {
  ready: { label: "Ready", className: "border-transparent bg-accent text-accent-foreground" },
  edited: { label: "Edited", className: "border-border bg-subtle text-muted-foreground" },
  generating: { label: "Generating", className: "border-border bg-subtle text-muted-foreground" },
  out_of_date: { label: "Out of date", className: "border-amber-border bg-amber-bg text-amber" },
}

export function statusLabel(status: DraftStatus) {
  return statusMeta[status].label
}

export function StatusPill({ status }: { status: DraftStatus }) {
  const { label, className } = statusMeta[status]
  const icon = {
    ready: <Check className="size-3" strokeWidth={2.5} aria-hidden />,
    edited: <Pencil className="size-3" strokeWidth={2.5} aria-hidden />,
    generating: <Loader2 className="size-3 animate-spin" strokeWidth={2.5} aria-hidden />,
    out_of_date: <Clock className="size-3" strokeWidth={2.5} aria-hidden />,
  }[status]
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 justify-self-start rounded-full border px-[0.5625em] text-xs font-semibold whitespace-nowrap",
        className
      )}
    >
      {icon}
      {label}
    </span>
  )
}

/** Health or processing state on admin tables (Mailboxes, Knowledge). */
export function StatePill({
  tone,
  icon,
  children,
}: {
  tone: "green" | "neutral" | "red"
  icon: "check" | "refresh" | "clock" | "alert" | "x"
  children: React.ReactNode
}) {
  const Icon = { check: Check, refresh: RefreshCw, clock: Clock, alert: OctagonAlert, x: X }[icon]
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 justify-self-start rounded-full border px-[0.5625em] text-xs font-semibold",
        tone === "green" && "border-green-border bg-green-bg text-green",
        tone === "neutral" && "border-border bg-subtle text-muted-foreground",
        tone === "red" && "border-red-border bg-red-bg text-red"
      )}
    >
      <Icon className="size-3" strokeWidth={2.5} aria-hidden />
      {children}
    </span>
  )
}

/** Mailbox addresses are set in JetBrains Mono; "My inbox" is not. */
export function MailboxLabel({ mailbox, className }: { mailbox: string; className?: string }) {
  return <span className={cn(mailbox.includes("@") && "font-mono", className)}>{mailbox}</span>
}

/** Confidence in words with a three-bar meter. No percentages. */
export function ConfidenceMeter({ level }: { level: ConfidenceLevel }) {
  const bars = level === "High" ? 3 : level === "Medium" ? 2 : 1
  return (
    <span aria-hidden className="inline-flex items-end gap-0.5">
      {[8, 11, 14].map((h, i) => (
        <span
          key={h}
          className={cn("w-1 rounded-[0.0625em]", i < bars ? "bg-primary" : "bg-skeleton")}
          style={{ height: `${h / 16}em` }}
        />
      ))}
    </span>
  )
}
