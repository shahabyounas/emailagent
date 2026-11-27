import type { Metadata } from "next"

import { PageBody, PageHeader } from "@/components/app/page"

import { SkippedView } from "./skipped-view"

export const metadata: Metadata = { title: "Skipped · Email Agent" }

export default function SkippedPage() {
  return (
    <PageBody>
      <PageHeader
        title="Skipped"
        description="Filtered out as not needing a reply. Every row says why, so anyone can rescue a mistake."
      />
      <SkippedView />
    </PageBody>
  )
}
