"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="stereo" aria-label="Sortie audio">
      <Label><RadioGroupItem value="mono"/> Mono</Label>
      <Label><RadioGroupItem value="stereo"/> Stéréo</Label>
      <Label><RadioGroupItem value="surround"/> Surround</Label>
    </RadioGroup>
  )
}
