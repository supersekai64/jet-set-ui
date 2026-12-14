"use client"

import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="w-full overflow-hidden border-2">
      <AspectRatio ratio={16 / 9}>
        <img className="size-full object-cover" alt="Beat et sa bombe de peinture" src="/beat.png"/>
      </AspectRatio>
    </div>
  )
}
