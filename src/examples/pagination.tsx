"use client"

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"
import { useState } from "react"

export default function PaginationDemo() {
  const [page, setPage] = useState(1)
  return (
    <div className="grid gap-5">
      <p className="text-center">{["Shibuya-cho", "Benten-cho", "Kogane-cho"][page - 1]}</p>
      <Pagination>
        <PaginationContent>
          {[1,2,3].map(n =>
            <PaginationItem key={n}>
              <PaginationLink href={"#page-" + n} isActive={n === page}
                onClick={e => { e.preventDefault(); setPage(n) }}>{n}</PaginationLink>
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  )
}
