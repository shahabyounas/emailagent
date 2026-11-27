/**
 * Domain types for the review app.
 *
 * These mirror the MVP data model (thread, message, triage_decision, draft,
 * agent_run, review_event). The values come from `src/lib/sample-data` until the
 * pages are wired to packages/db.
 */

export type Urgency = "high" | "normal" | "low"
export type FlagKind = "red" | "amber"
export type ConfidenceLevel = "High" | "Medium" | "Low"

/** Queue status of the newest draft on a thread. */
export type DraftStatus = "ready" | "edited" | "generating" | "out_of_date"

export interface Person {
  id: "amira" | "daniel" | "priya" | "ben"
  initials: string
  name: string
  firstName: string
  role: string
  isAdmin: boolean
  email: string
}

export interface FlagChip {
  kind: FlagKind
  label: string
}

export interface QueueItem {
  id: string
  urgency: Urgency
  sender: string
  customer: string
  unknownSender?: boolean
  subject: string
  preview: string
  category: string
  flags: FlagChip[]
  /** Short mailbox label: "ops@" or "My inbox". */
  mailbox: string
  age: string
  status: DraftStatus
  handler?: { initials: string; name: string }
}

/** A run of draft text. Marked runs get the inline highlight treatments. */
export interface Segment {
  text: string
  /** amber = price/date/promise, red = failed check, ref = reference linked to a source. */
  mark?: "amber" | "red" | "ref"
  tip?: string
}

export type Paragraph = Segment[]

export interface ThreadMessage {
  id: string
  initials: string
  name: string
  email?: string
  time: string
  tag?: string
  body?: string
  snippet?: string
  collapsed?: boolean
  outgoing?: boolean
  isNew?: boolean
  files?: string[]
}

export interface DraftFlag {
  kind: FlagKind
  title: string
  note: string
  /** Red flags only: the sentence the reviewer ticks in "Check before sending". */
  confirm?: string
}

export interface PostRunCheck {
  result: "pass" | "fail"
  label: string
}

export type SourceKind = "customer" | "shipment" | "booking" | "policy" | "reply" | "rateCard"

export interface SourceCard {
  kind: SourceKind
  type: string
  title: string
  rows?: { k: string; v: string; mono?: boolean; bold?: boolean }[]
  quote?: string
  link: string
  badge?: { result: "pass" | "fail"; label: string }
}

export interface DraftVersion {
  paragraphs: Paragraph[]
  flags: DraftFlag[]
  checks: PostRunCheck[]
  confidence: { level: ConfidenceLevel; note: string }
  sources: SourceCard[]
}

export interface DraftDetail {
  id: string
  draftRef: string
  subject: string
  customer: string
  category: string
  urgency: Urgency
  mailbox: string
  from: string
  to: string
  thread: ThreadMessage[]
  /** Arrives after the draft was written (out-of-date state). */
  newMessage?: ThreadMessage
  attachments: { name: string; size: string }[]
  /** Shown above the panes while the draft has a red flag. */
  redBanner?: { title: string; text: string }
  /** Offered when a price failed its check and the rate card has the right one. */
  priceFix?: { label: string; version: DraftVersion }
  /** Steps shown while the agent is writing. */
  steps: { state: "done" | "doing" | "todo"; label: string }[]
  initial: DraftVersion
  /** Result of regenerating with the newest message (out-of-date flow). */
  regenerated?: DraftVersion
}
