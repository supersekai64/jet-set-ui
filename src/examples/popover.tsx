"use client"

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button>Options audio</Button></PopoverTrigger>
      <PopoverContent className="grid gap-4">
        <Label><Switch defaultChecked/> Amplifier les basses</Label>
        <Label><Switch/> Réduire les aigus</Label>
      </PopoverContent>
    </Popover>
  )
}
