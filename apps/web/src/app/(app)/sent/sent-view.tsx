"use client"

import { useRef, useState } from "react"
import Link from "next/link"

import { focusDetailOnNarrowScreen } from "@/lib/focus-detail"
import { cn } from "@/lib/utils"
import { sent, sentDiffs, type EditLevel } from "@/lib/sample-data/work"
import { GridCells, GridHead, GridTable, TwoLine } from "@/components/app/grid-table"
import { Panel } from "@/components/app/page"

const LABELS = ["Customer · subject", "Sent by", "From", "Time", "Edit level", "To send"]
const COLUMNS = "minmax(0, 1fr) 5.25rem 5rem 4rem 7rem 4rem"

const dots: Record<EditLevel, number> = { Unchanged: 1, "Light edit": 2, "Heavy edit": 3 }

function EditLevelChip({ level }: { level: EditLevel }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 justify-self-start rounded-md border border-border bg-subtle px-2 text-xs font-semibold text-foreground/85">
      <span aria-hidden className="inline-flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn("size-1.5 rounded-full", i < dots[level] ? "bg-primary" : "bg-chart-baseline")} />
        ))}
      </span>
      {level}
    </span>
  )
}

export function SentView() {
  const detailRef = useRef<HTMLElement>(null)
  const [selectedId, setSelectedId] = useState("x3")
  const current = sent.find((s) => s.id === selectedId)!
  const diff = sentDiffs[selectedId]

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-start gap-4">
      <GridTable>
        <GridHead columns={COLUMNS} labels={LABELS} />
        {sent.map((r) => {
          const sel = r.id === selectedId
          return (
            <button
              key={r.id}
              type="button"
              role="row"
              aria-current={sel ? "true" : undefined}
              onClick={() => {
                  setSelectedId(r.id)
                  focusDetailOnNarrowScreen(detailRef.current)
                }}
              style={{ "--columns": COLUMNS } as React.CSSProperties}
              className={cn(
                "grid min-h-14 w-full cursor-pointer items-center gap-3 border-b border-border px-4 text-left last:border-b-0 hover:bg-row-selected/60",
                sel && "bg-row-selected outline-2 -outline-offset-2 outline-primary hover:bg-row-selected"
              )}
            >
              <GridCells labels={LABELS}>
                <TwoLine primary={r.customer} secondary={r.subject} />
                <span className="text-[0.8125rem]">{r.by}</span>
                <span className="text-[0.8125rem] text-muted-foreground">{r.from}</span>
                <span className="text-[0.8125rem] text-muted-foreground">{r.time}</span>
                <EditLevelChip level={r.level} />
                <span className="text-[0.8125rem] text-muted-foreground">{r.took}</span>
              </GridCells>
            </button>
          )
        })}
      </GridTable>

      <Panel ref={detailRef} tabIndex={-1} aria-label="What changed" className="flex flex-col">
        <div className="flex flex-col gap-1 border-b border-border px-[1.125em] py-3.5">
          <h2 className="text-[0.9375rem] font-semibold">{current.subject}</h2>
          <span className="text-[0.8125rem] text-muted-foreground">
            {diff?.meta ?? `${current.customer} · sent by ${current.by} from ${current.from === "App" ? "the app" : "Outlook"} · ${current.level}`}
          </span>
        </div>
        {diff ? (
          <>
            <div className="flex gap-3.5 border-b border-border px-[1.125em] py-2.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="line-through">removed</span> AI text taken out
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="border-b-2 border-primary bg-accent px-0.5 text-accent-foreground">added</span> your words
              </span>
            </div>
            <div className="flex flex-col gap-3 px-[1.125em] py-4 text-sm leading-[1.375rem]">
              {diff.paragraphs.map((para, i) => (
                <p key={i} className="whitespace-pre-line">
                  {para.map((run, j) =>
                    run.change === "removed" ? (
                      <del key={j} className="text-muted-foreground">
                        {run.text}
                      </del>
                    ) : run.change === "added" ? (
                      <ins key={j} className="border-b-2 border-primary bg-accent px-0.5 text-accent-foreground no-underline">
                        {run.text}
                      </ins>
                    ) : (
                      <span key={j}>{run.text}</span>
                    )
                  )}
                </p>
              ))}
            </div>
            <div className="flex gap-4 border-t border-border px-[1.125em] py-3 text-xs text-muted-foreground">
              <span>{diff.summary}</span>
              <span>{diff.timing}</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3 px-[1.125em] py-4 text-sm text-muted-foreground">
            <p>
              {current.level === "Unchanged"
                ? "Sent exactly as the agent wrote it."
                : "The comparison for this reply isn’t loaded in the sample data."}
            </p>
            {current.id === "x1" && (
              <Link href="/audit/DR-88213" className="self-start text-xs font-semibold text-accent-foreground hover:underline">
                View agent steps →
              </Link>
            )}
          </div>
        )}
      </Panel>
    </div>
  )
}
