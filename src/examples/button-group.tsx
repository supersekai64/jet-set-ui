"use client"

import { useState } from "react"
import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import { Minus, Plus, RotateCcw } from "lucide-react"

export default function ButtonGroupDemo() {
  const [speed, setSpeed] = useState(100)
  return (
    <div className="grid justify-items-center gap-3">
      <output className="font-mono">{speed} BPM</output>
      <ButtonGroup aria-label="Tempo">
        <Button variant="outline" aria-label="Ralentir" disabled={speed <= 60} onClick={() => setSpeed(speed - 5)}><Minus/></Button>
        <Button onClick={() => setSpeed(100)}><RotateCcw/> Reset</Button>
        <Button variant="outline" aria-label="Accélérer" disabled={speed >= 180} onClick={() => setSpeed(speed + 5)}><Plus/></Button>
      </ButtonGroup>
    </div>
  )
}
