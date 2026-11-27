"use client"

import { useSearchParams } from "next/navigation"

import type { DraftDetail } from "@/lib/types"
import { DraftReview, type ReviewDialog, type ReviewMode } from "@/components/draft-review/draft-review"

const modes: ReviewMode[] = ["ready", "generating", "outofdate", "handling", "shadow"]
const dialogs: ReviewDialog[] = ["none", "confirm", "discard"]

export function DraftReviewWithState({ draft }: { draft: DraftDetail }) {
  const params = useSearchParams()
  const modeParam = params.get("mode") as ReviewMode | null
  const dialogParam = params.get("dialog") as ReviewDialog | null
  const mode = modeParam && modes.includes(modeParam) ? modeParam : "ready"
  const dialog = dialogParam && dialogs.includes(dialogParam) ? dialogParam : "none"

  return (
    <DraftReview
      // Remount when the draft or the requested state changes, so local state starts fresh.
      key={`${draft.id}:${params.toString()}`}
      draft={draft}
      mode={mode}
      dialog={dialog}
      failedToast={params.get("toast") === "failed"}
      edited={params.get("edited") === "1"}
    />
  )
}
