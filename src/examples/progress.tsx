"use client"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function ProgressDemo() {
  const [score, setScore] = useState(60)
  return (
    <div className="grid w-full justify-items-center gap-4">
      <output className="font-mono text-sm">Boost · {score}%</output>
      <Progress value={score} aria-label="Boost"/>
      <Button size="sm" onClick={() => setScore(score === 100 ? 0 : score + 10)}>
        {score === 100 ? "Réinitialiser" : "+ 10%"}
      </Button>
    </div>
  )
}
