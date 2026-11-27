import type { DraftDetail, DraftVersion, Segment, SourceCard } from "@/lib/types"

const p = (text: string): Segment => ({ text })
const amber = (text: string, tip: string): Segment => ({ text, mark: "amber", tip })
const red = (text: string, tip: string): Segment => ({ text, mark: "red", tip })
const ref = (text: string, tip: string): Segment => ({ text, mark: "ref", tip })

const sign = (name: string, role: string) => [p(`Kind regards,\n${name}\n${role}, Northline Freight`)]

/* ---------- Kestrel · shipment status ---------- */

const kestrelSources: SourceCard[] = [
  {
    kind: "customer",
    type: "Customer",
    title: "Kestrel Home Goods",
    rows: [
      { k: "Account", v: "KHG-0192", mono: true },
      { k: "Contact", v: "Lena Hart" },
      { k: "Account manager", v: "Daniel Osei" },
    ],
    link: "Open customer",
  },
  {
    kind: "shipment",
    type: "Shipment",
    title: "SHP-10422",
    rows: [
      { k: "Status", v: "In transit", bold: true },
      { k: "Last milestone", v: "Customs cleared, Felixstowe, 27 Nov 07:52" },
      { k: "ETA", v: "28 Nov, 08:00 to 12:00", bold: true },
    ],
    link: "Open shipment",
    badge: { result: "pass", label: "Matches draft" },
  },
  {
    kind: "policy",
    type: "Policy excerpt",
    title: "Delivery delays · Customer terms 2026 §4.2",
    quote:
      "Where a delivery is delayed, we tell the customer the cause and the new delivery window as soon as it is known.",
    link: "Open document",
  },
  {
    kind: "reply",
    type: "Similar past reply",
    title: "Sent 3 Nov to Kestrel Home Goods",
    quote: "Hi Lena, thanks for your patience. Your shipment cleared customs this morning and…",
    link: "Open reply",
  },
]

const kestrelBody = (withDriverCall: boolean): DraftVersion["paragraphs"] =>
  [
    [p("Hi Lena,")],
    [
      p("Thanks for checking in. Shipment "),
      ref("SHP-10422", "From the shipment record · check passed"),
      p(
        " cleared UK customs at Felixstowe this morning, which caused the one-day delay. It is now on its way to our Leeds depot and is due for delivery to your Wakefield warehouse on "
      ),
      amber("Friday 28 November, between 08:00 and 12:00", "Promises a date · matches the shipment ETA"),
      p("."),
    ],
    withDriverCall
      ? [
          p("I’ve asked the driver to "),
          amber("call you 30 minutes before arrival", "Promises an action · confirm with the depot"),
          p("."),
        ]
      : null,
    [p("I’ll let you know if anything changes. Sorry for the wait.")],
    sign("Amira Khan", "Operations"),
  ].filter((x): x is Segment[] => x !== null)

const kestrelChecks: DraftVersion["checks"] = [
  { result: "pass", label: "SHP-10422 matches the shipment record" },
  { result: "pass", label: "Delivery window matches the ETA" },
]

