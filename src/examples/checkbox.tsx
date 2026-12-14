"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-4">
      <Label><Checkbox defaultChecked/> Musique</Label>
      <Label><Checkbox/> Effets sonores</Label>
      <Label><Checkbox disabled/> Commentaires du DJ</Label>
    </div>
  )
}
