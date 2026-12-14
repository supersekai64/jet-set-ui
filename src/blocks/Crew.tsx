"use client"

import { useId, useRef, useState, type FormEvent } from "react"
import { Check, MapPin, Save, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"

const districts = ["Shibuya-cho", "Benten-cho", "Kogane-cho"]
const inks = [
  { name: "Jaune", color: "#ffdb00" },
  { name: "Orange", color: "#ff5423" },
  { name: "Turquoise", color: "#00ddcf" },
]
const storageKey = "jet-set-ui:crew"
const initialProfile = { alias: "", district: districts[0], ink: inks[0].color }
const validAlias = /^[\p{L}\p{N}_-]{2,14}$/u

function readProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null")
    if (typeof saved?.alias === "string" && validAlias.test(saved.alias) &&
      districts.includes(saved.district) && inks.some(i => i.color === saved.ink)) {
      return { alias: String(saved.alias), district: String(saved.district), ink: String(saved.ink) }
    }
  } catch {
    // The preview still works when storage is disabled.
  }
  return initialProfile
}

function CrewSticker() {
  return (
    <svg viewBox="0 0 170 140" aria-hidden="true" className="w-40 max-w-[75%] -rotate-12">
      <path d="M1 6 55 31 65 4 86 23 146 0 130 40 170 29 142 75 169 99 128 104 131 137 84 119 23 139 35 103 0 112 22 71Z" fill="#101010" />
      <g stroke="#101010" strokeWidth="6" strokeLinejoin="round">
        <circle cx="85" cy="73" r="48" fill="white" />
        <path d="M26 72a59 59 0 0 1 118 0" fill="none" strokeWidth="16" />
        <path d="M26 72a59 59 0 0 1 118 0" fill="none" stroke="white" />
        <rect x="17" y="58" width="25" height="43" rx="8" fill="#ffdb00" />
        <rect x="128" y="58" width="25" height="43" rx="8" fill="#ffdb00" />
        <path d="m60 53 16 15m-16 0 16-15M96 63l12-10 5 10" fill="none" />
        <path d="M59 83q25 5 52-5-22 47-52 5Z" fill="#ff5423" />
      </g>
    </svg>
  )
}

export default function Crew() {
  const [profile, setProfile] = useState(readProfile)
  const [status, setStatus] = useState("")
  const [invalid, setInvalid] = useState(false)
  const aliasInput = useRef<HTMLInputElement>(null)
  const id = useId()

  function update(patch: Partial<typeof profile>) {
    setProfile(current => ({ ...current, ...patch }))
    setStatus("")
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validAlias.test(profile.alias)) {
      setInvalid(true)
      aliasInput.current?.focus()
      return
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(profile))
      setStatus("Carte enregistrée sur cet appareil.")
    } catch {
      setStatus("Enregistrement impossible. Vérifie le stockage du navigateur.")
    }
  }

  return (
    <div className="@container w-full">
      <div className="grid items-center gap-8 @2xl:grid-cols-2 @2xl:gap-10">
        <div className="mx-auto w-[94%] max-w-96 -rotate-2 border-[3px] border-[#101010] bg-[#101010] text-white shadow-[5px_5px_0_#101010]">
          <div className="flex items-center justify-between gap-2 px-4 py-2 font-mono text-xs font-bold uppercase">
            <span>GGs / Tokyo-to</span>
            <span className="flex gap-0.5" aria-hidden="true">
              {[1, 2, 3].map(n => <Zap key={n} size={16} color={profile.ink} fill={profile.ink} />)}
            </span>
          </div>
          <div
            style={{ backgroundColor: profile.ink }}
            className="relative grid justify-items-center gap-2 overflow-hidden bg-[radial-gradient(#0003_1px,transparent_1px)] bg-size-[5px_5px] p-4 text-[#101010]"
          >
            <CrewSticker />
            <p className="max-w-full -skew-x-6 bg-[#101010] px-4 py-1 text-center font-display text-4xl font-extrabold wrap-anywhere text-white uppercase italic">
              {profile.alias || "Ton pseudo"}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="flex items-center gap-1 font-mono text-xs font-bold uppercase">
              <MapPin size={14} /> {profile.district}
            </span>
            <span aria-hidden="true" className="h-6 w-20 bg-[repeating-linear-gradient(90deg,white_0_2px,transparent_2px_5px,white_5px_6px,transparent_6px_7px,white_7px_11px,transparent_11px_13px)]" />
          </div>
        </div>
        <form onSubmit={save} noValidate className="grid min-w-0 gap-4">
          <div className="grid gap-2">
            <Label htmlFor={id}>Pseudo</Label>
            <Input required id={id} ref={aliasInput} placeholder="Ex. Beat" maxLength={14}
              value={profile.alias} aria-invalid={invalid} aria-describedby={id + "-hint"}
              onChange={event => {
                update({ alias: event.target.value })
                setInvalid(false)
              }}
            />
            <p id={id + "-hint"} role={invalid ? "alert" : undefined}
              className={invalid ? "text-xs font-bold text-destructive" : "text-xs text-muted-foreground"}>
              {invalid && "Pseudo invalide. "}Entre 2 et 14 lettres, chiffres ou tirets (- ou _).
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={id + "-district"}>Quartier</Label>
            <Select value={profile.district} onValueChange={district => update({ district })}>
              <SelectTrigger id={id + "-district"} className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {districts.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Couleur de la carte</legend>
            <div className="flex gap-3">
              {inks.map(({ color, name }) => (
                <label key={name} title={name} className="cursor-pointer">
                  <input type="radio" name={id + "-ink"} checked={profile.ink === color} value={color}
                    className="peer sr-only" aria-label={name} onChange={() => update({ ink: color })} />
                  <span style={{ backgroundColor: color }}
                    className="grid size-9 place-items-center border-2 border-[#101010] text-[#101010] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                    {profile.ink === color && <Check strokeWidth={4} size={20} />}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <Button type="submit"><Save /> Enregistrer la carte</Button>
          <p role="status" className="text-xs text-muted-foreground">
            {status || "La carte reste dans ce navigateur."}
          </p>
        </form>
      </div>
    </div>
  )
}
