"use client"

import { useState, useId } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDemo() {
  const id = useId()
  const [name, setName] = useState("")
  const invalid = name.length > 0 && !/^[a-z0-9_-]+$/i.test(name)
  return (
    <div className="grid w-full gap-2">
      <Label htmlFor={id}>Pseudo</Label>
      <Input id={id} value={name} onChange={e => setName(e.target.value)}
        placeholder="Ton nom de rider" aria-invalid={invalid} maxLength={14}
        aria-describedby={id + "-hint"} />
      <p id={id + "-hint"} className={invalid ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
        {invalid ? "Utilise des lettres sans accent, chiffres, _ ou -." : name.length + " / 14 caractères"}
      </p>
    </div>
  )
}
