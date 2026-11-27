"use client"

import { useState } from "react"

import { insights } from "@/lib/sample-data/admin"
import { Segmented } from "@/components/app/controls"
import { Panel } from "@/components/app/page"

const COLUMNS = "minmax(0, 1.25fr) minmax(0, .65fr) minmax(0, 1fr) minmax(0, .85fr)"

export function MailboxTable() {
  const [groupBy, setGroupBy] = useState<"Mailbox" | "Person">("Mailbox")
  const rows = groupBy === "Mailbox" ? insights.byMailbox : insights.byPerson

  return (
    <Panel className="break-words">
      <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
        <h2 className="text-sm font-semibold">By {groupBy.toLowerCase()}</h2>
        <Segmented
          label="Group by"
          size="sm"
          value={groupBy}
          options={["Mailbox", "Person"] as const}
          onChange={setGroupBy}
          className="ml-auto"
        />
      </div>
      <div
        style={{ gridTemplateColumns: COLUMNS }}
        className="grid min-h-[2.125em] py-2 items-center gap-1.5 border-b border-border px-5 text-xs font-medium text-faint"
      >
        <span>{groupBy}</span>
        <span className="text-right">Drafts</span>
        <span className="text-right">Unchanged or light</span>
        <span className="text-right">Review time</span>
      </div>
      {rows.map((b) => (
        <div
          key={b.name}
          style={{ gridTemplateColumns: COLUMNS }}
          className="grid min-h-11 py-2 items-center gap-1.5 border-b border-divider px-5 text-[0.8125rem] last:border-b-0"
        >
          <span className={groupBy === "Mailbox" ? "font-mono text-xs" : undefined}>{b.name}</span>
          <span className="text-right">{b.drafts}</span>
          <span className="text-right">{b.accepted}</span>
          <span className="text-right">{b.review}</span>
        </div>
      ))}
    </Panel>
  )
}
