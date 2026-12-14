"use client"

import { useState } from "react"
import {
  ArrowDown, ArrowUp, CassetteTape, Heart, MoonStar, RadioTower, Shuffle, Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const tracks = [
  { title: "Tokyo Rush", genre: "Breakbeat", bpm: 114, color: "#ffdb00", icon: Zap },
  { title: "Neon Steps", genre: "House", bpm: 126, color: "#00ddcf", icon: RadioTower },
  { title: "Deep Cut", genre: "Trip-hop", bpm: 94, color: "#ff5423", icon: MoonStar },
]

function Cover({ track }: { track: (typeof tracks)[number] }) {
  const Icon = track.icon
  return (
    <div aria-hidden="true" style={{ backgroundColor: track.color }}
      className="relative grid size-11 shrink-0 place-items-center overflow-hidden border-2 border-[#101010] bg-[repeating-linear-gradient(130deg,transparent_0_6px,#101010_6px_9px)] @md:size-16">
      <div className="grid size-[86%] -rotate-12 place-items-center rounded-full bg-[#101010] outline outline-2 outline-white">
        <Icon color={track.color} strokeWidth={3} className="size-5 @md:size-8" />
      </div>
    </div>
  )
}

export default function Mix() {
  const [queue, setQueue] = useState(tracks)
  const [favorites, setFavorites] = useState(["Tokyo Rush"])
  const [announcement, setAnnouncement] = useState("")

  function move(index: number, offset: number) {
    const next = [...queue]
    const position = index + offset
    const [track] = next.splice(index, 1)
    next.splice(position, 0, track)
    setQueue(next)
    setAnnouncement(`${track.title} en position ${position + 1} sur ${next.length}.`)
  }

  function shuffle() {
    const next = [...queue]
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    if (next.every((track, i) => track === queue[i])) next.push(...next.splice(0, 1))
    setQueue(next)
    setAnnouncement(`Nouvel ordre des pistes. ${next.map(track => track.title).join(", ")}.`)
  }

  function toggleFavorite(title: string) {
    setFavorites(current => current.includes(title)
      ? current.filter(value => value !== title)
      : [...current, title])
  }

  return (
    <div className="@container w-full border-[3px] border-[#101010] bg-card text-card-foreground shadow-[4px_4px_0_#101010]">
      <div className="flex items-center justify-between gap-2 bg-[#101010] px-3 py-4 text-white @md:px-5">
        <div className="flex items-center gap-3">
          <CassetteTape className="hidden size-11 -rotate-6 text-[#ffdb00] @sm:block" />
          <div>
            <h3 className="font-display text-2xl leading-none font-extrabold uppercase italic @md:text-3xl">
              Jet Set FM
            </h3>
            <p className="mt-1 font-mono text-[11px] text-nowrap">
              {queue.length} pistes · {favorites.length} favori{favorites.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <Button type="button" aria-label="Mélanger les pistes" title="Mélanger les pistes" size="sm" onClick={shuffle}>
          <Shuffle /> <span className="hidden @xs:inline">Mélanger</span>
        </Button>
      </div>
      <ol className="divide-y-2 divide-border">
        {queue.map((track, index) => {
          const favorite = favorites.includes(track.title)
          return (
            <li key={track.title} className="flex items-center gap-2 px-2 py-3 @sm:gap-4 @sm:px-4 @md:py-4">
              <span aria-hidden="true" className="hidden font-mono text-xs font-bold @sm:inline">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Cover track={track} />
              <div className="min-w-0 flex-1">
                <h4 className="font-display text-xl leading-none font-extrabold uppercase italic @md:text-2xl">
                  {track.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  <span className="hidden @sm:inline">{track.genre} · </span>{track.bpm} BPM
                </p>
              </div>
              <div className="flex items-center @sm:gap-2">
                <Button type="button" size="icon-sm" variant="ghost"
                  aria-label={`${track.title} en favori`} aria-pressed={favorite}
                  title={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                  onClick={() => toggleFavorite(track.title)}>
                  <Heart fill={favorite ? "#ff5423" : "none"} strokeWidth={2.5} />
                </Button>
                <Button type="button" size="icon-sm" variant="ghost"
                  disabled={index === 0} aria-label={`Monter ${track.title}`} title="Monter la piste"
                  onClick={() => move(index, -1)}>
                  <ArrowUp strokeWidth={2.5} />
                </Button>
                <Button type="button" size="icon-sm" variant="ghost"
                  disabled={index === queue.length - 1} aria-label={`Descendre ${track.title}`} title="Descendre la piste"
                  onClick={() => move(index, 1)}>
                  <ArrowDown strokeWidth={2.5} />
                </Button>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="sr-only" role="status">{announcement}</p>
    </div>
  )
}
