"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BookOpen,
  CornerUpRight,
  Eye,
  FileText,
  Filter,
  Inbox,
  List,
  Mail,
  PenLine,
  Send,
  SlidersVertical,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

import { workCounts } from "@/lib/sample-data/queue"
import { organisation } from "@/lib/sample-data/people"
import type { Person } from "@/lib/types"
import { InitialsAvatar } from "@/components/app/initials-avatar"

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
  badge?: number
}

const work: NavItem[] = [
  { href: "/queue", label: "Queue", icon: Inbox, badge: workCounts.queue },
  { href: "/needs-a-look", label: "Needs a look", icon: Eye, badge: workCounts.needsALook },
  { href: "/handed-off", label: "Handed off", icon: CornerUpRight, badge: workCounts.handedOff },
  { href: "/skipped", label: "Skipped", icon: Filter },
  { href: "/sent", label: "Sent", icon: Send },
]

const manage: NavItem[] = [
  { href: "/insights", label: "Insights", icon: BarChart3 },
  { href: "/mailboxes", label: "Mailboxes", icon: Mail },
  { href: "/rules", label: "Rules", icon: List },
  { href: "/categories", label: "Categories", icon: Tag },
  { href: "/knowledge", label: "Knowledge", icon: BookOpen },
  { href: "/voice", label: "Voice and signature", icon: PenLine },
  { href: "/access", label: "Users and access", icon: Users },
  { href: "/audit", label: "Audit log", icon: FileText },
  { href: "/settings", label: "Settings", icon: SlidersVertical },
]

function NavLink({ item, active, compact }: { item: NavItem; active: boolean; compact?: boolean }) {
  const Icon = item.icon
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-sidebar-muted outline-none hover:bg-sidebar-accent/60 focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        compact ? "h-[2.125em]" : "h-9",
        active && "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:bg-sidebar-accent"
      )}
    >
      <Icon className="size-[1.125em]" strokeWidth={1.75} aria-hidden />
      <span>{item.label}</span>
      {item.badge != null && (
        <span
          className={cn(
            "ml-auto inline-flex h-5 min-w-[1.375em] items-center justify-center rounded-full px-[0.4375em] text-xs font-semibold",
            active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "bg-border text-foreground/85"
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  )
}

function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "block px-2.5 py-1.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-sidebar-faint uppercase",
        className
      )}
    >
      {children}
    </span>
  )
}

export function Sidebar({ user, onNavigate }: { user: Person; onNavigate?: () => void }) {
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/")

  return (
    <nav
      aria-label="Main navigation"
      onClick={(event) => { if ((event.target as Element).closest("a")) onNavigate?.() }}
      className="sticky top-0 flex h-screen w-60 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground"
    >
      <div className="flex items-center gap-2.5 px-2 pt-0.5 pb-[1.125em]">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Mail className="size-[1.125em]" strokeWidth={2} aria-hidden />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="text-sm leading-[1.125rem] font-semibold">Email Agent</span>
          <span className="text-xs leading-4 text-sidebar-faint">
            {organisation.name} · {organisation.branch}
          </span>
        </div>
      </div>

      <SectionLabel>Work</SectionLabel>
      {work.map((item) => (
        <NavLink key={item.href} item={item} active={isActive(item.href)} />
      ))}

      {user.isAdmin && (
        <>
          <SectionLabel className="pt-[1.125em]">Manage</SectionLabel>
          {manage.map((item) => (
            <NavLink key={item.href} item={item} active={isActive(item.href)} compact />
          ))}
        </>
      )}

      <div className="mt-auto flex items-center gap-2.5 border-t border-sidebar-border pt-3 pl-1.5">
        <InitialsAvatar initials={user.initials} className="size-8" />
        <div className="flex min-w-0 flex-col">
          <span className="text-[0.8125rem] leading-[1.125rem] font-semibold">{user.name}</span>
          <span className="text-xs leading-4 text-sidebar-faint">{user.role}</span>
        </div>
      </div>
    </nav>
  )
}
