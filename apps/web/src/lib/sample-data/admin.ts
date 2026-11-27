/* Sample data for the Manage screens. */

export const insights = {
  tiles: [
    { label: "Median time to first response", value: "1 h 05 min", note: "−71% vs 3 h 40 min baseline", good: true },
    { label: "Median review time per draft", value: "1 min 35 s", note: "Target: under 2 min" },
    { label: "Sent unchanged or lightly edited", value: "64%", note: "Of 3,540 drafts" },
    { label: "Coverage: customer emails with a draft", value: "88%", note: "Rest: Needs a look or handed off" },
    { label: "Wrongly skipped (rescued)", value: "0.6%", note: "Of skipped emails" },
    { label: "AI cost", value: "9p", note: "per draft · £310 this month" },
  ],
  /** Minutes of median first-response time per week; baseline is 220 min (3 h 40). */
  weeks: [
    { label: "2–8 Nov", minutes: 98, text: "1 h 38" },
    { label: "9–15 Nov", minutes: 74, text: "1 h 14" },
    { label: "16–22 Nov", minutes: 59, text: "59 min" },
    { label: "23–26 Nov", minutes: 54, text: "54 min" },
  ],
  baselineMinutes: 220,
  /** Percent unchanged / light / heavy / discarded, then number of drafts. */
  categories: [
    { name: "Shipment status", split: [48, 26, 14, 12], drafts: "1,236" },
    { name: "Quote request", split: [22, 30, 28, 20], drafts: "723" },
    { name: "Booking change", split: [41, 27, 18, 14], drafts: "558" },
    { name: "Documents", split: [52, 22, 12, 14], drafts: "444" },
    { name: "Billing", split: [30, 28, 24, 18], drafts: "357" },
    { name: "Complaint or claim", split: [8, 22, 40, 30], drafts: "222" },
  ],
  discardReasons: [
    { name: "Wrong facts", count: 61 },
    { name: "I’ll write it myself", count: 52 },
    { name: "Wrong tone", count: 38 },
    { name: "No reply needed", count: 26 },
    { name: "Other", count: 10 },
  ],
  byMailbox: [
    { name: "ops@northline.example", drafts: "2,180", accepted: "68%", review: "1 min 28 s" },
    { name: "quotes@northline.example", drafts: "964", accepted: "55%", review: "1 min 52 s" },
    { name: "daniel.osei@northline.example", drafts: "396", accepted: "61%", review: "1 min 41 s" },
  ],
  byPerson: [
    { name: "Amira Khan", drafts: "1,410", accepted: "66%", review: "1 min 30 s" },
    { name: "Ben", drafts: "1,020", accepted: "63%", review: "1 min 38 s" },
    { name: "Daniel Osei", drafts: "1,110", accepted: "62%", review: "1 min 44 s" },
  ],
}

export interface TraceEvent {
  time: string
  icon: "mail" | "rules" | "tag" | "tool" | "ai" | "check" | "outlook" | "eye" | "send"
  tone: "neutral" | "accent" | "green"
  title: string
  code?: string
  detail: string
  duration?: string
}

export interface AgentTrace {
  draftRef: string
  draftId: string
  subject: string
  customer: string
  mailbox: string
  date: string
  outcome: string
  events: TraceEvent[]
  costs: { label: string; detail: string }[]
  total: string
  summary: [string, string, "good"?][]
  dataUsed: string[]
}

