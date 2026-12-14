import { useEffect, useState } from "react"
import { ArrowRight, ArrowUp, AudioLines, BookOpen, Boxes, ChevronRight, House, Layers, Menu, Moon, Palette, Search, Sun, Terminal, X } from "lucide-react"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { RadioPlayer } from "@/components/jet/radio"
import ControlsDemo from "./examples/controls"
import { catalog, patterns, type Item } from "./catalog"
import { Highlights, Catalog, LibraryDialog, Blocks } from "./library"
import Foundations from "./Foundations"
import "./gallery.css"

const pages = [
  { id: "accueil", name: "Accueil", icon: House },
  { id: "fondations", name: "Fondations", icon: Palette },
  { id: "composants", name: "Composants", icon: Boxes },
  { id: "blocs", name: "Blocs", icon: Layers },
]
function currentPage() {
  return pages.find(p => "#" + p.id === location.hash) ?? pages[0]
}

function Brand() {
  return <a className="brand" href="#accueil" aria-label="Jet Set UI · Accueil">
    <img alt="" src="/mark.svg"/><span>Jet Set <em>UI</em></span>
  </a>
}

function Home({ install, onCode }: { install: () => void; onCode: (item: Item) => void }) {
  const [sound, setSound] = useState({ volume: 75, enabled: true, bass: true })
  return (
    <>
    <section className="hero">
      <div className="hero-picture" aria-hidden="true"/>
      <div className="wrapper">
        <div className="hero-message">
          <div className="edition"><AudioLines size={17} strokeWidth={3}/> Design System <span>v1.0</span></div>
          <h1><img alt="Jet Set UI" src="/jet-set-ui.png" fetchPriority="high"/></h1>
          <p>Le design system <strong>shadcn/ui</strong> inspiré de <strong>Jet Set Radio</strong> et <strong>Jet Set Radio Future</strong>.</p>
          <div className="hero-links">
            <a href="#composants"><span>Explorer les composants</span><ArrowRight/></a>
            <button onClick={install}><Terminal/><span>Installation</span></button>
          </div>
        </div>
        <div className="hero-radio"><RadioPlayer volume={sound.enabled ? sound.volume : 0} bass={sound.bass}/></div>
      </div>
    </section>
    <Highlights onCode={onCode} controls={<ControlsDemo onChange={setSound}/>}/>
    </>
  )
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [panel, setPanel] = useState<Item | "install" | null>(null)

  function toggleTheme() {
    const next = document.documentElement.classList.toggle("dark")
    setDark(next)
    try { localStorage.setItem("jet-theme", next ? "dark" : "light") } catch { /* Optional preference */ }
  }

  useEffect(() => {
    function navigate() {
      setMenu(false)
      setPanel(null)
      setSearch(false)
      setPage(currentPage())
      window.scrollTo(0,0)
    }
    function keydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (!document.querySelector('[role="dialog"], [role="alertdialog"]')) {
          setMenu(false)
          setSearch(true)
        }
      }
      if (event.key === "Escape") setMenu(false)
    }
    window.addEventListener("hashchange", navigate)
    window.addEventListener("keydown", keydown)
    return () => {
      window.removeEventListener("hashchange", navigate)
      window.removeEventListener("keydown", keydown)
    }
  }, [])
  useEffect(() => { document.title = page.name + " · Jet Set UI" }, [page])

  function showSource(value: Item | "install") {
    setSearch(false)
    setPanel(value)
  }
  function openSearch() {
    setMenu(false)
    setSearch(true)
  }

  return (
    <TooltipProvider delayDuration={250}>
      <a href="#main" className="skip" onClick={e => { e.preventDefault(); document.getElementById("main")?.focus() }}>Aller au contenu</a>
      <header className="top">
        <div className="wrapper">
          <Brand/>
          <nav id="navigation" className={menu ? "is-open" : ""} aria-label="Navigation principale">
            {pages.map(p => <a key={p.id} href={"#" + p.id} aria-current={page.id === p.id ? "page" : undefined}
              onClick={() => { setMenu(false); if (p === page) window.scrollTo(0,0) }}>{p.name}</a>)}
          </nav>
          <div className="tools">
            <button className="quick-search" aria-keyshortcuts="Control+k Meta+k" onClick={openSearch}>
              <Search size={18}/><span className="search-label">Rechercher…</span><kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
            </button>
            <button className="theme" onClick={toggleTheme} title={dark ? "Thème clair" : "Thème sombre"} aria-label={dark ? "Thème clair" : "Thème sombre"}>
              {dark ? <Sun/> : <Moon/>}
            </button>
            <button className="mobile-menu" aria-label="Menu" aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X/> : <Menu/>}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} onClick={() => setMenu(false)}>
        {page.id === "accueil" && <Home install={() => setPanel("install")} onCode={showSource}/>}
        {page.id === "composants" && <Catalog onCode={showSource}/>}
        {page.id === "fondations" && <Foundations/>}
        {page.id === "blocs" && <Blocks onCode={showSource}/>}
      </main>
      <footer>
        <div className="wrapper">
          <Brand/>
          <span>Design system non officiel · Jet Set Radio © SEGA</span>
          <button onClick={() => setPanel("install")}><Terminal/>Installation</button>
          <button aria-label="Haut de page" onClick={() => window.scrollTo(0,0)}><ArrowUp/></button>
        </div>
      </footer>

      <CommandDialog open={search} onOpenChange={setSearch} title="Rechercher" description="Pages, composants et blocs" className="command-box">
        <CommandInput placeholder="Rechercher un composant, une page…"/>
        <CommandList>
          <CommandEmpty>Aucun résultat.</CommandEmpty>
          <CommandGroup heading="Navigation">
            {pages.map(p => <CommandItem key={p.id} onSelect={() => { setSearch(false); location.hash = p.id; window.scrollTo(0,0) }}>
              <p.icon/>{p.name}<ChevronRight className="ml-auto"/>
            </CommandItem>)}
            <CommandItem onSelect={() => showSource("install")}><BookOpen/>Installation</CommandItem>
          </CommandGroup>
          {[catalog, patterns].map((rows,index) =>
            <CommandGroup key={index} heading={index === 0 ? "Composants" : "Blocs"}>
              {rows.map(item =>
                <CommandItem key={item.id} value={item.title + " " + item.id} keywords={[item.title.normalize("NFD").replace(/[\u0300-\u036f]/g,"")]} onSelect={() => showSource(item)}>
                  <item.icon/>{item.title}<small className="ml-auto font-mono">{item.id}</small>
                </CommandItem>
              )}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
      <LibraryDialog value={panel} close={() => setPanel(null)}/>
      <Toaster/>
    </TooltipProvider>
  )
}
