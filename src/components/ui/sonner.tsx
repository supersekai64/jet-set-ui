"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheck, Info, OctagonX, TriangleAlert } from "lucide-react"

export function Toaster(props: ToasterProps) {
  return <Sonner
    position="bottom-center"
    icons={{
      success: <CircleCheck size={18}/>,
      error: <OctagonX size={18}/>,
      info: <Info size={18}/>,
      warning: <TriangleAlert size={18}/>,
    }}
    toastOptions={{
      classNames: { toast: "jet-toast", actionButton: "jet-toast-action" },
    }}
    {...props}
  />
}