const kestrel: DraftDetail = {
  id: "r1",
  draftRef: "DR-88213",
  subject: "Where is SHP-10422?",
  customer: "Kestrel Home Goods",
  category: "Shipment status",
  urgency: "high",
  mailbox: "ops@",
  from: "ops@northline.example",
  to: "Lena Hart <lena.hart@kestrelhome.example>",
  thread: [
    {
      id: "m1",
      initials: "LH",
      name: "Lena Hart",
      email: "lena.hart@kestrelhome.example",
      time: "Today, 09:14",
      tag: "Latest from customer",
      body: "Hi, our shipment SHP-10422 was due yesterday and we haven’t seen it. Can you tell us where it is and when it will arrive?\n\nThanks,\nLena",
    },
  ],
  newMessage: {
    id: "m2",
    initials: "LH",
    name: "Lena Hart",
    email: "lena.hart@kestrelhome.example",
    time: "Today, 09:31",
    tag: "New since the draft",
    isNew: true,
    body: "Also, can the driver call 30 minutes before arriving? Our dock is busy on Fridays.\n\nLena",
  },
  attachments: [],
  steps: [
    { state: "done", label: "Classified as Shipment status · High confidence" },
    { state: "done", label: "Identified customer: Kestrel Home Goods" },
    { state: "done", label: "Looked up shipment SHP-10422 · In transit, ETA 28 Nov" },
    { state: "doing", label: "Checking delivery policy" },
    { state: "todo", label: "Writing the draft" },
    { state: "todo", label: "Checking dates and references against the data" },
  ],
  initial: {
    paragraphs: kestrelBody(false),
    flags: [
      {
        kind: "amber",
        title: "Promises a date",
        note: "Friday 28 November, 08:00–12:00. Matches the ETA on the shipment record.",
      },
    ],
    checks: kestrelChecks,
    confidence: {
      level: "High",
      note: "Shipment has a confirmed ETA, and the reply follows the delivery-delay policy.",
    },
    sources: kestrelSources,
  },
  regenerated: {
    paragraphs: kestrelBody(true),
    flags: [
      {
        kind: "amber",
        title: "Promises a date",
        note: "Friday 28 November, 08:00–12:00. Matches the ETA on the shipment record.",
      },
      {
        kind: "amber",
        title: "Promises an action",
        note: "Driver to call 30 minutes before arrival. Check the depot can do this.",
      },
    ],
    checks: kestrelChecks,
    confidence: {
      level: "High",
      note: "Shipment has a confirmed ETA, and the reply follows the delivery-delay policy.",
    },
    sources: kestrelSources,
  },
}

/* ---------- Halden · complaint ---------- */

const halden: DraftDetail = {
  id: "r2",
  draftRef: "DR-88207",
  subject: "Damaged pallets on delivery BK-55871",
  customer: "Halden Outdoor",
  category: "Complaint or claim",
  urgency: "high",
  mailbox: "My inbox",
  from: "amira.khan@northline.example",
  to: "Tom Reyes <tom.reyes@halden-outdoor.example>",
  thread: [
    {
      id: "m1",
      initials: "TR",
      name: "Tom Reyes",
      email: "tom.reyes@halden-outdoor.example",
      time: "Today, 09:02",
      tag: "Latest from customer",
      body: "Hello,\n\nOur delivery BK-55871 arrived this morning and two of the eight pallets have crushed corners and torn wrap. Several cartons are damaged. Photos attached.\n\nHow do we claim for this?\n\nTom Reyes\nWarehouse Manager, Halden Outdoor",
      files: ["IMG_2041.jpg", "IMG_2042.jpg"],
    },
  ],
  attachments: [{ name: "Claim form — damages (UK).pdf", size: "84 KB" }],
  redBanner: { title: "Complaint:", text: "check the tone and every commitment before sending." },
  steps: [
    { state: "done", label: "Classified as Complaint or claim · High confidence" },
    { state: "done", label: "Identified customer: Halden Outdoor" },
    { state: "done", label: "Looked up booking BK-55871 · Delivered, damage noted" },
    { state: "doing", label: "Checking claims policy" },
    { state: "todo", label: "Writing the draft" },
    { state: "todo", label: "Checking dates and references against the data" },
  ],
  initial: {
    paragraphs: [
      [p("Hi Tom,")],
      [
        p("I’m sorry that two pallets on "),
        ref("BK-55871", "From the booking record · check passed"),
        p(" arrived damaged, and thank you for sending photos so quickly."),
      ],
      [
        p("To make a claim, please send us the following "),
        amber("within 7 days of delivery", "Policy quoted · Claims and damages policy 2025 §3.1"),
        p(
          ": the attached claim form, the delivery note with the damage written on it, and the value of the damaged goods."
        ),
      ],
      [
        p("I’ve passed your photos to our claims team, who will contact you "),
        amber("within 2 working days", "Promises a timeline · policy §3.3"),
        p("."),
      ],
      sign("Amira Khan", "Operations"),
    ],
    flags: [
      {
        kind: "red",
        title: "Complaint",
        note: "The customer reports damage. Check the tone and every commitment before sending.",
        confirm: "I have checked the tone and commitments.",
      },
      {
        kind: "amber",
        title: "Policy quoted",
        note: "7-day claim window and 2-day reply, from Claims and damages policy 2025.",
      },
    ],
    checks: [
      { result: "pass", label: "BK-55871 matches the booking record" },
      { result: "pass", label: "Claim window matches policy §3.1" },
    ],
    confidence: {
      level: "Medium",
      note: "Facts are verified, but a person should judge the tone of a complaint reply.",
    },
    sources: [
      {
        kind: "customer",
        type: "Customer",
        title: "Halden Outdoor",
        rows: [
          { k: "Account", v: "HDO-0311", mono: true },
          { k: "Contact", v: "Tom Reyes" },
          { k: "Account manager", v: "Daniel Osei" },
        ],
        link: "Open customer",
      },
      {
        kind: "booking",
        type: "Booking",
        title: "BK-55871",
        rows: [
          { k: "Status", v: "Delivered", bold: true },
          { k: "Delivered", v: "27 Nov, 08:40" },
          { k: "Load", v: "8 pallets" },
          { k: "Proof of delivery", v: "Signed, damage noted" },
        ],
        link: "Open booking",
        badge: { result: "pass", label: "Matches draft" },
      },
      {
        kind: "policy",
        type: "Policy excerpt",
        title: "Claims and damages policy 2025 §3.1",
        quote: "Visible damage must be reported within 7 days of delivery, with photos and the signed delivery note.",
        link: "Open document",
      },
    ],
  },
}

