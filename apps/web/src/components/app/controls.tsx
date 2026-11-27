"use client"

import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/** "Category  All ⌄" filter chip that opens a single-choice menu. */
export function FilterChip({
  label,
  value,
  options,
  onChange,
  shape = "pill",
}: {
  label: string
  value: string
  options: string[]
  onChange?: (value: string) => void
  shape?: "pill" | "square"
}) {
  const active = value !== options[0]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn(
              "inline-flex h-8 cursor-pointer items-center gap-1.5 border pr-2.5 pl-3 text-[0.8125rem] text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
              shape === "pill" ? "rounded-full" : "h-[2.125em] rounded-lg",
              active ? "border-accent-border bg-accent" : "border-border bg-card hover:bg-subtle"
            )}
          />
        }
      >
        <span className="text-faint">{label}</span>
        <span className="font-medium">{value}</span>
        <ChevronDown className="size-3.5" strokeWidth={2} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto min-w-48">
        <DropdownMenuRadioGroup value={value} onValueChange={(v) => onChange?.(v as string)}>
          {options.map((o) => (
            <DropdownMenuRadioItem closeOnClick key={o} value={o}>
              <span className={o.includes("@") ? "font-mono text-[0.8125rem]" : undefined}>{o}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Toggle pill used for quick filters ("All reasons", "Open · 2"). */
export function ToggleChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "h-8 cursor-pointer rounded-full border px-3 text-[0.8125rem] text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
        pressed ? "border-accent-border bg-accent font-semibold" : "border-border bg-card hover:bg-subtle"
      )}
    >
      {children}
    </button>
  )
}

/** Segmented control: a radiogroup of buttons on a grey track. */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
  size = "md",
  className,
}: {
  value: T
  options: readonly T[]
  onChange: (value: T) => void
  label: string
  size?: "sm" | "md"
  className?: string
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "grid gap-0.5 rounded-lg bg-subtle p-0.5",
        size === "md" && "gap-1 rounded-[0.5625em] p-[0.1875em]",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o)}
            className={cn(
              "cursor-pointer rounded-md px-2 whitespace-nowrap text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              size === "sm" ? "h-7 text-xs" : "h-8 rounded-[0.4375em] text-[0.8125rem]",
              on ? "bg-card font-semibold shadow-[0_0.0625em_0.125em_rgba(0,0,0,0.1)]" : "font-medium hover:bg-card/50"
            )}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}
