"use client"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdDemo() {
  return (
    <KbdGroup aria-label="Contrôle et K">
      <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
    </KbdGroup>
  )
}