/* ---------- Brandt · quote follow-up with an unverified price ---------- */

const brandtCustomer: SourceCard = {
  kind: "customer",
  type: "Customer",
  title: "Brandt Ceramics",
  rows: [
    { k: "Account", v: "BRC-0457", mono: true },
    { k: "Contact", v: "Sofia Brandt" },
    { k: "Account manager", v: "Daniel Osei" },
  ],
  link: "Open customer",
}

const brandtRateCard = (matches: boolean): SourceCard => ({
  kind: "rateCard",
  type: "Price breakdown · rate card",
  title: "Manchester → Rotterdam, road + ferry",
  rows: [
    { k: "Load", v: "6 pallets · 2,400 kg" },
    { k: "Base", v: "£1,320", mono: true },
    { k: "Fuel surcharge", v: "£158", mono: true },
    { k: "Ferry", v: "£210", mono: true },
    { k: "Total", v: "£1,688 excl. VAT", mono: true, bold: true },
    { k: "Valid", v: "14 days" },
  ],
  link: "Open rate card",
  badge: matches ? { result: "pass", label: "Matches draft" } : { result: "fail", label: "Draft says £1,840" },
})

const brandtPastReply: SourceCard = {
  kind: "reply",
  type: "Similar past reply",
  title: "Sent 23 Nov to Brandt Ceramics",
  quote: "Thanks Sofia. For 6 pallets (2,400 kg) the total is £1,688 excluding VAT…",
  link: "Open reply",
}

const brandtBody = (price: Segment): DraftVersion["paragraphs"] => [
  [p("Hi Sofia,")],
  [
    p(
      "Yes, the price includes the ferry crossing. For 6 pallets (2,400 kg) from Manchester to Rotterdam by road and ferry, the total is "
    ),
    price,
    p(" excluding VAT, including the fuel surcharge. The quote is valid for 14 days."),
  ],
  [
    p("We can collect on "),
    amber("Tuesday 1 December", "Promises a date · no booking yet"),
    p(". Just reply to confirm and I’ll book it in."),
  ],
  sign("Daniel Osei", "Account Manager"),
]

const collectionFlag = {
  kind: "amber" as const,
  title: "Promises a date",
  note: "Collection on Tue 1 Dec. No booking exists yet.",
}

