import type { ConfidenceLevel } from "@/lib/types"

export interface NeedsLookItem {
  id: string
  sender: string
  subject: string
  preview: string
  reason: string
  confidence: ConfidenceLevel
  age: string
  time: string
  mailbox: string
  body: string
}

export const needsALook: NeedsLookItem[] = [
  {
    id: "n1",
    sender: "accounts@verdant-pack.example",
    subject: "Pallet wrap order confirmation and delivery slots",
    preview: "Please find our order confirmation attached. Can you confirm which delivery slots…",
    reason: "Could be a customer or a supplier; unsure if a reply is needed.",
    confidence: "Low",
    age: "20 min",
    time: "Today, 10:02",
    mailbox: "ops@",
    body: "Hello,\n\nPlease find our order confirmation attached for 40 rolls of pallet wrap. Can you confirm which delivery slots next week work for your Atlanta depot?\n\nRegards,\nAccounts team, Verdant Packaging",
  },
  {
    id: "n2",
    sender: "Lena Hart · Kestrel Home Goods",
    subject: "Re: Where is SHP-10422?",
    preview: "Thanks, that’s great.",
    reason: "Short thank-you. Probably no reply needed.",
    confidence: "Medium",
    age: "35 min",
    time: "Today, 09:47",
    mailbox: "ops@",
    body: "Thanks, that’s great.\n\nLena",
  },
  {
    id: "n3",
    sender: "Rachel Moss · r.moss@mail.example",
    subject: "Moving my workshop, can you help?",
    preview: "I’m moving a small pottery workshop from Pittsburgh to Boston next month…",
    reason: "Personal address, not matched to a customer. Could be a new customer.",
    confidence: "Low",
    age: "1 h",
    time: "Today, 09:05",
    mailbox: "quote@",
    body: "Hi,\n\nI’m moving a small pottery workshop from Pittsburgh to Boston next month: two kilns and about 12 boxes. Is this something you do?\n\nRachel",
  },
]

export type HandoffReason = "Sensitive" | "Missing data" | "Unknown sender asking for account data" | "Unclear request"

export interface HandedOffItem {
  id: string
  sender: string
  customer: string
  subject: string
  preview: string
  reason: HandoffReason
  tone: "red" | "amber" | "neutral"
  detail: string
  age: string
  doneBy?: string
}

export const handedOff: HandedOffItem[] = [
  {
    id: "h1",
    sender: "Marta Ruiz",
    customer: "Orbit Electronics",
    subject: "Formal notice: late deliveries in November",
    preview: "We are reviewing the penalty clause in our contract and may take further action…",
    reason: "Sensitive",
    tone: "red",
    detail: "Mentions contract penalties and possible legal action.",
    age: "35 min",
  },
  {
    id: "h2",
    sender: "Ravi Mehta",
    customer: "Orbit Electronics",
    subject: "Customs paperwork for BK-56002",
    preview: "Which commodity codes did you declare for the second consignment?",
    reason: "Missing data",
    tone: "amber",
    detail: "No customs record found for BK-56002.",
    age: "1 h",
  },
  {
    id: "h3",
    sender: "Unknown sender",
    customer: "finance@lund-co.example",
    subject: "Please confirm our account balance",
    preview: "Can you send the current balance and bank details on file?",
    reason: "Unknown sender asking for account data",
    tone: "red",
    detail: "Sender not matched to Lund & Co’s contacts.",
    age: "Yesterday",
    doneBy: "Ben",
  },
  {
    id: "h4",
    sender: "Lena Hart",
    customer: "Kestrel Home Goods",
    subject: "Rates for next year?",
    preview: "Is there anything you can do on rates for next year?",
    reason: "Unclear request",
    tone: "neutral",
    detail: "Not clear which services or volumes; best answered by the account manager.",
    age: "Yesterday",
    doneBy: "Daniel",
  },
]

export interface SkippedItem {
  id: string
  sender: string
  subject: string
  preview: string
  /** Rule = matched a triage rule; AI = the classifier decided. */
  kind: "Rule" | "AI"
  reason: string
  group: "Bulk mail headers" | "Newsletter" | "Auto-reply" | "Blocklist" | "Delivery failure"
  time: string
}