export const traces: Record<string, AgentTrace> = {
  "DR-88213": {
    draftRef: "DR-88213",
    draftId: "r1",
    subject: "Where is SHP-10422?",
    customer: "Kestrel Home Goods",
    mailbox: "ops@",
    date: "27 Nov",
    outcome: "Sent unchanged by Amira",
    events: [
      { time: "09:14:06", icon: "mail", tone: "neutral", title: "Email received", detail: "From lena.hart@kestrelhome.example to ops@northline.example" },
      { time: "09:14:06", icon: "rules", tone: "neutral", title: "Rules checked", detail: "12 rules checked, none matched. Passed to the classifier.", duration: "40 ms" },
      { time: "09:14:07", icon: "tag", tone: "accent", title: "Classified: reply needed", detail: "Category Shipment status · confidence High · “Customer asks where a late shipment is.”", duration: "0.8 s" },
      { time: "09:14:08", icon: "tool", tone: "neutral", title: "Tool: find_customer", code: "sender = lena.hart@kestrelhome.example", detail: "Kestrel Home Goods · KHG-0192", duration: "0.4 s" },
      { time: "09:14:09", icon: "tool", tone: "neutral", title: "Tool: get_shipment", code: "reference = SHP-10422", detail: "In transit · customs cleared Felixstowe 27 Nov 07:52 · ETA 28 Nov 08:00–12:00", duration: "0.9 s" },
      { time: "09:14:10", icon: "tool", tone: "neutral", title: "Tool: search_policies", code: 'query = "delivery delay", branch = UK', detail: "Customer terms 2026 §4.2 Delivery delays", duration: "0.6 s" },
      { time: "09:14:10", icon: "tool", tone: "neutral", title: "Tool: search_past_replies", code: "customer = KHG-0192, category = Shipment status", detail: "3 replies found · best match sent 3 Nov", duration: "0.5 s" },
      { time: "09:14:18", icon: "ai", tone: "accent", title: "Draft written", detail: "96 words · company voice · signed as the mailbox’s default sender", duration: "7.6 s" },
      { time: "09:14:19", icon: "check", tone: "green", title: "Post-run checks passed", detail: "Reference SHP-10422 found in shipment data ✓ · Date 28 Nov 08:00–12:00 matches ETA ✓", duration: "0.3 s" },
      { time: "09:14:21", icon: "outlook", tone: "neutral", title: "Draft saved to the Outlook thread", detail: "Tagged “AI draft” in ops@" },
      { time: "09:20:44", icon: "eye", tone: "neutral", title: "Opened by Amira Khan", detail: "From the Queue" },
      { time: "09:22:36", icon: "send", tone: "green", title: "Sent by Amira Khan from the app", detail: "Unchanged · undo window passed" },
    ],
    costs: [
      { label: "Classify:", detail: "small model · 1,240 tokens · 0.2p" },
      { label: "Draft:", detail: "large model · 9,860 tokens · 7.9p" },
      { label: "Grader:", detail: "small model · 2,110 tokens · 0.4p" },
    ],
    total: "Total 8.5p",
    summary: [
      ["Category", "Shipment status"],
      ["Confidence", "High"],
      ["Tools called", "4"],
      ["Checks", "2 of 2 passed", "good"],
      ["Flags", "1 amber · Promises a date"],
      ["Arrival → send", "8 min"],
      ["Review time", "1 min 52 s"],
      ["Edit level", "Unchanged"],
    ],
    dataUsed: ["Customer KHG-0192", "Shipment SHP-10422", "Customer terms 2026 §4.2", "Past reply, 3 Nov"],
  },
}

export const hasTrace = (draftRef: string) => draftRef in traces

export interface AuditEvent {
  time: string
  who: string
  system: boolean
  action: string
  item: string
  details: string
  draftRef?: string
}

export const auditEvents: AuditEvent[] = [
  { time: "10:04:12", who: "Priya Shah", system: false, action: "Rule created", item: "Block · promo-mailer.example", details: "Would have matched 37 of the last 500 emails" },
  { time: "09:52:40", who: "Priya Shah", system: false, action: "Rescued skipped email", item: "Booking request #4471", details: "Skipped by rule “Bulk mail headers”; draft created" },
  { time: "09:31:05", who: "System", system: true, action: "Draft marked out of date", item: "DR-88213 · Where is SHP-10422?", details: "Customer wrote again at 09:31", draftRef: "DR-88213" },
  { time: "09:22:36", who: "Amira Khan", system: false, action: "Sent from app", item: "DR-88213 · Where is SHP-10422?", details: "Unchanged · 1 amber flag reviewed", draftRef: "DR-88213" },
  { time: "09:20:44", who: "Amira Khan", system: false, action: "Opened draft", item: "DR-88213 · Where is SHP-10422?", details: "Handling marker set for 15 min", draftRef: "DR-88213" },
  { time: "09:14:21", who: "Agent", system: true, action: "Draft written to Outlook", item: "DR-88213 · Where is SHP-10422?", details: "4 tool calls · 2 of 2 checks passed", draftRef: "DR-88213" },
  { time: "09:14:07", who: "Classifier", system: true, action: "Classified", item: "Where is SHP-10422?", details: "Shipment status · High · reply needed" },
  { time: "09:02:30", who: "Agent", system: true, action: "Draft written to Outlook", item: "DR-88207 · Damaged pallets on BK-55871", details: "Red flag: complaint · 2 of 2 checks passed", draftRef: "DR-88207" },
  { time: "08:51:18", who: "Amira Khan", system: false, action: "Sent from Outlook", item: "DR-88196 · Change collection date BK-56002", details: "Light edit · 14 words added", draftRef: "DR-88196" },
  { time: "08:47:55", who: "Agent", system: true, action: "Price check failed", item: "DR-88194 · Re: Quote: 6 pallets…", details: "£1,840 not found in rate-card results", draftRef: "DR-88194" },
  { time: "08:30:00", who: "System", system: true, action: "Mailbox sync failed", item: "accounts@northline.example", details: "Access removed in Microsoft 365" },
]

