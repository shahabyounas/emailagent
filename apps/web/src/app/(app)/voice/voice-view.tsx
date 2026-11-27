"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"

import { voice } from "@/lib/sample-data/admin"
import { PageHeader, Panel } from "@/components/app/page"
import { showInfoToast } from "@/components/app/toasts"
import { Button } from "@/components/ui/button"

const field =
  "w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"

export function VoiceView() {
  const [greeting, setGreeting] = useState(voice.greeting)
  const [signOff, setSignOff] = useState(voice.signOff)

  const previewGreeting = greeting.replace("{first name}", "Lena")

  return (
    <>
      <PageHeader
        title="Voice and signature"
        description="One company voice for every draft."
        actions={
          <>
            <span className="text-[13px] text-muted-foreground">Last saved by Priya, 24 Nov</span>
            <Button onClick={() => showInfoToast("Voice saved · new drafts use it")}>Save changes</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 items-start gap-4">
        <Panel className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="style-guide" className="text-[13px] font-semibold">
              Style guide
            </label>
            <textarea id="style-guide" rows={6} defaultValue={voice.styleGuide} className={`${field} resize-y py-2.5 leading-[21px]`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold">Words to use</span>
              <div className="flex flex-wrap gap-1.5">
                {voice.use.map((w) => (
                  <span key={w} className="inline-flex h-[26px] items-center rounded-full bg-accent px-2.5 text-xs font-medium text-accent-foreground">
                    {w}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold">Words to avoid</span>
              <div className="flex flex-wrap gap-1.5">
                {voice.avoid.map((w) => (
                  <span
                    key={w}
                    className="inline-flex h-[26px] items-center rounded-full border border-border bg-subtle px-2.5 text-xs font-medium text-foreground/85 line-through"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="greet" className="text-[13px] font-semibold">
                Greeting
              </label>
              <input id="greet" value={greeting} onChange={(e) => setGreeting(e.target.value)} className={`${field} h-[38px]`} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signoff" className="text-[13px] font-semibold">
                Sign-off
              </label>
              <input id="signoff" value={signOff} onChange={(e) => setSignOff(e.target.value)} className={`${field} h-[38px]`} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sig" className="text-[13px] font-semibold">
              Signature block
            </label>
            <textarea id="sig" rows={3} defaultValue={voice.signature} className={`${field} resize-y py-2.5 font-mono text-[13px] leading-5`} />
            <span className="text-xs text-faint">Uses the name and role of the person who sends the reply.</span>
          </div>
        </Panel>

        <Panel aria-label="Live preview">
          <div className="flex items-center gap-2 border-b border-border bg-ai-strip px-[18px] py-3">
            <Sparkles className="size-[15px] text-accent-foreground" strokeWidth={2} aria-hidden />
            <h2 className="text-[13px] font-semibold text-accent-foreground">Preview on a sample email</h2>
            <Button variant="outline" size="sm" className="ml-auto px-2.5 text-xs font-semibold">
              Regenerate preview
            </Button>
          </div>
          <div className="flex flex-col gap-1 border-b border-border px-[18px] py-3.5">
            <span className="text-xs text-faint">Sample: Shipment status · Kestrel Home Goods</span>
            <span className="text-[13px] text-muted-foreground">
              “Our shipment SHP-10422 was due yesterday and we haven’t seen it…”
            </span>
          </div>
          <div className="flex flex-col gap-3 px-[18px] py-4 text-sm leading-[22px]">
            <p>{previewGreeting}</p>
            <p>
              SHP-10422 cleared UK customs at Felixstowe this morning, which caused the one-day delay. It’s now on its
              way to our Leeds depot and will be delivered to your Wakefield warehouse on Friday 28 November, between
              08:00 and 12:00.
            </p>
            <p>Sorry for the wait. I’ll let you know if anything changes.</p>
            <p className="whitespace-pre-line">{`${signOff}\nAmira Khan\nOperations Coordinator, Northline Freight`}</p>
          </div>
        </Panel>
      </div>
    </>
  )
}
