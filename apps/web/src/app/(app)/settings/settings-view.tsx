"use client"

import { useState } from "react"
import { Lock } from "lucide-react"

import { cn } from "@/lib/utils"
import { mailboxes, modelSteps } from "@/lib/sample-data/admin"
import { Segmented } from "@/components/app/controls"
import { Panel, PanelHeader } from "@/components/app/page"
import { Switch } from "@/components/ui/switch"

const THRESHOLDS = ["Low", "Medium", "High"] as const

export function SettingsView() {
  const [shadow, setShadow] = useState<Record<string, boolean>>(
    Object.fromEntries(mailboxes.map((m) => [m.address, m.shadow]))
  )
  const [threshold, setThreshold] = useState<(typeof THRESHOLDS)[number]>("Medium")

  return (
    <div className="grid grid-cols-2 items-start gap-4">
      <Panel>
        <PanelHeader
          title="AI models per step"
          actions={
            <span className="inline-flex items-center gap-[5px] text-xs text-muted-foreground">
              <Lock className="size-3" strokeWidth={2} aria-hidden />
              Read-only in this version
            </span>
          }
        />
        {modelSteps.map((m) => (
          <div
            key={m.step}
            className="grid min-h-[52px] grid-cols-[120px_minmax(0,1fr)_110px] items-center gap-3 border-b border-divider px-[18px] last:border-b-0"
          >
            <span className="text-sm font-semibold">{m.step}</span>
            <span className="flex flex-col">
              <span className="font-mono text-[13px]">{m.model}</span>
              <span className="text-xs text-muted-foreground">{m.what}</span>
            </span>
            <span className="text-right text-xs text-muted-foreground">{m.cost}</span>
          </div>
        ))}
      </Panel>

      <Panel>
        <PanelHeader
          title="Shadow mode"
          description="When on, drafts show only here and are not written to Outlook. Send is hidden."
        />
        {mailboxes.map((b) => {
          const on = shadow[b.address]
          return (
            <div key={b.address} className="flex min-h-[52px] items-center gap-3 border-b border-divider px-[18px] last:border-b-0">
              <span className="flex flex-1 flex-col">
                <span className="font-mono text-[13px]">{b.address}</span>
                <span className="text-xs text-muted-foreground">{b.note}</span>
              </span>
              <span className={cn("text-xs font-semibold", on ? "text-foreground" : "text-green")}>
                {on ? "Shadow" : "Live"}
              </span>
              <Switch
                aria-label={`Shadow mode for ${b.address}`}
                checked={on}
                onCheckedChange={(c) => setShadow((s) => ({ ...s, [b.address]: c }))}
                className="data-[size=default]:h-5 data-[size=default]:w-9"
              />
            </div>
          )
        })}
      </Panel>

      <Panel className="flex flex-col gap-3 p-[18px]">
        <h2 className="text-[15px] font-semibold">Needs a look threshold</h2>
        <span className="text-[13px] text-muted-foreground">
          Send an email to Needs a look when the classifier’s confidence is below:
        </span>
        <Segmented
          label="Confidence threshold"
          value={threshold}
          options={THRESHOLDS}
          onChange={setThreshold}
          className="max-w-[360px]"
        />
        <span className="text-xs text-faint">Categories can set a stricter minimum on the Categories page.</span>
      </Panel>

      <Panel className="flex flex-col gap-3 p-[18px]">
        <h2 className="text-[15px] font-semibold">Data retention</h2>
        <div className="flex max-w-[360px] flex-col gap-1.5">
          <label htmlFor="ret" className="text-[13px] font-semibold">
            Keep email copies, drafts and agent traces for
          </label>
          <select
            id="ret"
            defaultValue="12 months"
            className="h-[38px] rounded-lg border border-border bg-card px-2.5 text-sm text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <option>3 months</option>
            <option>12 months</option>
            <option>24 months</option>
          </select>
        </div>
        <span className="text-xs text-faint">Emails stay in Outlook regardless. Audit events are kept for 24 months.</span>
      </Panel>
    </div>
  )
}
