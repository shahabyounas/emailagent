import type { Metadata } from "next"

import { PageBody, PageHeader } from "@/components/app/page"

import { SentView } from "./sent-view"

export const metadata: Metadata = { title: "Sent · Email Agent" }

export default function SentPage() {
  return (
    <PageBody>
      <PageHeader inline title="Sent" description="Replies sent with AI help, and how much each was changed." />
      <SentView />
    </PageBody>
  )
}
