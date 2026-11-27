import type { Metadata } from "next"

import { PageBody } from "@/components/app/page"

import { KnowledgeView } from "./knowledge-view"

export const metadata: Metadata = { title: "Knowledge · Email Agent" }

export default function KnowledgePage() {
  return (
    <PageBody>
      <KnowledgeView />
    </PageBody>
  )
}
