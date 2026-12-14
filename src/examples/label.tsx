"use client"

import { useId } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function LabelDemo() {
  const id = useId()
  return (
    <div className="grid w-full gap-2">
      <Label htmlFor={id}>Nom du crew</Label>
      <Input id={id} placeholder="GGs"/>
    </div>
  )
}
