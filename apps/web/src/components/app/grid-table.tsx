import { cn } from "@/lib/utils"

/**
 * Dense list tables: 36px header, 56px rows, 14px primary and 13px secondary
 * text. Columns are a CSS grid template shared by the header and each row.
 */

export function GridTable({
  children,
  minWidth,
  className,
}: {
  children: React.ReactNode
  /** Rows scroll sideways inside the card below this width. */
  minWidth?: number
  className?: string
}) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-border bg-card", className)}>
      <div role="table" style={minWidth ? { minWidth } : undefined}>
        {children}
      </div>
    </div>
  )
}

export function GridHead({
  columns,
  children,
  className,
}: {
  columns: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      role="row"
      style={{ gridTemplateColumns: columns }}
      className={cn(
        "grid h-9 items-center gap-3 border-b border-border px-4 text-xs font-medium text-faint",
        className
      )}
    >
      {children}
    </div>
  )
}

export function GridRow({
  columns,
  children,
  className,
  ...props
}: { columns: string } & React.ComponentProps<"div">) {
  return (
    <div
      role="row"
      style={{ gridTemplateColumns: columns }}
      className={cn("grid min-h-14 items-center gap-3 border-b border-border px-4 last:border-b-0", className)}
      {...props}
    >
      {children}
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
        <span className={cn("truncate text-[13px] text-muted-foreground", secondaryClassName)}>{secondary}</span>
      )}
    </span>
  )
}
