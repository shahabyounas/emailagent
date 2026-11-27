import type { Metadata } from "next"

import { PageBody, PageHeader } from "@/components/app/page"

import { SettingsView } from "./settings-view"

export const metadata: Metadata = { title: "Settings · Email Agent" }

export default function SettingsPage() {
  return (
    <PageBody>
      <PageHeader title="Settings" />
      <SettingsView />
    </PageBody>
  )
}
