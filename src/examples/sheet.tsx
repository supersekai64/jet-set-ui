"use client"

import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="secondary">Réglages</Button></SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Réglages</SheetTitle>
          <SheetDescription>Options de la session</SheetDescription>
        </SheetHeader>
        <Label className="px-4"><Switch defaultChecked/> Sous-titres</Label>
        <Label className="px-4"><Switch/> Chronomètre</Label>
      </SheetContent>
    </Sheet>
  )
}
