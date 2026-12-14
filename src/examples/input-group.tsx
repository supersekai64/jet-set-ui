"use client"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { AtSign } from "lucide-react"

export default function InputGroupDemo() {
  return (
    <InputGroup>
      <InputGroupAddon><AtSign/></InputGroupAddon>
      <InputGroupInput aria-label="Identifiant" placeholder="beat"/>
      <InputGroupAddon align="inline-end">/ Tokyo-to</InputGroupAddon>
    </InputGroup>
  )
}
