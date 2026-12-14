"use client"

import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="grid w-full gap-3 text-center">
      <strong>Radio pirate</strong>
      <Separator/>
      <span className="font-mono text-sm">TOKYO-TO · 99.5 FM</span>
    </div>
  )
}
