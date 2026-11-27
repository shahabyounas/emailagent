import { Suspense } from "react"
import type { Metadata } from "next"

import { QueueScreen, QueueView } from "./queue-view"

export const metadata: Metadata = { title: "Queue · Email Agent" }

/**
 * Drafts waiting for review, sorted by urgency then age.
 * `?state=empty|loading|preparing` shows the other designed states.
 */
export default function QueuePage() {
  return (
    <Suspense fallback={<QueueScreen variant="loading" />}>
      <QueueView />
    </Suspense>
  )
}
