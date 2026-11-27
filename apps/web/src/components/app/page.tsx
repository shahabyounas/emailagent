import { cn } from "@/lib/utils"

/** Main content area for list and admin screens (1.5em / 1.75em padding, 1em rhythm). */
export function PageBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <main className={cn("page-body flex min-w-0 flex-1 flex-col gap-4 px-7 py-6", className)}>{children}</main>
  )
}

/** Page title (Inter 20/600) with an optional description and actions on the right. */
export function PageHeader({
  title,
  description,
  actions,
  inline,
}: {
  title: string
  description?: React.ReactNode
  actions?: React.ReactNode
  /** Put the description on the same line as the title. */
  inline?: boolean
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={cn("flex gap-1", inline ? "flex-wrap items-baseline gap-3" : "flex-col")}>
        <h1 className="text-xl leading-7 font-semibold">{title}</h1>
        {description && <span className="text-sm text-muted-foreground">{description}</span>}
      </div>
      {actions && <div className="ml-auto flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  )
}

/** White card with a 0.0625em border and 0.75em radius, used for tables and panels. */
export function Panel({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section className={cn("overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      {children}
    </section>
  )
}

/** Panel heading row (0.875em / 1.125em padding, bottom border). */
export function PanelHeader({
  title,
  description,
  actions,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2 border-b border-border px-[1.125em] py-3.5", className)}>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h2 className="text-[0.9375rem] font-semibold">{title}</h2>
        {description && <span className="text-[0.8125rem] text-muted-foreground">{description}</span>}
      </div>
      {actions && <div className="ml-auto flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

/** Small uppercase section label ("CHECK THESE FIRST"). */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("text-[0.6875rem] font-semibold tracking-[0.06em] text-faint uppercase", className)}>
      {children}
    </span>
  )
}

/** Small print under a table. */
export function Footnote({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-faint">{children}</p>
}
