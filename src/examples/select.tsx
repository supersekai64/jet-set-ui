"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SelectDemo() {
  return (
    <Select defaultValue="shibuya">
      <SelectTrigger aria-label="Quartier" className="w-full"><SelectValue/></SelectTrigger>
      <SelectContent>
        <SelectItem value="shibuya">Shibuya-cho</SelectItem>
        <SelectItem value="benten">Benten-cho</SelectItem>
        <SelectItem value="kogane">Kogane-cho</SelectItem>
      </SelectContent>
    </Select>
  )
}
