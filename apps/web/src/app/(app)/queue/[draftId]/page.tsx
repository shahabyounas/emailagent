import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { drafts, getDraft } from "@/lib/sample-data/drafts"
import { DraftReview } from "@/components/draft-review/draft-review"

import { DraftReviewWithState } from "./draft-review-with-state"

export function generateStaticParams() {
  return Object.keys(drafts).map((draftId) => ({ draftId }))
}

export async function generateMetadata({ params }: PageProps<"/queue/[draftId]">): Promise<Metadata> {
  const { draftId } = await params
  const draft = getDraft(draftId)
  return { title: draft ? `${draft.subject} · Email Agent` : "Draft · Email Agent" }
}

/**
 * Draft review: thread, AI draft and "Why this draft".
 * Designed states are reachable with
 * `?mode=generating|outofdate|handling|shadow`, `?dialog=confirm|discard`,
 * `?toast=failed` and `?edited=1`.
 */
export default async function DraftReviewPage({ params }: PageProps<"/queue/[draftId]">) {
  const { draftId } = await params
  const draft = getDraft(draftId)
  if (!draft) notFound()

  return (
    <Suspense fallback={<DraftReview key={draft.id} draft={draft} mode="ready" />}>
      <DraftReviewWithState draft={draft} />
    </Suspense>
  )
}
