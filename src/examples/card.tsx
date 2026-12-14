"use client"

import { useState } from "react"
import { Card, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"

export default function CardDemo() {
  const [favorite, setFavorite] = useState(false)
  return (
    <Card className="relative w-full max-w-[380px] gap-0 overflow-hidden rounded-sm py-0">
      <img alt="Gum sur les toits de Tokyo-to" src="/gum.png"
        className="aspect-[2.4] w-full object-cover object-[50%_65%]" />
      <CardTitle className="absolute bottom-2 left-2 -skew-x-6 bg-ink px-3 py-1 text-white">
        Gum <span className="ml-1 text-base text-primary">GGs</span>
      </CardTitle>
      <button aria-pressed={favorite} aria-label="Gum en favori"
        className="absolute top-2 right-2 rounded-full border-2 border-ink bg-white p-2 text-ink"
        onClick={() => setFavorite(!favorite)}>
        <Heart className="size-4" strokeWidth={3} fill={favorite ? "var(--spray)" : "none"}/>
      </button>
    </Card>
  )
}
