import { useEffect, useState, type ReactNode } from "react"
import { ArrowRight, Check, CodeXml, Copy, Download, Package, Search, Terminal, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { catalog, featured, groups, patterns, type Item } from "./catalog"
import Variants from "./Variants"

export async function copyText(text: string, success = "Code copié") {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(success)
    return true
  } catch {
    toast.error("Copie indisponible. Sélectionne le texte pour le copier.")
    return false
  }
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1700)
    return () => clearTimeout(id)
  }, [copied])
  return (
    <button className="copy" disabled={copied} onClick={async () => setCopied(await copyText(value))}>
      {copied ? <Check/> : <Copy/>}{copied ? "Copié" : "Copier"}
    </button>
  )
}

export function CodeBox({ value, caption }: { value: string; caption: string }) {
  return (
    <div className="codebox">
      <div><span>{caption}</span><CopyButton key={value} value={value}/></div>
      <pre tabIndex={0}><code>{value}</code></pre>
    </div>
  )
}

const sources = import.meta.glob<string>(["./examples/*.tsx", "./blocks/*.tsx", "./components/ui/*.tsx", "./components/jet/radio.*"], {query: "?raw", import: "default"})

function Source({ item }: { item: Item }) {
  const [current, choose] = useState("exemple")
  const [text, setText] = useState("")
  const block = item.group === "Blocs"
  const customizable = item.id === "button" || item.id === "badge"
  const files = item.id === "controls" ? ["slider","switch","checkbox"] : [item.id]
  const file = item.id === "radio" ? "components/jet/radio." + (current === "css" ? "css" : "tsx")
    : (current === "exemple" ? (block ? "blocks/" : "examples/") + item.id : "components/ui/" + current) + ".tsx"
  useEffect(() => {
    let active = true
    setText("")
    if (current === "variantes") return
    sources["./" + file]().then(s => { if (active) setText(s.trim()) })
      .catch(() => { if (active) toast.error("Impossible de charger le fichier.") })
    return () => { active = false }
  }, [file])

  const media: Record<string, string[]> = { card: ["gum"], avatar: ["gum","beat"], "aspect-ratio": ["beat"] }
  return (
    <>
      <DialogHeader>
        <DialogTitle>{item.title}</DialogTitle>
        <DialogDescription>{item.tip}</DialogDescription>
      </DialogHeader>
      {!block && <div className="filters" aria-label="Fichier">
        {["exemple", ...(customizable ? ["variantes"] : []), ...files].map(name =>
          <button key={name} onClick={() => choose(name)} aria-pressed={current === name}>
            {name === "exemple" ? "Exemple" : name === "variantes" ? "Variantes" : files.length === 1 ? "Composant" : name}
          </button>
        )}
      </div>}
      {item.id === "radio" && <div className="filters">
        <button aria-pressed={current === "exemple"} onClick={() => choose("exemple")}>React</button>
        <button aria-pressed={current === "css"} onClick={() => choose("css")}>CSS</button>
      </div>}
      {current === "variantes"
        ? <Variants badge={item.id === "badge"} renderCode={code => <CodeBox caption="Demo.tsx" value={code}/>}/>
        : text ? <CodeBox caption={file} value={text}/> : <p role="status">Chargement…</p>}
      {current === "exemple" && media[item.id] && (
        <div className="flex flex-wrap gap-3 text-xs">
          Illustrations à placer dans public/
          {media[item.id].map(name => <a className="underline" key={name} href={"/" + name + ".png"} download>{name}.png</a>)}
        </div>
      )}
    </>
  )
}

