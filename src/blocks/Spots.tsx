"use client"

import { useId, useState } from "react"
import { Check, MapPinned, SprayCan } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"

const districts = [
  {
    name: "Shibuya-cho", sky: "#ffdb00",
    spots: ["Gare de Shibuya", "Tour radio", "Passage souterrain"],
    skyline: "M0 64h18V36h24v34h16V45h26v12h17v24h30V66h14V45h26v18h16V33h36v23h16V24h21v86H0Z",
  },
  {
    name: "Benten-cho", sky: "#00ddcf",
    spots: ["Rue des néons", "Grande roue", "Toit de la galerie"],
    skyline: "M0 28h28v12h17v35h12V52h17v33h45V71h26V47h37v18h24V24h20v7h16v33h18v46H0Z",
  },
  {
    name: "Kogane-cho", sky: "#ff5423",
    spots: ["Quai des cargos", "Pont suspendu", "Entrepôt 99"],
    skyline: "M0 32h32v31h11V42h38v38h30V64h17v15h51V56h13V24h9v39h25V45h34v65H0Z",
  },
]
const total = districts.flatMap(d => d.spots).length
const initialSpots = ["Gare de Shibuya", "Tour radio", "Grande roue", ...districts[2].spots]

function Skyline({ district }: { district: (typeof districts)[number] }) {
  return (
    <svg viewBox="0 0 260 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true"
      className="absolute inset-0 size-full text-[#101010]" fill="currentColor">
      <circle cx="170" cy="50" r="37" fill="white" />
      <path d="M0 80 220 0 0 92M130 94 260 4v22Z" fill="white" opacity=".65" />
      <path d={district.skyline} />
      <g stroke="currentColor" fill="none">
        <path d="M-5 8Q55 56 160 -4M-5 11Q55 64 160 -4M74 -4Q164 60 268 6" strokeWidth="1.5" />
        {district.name === "Shibuya-cho" && (
          <path d="M120 4v24m0-4-26 72m26-72 26 72m-42-49h32m-31 16h30m-21-19 20 24m-8-24-20 24" strokeWidth="4" />
        )}
        {district.name === "Benten-cho" && (
          <g transform="translate(103 47)" strokeWidth="3">
            <circle r="34" />
            {Array.from({ length: 10 }, (_, n) => (
              <g key={n} transform={`rotate(${n * 36})`}>
                <path d="M0 0V-34" strokeWidth="1.5" />
                <circle cy="-34" r="3" fill="currentColor" />
              </g>
            ))}
            <path d="M-17 45 0 0 17 45" strokeWidth="6" />
          </g>
        )}
        {district.name === "Kogane-cho" && (
          <>
            <path d="M0 53Q77 68 108 14Q163 95 260 26" strokeWidth="3" />
            <path d="M108 9v74m-90-9h220" strokeWidth="7" />
            <path d="M87 39v38m40-40v38m17-26v30m18-23v24m17-22v21" strokeWidth="2" />
          </>
        )}
      </g>
      <path d="M23 32v50m5-50v50m189-54v50m-6-44v48" stroke={district.sky} strokeWidth="2" strokeDasharray="3 4" />
    </svg>
  )
}

export default function Spots() {
  const [checked, setChecked] = useState(initialSpots)
  const [unfinishedOnly, setUnfinishedOnly] = useState(false)
  const id = useId()
  const isDone = (spot: string) => checked.includes(spot)
  const visible = districts.filter(d => !unfinishedOnly || !d.spots.every(isDone))

  return (
    <div className="@container w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MapPinned size={24} strokeWidth={2.5} />
          <h3 className="font-display text-2xl font-extrabold uppercase italic @sm:text-3xl">Tokyo-to</h3>
          <span role="status" className="font-mono text-xs font-bold">{checked.length}/{total} spots</span>
        </div>
        <div className="flex items-center gap-2">
          <Switch id={id} checked={unfinishedOnly} onCheckedChange={setUnfinishedOnly} />
          <Label htmlFor={id} className="cursor-pointer">Quartiers à finir</Label>
        </div>
      </div>
      <Progress value={checked.length / total * 100} aria-label="Spots marqués à Tokyo-to" />
      <div className="mt-5 grid gap-4 @2xl:grid-cols-3">
        {visible.map(district => {
          const count = district.spots.filter(isDone).length
          const done = count === district.spots.length
          return (
            <section key={district.name} className="min-w-0 border-[3px] border-[#101010] bg-card text-card-foreground shadow-[4px_4px_0_#101010]">
              <div className="relative flex aspect-[26/11] min-h-28 w-full items-end justify-between bg-[radial-gradient(#0003_1px,transparent_1px)] bg-size-[5px_5px]"
                style={{ backgroundColor: district.sky }}>
                <Skyline district={district} />
                <div className="relative flex w-full items-center justify-between gap-2 bg-[#101010] px-3 py-2 text-white">
                  <h4 className="font-display text-2xl leading-none font-extrabold uppercase italic">{district.name}</h4>
                  <span className="flex items-center gap-1 font-mono text-xs font-bold" style={{ color: district.sky }}>
                    {done ? <Check size={16} strokeWidth={3} /> : <SprayCan size={16} />}
                    {count}/{district.spots.length}
                  </span>
                </div>
              </div>
              <ul className="p-3">
                {district.spots.map(spot => (
                  <li key={spot}>
                    <Label className="min-h-10 cursor-pointer gap-3 py-2 text-sm leading-tight">
                      <Checkbox checked={isDone(spot)}
                        onCheckedChange={value => setChecked(current => value === true
                          ? [...current, spot]
                          : current.filter(name => name !== spot))}
                      />
                      <span className={isDone(spot) ? "text-muted-foreground line-through" : undefined}>{spot}</span>
                    </Label>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      {visible.length === 0 && (
        <div className="flex flex-col items-center gap-4 p-4 text-center">
          <p role="status" className="font-display text-2xl font-extrabold uppercase italic">Les 9 spots sont marqués !</p>
          <Button type="button" onClick={() => setUnfinishedOnly(false)}>Voir tous les quartiers</Button>
        </div>
      )}
    </div>
  )
}
