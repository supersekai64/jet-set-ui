"use client"

import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function TextareaDemo() {
  const [message, setMessage] = useState("")
  return (
    <div className="grid w-full gap-2">
      <Textarea aria-label="Dédicace" maxLength={120} value={message}
        placeholder="Une dédicace à la radio ?" onChange={e => setMessage(e.target.value)}/>
      <output className="text-right font-mono text-xs">{message.length} / 120</output>
    </div>
  )
}
