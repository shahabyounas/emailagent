import { cn } from "@/lib/utils"

export function InitialsAvatar({
  initials,
  className,
  ring,
  muted,
  label,
}: {
  initials: string
  className?: string
  /** Teal ring: someone is handling this. */
  ring?: boolean
  /** Neutral colours, used for customers in the thread. */
  muted?: boolean
  label?: string
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-[30px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
        muted ? "bg-subtle text-muted-foreground" : "bg-avatar text-avatar-foreground",
        ring && "border-2 border-card shadow-[0_0_0_1.5px_var(--primary)]",
        className
      )}
    >
      {initials}
    </span>
  )
}
