"use client"

import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Ouvrir la fenêtre</Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Bienvenue chez les GGs</DialogTitle>
        <DialogDescription>Le rendez-vous est fixé à Shibuya-cho.</DialogDescription>
        <DialogClose asChild><Button>Compris</Button></DialogClose>
      </DialogContent>
    </Dialog>
  )
}
