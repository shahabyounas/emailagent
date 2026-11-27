import type { Metadata } from "next"
import Link from "next/link"
import { Check, Mail, Users } from "lucide-react"

import { people } from "@/lib/sample-data/people"
import { buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

export const metadata: Metadata = { title: "Welcome · Email Agent" }

const sharedMailboxes = [
  { address: "quotes@northline.example", via: "NL-UK-Quotes" },
  { address: "ops@northline.example", via: "NL-UK-Operations" },
]

const promises = [
  <>New emails are read to decide whether they need a reply. Spam, newsletters and automated mail are skipped.</>,
  <>For customer emails, a draft reply is written and saved in the Outlook thread and here.</>,
  <>The last 30 days are read once so drafts have context.</>,
  <>
    <strong>Nothing is ever sent without you.</strong> You review every draft and click Send yourself.
  </>,
]

/** S20: first sign-in. Shows shared mailboxes and asks for consent for the personal inbox. */
export default function WelcomePage() {
  const user = people.daniel
  return (
    <div className="flex min-h-screen justify-center bg-background px-6 py-14">
      <main className="flex w-[640px] max-w-full flex-col gap-5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Mail className="size-[18px]" strokeWidth={2} aria-hidden />
          </div>
          <span className="text-sm font-semibold">Email Agent</span>
          <span className="ml-auto text-[13px] text-faint">Step 1 of 1</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] leading-[34px] font-semibold">Welcome, {user.firstName}</h1>
          <p className="text-[15px] leading-[22px] text-muted-foreground">
            You already have access to these shared mailboxes. Drafts for them will appear in your Queue.
          </p>
        </div>

        <section aria-label="Shared mailboxes" className="overflow-hidden rounded-xl border border-border bg-card">
          {sharedMailboxes.map((m) => (
            <div key={m.address} className="flex items-center gap-3 border-b border-border px-[18px] py-3.5 last:border-b-0">
              <Users className="size-[18px] text-muted-foreground" strokeWidth={1.75} aria-hidden />
              <span className="font-mono text-sm">{m.address}</span>
              <span className="ml-auto text-[13px] text-muted-foreground">Shared · via {m.via}</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4 rounded-xl border border-accent-border bg-card p-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-lg leading-[26px] font-semibold">Include your personal inbox?</h2>
            <p className="text-sm text-muted-foreground">
              {user.email} · It’s your choice, and you can change it any time in My settings.
            </p>
          </div>
          <ul className="flex flex-col gap-2.5 text-sm">
            {promises.map((p, i) => (
              <li key={i} className="flex gap-2.5">
                <Check className="mt-px size-[18px] shrink-0 text-primary" strokeWidth={2} aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/queue?state=preparing" className={buttonVariants({ className: "h-10 px-4" })}>
              Include my inbox
            </Link>
            <Link href="/queue" className={buttonVariants({ variant: "outline", className: "h-10 px-4 font-medium" })}>
              Not now
            </Link>
            <a href="#" className="ml-auto inline-flex h-10 items-center text-sm text-accent-foreground hover:text-foreground">
              What exactly is processed?
            </a>
          </div>
        </section>

        <section className="flex flex-wrap gap-3">
          <div className="flex flex-[1_1_280px] flex-col gap-2.5 rounded-xl border border-border bg-card px-[18px] py-4">
            <span className="text-sm font-semibold">Notifications</span>
            <label htmlFor="notif" className="flex cursor-pointer items-center gap-2.5 text-sm">
              <Checkbox id="notif" defaultChecked className="size-[18px]" />
              Browser notification for high-urgency drafts
            </label>
          </div>
          <div className="flex flex-[1_1_280px] flex-col gap-2 rounded-xl border border-border bg-card px-[18px] py-4">
            <span className="text-sm font-semibold">Keyboard first</span>
            <span className="text-[13px] text-muted-foreground">
              J / K to move, Enter to open, ⌘ ↵ to send. Press ? any time for the full list.
            </span>
          </div>
        </section>
      </main>
    </div>
  )
}