export type Health = "Healthy" | "Renewing" | "Failing"

export const mailboxes: {
  address: string
  type: "Shared" | "Personal"
  group: string
  health: Health
  lastSync: string
  shadow: boolean
  enabled: boolean
  note: string
}[] = [
  { address: "ops@northline.example", type: "Shared", group: "NL-UK-Operations", health: "Healthy", lastSync: "1 min ago", shadow: false, enabled: true, note: "Live since 3 Nov" },
  { address: "quotes@northline.example", type: "Shared", group: "NL-UK-Quotes", health: "Renewing", lastSync: "4 min ago", shadow: true, enabled: true, note: "In shadow since 20 Nov · 112 drafts rated" },
  { address: "daniel.osei@northline.example", type: "Personal", group: "Owner (opted in)", health: "Healthy", lastSync: "2 min ago", shadow: false, enabled: true, note: "Live since 10 Nov" },
  { address: "accounts@northline.example", type: "Shared", group: "NL-UK-Accounts", health: "Failing", lastSync: "26 Nov, 17:10", shadow: true, enabled: true, note: "Connection failing" },
]

export type RuleType = "Allow" | "Block" | "Force include" | "Force skip"

export const rules: {
  order: number
  type: RuleType
  field: string
  value: string
  scope: string
  hits: string
  enabled: boolean
}[] = [
  { order: 1, type: "Allow", field: "Sender domain", value: "halden-outdoor.example", scope: "Global", hits: "3", enabled: true },
  { order: 2, type: "Force skip", field: "Header", value: "Auto-Submitted: auto-replied", scope: "Global", hits: "41", enabled: true },
  { order: 3, type: "Force skip", field: "Header", value: "List-Unsubscribe present (bulk mail)", scope: "Global", hits: "118", enabled: true },
  { order: 4, type: "Force skip", field: "Subject", value: 'starts with "Delivery Status Notification"', scope: "Global", hits: "9", enabled: true },
  { order: 5, type: "Force include", field: "Body keyword", value: "claim", scope: "UK branch", hits: "6", enabled: true },
  { order: 6, type: "Block", field: "Sender", value: "noreply@freight-weekly.example", scope: "Global", hits: "5", enabled: false },
]

export const rulePreviewSamples = [
  { subject: "50% off pallet wrap", from: "deals@promo-mailer.example", when: "Today" },
  { subject: "Last chance: Black Friday on strapping", from: "deals@promo-mailer.example", when: "Yesterday" },
  { subject: "Your November packaging offers", from: "news@promo-mailer.example", when: "24 Nov" },
  { subject: "New: recycled corner boards", from: "deals@promo-mailer.example", when: "20 Nov" },
]

export type CategoryMode = "Draft" | "Needs a look" | "Skip"

export const categories: {
  name: string
  description: string
  share: number
  mode: CategoryMode
  minConfidence: "Medium" | "High"
  examples: number
}[] = [
  { name: "Shipment status", description: "Where is my shipment, ETA, delays", share: 31, mode: "Draft", minConfidence: "Medium", examples: 48 },
  { name: "Quote request", description: "Prices for new loads or lanes", share: 18, mode: "Draft", minConfidence: "Medium", examples: 36 },
  { name: "Booking change", description: "Change dates, addresses or volumes", share: 14, mode: "Draft", minConfidence: "Medium", examples: 30 },
  { name: "Documents", description: "Bills of lading, customs papers, PODs", share: 11, mode: "Draft", minConfidence: "Medium", examples: 25 },
  { name: "Billing", description: "Invoice questions and disputes", share: 9, mode: "Draft", minConfidence: "High", examples: 22 },
  { name: "Complaint or claim", description: "Damage, loss, service complaints", share: 6, mode: "Needs a look", minConfidence: "High", examples: 18 },
  { name: "Customs paperwork", description: "Commodity codes, declarations", share: 5, mode: "Needs a look", minConfidence: "High", examples: 12 },
  { name: "Marketing and newsletters", description: "Promotions, industry newsletters", share: 6, mode: "Skip", minConfidence: "Medium", examples: 20 },
]

