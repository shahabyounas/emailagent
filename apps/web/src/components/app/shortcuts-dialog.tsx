"use client"

import { Kbd } from "@/components/app/kbd"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const shortcuts: [string[], string][] = [
  [["J", "K"], "Move down and up the list"],
  [["Enter"], "Open the selected draft"],
  [["E"], "Edit the draft"],
  [["R"], "Regenerate the draft"],
  [["⌘", "↵"], "Send"],
  [["Esc"], "Back to the queue"],
  [["/"], "Search"],
  [["?"], "Show this list"],
]

export function ShortcutsDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4 rounded-2xl p-6 sm:max-w-[26.25em]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Keyboard shortcuts</DialogTitle>
          <DialogDescription>Work through the queue without the mouse.</DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2.5 text-sm">
          {shortcuts.map(([keys, label]) => (
            <div key={label} className="contents">
              <dt className="flex gap-1">
                {keys.map((k) => (
                  <Kbd key={k}>{k}</Kbd>
                ))}
              </dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  )
}
