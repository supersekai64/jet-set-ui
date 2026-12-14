"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function TableDemo() {
  return (
    <Table aria-label="Classement">
      <TableHeader>
        <TableRow><TableHead>Rider</TableHead><TableHead className="text-right">Score</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        {["Gum", "Beat", "Tab"].map((rider, i) => (
          <TableRow key={rider}>
            <TableCell>{rider}</TableCell>
            <TableCell className="text-right font-mono">{9800 - i * 1200}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
