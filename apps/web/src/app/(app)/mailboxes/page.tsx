import type { Metadata } from "next"

import { PageBody } from "@/components/app/page"

import { MailboxesView } from "./mailboxes-view"

export const metadata: Metadata = { title: "Mailboxes · Email Agent" }

export default function MailboxesPage() {
  return (
    <PageBody>
      <MailboxesView />
    </PageBody>
  )
}
