import type { Metadata } from "next"

import { Footnote, PageBody, PageHeader } from "@/components/app/page"

import { CategoriesView } from "./categories-view"

export const metadata: Metadata = { title: "Categories · Email Agent" }

export default function CategoriesPage() {
  return (
    <PageBody>
      <PageHeader
        title="Categories"
        description="Found by analysing past emails. Choose what the agent does for each. Below the minimum confidence, emails go to Needs a look."
      />
      <CategoriesView />
      <Footnote>
        Share of email is from the last 30 days. Categories can be renamed, merged or added; any number is supported.
      </Footnote>
    </PageBody>
  )
}
