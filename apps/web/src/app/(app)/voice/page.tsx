import type { Metadata } from "next"

import { PageBody } from "@/components/app/page"

import { VoiceView } from "./voice-view"

export const metadata: Metadata = { title: "Voice and signature · Email Agent" }

export default function VoicePage() {
  return (
    <PageBody>
      <VoiceView />
    </PageBody>
  )
}
