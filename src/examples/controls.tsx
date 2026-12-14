"use client"

import { useState, useId } from "react"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Volume2, VolumeX } from "lucide-react"

type Settings = { volume: number; enabled: boolean; bass: boolean }

export default function ControlsDemo({ onChange }: { onChange?: (settings: Settings) => void }) {
  const [settings, setSettings] = useState({ volume: 75, enabled: true, bass: true })
  const { volume, enabled, bass } = settings
  function update(patch: Partial<Settings>) {
    const next = { ...settings, ...patch }
    setSettings(next)
    onChange?.(next)
  }
  const id = useId()
  const Icon = volume && enabled ? Volume2 : VolumeX

  return (
    <div className="grid w-full max-w-[330px] gap-5">
      <div className="flex items-center justify-between">
        <Label id={id}><Icon className="size-5"/> Volume</Label>
        <output className="font-mono text-sm">{enabled ? volume : 0}%</output>
      </div>
      <Slider aria-labelledby={id} disabled={!enabled} value={[volume]}
        onValueChange={([volume]) => update({ volume })}/>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
        <Label><Switch checked={enabled} onCheckedChange={enabled => update({ enabled })}/> Son</Label>
        <Label><Checkbox checked={bass} onCheckedChange={value => update({ bass: value === true })}/> Basses</Label>
      </div>
    </div>
  )
}
