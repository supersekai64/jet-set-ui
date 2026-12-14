"use client"

import { Slider } from "@/components/ui/slider"
import { useState } from "react"

export default function SliderDemo() {
  const [values, setValues] = useState([90])
  return (
    <div className="grid w-full gap-5">
      <output className="text-center font-mono">{values[0]} BPM</output>
      <Slider aria-label="Tempo en BPM" min={60} max={160}
        value={values} onValueChange={setValues}/>
    </div>
  )
}
