import { Children } from "react"
import { cn } from "@/lib/utils"

export function GridTable({ children, wide = false, className }: {
  children: React.ReactNode
  wide?: boolean
  className?: string
}) {
  return (
    <div className={cn("record-list min-w-0 rounded-xl border border-border bg-card", className)} data-wide={wide || undefined}>
      <div role="table">{children}</div>
    </div>
  )
}

type Columns = { columns: string; labels: readonly string[] }

export function GridHead({ columns, labels, className }: Columns & { className?: string }) {
  return (
    <div role="row" style={{ gridTemplateColumns: columns }}
      className={cn("record-head grid h-9 items-center gap-3 border-b border-border px-4 text-xs font-medium text-faint", className)}>
      {labels.map(label => <span key={label} role="columnheader"><span className={["Urgency", "Handled by", "Select", "Edit"].includes(label) ? "sr-only" : undefined}>{label}</span></span>)}
    </div>
  )
}

export function GridCells({ labels, children }: { labels: readonly string[]; children: React.ReactNode }) {
  return Children.map(children, (child, index) => (
    <span role="cell" className="record-cell" data-field={labels[index]}>
      <span className="field-label">{labels[index]}</span>
      {child}
    </span>
  ))
}

export function GridRow({ columns, labels, children, className, ...props }: Columns & React.ComponentProps<"div">) {
  return (
    <div role="row" style={{ "--columns": columns } as React.CSSProperties}
      className={cn("grid min-h-14 items-center gap-3 border-b border-border px-4 last:border-b-0", className)} {...props}>
      <GridCells labels={labels}>{children}</GridCells>
    </div>
  )
}

/** Two stacked lines in a cell, both truncated. */
export function TwoLine({
  primary,
  secondary,
  primaryClassName,
  secondaryClassName,
}: {
  primary: React.ReactNode
  secondary?: React.ReactNode
  primaryClassName?: string
  secondaryClassName?: string
}) {
  return (
    <span className="flex min-w-0 flex-col">
      <span className={cn("truncate text-sm font-semibold", primaryClassName)}>{primary}</span>
      {secondary != null && (
        <span className={cn("truncate text-[0.8125rem] text-muted-foreground", secondaryClassName)}>{secondary}</span>
      )}
    </span>
  )
}
