"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, ExternalLink, Eye, OctagonAlert } from "lucide-react"
import type { PanelImperativeHandle } from "react-resizable-panels"

import { cn } from "@/lib/utils"
import { isTypingTarget } from "@/lib/keyboard"
import { hasTrace } from "@/lib/sample-data/admin"
import { queueItems } from "@/lib/sample-data/queue"
import type { DraftDetail, DraftVersion } from "@/lib/types"
import { InitialsAvatar } from "@/components/app/initials-avatar"
import { CategoryChip, MailboxLabel, UrgencyIcon, urgencyLabel } from "@/components/app/pills"
import { showErrorToast, showInfoToast, showSendToast } from "@/components/app/toasts"
import { Button, buttonVariants } from "@/components/ui/button"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

import { DiscardDialog, SendCheckDialog } from "./dialogs"
import { DraftPane } from "./draft-pane"
import { ThreadPane } from "./thread-pane"
import { WhyPane, WhyRail } from "./why-pane"

export type ReviewMode = "ready" | "generating" | "outofdate" | "handling" | "shadow"
export type ReviewDialog = "none" | "confirm" | "discard"

const REGENERATE_MS = 2200

export function DraftReview({
  draft,
  mode: initialMode,
  dialog: initialDialog = "none",
  failedToast = false,
  edited: initiallyEdited = false,
}: {
  draft: DraftDetail
  mode: ReviewMode
  dialog?: ReviewDialog
  failedToast?: boolean
  edited?: boolean
}) {
  const router = useRouter()
  const editorRef = useRef<HTMLDivElement>(null)
  const whyRef = useRef<PanelImperativeHandle | null>(null)
  const regenTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const [versions, setVersions] = useState<DraftVersion[]>([draft.initial])
  const [versionIndex, setVersionIndex] = useState(0)
  const [regenerating, setRegenerating] = useState(false)
  const [edited, setEdited] = useState(initiallyEdited)
  const [stale, setStale] = useState(initialMode === "outofdate")
  const [tookOver, setTookOver] = useState(false)
  const [dialog, setDialog] = useState<ReviewDialog>(initialDialog)
  const [ticks, setTicks] = useState<Record<number, boolean>>({})
  const [reason, setReason] = useState<string | null>(null)
  const [note, setNote] = useState("")
  const [instruction, setInstruction] = useState("")
  const [attachments, setAttachments] = useState(draft.attachments)
  const [mobilePane, setMobilePane] = useState("draft")
  const [whyCollapsed, setWhyCollapsed] = useState(false)

  const queueItem = queueItems.find((q) => q.id === draft.id)
  const generating = initialMode === "generating" || queueItem?.status === "generating"
  const shadow = initialMode === "shadow"
  const handling = initialMode === "handling" && !tookOver
  const canAct = !handling && !generating
  const version = versions[versionIndex]
  const redFlags = version.flags.filter((f) => f.kind === "red")
  const mailboxShort = draft.mailbox === "My inbox" ? "your inbox" : draft.mailbox

  const thread = useMemo(() => {
    if (initialMode !== "outofdate" || !draft.newMessage) return draft.thread
    return [...draft.thread.map((m) => ({ ...m, tag: undefined })), draft.newMessage]
  }, [draft, initialMode])

  const position = queueItems.findIndex((q) => q.id === draft.id)
  const prevId = position > 0 ? queueItems[position - 1].id : undefined
  const nextId = position >= 0 && position < queueItems.length - 1 ? queueItems[position + 1].id : undefined

  useEffect(() => {
    if (failedToast) showErrorToast("Couldn’t send. Your draft is safe.", () => doSend())
    return () => clearTimeout(regenTimer.current)
    // Shown once when the page opens in the failed state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function addVersion(next: DraftVersion) {
    setVersions((vs) => {
      const all = [...vs, next]
      setVersionIndex(all.length - 1)
      return all
    })
    setTicks({})
  }

  function regenerate() {
    if (!canAct || regenerating) return
    clearTimeout(regenTimer.current)
    setRegenerating(true)
    regenTimer.current = setTimeout(() => {
      setRegenerating(false)
      setStale(false)
      setEdited(false)
      setInstruction("")
      addVersion(stale && draft.regenerated ? draft.regenerated : version)
    }, REGENERATE_MS)
  }

  function doSend() {
    setDialog("none")
    showSendToast({
      sendingText: `Sending from ${mailboxShort}`,
      sentText: `Sent from ${mailboxShort} to ${draft.customer}`,
      onUndo: () => {
        showInfoToast("Send cancelled · draft kept")
        router.push(`/queue/${draft.id}`)
      },
    })
    router.push(nextId ? `/queue/${nextId}` : "/queue")
  }

  function send() {
    if (!canAct || regenerating) return
    if (redFlags.length > 0) setDialog("confirm")
    else doSend()
  }

  function toggleWhy() {
    const panel = whyRef.current
    if (!panel) return
    if (panel.isCollapsed()) panel.expand()
    else panel.collapse()
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (dialog !== "none") return
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault()
        if (!shadow) send()
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === "Escape") {
        if (isTypingTarget(e.target)) (e.target as HTMLElement).blur()
        else router.push("/queue")
        return
      }
      if (isTypingTarget(e.target)) return
      if (e.key === "r") {
        e.preventDefault()
        regenerate()
      } else if (e.key === "e") {
        e.preventDefault()
        editorRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  const showRedBanner = redFlags.length > 0 && !!draft.redBanner
  const showStale = stale && initialMode === "outofdate"
  const hasBanners = showRedBanner || showStale || handling || shadow

  return (
    <div className="review-page flex h-[calc(100vh-3.5rem)] min-h-[40em] flex-col">
      {/* Draft header */}
      <div className="review-heading flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-5">
        <Link
          href="/queue"
          className={buttonVariants({
            variant: "quiet",
            size: "md",
            className: "-ml-2 gap-1.5 px-2 font-medium",
          })}
        >
          <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
          Queue
        </Link>
        <span aria-hidden className="h-5 w-[0.0625em] shrink-0 bg-border" />
        <div className="flex min-w-0 flex-1 flex-col">
          <h1 className="truncate text-[0.9375rem] leading-5 font-semibold">{draft.subject}</h1>
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{draft.customer}</span>
            <span aria-hidden>·</span>
            <CategoryChip className="h-5 rounded-[0.3125em] px-[0.4375em]">{draft.category}</CategoryChip>
            <span className="inline-flex items-center gap-1">
              <UrgencyIcon urgency={draft.urgency} className="size-[0.8125em] text-current" />
              {urgencyLabel(draft.urgency)}
            </span>
            <span aria-hidden>·</span>
            <MailboxLabel mailbox={draft.mailbox} />
          </div>
        </div>
        {handling && (
          <span className="inline-flex shrink-0 items-center gap-2 text-[0.8125rem] text-muted-foreground">
            <InitialsAvatar initials="AK" ring className="size-[1.625em] border-0" />
            Amira is handling this
          </span>
        )}
        <a
          href="https://outlook.office.com/mail/"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "outline", size: "md", className: "font-medium" })}
        >
          Open in Outlook
          <ExternalLink className="size-3.5" strokeWidth={2} aria-hidden />
        </a>
        <div className="inline-flex shrink-0 items-center gap-0.5">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous draft"
            disabled={!prevId}
            onClick={() => prevId && router.push(`/queue/${prevId}`)}
            className="text-muted-foreground"
          >
            <ChevronLeft className="size-4" strokeWidth={2} aria-hidden />
          </Button>
          <span className="px-1.5 text-xs whitespace-nowrap text-muted-foreground">
            {position + 1} of {queueItems.length}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next draft"
            disabled={!nextId}
            onClick={() => nextId && router.push(`/queue/${nextId}`)}
            className="text-muted-foreground"
          >
            <ChevronRight className="size-4" strokeWidth={2} aria-hidden />
          </Button>
        </div>
      </div>

      {/* Banners appear only when they matter */}
      {hasBanners && (
        <div className="flex shrink-0 flex-col gap-2 px-5 pt-3">
          {showRedBanner && draft.redBanner && (
            <Banner tone="red" role="alert" icon={<OctagonAlert className="size-[1.125em] shrink-0" strokeWidth={2} aria-hidden />}>
              <span className="min-w-0 flex-1">
                <strong>{draft.redBanner.title}</strong> {draft.redBanner.text}
              </span>
              {draft.priceFix && (
                <>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => addVersion(draft.priceFix!.version)}
                  >
                    {draft.priceFix.label}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-semibold text-red underline hover:bg-transparent"
                    onClick={() => {
                      showInfoToast("Handed to pricing team · draft discarded with that reason")
                      router.push("/queue")
                    }}
                  >
                    Hand to pricing team
                  </Button>
                </>
              )}
            </Banner>
          )}
          {showStale && (
            <Banner tone="amber" role="status" icon={<Clock className="size-[1.125em] shrink-0" strokeWidth={2} aria-hidden />}>
              <span className="min-w-0 flex-1">
                <strong>Out of date.</strong> {draft.customer} wrote again 2 minutes ago. The new message is at the
                bottom of the thread.
              </span>
              {edited ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-amber-border font-semibold"
                    onClick={() => setStale(false)}
                  >
                    Keep my edits
                  </Button>
                  <Button size="sm" onClick={regenerate}>
                    Regenerate
                  </Button>
                </>
              ) : (
                <Button size="sm" onClick={regenerate} disabled={regenerating}>
                  Regenerate with the new message
                </Button>
              )}
            </Banner>
          )}
          {handling && (
            <Banner tone="neutral" role="status" icon={<InitialsAvatar initials="AK" className="size-6 text-[0.625rem]" />}>
              <span className="min-w-0 flex-1">
                <strong>Amira opened this 3 minutes ago.</strong>{" "}
                <span className="text-muted-foreground">
                  Taking over lets you edit and send; she’ll see that you took it.
                </span>
              </span>
              <Button variant="outline" size="sm" className="font-semibold" onClick={() => setTookOver(true)}>
                Take over
              </Button>
              <Link href="/queue" className={buttonVariants({ variant: "ghost", size: "sm", className: "font-semibold" })}>
                Back to queue
              </Link>
            </Banner>
          )}
          {shadow && (
            <Banner tone="shadow" role="status" icon={<Eye className="size-[1.125em] shrink-0" strokeWidth={2} aria-hidden />}>
              <span className="flex-1">
                <strong>Shadow mode: this draft is not in Outlook yet.</strong>{" "}
                <span className="text-muted-foreground">
                  Rate it so we can tune the agent before this mailbox goes live. Reply to the customer from Outlook as
                  usual.
                </span>
              </span>
            </Banner>
          )}
        </div>
      )}

      <div className="review-picker" role="group" aria-label="Review panels">
        {Object.entries({ thread: "Thread", draft: "Reply draft", why: "Sources" }).map(([id, label]) => (
          <button type="button" key={id} aria-controls={id} aria-pressed={mobilePane === id}
            onClick={() => { setMobilePane(id); if (id === "why") whyRef.current?.expand() }}>{label}</button>
        ))}
      </div>
      {/* Three resizable panes: thread 35 / draft 40 / why 25 */}
      <div className="review-panes min-h-0 flex-1 px-5 pt-3 pb-4" data-pane={mobilePane}>
        <ResizablePanelGroup orientation="horizontal" className="h-full">
          <ResizablePanel id="thread" defaultSize="35%" minSize="22%">
            <ThreadPane messages={thread} />
          </ResizablePanel>
          <PaneHandle />
          <ResizablePanel id="draft" defaultSize="40%" minSize="30%">
            <DraftPane
              draft={draft}
              version={version}
              versionNumber={versionIndex + 1}
              versionCount={versions.length}
              onVersionChange={(n) => setVersionIndex(n - 1)}
              generating={generating}
              regenerating={regenerating}
              edited={edited}
              onEdit={() => setEdited(true)}
              editorRef={editorRef}
              editorKey={`${draft.id}-${versionIndex}`}
              attachments={attachments}
              onRemoveAttachment={(name) => setAttachments((a) => a.filter((x) => x.name !== name))}
              instruction={instruction}
              onInstructionChange={setInstruction}
              onRegenerate={regenerate}
              shadow={shadow}
              canAct={canAct}
              onSend={send}
              onDiscard={() => setDialog("discard")}
              onSaveAndClose={() => {
                if (edited) showInfoToast("Draft saved to Outlook")
                router.push("/queue")
              }}
              onHandTo={(team) => {
                showInfoToast(`Handed to ${team}`)
                router.push("/queue")
              }}
              onRate={(good) => {
                showInfoToast(good ? "Marked as good · thanks" : "Marked as needs work · thanks")
                if (nextId) router.push(`/queue/${nextId}?mode=shadow`)
              }}
            />
          </ResizablePanel>
          <PaneHandle />
          <ResizablePanel
            id="why"
            panelRef={whyRef}
            defaultSize="25%"
            minSize="18%"
            collapsible
            collapsedSize="2.75rem"
            onResize={() => setWhyCollapsed(whyRef.current?.isCollapsed() ?? false)}
          >
            {whyCollapsed ? (
              <WhyRail flagCount={generating ? 0 : version.flags.length} onExpand={toggleWhy} />
            ) : (
              <WhyPane
                version={version}
                generating={generating || regenerating}
                traceHref={hasTrace(draft.draftRef) ? `/audit/${draft.draftRef}` : undefined}
                onCollapse={toggleWhy}
              />
            )}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <SendCheckDialog
        open={dialog === "confirm"}
        onOpenChange={(o) => setDialog(o ? "confirm" : "none")}
        redFlags={redFlags}
        ticks={ticks}
        onTick={(i, c) => setTicks((t) => ({ ...t, [i]: c }))}
        onSend={doSend}
      />
      <DiscardDialog
        open={dialog === "discard"}
        onOpenChange={(o) => setDialog(o ? "discard" : "none")}
        reason={reason}
        onReasonChange={setReason}
        note={note}
        onNoteChange={setNote}
        onDiscard={() => {
          setDialog("none")
          showInfoToast(`Draft discarded · reason saved: ${reason}`)
          router.push("/queue")
        }}
      />
    </div>
  )
}

function PaneHandle() {
  return (
    <ResizableHandle className="w-3 bg-transparent before:absolute before:inset-y-6 before:left-1/2 before:w-[0.0625em] before:-translate-x-1/2 hover:before:bg-border-strong focus-visible:ring-0 focus-visible:before:bg-ring" />
  )
}

function Banner({
  tone,
  icon,
  role,
  children,
}: {
  tone: "red" | "amber" | "neutral" | "shadow"
  icon: React.ReactNode
  role: "alert" | "status"
  children: React.ReactNode
}) {
  return (
    <div
      role={role}
      className={cn(
        "review-banner flex items-center gap-3 rounded-[0.625em] border px-3.5 py-2.5 text-sm",
        tone === "red" && "border-red-border bg-red-bg text-red",
        tone === "amber" && "border-amber-border bg-amber-bg text-amber",
        tone === "neutral" && "border-border bg-subtle text-foreground",
        tone === "shadow" && "border-dashed border-border-strong bg-subtle text-foreground"
      )}
    >
      {icon}
      {children}
    </div>
  )
}
