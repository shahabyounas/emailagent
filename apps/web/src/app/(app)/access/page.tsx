import type { Metadata } from "next"
import { Info, Pencil, User, Users } from "lucide-react"

import { cn } from "@/lib/utils"
import { accessMappings, type AccessRole } from "@/lib/sample-data/admin"
import { GridHead, GridRow, GridTable } from "@/components/app/grid-table"
import { PageBody, PageHeader } from "@/components/app/page"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Users and access · Email Agent" }

const COLUMNS = "minmax(0, 1fr) 120px minmax(0, 1fr) 70px 40px"

const roleClass: Record<AccessRole, string> = {
  Reviewer: "border-border bg-subtle text-foreground/85",
  "Team lead": "border-accent-border bg-accent text-accent-foreground",
  Admin: "border-inverse bg-inverse text-inverse-foreground",
}

export default function AccessPage() {
  return (
    <PageBody>
      <PageHeader
        title="Users and access"
        description="Map Microsoft groups to mailboxes and roles, so access mirrors what people already have."
        actions={<Button>Add mapping</Button>}
      />
      <GridTable>
        <GridHead columns={COLUMNS} className="gap-3.5">
          <span>Microsoft group or person</span>
          <span>Role</span>
          <span>Mailboxes</span>
          <span>Branch</span>
          <span><span className="sr-only">Edit</span></span>
        </GridHead>
        {accessMappings.map((r) => {
          const Icon = r.kind === "group" ? Users : User
          return (
            <GridRow key={r.name} columns={COLUMNS} className="gap-3.5">
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex size-[30px] shrink-0 items-center justify-center bg-subtle text-muted-foreground",
                    r.kind === "group" ? "rounded-lg" : "rounded-full"
                  )}
                >
                  <Icon className="size-[15px]" strokeWidth={2} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm font-semibold">{r.name}</span>
                  <span className="text-xs text-muted-foreground">{r.sub}</span>
                </span>
              </span>
              <span
                className={cn(
                  "inline-flex h-6 items-center justify-self-start rounded-md border px-[9px] text-xs font-semibold",
                  roleClass[r.role]
                )}
              >
                {r.role}
              </span>
              <span className="flex flex-wrap gap-1">
                {r.mailboxes.map((b) => (
                  <span key={b} className="inline-flex h-[22px] items-center rounded-[5px] bg-subtle px-[7px] font-mono text-[11px]">
                    {b}
                  </span>
                ))}
              </span>
              <span className="text-[13px] text-muted-foreground">UK</span>
              <Button variant="quiet" size="icon" aria-label={`Edit mapping for ${r.name}`}>
                <Pencil className="size-[15px]" strokeWidth={2} aria-hidden />
              </Button>
            </GridRow>
          )
        })}
      </GridTable>
      <div className="flex max-w-[760px] gap-2.5 rounded-[10px] border border-border bg-card px-3.5 py-3 text-[13px] text-foreground/85">
        <Info className="mt-px size-4 shrink-0 text-muted-foreground" strokeWidth={2} aria-hidden />
        <span>
          Personal inboxes are never shared through groups. Each owner opts in on first sign-in and only they see those
          drafts.
        </span>
      </div>
    </PageBody>
  )
}
