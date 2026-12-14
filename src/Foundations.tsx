import { Copy, Download, Flame, Headphones, MapPin, Radio, SprayCan, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { copyText } from "./library"
import theme from "@/components/ui/jet-set.css?raw"

const colors = [
  ["jet", "Jet Yellow", "Action principale"],
  ["spray", "Spray Orange", "Accent"],
  ["boost", "Boost Cyan", "Information"],
  ["turbo", "Turbo Lime", "Succès"],
  ["ink", "Ink Black", "Encre"],
  ["background", "Fond", "Surface de page"],
  ["card", "Carte", "Contenu"],
  ["destructive", "Alerte", "Action sensible"],
]
const fonts = [
  ["Anton", "poster", "Affiche", "Tokyo-to"],
  ["Barlow Condensed", "display", "Titres et boutons", "Graffiti Soul"],
  ["Inter", "sans", "Texte courant", "En direct de Shibuya-cho."],
  ["IBM Plex Mono", "mono", "Valeurs et code", "99.5 FM / 128 BPM"],
]
const symbols = { Zap, Headphones, SprayCan, Radio, Star, Flame, MapPin }

export default function Foundations() {
  return (
    <section className="wrapper inner-page foundations">
      <div className="section-title">
        <h1 className="heading">Fondations</h1>
        <a download="jet-set.css" href={"data:text/css;charset=utf-8," + encodeURIComponent(theme)}>
          Thème CSS <Download/>
        </a>
      </div>
      <h2>Couleurs</h2>
      <p>Choisis une couleur pour copier son code hexadécimal. Les couleurs de surface suivent le thème actif.</p>
      <div className="swatches">
        {colors.map(([key,name,role]) => {
          const hex = getComputedStyle(document.documentElement).getPropertyValue("--" + key).trim().toUpperCase()
          return (
            <button key={key} onClick={() => copyText(hex, hex + " copié")}>
              <span style={{background: hex}}/>
              <strong>{name}<Copy size={15}/></strong>
              <small>{role}</small>
              <code>--{key} · {hex}</code>
            </button>
          )
        })}
      </div>
      <h2>Typographie</h2>
      <div className="specs">
        {fonts.map(([family,name,role,sample]) => <div key={name}>
          <div><strong>{family}</strong><p>{role}</p><code>--font-{name}</code></div>
          <div className={"sample " + name} style={{fontFamily: "var(--font-" + name + ")"}}>{sample}</div>
        </div>)}
      </div>
      <h2>Espacements et relief</h2>
      <p>La grille suit un pas de 4 px. Un contour de 2 px et une ombre sans flou distinguent les surfaces interactives.</p>
      <div className="measures">
        {[4,8,12,16,24,32,48,64].map(size =>
          <span key={size}><i style={{height: size}}/>{size} px</span>
        )}
      </div>
      <div className="shadows">
        {["offset-sm","offset","offset-lg"].map(token =>
          <code key={token} style={{boxShadow: "var(--" + token + ")"}}>--{token}</code>
        )}
      </div>
      <h2>Iconographie</h2>
      <p>Les pictogrammes Lucide utilisent un trait de 2 à 3 px. Clique sur une icône pour copier son import React.</p>
      <div className="symbols">
        {Object.entries(symbols).map(([name, Icon]) =>
          <button key={name} onClick={() => copyText('import { ' + name + ' } from "lucide-react"', "Import copié")}>
            <Icon strokeWidth={2.5}/>{name}
          </button>
        )}
      </div>
      <h2>États et mouvement</h2>
      <p>Survole le bouton, utilise Tab pour voir le focus et maintiens le clic pour l’enfoncer. Les transitions de 120 ms respectent la préférence de réduction des animations.</p>
      <div className="mt-5 flex flex-wrap gap-6">
        <Button onClick={() => copyText("var(--snap)", "Transition copiée")}><Copy/>Copier la transition</Button>
        <Button disabled>Indisponible</Button>
      </div>
    </section>
  )
}
