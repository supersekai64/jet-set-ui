"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function SwitchDemo() {
  return (
    <div className="grid gap-5">
      <Label><Switch defaultChecked/> Mode turbo</Label>
      <Label><Switch/> Économie d’énergie</Label>
      <Label><Switch disabled/> Réservé au DJ</Label>
    </div>
  )
}
