import type { Metadata } from "next"
import Link from "next/link"
import { Search, Sparkles, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { auditEvents, hasTrace } from "@/lib/sample-data/admin"
import { FilterChip } from "@/components/app/controls"
import { GridHead, GridRow, GridTable } from "@/components/app/grid-table"
import { PageBody, PageHeader } from "@/components/app/page"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Audit log · Email Agent" }

const COLUMNS = "120px 130px 190px minmax(0, 1fr) minmax(0, 1.2fr)"

export default function AuditPage() {
  return (
    <PageBody>
      <PageHeader
        title="Audit log"
        description="Every classification, agent run, review action and settings change. Open a draft to see its full agent trace."
      />
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-[0_1_340px]">
          <label htmlFor="audit-q" className="sr-only">
            Search audit log
          </label>
          <Search className="pointer-events-none absolute top-[9px] left-[11px] size-[15px] text-faint" strokeWidth={2} aria-hidden />
          <input
            id="audit-q"
            type="search"
            placeholder="Search draft, email, user or reference"
            className="h-[34px] w-full rounded-lg border border-border bg-card pr-3 pl-[34px] text-[13px] placeholder:text-faint focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
          />
        </div>
        <FilterChip shape="square" label="Date" value="Today" options={["Today", "Yesterday", "Last 7 days"]} />
        <FilterChip shape="square" label="Who" value="Anyone" options={["Anyone", "People", "Agent and system"]} />
        <FilterChip shape="square" label="Action" value="All" options={["All", "Sent", "Drafts", "Rules", "Mailboxes"]} />
        <Button variant="outline" size="md" className="ml-auto h-[34px] font-medium">
          Export CSV
        </Button>
      </div>
      <GridTable>
        <GridHead columns={COLUMNS} className="gap-3.5">
          <span>Time</span>
          <span>User or system</span>
          <span>Action</span>
          <span>Email or draft</span>
          <span>Details</span>
        </GridHead>
        {auditEvents.map((e, i) => (
          <GridRow key={i} columns={COLUMNS} className="min-h-[46px] gap-3.5 border-divider text-[13px]">
            <span className="font-mono text-xs text-muted-foreground">{e.time}</span>
            <span className={cn("inline-flex items-center gap-1.5", e.system && "text-accent-foreground")}>
              {e.system ? (
                <Sparkles className="size-[13px]" strokeWidth={2} aria-hidden />
              ) : (
                <User className="size-[13px]" strokeWidth={2} aria-hidden />
              )}
              {e.who}
            </span>
            <span className="font-medium">{e.action}</span>
            {e.draftRef && hasTrace(e.draftRef) ? (
              <Link href={`/audit/${e.draftRef}`} className="truncate font-medium text-accent-foreground hover:underline">
                {e.item}
              </Link>
            ) : (
              <span className="truncate">{e.item}</span>
            )}
            <span className="truncate text-muted-foreground">{e.details}</span>
          </GridRow>
        ))}
      </GridTable>
      <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
        <span>Showing 1–11 of 2,914 events today</span>
        <Button variant="outline" size="md" className="ml-auto font-normal">
          Load more
        </Button>
      </div>
    </PageBody>
  )
}