const brandt: DraftDetail = {
  id: "r8",
  draftRef: "DR-88194",
  subject: "Re: Quote: 6 pallets Manchester to Rotterdam",
  customer: "Brandt Ceramics",
  category: "Quote request",
  urgency: "normal",
  mailbox: "quotes@",
  from: "quotes@northline.example",
  to: "Sofia Brandt <sofia@brandtceramics.example>",
  thread: [
    {
      id: "m1",
      initials: "SB",
      name: "Sofia Brandt",
      time: "Mon 23 Nov, 15:20",
      collapsed: true,
      snippet: "Could you quote for 6 pallets, 2,400 kg, from our Manchester site to Rotterdam?",
    },
    {
      id: "m2",
      initials: "DO",
      name: "Daniel Osei",
      time: "Mon 23 Nov, 16:05",
      collapsed: true,
      outgoing: true,
      tag: "Sent with AI help",
      snippet: "Thanks Sofia. For 6 pallets (2,400 kg) the total is £1,688 excluding VAT…",
    },
    {
      id: "m3",
      initials: "SB",
      name: "Sofia Brandt",
      email: "sofia@brandtceramics.example",
      time: "Today, 08:47",
      tag: "Latest from customer",
      body: "Hi Daniel,\n\nThanks. Can you confirm the price includes the ferry crossing? If so we’d like to book collection for next Tuesday.\n\nBest,\nSofia",
    },
  ],
  attachments: [],
  redBanner: { title: "Price not verified:", text: "£1,840 did not come from the rate card." },
  steps: [
    { state: "done", label: "Classified as Quote request · High confidence" },
    { state: "done", label: "Identified customer: Brandt Ceramics" },
    { state: "done", label: "Calculated the rate-card price · £1,688" },
    { state: "doing", label: "Reading the earlier quote" },
    { state: "todo", label: "Writing the draft" },
    { state: "todo", label: "Checking prices, dates and references" },
  ],
  initial: {
    paragraphs: brandtBody(red("£1,840", "Price not verified · did not come from the rate card")),
    flags: [
      {
        kind: "red",
        title: "Price not verified",
        note: "£1,840 did not come from the rate card. The rate-card result is £1,688, the price quoted on 23 Nov.",
        confirm: "I have checked this price.",
      },
      collectionFlag,
    ],
    checks: [
      { result: "fail", label: "£1,840 not found in any rate-card result" },
      { result: "pass", label: "Route and weight match the rate card" },
    ],
    confidence: { level: "Medium", note: "The new figure doesn’t match the rate card or the earlier quote." },
    sources: [brandtCustomer, brandtRateCard(false), brandtPastReply],
  },
  priceFix: {
    label: "Use rate-card price (£1,688)",
    version: {
      paragraphs: brandtBody(amber("£1,688", "Contains a price · matches the rate card")),
      flags: [
        { kind: "amber", title: "Contains a price", note: "£1,688 matches the rate-card result. Check passed." },
        collectionFlag,
      ],
      checks: [{ result: "pass", label: "£1,688 matches the rate-card result" }],
      confidence: {
        level: "Medium",
        note: "Price corrected to the rate-card result. Collection date still needs a booking.",
      },
      sources: [brandtCustomer, brandtRateCard(true), brandtPastReply],
    },
  },
}

/* ---------- Remaining queue rows ---------- */

const brandtQuote: DraftDetail = {
  id: "r3",
  draftRef: "DR-88201",
  subject: "Quote: 6 pallets Manchester to Rotterdam",
  customer: "Brandt Ceramics",
  category: "Quote request",
  urgency: "normal",
  mailbox: "quotes@",
  from: "quotes@northline.example",
  to: "Sofia Brandt <sofia@brandtceramics.example>",
  thread: [
    {
      id: "m1",
      initials: "SB",
      name: "Sofia Brandt",
      email: "sofia@brandtceramics.example",
      time: "Today, 08:52",
      tag: "Latest from customer",
      body: "Hello,\n\nCould you quote for 6 pallets, 2,400 kg, from our Manchester site to Rotterdam?\n\nBest,\nSofia",
    },
  ],
  attachments: [],
  steps: brandt.steps,
  initial: {
    paragraphs: [
      [p("Hi Sofia,")],
      [
        p("Thanks for your enquiry. For 6 pallets (2,400 kg) from Manchester to Rotterdam by road and ferry, the total is "),
        amber("£1,688", "Contains a price · matches the rate card"),
        p(" excluding VAT, including the fuel surcharge and ferry crossing. The quote is valid for 14 days."),
      ],
      [p("Just reply with a collection date and I’ll book it in.")],
      sign("Daniel Osei", "Account Manager"),
    ],
    flags: [{ kind: "amber", title: "Contains a price", note: "£1,688 matches the rate-card result. Check passed." }],
    checks: [{ result: "pass", label: "£1,688 matches the rate-card result" }],
    confidence: { level: "High", note: "Route and weight are on the rate card, so the price is calculated." },
    sources: [brandtCustomer, brandtRateCard(true)],
  },
}

