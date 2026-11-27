import { cn } from "@/lib/utils"

export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-[0.3125em] border border-border bg-card px-1.5 font-sans text-xs font-semibold text-muted-foreground",
        className
      )}
    >
      {children}
    </kbd>
  )
}
