"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Heart, Trash2 } from "lucide-react"
import { toast } from "sonner"

export default function ButtonDemo() {
  return (
    <div className="grid w-full max-w-[330px] grid-cols-2 gap-x-4 gap-y-5">
      <Button className="px-1" onClick={() => toast.success("Bouton primaire activé")}>
        <Zap fill="currentColor" /> Primaire
      </Button>
      <Button className="px-1" variant="secondary" onClick={() => toast("Action secondaire")}>
        Secondaire <ArrowRight />
      </Button>
      <Button className="px-1" variant="outline" onClick={() => toast.info("Variante contour")}>
        <Heart /> Contour
      </Button>
      <Button className="px-1" variant="accent" onClick={() => toast("Démonstration de suppression")}>
        <Trash2 /> Supprimer
      </Button>
    </div>
  )
}
