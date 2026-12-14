"use client"

import { CommandDialog, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { toast } from "sonner"

export default function CommandDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Choisir une piste</Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Choisir une piste">
        <CommandInput placeholder="Titre de la piste"/>
        <CommandList>
          <CommandEmpty>Aucun titre trouvé.</CommandEmpty>
          {["Tokyo Rush", "Neon Steps", "Deep Cut"].map(title =>
            <CommandItem key={title} onSelect={() => {
              setOpen(false)
              toast.success("Piste sélectionnée · " + title)
            }}>{title}</CommandItem>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
