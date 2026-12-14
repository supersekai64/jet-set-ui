"use client"

import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

export default function DropdownMenuDemo() {
  const [mode, setMode] = useState("Arcade")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button>Mode {mode} <ChevronDown/></Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        {["Arcade", "Libre", "Chrono"].map(name =>
          <DropdownMenuItem key={name} onSelect={() => setMode(name)}>{name}</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
