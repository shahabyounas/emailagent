"use client"

import { useState } from "react"

import { categories, type CategoryMode } from "@/lib/sample-data/admin"
import { Segmented } from "@/components/app/controls"
import { GridHead, GridRow, GridTable } from "@/components/app/grid-table"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const LABELS = ["Category", "Description", "Share of email", "Mode", "Min. confidence", "Examples", "Auto-send"]
const COLUMNS = "10.625rem minmax(0, 1fr) 7.5rem 16.25rem 6.875rem 5.625rem 6.875rem"
const MODES: readonly CategoryMode[] = ["Draft", "Needs a look", "Skip"]

export function CategoriesView() {
  const [modes, setModes] = useState<Record<string, CategoryMode>>(
    Object.fromEntries(categories.map((c) => [c.name, c.mode]))
  )
  const maxShare = Math.max(...categories.map((c) => c.share))

  return (
    <GridTable wide>
      <GridHead columns={COLUMNS} labels={LABELS} className="gap-3.5" />
      {categories.map((c) => (
        <GridRow labels={LABELS} key={c.name} columns={COLUMNS} className="gap-3.5">
          <span className="text-sm font-semibold">{c.name}</span>
          <span className="text-[0.8125rem] leading-[1.125rem] text-muted-foreground">{c.description}</span>
          <span className="flex items-center gap-2 text-[0.8125rem]">
            <span aria-hidden className="h-1.5 w-14 overflow-hidden rounded-full bg-border">
              <span className="block h-full bg-primary" style={{ width: `${Math.round((c.share / maxShare) * 100)}%` }} />
            </span>
            {c.share}%
          </span>
          <Segmented
            label={`Mode for ${c.name}`}
            size="sm"
            value={modes[c.name]}
            options={MODES}
            onChange={(m) => setModes((s) => ({ ...s, [c.name]: m }))}
          />
          <span className="text-[0.8125rem]">{c.minConfidence}</span>
          <a href="#" className="text-[0.8125rem] font-semibold text-accent-foreground hover:underline">
            {c.examples} emails
          </a>
          <Tooltip>
            <TooltipTrigger
              render={<span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" />}
            >
              <Switch disabled checked={false} aria-label="Auto-send, coming later" size="sm" className="opacity-100" />
              Coming later
            </TooltipTrigger>
            <TooltipContent>Automatic sending is not part of this version</TooltipContent>
          </Tooltip>
        </GridRow>
      ))}
    </GridTable>
  )
}