export type DocStatus = "Ready" | "Processing" | "Failed"

export const knowledgeDocs: { name: string; by: string; dates: string; status: DocStatus; sections: string }[] = [
  { name: "Claims and damages policy 2026.pdf", by: "Priya Shah", dates: "From 1 Dec 2026", status: "Ready", sections: "12" },
  { name: "Customer terms 2026.pdf", by: "Priya Shah", dates: "1 Jan – 31 Dec 2026", status: "Ready", sections: "34" },
  { name: "Claims and damages policy 2025.pdf", by: "Priya Shah", dates: "1 Jan 2025 – 30 Nov 2026", status: "Ready", sections: "10" },
  { name: "Dangerous goods guidance.pdf", by: "Priya Shah", dates: "From 1 Jan 2026", status: "Failed", sections: "—" },
  { name: "Pallet exchange terms.docx", by: "Priya Shah", dates: "From 1 Dec 2026", status: "Processing", sections: "…" },
]

export const knowledgeSections: Record<string, { summary: string; sections: { h: string; t: string }[]; more: number }> = {
  "Claims and damages policy 2026.pdf": {
    summary: "Ready · 12 sections found · from 1 Dec 2026 · replaces the 2025 policy",
    sections: [
      { h: "1. Scope", t: "Applies to all road and road-ferry consignments handled by the UK branch." },
      { h: "2. Reporting damage", t: "Visible damage must be noted on the delivery note at the time of delivery." },
      { h: "3.1 Time limits", t: "Claims for visible damage must be reported within 7 days of delivery, with photos." },
      { h: "3.3 Our response", t: "The claims team acknowledges every claim within 2 working days." },
    ],
    more: 8,
  },
}

export type AccessRole = "Reviewer" | "Team lead" | "Admin"

export const accessMappings: { name: string; sub: string; kind: "group" | "person"; role: AccessRole; mailboxes: string[] }[] = [
  { name: "NL-UK-Operations", sub: "Microsoft group · 4 members", kind: "group", role: "Reviewer", mailboxes: ["ops@"] },
  { name: "NL-UK-Quotes", sub: "Microsoft group · 3 members", kind: "group", role: "Reviewer", mailboxes: ["quotes@"] },
  { name: "NL-UK-Accounts", sub: "Microsoft group · 2 members", kind: "group", role: "Reviewer", mailboxes: ["accounts@"] },
  { name: "NL-UK-Team-Leads", sub: "Microsoft group · 2 members", kind: "group", role: "Team lead", mailboxes: ["ops@", "quotes@", "accounts@"] },
  { name: "Priya Shah", sub: "priya.shah@northline.example", kind: "person", role: "Admin", mailboxes: ["All mailboxes"] },
  { name: "Daniel Osei", sub: "Personal inbox, opted in", kind: "person", role: "Reviewer", mailboxes: ["daniel.osei@"] },
]

/** Model names are placeholders until a provider is chosen per step (see the architecture doc). */
export const modelSteps = [
  { step: "Classify", model: "[small model]", what: "Reply needed, category, confidence", cost: "≈ 0.2p / email" },
  { step: "Draft", model: "[large model]", what: "Tool calls and the reply draft", cost: "≈ 8p / draft" },
  { step: "Embeddings", model: "[embedding model]", what: "Finds similar past replies and policy sections", cost: "≈ 0.01p / email" },
  { step: "Grader", model: "[small model]", what: "Scores tone and completeness after checks", cost: "≈ 0.4p / draft" },
]

export const voice = {
  styleGuide:
    "Clear, warm and direct. Lead with the answer, then the detail. Short sentences, British English. Apologise once when we are at fault, and never blame the customer. Give exact dates and times from our systems; never guess.",
  use: ["delivery window", "collection", "we’ll", "pallet"],
  avoid: ["ASAP", "kindly", "per my last email", "unfortunately"],
  greeting: "Hi {first name},",
  signOff: "Kind regards,",
  signature: "{reviewer name}\n{reviewer role}, Northline Freight",
}
