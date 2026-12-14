"use client"

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function AlertDialogDemo() {
  const [saved, setSaved] = useState(true)
  if (!saved) return <Button onClick={() => setSaved(true)}>Restaurer le graffiti</Button>
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="destructive">Effacer le graffiti</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Effacer le graffiti ?</AlertDialogTitle>
          <AlertDialogDescription>Tu pourras le restaurer dans cette démo.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction onClick={() => setSaved(false)}>Effacer</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