export function LibraryDialog({ value, close }: { value: Item | "install" | null; close: () => void }) {
  return (
    <Dialog open={value !== null} onOpenChange={open => { if (!open) close() }}>
      <DialogContent className="library-dialog sm:max-w-3xl">
        {value === "install" ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Terminal/>Installation</DialogTitle>
              <DialogDescription>Dans un projet React avec Tailwind CSS 4 et shadcn/ui déjà configurés, ajoute les {catalog.length} composants et leur thème.</DialogDescription>
            </DialogHeader>
            <CodeBox caption="01 / Terminal" value={"npx shadcn@latest add " + location.origin + "/r/jet-set-ui.json"}/>
            <p className="text-sm">Garde ce serveur accessible pendant l’installation. Vérifie les fichiers proposés avant de remplacer des composants existants.</p>
            <CodeBox caption="02 / src/index.css" value={'@import "tailwindcss";\n@import "tw-animate-css";\n@import "./components/ui/jet-set.css";'}/>
            <p className="text-sm">Adapte le chemin à ton dossier UI. Les imports se placent en tête de feuille. Ajoute la classe <code>.dark</code> sur l’élément HTML pour le thème sombre.</p>
            <CodeBox caption="03 / Exemple React" value={'import { Button } from "@/components/ui/button"\n\nexport function Play() {\n  return <Button>Jouer</Button>\n}'}/>
            <div className="flex flex-wrap gap-4 text-sm font-bold">
              <a className="flex items-center gap-2 underline" href="/r/jet-set-ui.json" download><Download size={16}/>Registre JSON</a>
              <a className="flex items-center gap-2 underline" href="https://ui.shadcn.com/docs/installation" target="_blank" rel="noreferrer"><Package size={16}/>Configurer shadcn/ui</a>
            </div>
          </>
        ) : value && <Source key={value.id} item={value}/>}
      </DialogContent>
    </Dialog>
  )
}

type ShowCode = (item: Item) => void

function Tile({ item, onCode, children, heading: Heading = "h2" }: { item: Item; onCode: ShowCode; children?: ReactNode; heading?: "h2" | "h3" }) {
  const { id, title, icon: Icon, Preview } = item
  return (
    <article className="tile" data-preview={id}>
      <div className="tile-heading">
        <Heading className="tile-name"><span><Icon strokeWidth={2.6}/></span>{title}</Heading>
        <button title="Voir le code" aria-label={"Voir le code · " + title} onClick={() => onCode(item)}>
          <CodeXml strokeWidth={2.4}/>
        </button>
      </div>
      <div className="tile-content">{children ?? <Preview/>}</div>
    </article>
  )
}

export function Highlights({ onCode, controls }: { onCode: ShowCode; controls: ReactNode }) {
  return (
    <section className="wrapper highlights">
      <div className="section-title">
        <h2 className="heading">Composants</h2>
        <a href="#composants">Tout voir <ArrowRight/></a>
      </div>
      <div className="tiles">{featured.map(item =>
        <Tile key={item.id} item={item} onCode={onCode} heading="h3">{item.id === "controls" ? controls : null}</Tile>
      )}</div>
    </section>
  )
}

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")

export function Catalog({ onCode }: { onCode: ShowCode }) {
  const [group, setGroup] = useState("Tous")
  const [search, setSearch] = useState("")
  const items = catalog.filter(x => (group === "Tous" || group === x.group)
    && normalize(x.id + " " + x.title).includes(normalize(search.trim())))
  return (
    <section className="wrapper inner-page">
      <div className="section-title">
        <h1 className="heading">Composants</h1>
        <div className="catalog-search">
          <Search size={18}/><Input aria-label="Filtrer les composants" placeholder="Filtrer les composants…" value={search} onChange={e => setSearch(e.target.value)}/>
          {search && <button aria-label="Effacer le filtre" onClick={() => setSearch("")}><X size={18}/></button>}
        </div>
      </div>
      <div className="filters category">
        {["Tous", ...groups].map(name =>
          <button key={name} aria-pressed={name === group} onClick={() => setGroup(name)}>{name}</button>
        )}
        <span aria-live="polite">{items.length} / {catalog.length}</span>
      </div>
      {items.length > 0 ? <div className="tiles">
        {items.map(item => <Tile key={item.id} item={item} onCode={onCode}/>)}
      </div> : <div className="my-12 grid justify-items-center gap-5">
        <p>Aucun composant avec ces filtres.</p>
        <Button onClick={() => { setGroup("Tous"); setSearch("") }}>Réinitialiser</Button>
      </div>}
    </section>
  )
}

export function Blocks({ onCode }: { onCode: ShowCode }) {
  return (
    <section className="wrapper inner-page blocks">
      <h1 className="heading">Blocs</h1>
      {patterns.map(item => <Tile key={item.id} item={item} onCode={onCode}/>)}
    </section>
  )
}
