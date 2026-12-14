"use client"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { ChevronsUpDown } from "lucide-react"

export default function CollapsibleDemo() {
  return (
    <Collapsible className="text-center">
      <CollapsibleTrigger asChild>
        <Button variant="outline"><ChevronsUpDown/> Pistes bonus</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-4 text-sm">Neon Steps · Deep Cut</CollapsibleContent>
    </Collapsible>
  )
}
