"use client"

import { ScrollArea } from "@/components/ui/scroll-area"

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-36 w-full border-2" aria-label="Liste des fréquences">
      {Array.from({ length: 10 }, (_, n) =>
        <p className="border-b p-3 font-mono text-sm" key={n}>Station {n + 1} / {89 + n}.4 MHz</p>
      )}
    </ScrollArea>
  )
}
