"use client"

import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonDemo() {
  return (
    <div className="flex w-full items-center gap-4" role="status" aria-label="Profil en chargement">
      <Skeleton className="size-12 shrink-0 rounded-full"/>
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-4"/>
        <Skeleton className="h-4 w-2/3"/>
      </div>
    </div>
  )
}
