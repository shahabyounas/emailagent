"use client"

import { useRef, useState } from "react"
import { Upload } from "lucide-react"

import { focusDetailOnNarrowScreen } from "@/lib/focus-detail"
import { cn } from "@/lib/utils"
import { knowledgeDocs, knowledgeSections, type DocStatus } from "@/lib/sample-data/admin"
import { GridCells, GridHead, GridTable } from "@/components/app/grid-table"
import { PageHeader, Panel } from "@/components/app/page"
import { StatePill } from "@/components/app/pills"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const LABELS = ["Document", "Branch", "Effective", "Status", "Sections"]
const COLUMNS = "minmax(0, 1fr) 3.125rem 9.375rem 6.5rem 4rem"

const statusPill: Record<DocStatus, { tone: "green" | "neutral" | "red"; icon: "check" | "clock" | "x" }> = {
  Ready: { tone: "green", icon: "check" },
  Processing: { tone: "neutral", icon: "clock" },
  Failed: { tone: "red", icon: "x" },
}

export function KnowledgeView() {
  const detailRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState(knowledgeDocs[0].name)
  const [tab, setTab] = useState("policies")
  const preview = knowledgeSections[selected]

  return (
    <>
      <PageHeader
        title="Knowledge"
        description="What the agent may quote. Each document applies to a branch and a date range."
        actions={
          <Button>
            <Upload className="size-[0.9375em]" strokeWidth={2} aria-hidden />
            Upload policy
          </Button>
        }
      />
      <Tabs value={tab} onValueChange={(v) => setTab(v as string)}>
        <TabsList variant="line" className="h-auto w-full justify-start gap-1 rounded-none border-b border-border p-0">
          {[
            ["policies", "Policies"],
            ["rates", "Rate cards"],
            ["examples", "Example replies"],
          ].map(([value, label]) => (
            <TabsTrigger
              key={value}
              value={value}
              className="h-[2.375em] flex-none rounded-none px-3.5 text-sm font-medium text-muted-foreground after:bg-primary group-data-horizontal/tabs:after:bottom-[-0.0625em] data-active:font-semibold data-active:text-foreground"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {tab === "policies" ? (
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start gap-4">
          <GridTable>
            <GridHead columns={COLUMNS} labels={LABELS} />
            {knowledgeDocs.map((d) => (
              <div
                key={d.name}
                role="row"
                className={cn("border-b border-border last:border-b-0", d.name === selected && "bg-ai-strip")}
              >
                <button
                  type="button"
                  onClick={() => {
                  setSelected(d.name)
                  focusDetailOnNarrowScreen(detailRef.current)
                }}
                  style={{ "--columns": COLUMNS } as React.CSSProperties}
                  className="grid min-h-14 w-full cursor-pointer items-center gap-3 px-4 text-left"
                >
                  <GridCells labels={LABELS}>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium">{d.name}</span>
                      <span className="text-xs text-muted-foreground">Uploaded by {d.by}</span>
                    </span>
                    <span className="text-[0.8125rem] text-muted-foreground">US</span>
                    <span className="text-[0.8125rem]">{d.dates}</span>
                    <StatePill {...statusPill[d.status]}>{d.status}</StatePill>
                    <span className="text-[0.8125rem]">{d.sections}</span>
                  </GridCells>
                </button>
                {d.status === "Failed" && (
                  <div className="mx-4 mb-3 rounded-lg border border-red-border bg-red-bg px-2.5 py-2 text-xs text-red">
                    This PDF is a scan with no text. Upload a text PDF or a Word file.
                  </div>
                )}
              </div>
            ))}
          </GridTable>

          <Panel ref={detailRef} tabIndex={-1} aria-label="Extracted text preview">
            <div className="flex flex-col gap-1 border-b border-border px-[1.125em] py-3.5">
              <h2 className="text-[0.9375rem] font-semibold">{selected}</h2>
              <span className="text-[0.8125rem] text-muted-foreground">
                {preview?.summary ?? "Select a ready document to preview its extracted sections."}
              </span>
            </div>
            {preview && (
              <>
                <ol className="flex flex-col gap-2.5 px-[1.125em] py-3">
                  {preview.sections.map((s) => (
                    <li key={s.h} className="flex flex-col gap-[0.1875em] border-b border-divider pb-2.5">
                      <span className="text-[0.8125rem] font-semibold">{s.h}</span>
                      <span className="text-xs leading-[1.0625rem] text-muted-foreground">{s.t}</span>
                    </li>
                  ))}
                </ol>
                <div className="px-[1.125em] pb-3.5 text-xs text-muted-foreground">
                  + {preview.more} more sections ·{" "}
                  <a href="#" className="font-semibold text-accent-foreground hover:underline">
                    Open full text
                  </a>
                </div>
              </>
            )}
          </Panel>
        </div>
      ) : (
        <Panel className="px-5 py-10 text-center text-sm text-muted-foreground">
          {tab === "rates"
            ? "Rate cards are imported with the import script for now. An upload screen comes after the MVP."
            : "Example replies come from the historical email analysis and are picked per category."}
        </Panel>
      )}
    </>
  )
}
