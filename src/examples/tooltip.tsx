"use client"

import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { useState } from "react"

export default function TooltipDemo() {
  const [favorite, setFavorite] = useState(false)
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button aria-label="Favori" aria-pressed={favorite} size="icon"
          onClick={() => setFavorite(!favorite)}><Star fill={favorite ? "currentColor" : "none"}/></Button>
      </TooltipTrigger>
      <TooltipContent sideOffset={8}>{favorite ? "Retirer des favoris" : "Ajouter aux favoris"}</TooltipContent>
    </Tooltip>
  )
}