const unknownSender: DraftDetail = {
  id: "r4",
  draftRef: "DR-88198",
  subject: "Rates for weekly LTL",
  customer: "j.marsh@fastmail.example",
  category: "Quote request",
  urgency: "normal",
  mailbox: "quotes@",
  from: "quotes@northline.example",
  to: "j.marsh@fastmail.example",
  thread: [
    {
      id: "m1",
      initials: "JM",
      name: "j.marsh@fastmail.example",
      time: "Today, 08:31",
      tag: "Latest from customer",
      body: "Hi,\n\nWe’re looking for a regular weekly part-load service from the Midlands. Can you send your rates?\n\nJ. Marsh",
    },
  ],
  attachments: [],
  steps: [
    { state: "done", label: "Classified as Quote request · Medium confidence" },
    { state: "done", label: "No matching customer for this sender" },
    { state: "doing", label: "Checking which details a quote needs" },
    { state: "todo", label: "Writing the draft" },
  ],
  initial: {
    paragraphs: [
      [p("Hello,")],
      [p("Thanks for getting in touch about a weekly part-load service from the Midlands.")],
      [
        p("To quote accurately, could you tell us "),
        amber(
          "the collection and delivery postcodes, the usual number of pallets and their weight, and which day of the week suits you",
          "Asks for missing details · the rate card needs these"
        ),
        p("?"),
      ],
      [p("Once we have those, we’ll send weekly rates.")],
      sign("Daniel Osei", "Account Manager"),
    ],
    flags: [
      { kind: "amber", title: "Unknown sender", note: "Not matched to a customer or contact. No account data was used." },
      { kind: "amber", title: "Asks for missing details", note: "Postcodes, pallet count, weight and day are needed for a price." },
    ],
    checks: [],
    confidence: { level: "Medium", note: "General enquiry from a new sender; the reply only asks for details." },
    sources: [
      {
        kind: "policy",
        type: "Policy excerpt",
        title: "Quoting new customers · Customer terms 2026 §2.1",
        quote: "Quotes for new customers need collection and delivery postcodes, volume and weight.",
        link: "Open document",
      },
    ],
  },
}

const orbitChange: DraftDetail = {
  id: "r5",
  draftRef: "DR-88196",
  subject: "Change collection date BK-56002",
  customer: "Orbit Electronics",
  category: "Booking change",
  urgency: "normal",
  mailbox: "ops@",
  from: "ops@northline.example",
  to: "Ravi Mehta <ravi.mehta@orbit-electronics.example>",
  thread: [
    {
      id: "m1",
      initials: "RM",
      name: "Ravi Mehta",
      email: "ravi.mehta@orbit-electronics.example",
      time: "Today, 08:29",
      tag: "Latest from customer",
      body: "Hi,\n\nCan we move the collection for BK-56002 from Tuesday to Thursday?\n\nThanks,\nRavi",
    },
  ],
  attachments: [],
  steps: [
    { state: "done", label: "Classified as Booking change · High confidence" },
    { state: "done", label: "Identified customer: Orbit Electronics" },
    { state: "doing", label: "Looking up booking BK-56002" },
    { state: "todo", label: "Writing the draft" },
  ],
  initial: {
    paragraphs: [
      [p("Hi Ravi,")],
      [
        p("No problem. I’ve moved the collection for "),
        ref("BK-56002", "From the booking record · check passed"),
        p(" from Tuesday 1 December to "),
        amber("Thursday 3 December", "Promises a date · check the slot is free"),
        p(". The delivery date to Rotterdam stays the same."),
      ],
      [p("Please let me know if you need anything else.")],
      sign("Amira Khan", "Operations"),
    ],
    flags: [],
    checks: [{ result: "pass", label: "BK-56002 matches the booking record" }],
    confidence: { level: "High", note: "Booking found and the new date is a working day." },
    sources: [
      {
        kind: "booking",
        type: "Booking",
        title: "BK-56002",
        rows: [
          { k: "Status", v: "Booked", bold: true },
          { k: "Collection", v: "Tue 1 Dec" },
          { k: "Delivery", v: "Rotterdam, Fri 4 Dec" },
        ],
        link: "Open booking",
        badge: { result: "pass", label: "Matches draft" },
      },
    ],
  },
}

