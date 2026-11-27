import type { Metadata } from "next"

import { PageBody, PageHeader } from "@/components/app/page"

import { HandedOffView } from "./handed-off-view"

export const metadata: Metadata = { title: "Handed off · Email Agent" }

export default function HandedOffPage() {
  return (
    <PageBody>
      <PageHeader
        title="Handed off"
        description="Emails the agent decided a person should handle. It didn’t write a draft, and says why."
      />
      <HandedOffView />
    </PageBody>
  )
}
