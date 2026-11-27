import { Suspense } from "react"
import type { Metadata } from "next"

import { PageBody } from "@/components/app/page"

import { RulesView } from "./rules-view"

export const metadata: Metadata = { title: "Rules · Email Agent" }

/** `?new=allow&value=domain` opens the rule editor prefilled (used by Skipped → Create rule). */
export default function RulesPage() {
  return (
    <PageBody>
      <Suspense>
        <RulesView />
      </Suspense>
    </PageBody>
  )
}
