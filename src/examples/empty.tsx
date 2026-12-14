"use client"

import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { Disc3 } from "lucide-react"

export default function EmptyDemo() {
  return (
    <Empty className="w-full p-4 md:p-4">
      <EmptyHeader>
        <Disc3/><EmptyTitle>Aucune piste</EmptyTitle>
        <EmptyDescription>La mixtape est vide.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
