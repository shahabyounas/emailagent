"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useTheme } from "next-themes"
import { ChevronDown, CircleHelp, Eye, Inbox, Search } from "lucide-react"

import { workCounts } from "@/lib/sample-data/queue"
import type { Person } from "@/lib/types"
import { Kbd } from "@/components/app/kbd"
import { ShortcutsDialog } from "@/components/app/shortcuts-dialog"
import { isTypingTarget } from "@/lib/keyboard"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const mailboxes = ["All my mailboxes", "ops@", "quotes@", "My inbox"]

function ShadowPill() {
  const params = useSearchParams()
  if (params.get("mode") !== "shadow") return null
  return (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-dashed border-border-strong px-2.5 text-[13px] font-medium text-muted-foreground">
      <Eye className="size-3.5" strokeWidth={2} aria-hidden />
      Shadow mode · quotes@
    </span>
  )
}

export function TopBar({ user }: { user: Person }) {
  const searchRef = useRef<HTMLInputElement>(null)
  const [mailbox, setMailbox] = useState(mailboxes[0])
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return
      if (e.key === "/") {
        e.preventDefault()
        searchRef.current?.focus()
      } else if (e.key === "?") {
        e.preventDefault()
        setShortcutsOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-5">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" className="gap-2 pr-2.5 pl-3 font-medium" aria-label={`Mailbox: ${mailbox}`} />
          }
        >
          <Inbox className="size-4" strokeWidth={1.75} aria-hidden />
          <span>{mailbox}</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">
            {workCounts.queue}
          </span>
          <ChevronDown className="size-4" strokeWidth={1.75} aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuRadioGroup value={mailbox} onValueChange={(v) => setMailbox(v as string)}>
            {mailboxes.map((m) => (
              <DropdownMenuRadioItem key={m} value={m}>
                <span className={m.includes("@") ? "font-mono text-[13px]" : undefined}>{m}</span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="relative min-w-[200px] flex-[0_1_460px]">
        <label htmlFor="global-search" className="sr-only">
          Search
        </label>
        <Search
          className="pointer-events-none absolute top-2.5 left-3 size-4 text-faint"
          strokeWidth={1.75}
          aria-hidden
        />
        <input
          ref={searchRef}
          id="global-search"
          type="search"
          placeholder="Search sender, customer, subject or SHP- / BK- reference"
          className="h-9 w-full rounded-lg border border-border bg-background pr-10 pl-9 text-sm text-foreground placeholder:text-faint focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
        />
        <Kbd className="absolute top-2 right-2 font-medium">/</Kbd>
      </div>

      <div className="flex-1" />

      <Suspense fallback={null}>
        <ShadowPill />
      </Suspense>

      <Button
        variant="quiet"
        size="icon-lg"
        aria-label="Keyboard shortcuts"
        onClick={() => setShortcutsOpen(true)}
      >
        <CircleHelp className="size-[18px]" strokeWidth={1.75} aria-hidden />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label={`User menu: ${user.name}`}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-avatar text-xs font-semibold text-avatar-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          }
        >
          {user.initials}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <span className="block text-[13px] font-semibold text-foreground">{user.name}</span>
              <span className="block font-normal">{user.email}</span>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Theme</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={theme ?? "light"} onValueChange={(v) => setTheme(v as string)}>
              <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem render={<Link href="/welcome" />}>My settings</DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/sign-in" />}>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </header>
  )
}