const kestrelInvoice: DraftDetail = {
  id: "r6",
  draftRef: "DR-88190",
  subject: "Invoice INV-20931 query",
  customer: "Kestrel Home Goods",
  category: "Billing",
  urgency: "normal",
  mailbox: "ops@",
  from: "ops@northline.example",
  to: "Accounts <accounts@kestrelhome.example>",
  thread: [
    {
      id: "m1",
      initials: "AC",
      name: "Accounts",
      email: "accounts@kestrelhome.example",
      time: "Today, 07:40",
      tag: "Latest from customer",
      body: "Hello,\n\nInvoice INV-20931 shows a fuel surcharge we weren’t expecting. Can you explain it?\n\nKestrel Home Goods Accounts",
    },
  ],
  attachments: [],
  steps: [
    { state: "done", label: "Classified as Billing · High confidence" },
    { state: "done", label: "Identified customer: Kestrel Home Goods" },
    { state: "doing", label: "Looking up invoice INV-20931" },
    { state: "todo", label: "Writing the draft" },
    { state: "todo", label: "Checking prices, dates and references" },
  ],
  initial: {
    paragraphs: [],
    flags: [],
    checks: [],
    confidence: { level: "Medium", note: "Still writing." },
    sources: [kestrelSources[0]],
  },
}

const lundDocs: DraftDetail = {
  id: "r7",
  draftRef: "DR-88185",
  subject: "Copy of bill of lading for SHP-10388",
  customer: "Lund & Co",
  category: "Documents",
  urgency: "low",
  mailbox: "ops@",
  from: "ops@northline.example",
  to: "Mia Lund <mia@lund-co.example>",
  thread: [
    {
      id: "m1",
      initials: "ML",
      name: "Mia Lund",
      email: "mia@lund-co.example",
      time: "Today, 06:58",
      tag: "Latest from customer",
      body: "Hi,\n\nPlease send a copy of the bill of lading for SHP-10388 for our records.\n\nThanks,\nMia",
    },
  ],
  attachments: [{ name: "Bill of lading — SHP-10388.pdf", size: "212 KB" }],
  steps: [
    { state: "done", label: "Classified as Documents · High confidence" },
    { state: "done", label: "Identified customer: Lund & Co" },
    { state: "doing", label: "Finding the bill of lading for SHP-10388" },
    { state: "todo", label: "Writing the draft" },
  ],
  initial: {
    paragraphs: [
      [p("Hi Mia,")],
      [
        p("Please find attached the bill of lading for "),
        ref("SHP-10388", "From the shipment record · check passed"),
        p("."),
      ],
      [p("Let me know if you need any other documents.")],
      sign("Amira Khan", "Operations"),
    ],
    flags: [
      { kind: "amber", title: "Attachment suggested", note: "Check the attached bill of lading is for SHP-10388." },
    ],
    checks: [{ result: "pass", label: "SHP-10388 matches the shipment record" }],
    confidence: { level: "High", note: "The document is on file for this shipment." },
    sources: [
      {
        kind: "shipment",
        type: "Shipment",
        title: "SHP-10388",
        rows: [
          { k: "Status", v: "Delivered", bold: true },
          { k: "Documents", v: "Bill of lading, POD" },
        ],
        link: "Open shipment",
        badge: { result: "pass", label: "Matches draft" },
      },
    ],
  },
}

export const drafts: Record<string, DraftDetail> = {
  r1: kestrel,
  r2: halden,
  r3: brandtQuote,
  r4: unknownSender,
  r5: orbitChange,
  r6: kestrelInvoice,
  r7: lundDocs,
  r8: brandt,
}

export function getDraft(id: string): DraftDetail | undefined {
  return drafts[id]
}
