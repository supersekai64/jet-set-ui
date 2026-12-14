"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react"

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup type="single" defaultValue="left" aria-label="Alignement">
      <ToggleGroupItem value="left" aria-label="Gauche"><AlignLeft/></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Centre"><AlignCenter/></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Droite"><AlignRight/></ToggleGroupItem>
    </ToggleGroup>
  )
}
