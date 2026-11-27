import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Eye,
  List,
  Mail,
  Send,
  Sparkles,
  Tag,
  Wrench,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { traces, type TraceEvent } from "@/lib/sample-data/admin"
import { PageBody, Panel } from "@/components/app/page"

const icons: Record<TraceEvent["icon"], typeof Mail> = {
  mail: Mail,
  rules: List,
  tag: Tag,
  tool: Wrench,
  ai: Sparkles,
  check: Check,
  outlook: ExternalLink,
  eye: Eye,
  send: Send,
}

export function generateStaticParams() {
  return Object.keys(traces).map((draftId) => ({ draftId }))
}

export async function generateMetadata({ params }: PageProps<"/audit/[draftId]">): Promise<Metadata> {
  const { draftId } = await params
  const trace = traces[draftId]
  return { title: trace ? `Agent trace · ${trace.subject} · Email Agent` : "Agent trace · Email Agent" }
}

export default async function AgentTracePage({ params }: PageProps<"/audit/[draftId]">) {
  const { draftId } = await params
  const trace = traces[draftId]
  if (!trace) notFound()

  return (
    <PageBody className="pt-5">
      <Link
        href="/audit"
        className="inline-flex items-center gap-1.5 self-start text-[0.8125rem] font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
        Audit log
      </Link>
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl leading-7 font-semibold">Agent trace · {trace.subject}</h1>
          <span className="text-[0.8125rem] text-muted-foreground">
            {trace.customer} · <span className="font-mono text-xs">{trace.mailbox}</span> · draft{" "}
            <span className="font-mono text-xs">{trace.draftRef}</span> · {trace.date}
          </span>
        </div>
        <span className="ml-auto inline-flex h-[1.625em] items-center gap-1.5 rounded-full border border-green-border bg-green-bg px-2.5 text-xs font-semibold text-green">
          <Send className="size-3" strokeWidth={2.5} aria-hidden />
          {trace.outcome}
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_20em] items-start gap-4">
        <Panel aria-label="Timeline" className="py-2">
          <ol>
            {trace.events.map((e, i) => {
              const Icon = icons[e.icon]
              return (
                <li
                  key={i}
                  className="trace-event grid grid-cols-[4.75em_1.75em_minmax(0,1fr)_4em] items-start gap-3 border-b border-divider px-5 py-2.5"
                >
                  <span className="pt-1 font-mono text-xs text-muted-foreground">{e.time}</span>
                  <span
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full",
                      e.tone === "neutral" && "bg-subtle text-muted-foreground",
                      e.tone === "accent" && "bg-accent text-accent-foreground",
                      e.tone === "green" && "bg-green-bg text-green"
                    )}
                  >
                    <Icon className="size-3.5" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="flex min-w-0 flex-col gap-[0.1875em] pt-[0.1875em]">
                    <span className="text-sm font-semibold">{e.title}</span>
                    {e.code && (
                      <code className="max-w-full self-start truncate rounded-md bg-subtle px-2 py-1 font-mono text-xs text-foreground/85">
                        {e.code}
                      </code>
                    )}
                    <span className="text-[0.8125rem] leading-[1.125rem] text-muted-foreground">{e.detail}</span>
                  </span>
                  <span className="pt-1 text-right text-xs text-faint">{e.duration}</span>
                </li>
              )
            })}
          </ol>
          <div className="flex flex-wrap gap-5 px-5 pt-3.5 pb-2 text-xs text-muted-foreground">
            {trace.costs.map((c) => (
              <span key={c.label}>
                <strong className="text-foreground">{c.label}</strong> {c.detail}
              </span>
            ))}
            <span className="ml-auto font-semibold text-foreground">{trace.total}</span>
          </div>
        </Panel>

        <aside className="flex flex-col gap-3">
          <Panel className="flex flex-col gap-2.5 p-4">
            <h2 className="text-sm font-semibold">Summary</h2>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[0.8125rem]">
              {trace.summary.map(([k, v, good]) => (
                <div key={k} className="contents">
                  <dt className="text-faint">{k}</dt>
                  <dd className={cn(good && "font-semibold text-green")}>{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel className="flex flex-col gap-2.5 p-4">
            <h2 className="text-sm font-semibold">Data used</h2>
            <ul className="list-disc pl-[1.125em] text-[0.8125rem] leading-5 text-foreground/85">
              {trace.dataUsed.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <Link href={`/queue/${trace.draftId}`} className="text-[0.8125rem] font-semibold text-accent-foreground hover:underline">
              Open the draft →
            </Link>
          </Panel>
        </aside>
      </div>
    </PageBody>
  )
}
