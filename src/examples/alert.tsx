"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Radio } from "lucide-react"

export default function AlertDemo() {
  return (
    <Alert>
      <Radio/>
      <AlertTitle>Signal capté</AlertTitle>
      <AlertDescription>Tokyo-to émet sur 99.5 FM.</AlertDescription>
    </Alert>
  )
}
