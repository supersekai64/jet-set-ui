"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function SonnerDemo() {
  // Monter <Toaster /> une seule fois à la racine de l’application.
  return (
    <Button onClick={() => toast.success("Graffiti ajouté", {
      action: { label: "Annuler", onClick: () => toast("Ajout annulé") },
    })}>Afficher une notification</Button>
  )
}
