import { Paperclip } from "lucide-react"

import { cn } from "@/lib/utils"
import type { ThreadMessage } from "@/lib/types"
import { InitialsAvatar } from "@/components/app/initials-avatar"

export function ThreadPane({ messages }: { messages: ThreadMessage[] }) {
  return (
    <section
      aria-label="Email thread"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-4">
        <h2 className="text-[0.8125rem] font-semibold">Thread</h2>
        <span className="text-xs text-faint">
          {messages.length === 1 ? "1 message" : `${messages.length} messages`}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-3">
        {messages.map((m) => (
          <article
            key={m.id}
            className={cn(
              "flex flex-col gap-2.5 rounded-[0.625em] border px-3.5 py-3",
              m.isNew ? "border-amber-border bg-thread-new" : "border-border",
              !m.isNew && (m.outgoing ? "bg-thread-outgoing" : "bg-card")
            )}
          >
            <header className="flex min-w-0 items-center gap-2.5">
              <InitialsAvatar initials={m.initials} muted={!m.outgoing} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[0.8125rem] font-semibold">
                  {m.name} {m.email && <span className="font-normal text-faint">{m.email}</span>}
                </span>
                <span className="text-xs text-faint">{m.time}</span>
              </span>
              {m.tag && (
                <span
                  className={cn(
                    "inline-flex h-[1.375em] shrink-0 items-center rounded-full px-2 text-[0.6875rem] font-semibold whitespace-nowrap",
                    m.isNew
                      ? "bg-amber-bg text-amber"
                      : m.outgoing
                        ? "bg-subtle text-muted-foreground"
                        : "bg-accent text-accent-foreground"
                  )}
                >
                  {m.tag}
                </span>
              )}
            </header>
            {m.collapsed ? (
              <p className="truncate text-[0.8125rem] text-muted-foreground">{m.snippet}</p>
            ) : (
              <>
                <p className="text-sm leading-[1.3125rem] whitespace-pre-line">{m.body}</p>
                {m.files && m.files.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {m.files.map((f) => (
                      <span
                        key={f}
                        className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-subtle px-2.5 text-xs text-muted-foreground"
                      >
                        <Paperclip className="size-[0.8125em]" strokeWidth={2} aria-hidden />
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