export const skipped: SkippedItem[] = [
  {
    id: "s1",
    sender: "tickets@halden-outdoor.example",
    subject: "Booking request #4471: collection 3 Dec, 4 pallets",
    preview: "New request from Halden Outdoor’s ticketing system: collect 4 pallets from Knoxville…",
    kind: "Rule",
    reason: "Bulk mail headers",
    group: "Bulk mail headers",
    time: "09:40",
  },
  {
    id: "s2",
    sender: "Freight Weekly",
    subject: "Weekly freight market newsletter",
    preview: "Spot rates, port congestion and this week’s capacity outlook…",
    kind: "AI",
    reason: "Newsletter",
    group: "Newsletter",
    time: "08:00",
  },
  {
    id: "s3",
    sender: "Lena Hart",
    subject: "Out of office: Lena Hart",
    preview: "I’m out of the office until Monday 30 November…",
    kind: "Rule",
    reason: "Auto-reply header",
    group: "Auto-reply",
    time: "07:52",
  },
  {
    id: "s4",
    sender: "deals@promo-mailer.example",
    subject: "50% off pallet wrap",
    preview: "This week only: half price on stretch wrap and corner boards…",
    kind: "Rule",
    reason: "Blocklist: promo-mailer.example",
    group: "Blocklist",
    time: "07:30",
  },
  {
    id: "s5",
    sender: "Mail Delivery System",
    subject: "Delivery Status Notification (Failure)",
    preview: "Your message to j.doe@old-domain.example couldn’t be delivered…",
    kind: "Rule",
    reason: "Delivery failure report",
    group: "Delivery failure",
    time: "06:58",
  },
]

export type EditLevel = "Unchanged" | "Light edit" | "Heavy edit"

export interface SentItem {
  id: string
  customer: string
  subject: string
  by: string
  from: "App" | "Outlook"
  time: string
  level: EditLevel
  took: string
}

export const sent: SentItem[] = [
  { id: "x1", customer: "Kestrel Home Goods", subject: "Re: Where is SHP-10422?", by: "Amira", from: "App", time: "09:22", level: "Unchanged", took: "8 min" },
  { id: "x2", customer: "Lund & Co", subject: "Re: Copy of bill of lading for SHP-10301", by: "Ben", from: "App", time: "09:05", level: "Unchanged", took: "12 min" },
  { id: "x3", customer: "Orbit Electronics", subject: "Re: Change collection date BK-56002", by: "Amira", from: "Outlook", time: "08:51", level: "Light edit", took: "22 min" },
  { id: "x4", customer: "Kestrel Home Goods", subject: "Re: Invoice INV-20877", by: "Amira", from: "App", time: "Yesterday", level: "Heavy edit", took: "1 h 10" },
  { id: "x5", customer: "Brandt Ceramics", subject: "Re: Quote: 6 pallets Charlotte to Rotterdam", by: "Daniel", from: "App", time: "23 Nov", level: "Light edit", took: "45 min" },
]

/** What changed between the AI draft and the sent reply. `removed` / `added` runs drive the diff view. */
export type DiffRun = { text: string; change?: "removed" | "added" }

export const sentDiffs: Record<string, { meta: string; paragraphs: DiffRun[][]; summary: string; timing: string }> = {
  x3: {
    meta: "Orbit Electronics · sent by Amira from Outlook · Light edit",
    paragraphs: [
      [{ text: "Hi Ravi," }],
      [
        { text: "No problem. I’ve moved the collection for BK-56002 from Tuesday 1 December to " },
        { text: "Thursday 3 December", change: "removed" },
        { text: " " },
        { text: "Thursday 3 December, between 13:00 and 17:00", change: "added" },
        { text: ". The delivery date to Rotterdam stays the same." },
      ],
      [
        { text: "Please let me know if you need anything else.", change: "removed" },
        { text: " " },
        { text: "The driver will call 30 minutes before arrival.", change: "added" },
      ],
      [{ text: "Kind regards,\nAmira Khan\nOperations, SEPATRA" }],
    ],
    summary: "2 changes · 14 words added",
    timing: "Arrived 08:29 · sent 08:51",
  },
}
