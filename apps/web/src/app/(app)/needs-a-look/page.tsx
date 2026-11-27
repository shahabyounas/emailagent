import type { Metadata } from "next"

import { getCurrentUser } from "@/lib/session"
import { needsALook } from "@/lib/sample-data/work"
import { PageBody, PageHeader } from "@/components/app/page"

import { NeedsLookView } from "./needs-look-view"

export const metadata: Metadata = { title: "Needs a look · Email Agent" }

export default function NeedsALookPage() {
  return (
    <PageBody>
      <PageHeader
        inline
        title="Needs a look"
        description={`${needsALook.length} emails the agent wasn’t sure about. No draft yet.`}
      />
      <NeedsLookView isAdmin={getCurrentUser().isAdmin} />
    </PageBody>
  )
}
