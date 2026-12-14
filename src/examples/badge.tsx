"use client"

import { Badge } from "@/components/ui/badge"
import { Zap, Radio, Star, Flame } from "lucide-react"

export default function BadgeDemo() {
  return (
    <div className="flex max-w-66 flex-wrap justify-center gap-3">
      <Badge><Zap/> Boost</Badge>
      <Badge variant="accent"><Flame/> Hot</Badge>
      <Badge variant="secondary">GGs</Badge>
      <Badge variant="boost"><Radio/> En direct</Badge>
      <Badge variant="outline"><Star/> Rare</Badge>
    </div>
  )
}
