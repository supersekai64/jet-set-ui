"use client"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Button } from "@/components/ui/button"

export default function HoverCardDemo() {
  return (
    <HoverCard openDelay={200}>
      <HoverCardTrigger asChild><Button variant="link">@ProfessorK</Button></HoverCardTrigger>
      <HoverCardContent>DJ et voix de la radio pirate de Tokyo-to.</HoverCardContent>
    </HoverCard>
  )
}
