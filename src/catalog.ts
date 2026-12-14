import type { ComponentType } from "react"
import { RadioPlayer } from "@/components/jet/radio"
import {
  Activity, AlignLeft, AppWindow, AudioLines, Bell, Blend, CaseSensitive, ChartNoAxesGantt,
  ChevronsUpDown, CircleAlert, CircleDot, CircleHelp, CircleUserRound, Columns2, Command, GalleryHorizontalEnd,
  Group, Image, Keyboard, Layers, List, ListChevronsUpDown, ListFilter, ListMinus, Loader, Maximize, MessageSquare,
  MousePointer2, PanelLeft, PanelTop, Radio, Rows3, SeparatorHorizontal, Settings2, SlidersHorizontal, SquareCheckBig,
  Table2, Tag, TextCursorInput, ToggleRight, TriangleAlert, Waypoints, Zap, type LucideIcon,
} from "lucide-react"

export const groups = ["Actions", "Saisie", "Affichage", "Navigation", "Feedback"] as const
type Category = typeof groups[number]
type Entry = [id: string, title: string, group: Category, icon: LucideIcon, tip: string]

const entries: Entry[] = [
  ["button", "Boutons", "Actions", MousePointer2, "Réserve le jaune à l’action principale. Ajoute un nom accessible aux boutons qui ne contiennent qu’une icône."],
  ["slider", "Curseur", "Saisie", SlidersHorizontal, "Indique les bornes, le pas et l’unité. Les flèches du clavier permettent d’affiner la valeur."],
  ["card", "Carte", "Affichage", Layers, "Rassemble les informations d’un seul objet et donne un libellé précis à chaque action."],
  ["input", "Champ de saisie", "Saisie", TextCursorInput, "Associe un libellé visible au champ et relie l’aide ou l’erreur avec aria-describedby."],
  ["badge", "Badges", "Affichage", Tag, "Indique le statut en quelques mots. Associe la couleur à un texte ou à une icône."],
  ["tabs", "Onglets", "Navigation", PanelTop, "Regroupe les vues d’un même sujet. Utilise les flèches pour passer d’un onglet à l’autre."],
  ["button-group", "Groupe de boutons", "Actions", Group, "Regroupe les actions qui agissent sur la même valeur."],
  ["toggle", "Bouton bascule", "Actions", Blend, "Le bouton reste enfoncé tant que l’option est active."],
  ["toggle-group", "Choix groupés", "Actions", Columns2, "Utilise le type single pour des options exclusives et multiple pour les choix cumulables."],
  ["switch", "Interrupteur", "Saisie", ToggleRight, "À utiliser pour un réglage binaire à effet immédiat."],
  ["checkbox", "Cases à cocher", "Saisie", SquareCheckBig, "Chaque option est indépendante. Laisse la légende cliquable pour élargir la cible."],
  ["radio-group", "Boutons radio", "Saisie", CircleDot, "Présente toutes les options d’un choix exclusif."],
  ["select", "Sélecteur", "Saisie", ListChevronsUpDown, "Propose une liste fermée de valeurs et indique le choix courant."],
  ["label", "Libellé", "Saisie", CaseSensitive, "Un clic sur le libellé active le champ associé grâce à htmlFor."],
  ["input-group", "Champ composé", "Saisie", ListFilter, "Affiche un préfixe ou un suffixe à côté de la valeur saisie."],
  ["textarea", "Zone de texte", "Saisie", AlignLeft, "Affiche la limite de caractères dès le début de la saisie."],
  ["accordion", "Accordéon", "Affichage", ListMinus, "Organise les informations en rubriques dépliables avec des titres explicites."],
  ["avatar", "Avatars", "Affichage", CircleUserRound, "Prévois des initiales si l’image ne charge pas."],
  ["aspect-ratio", "Ratio d’image", "Affichage", Image, "Réserve la place du visuel dès le chargement pour stabiliser la mise en page."],
  ["table", "Tableau", "Affichage", Table2, "Aligne les chiffres à droite et donne un titre à chaque colonne."],
  ["collapsible", "Contenu repliable", "Affichage", ChevronsUpDown, "Masque les détails secondaires derrière une commande explicite."],
  ["scroll-area", "Zone de défilement", "Affichage", Rows3, "Limite la hauteur d’une liste longue et veille à conserver l’accès au clavier."],
  ["separator", "Séparateur", "Affichage", SeparatorHorizontal, "Sépare les sections tout en conservant la hiérarchie des titres."],
  ["kbd", "Touches", "Affichage", Keyboard, "Présente un raccourci en plus de la commande visible."],
  ["empty", "État vide", "Affichage", GalleryHorizontalEnd, "Explique pourquoi une zone ne contient encore aucune donnée."],
  ["breadcrumb", "Fil d’Ariane", "Navigation", Waypoints, "Indique la position dans le site. Le dernier élément désigne la page courante."],
  ["pagination", "Pagination", "Navigation", List, "Utilise aria-current pour identifier la page sélectionnée."],
  ["command", "Palette de commandes", "Navigation", Command, "Permets de trouver une option par son nom et de la valider avec Entrée."],
  ["dropdown-menu", "Menu déroulant", "Navigation", ChartNoAxesGantt, "Présente les actions contextuelles près de leur déclencheur."],
  ["sheet", "Panneau latéral", "Navigation", PanelLeft, "Ouvre les options secondaires sans perdre le contexte de la page."],
  ["dialog", "Fenêtre modale", "Feedback", AppWindow, "Donne un titre au dialogue. Échap le ferme et rend le focus au déclencheur."],
  ["alert-dialog", "Confirmation", "Feedback", TriangleAlert, "Indique le résultat de l’action avant de demander une confirmation."],
  ["alert", "Alerte", "Feedback", CircleAlert, "Garde les informations importantes visibles au voisinage de l’action concernée."],
  ["sonner", "Notification", "Feedback", Bell, "Utilise une notification brève pour confirmer une action sans interrompre la navigation."],
  ["popover", "Panneau flottant", "Feedback", MessageSquare, "Regroupe quelques options contextuelles sous leur déclencheur."],
  ["hover-card", "Fiche au survol", "Feedback", Maximize, "Réserve le survol aux informations secondaires. La fiche est aussi accessible au clavier."],
  ["tooltip", "Infobulle", "Feedback", CircleHelp, "Utilise une aide brève au survol ou au focus en complément du nom accessible."],
  ["progress", "Progression", "Feedback", Activity, "Rends la progression lisible en associant une valeur numérique à la barre."],
  ["skeleton", "Squelette", "Feedback", AudioLines, "Reprends la structure du contenu qui va apparaître pendant le chargement."],
  ["spinner", "Chargement", "Feedback", Loader, "Signale une attente de durée inconnue et précise l’action en cours."],
]

const previews = import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" })
const blocks = import.meta.glob<ComponentType>("./blocks/*.tsx", { eager: true, import: "default" })

export type Item = {
  id: string
  title: string
  group: Category | "Blocs"
  icon: LucideIcon
  tip: string
  Preview: ComponentType
}

function component([id, title, group, icon, tip]: Entry): Item {
  return { id, title, group, icon, tip, Preview: previews["./examples/" + id + ".tsx"] }
}

export const catalog = entries.map(component)
const controls = component(["controls", "Contrôles", "Saisie", SlidersHorizontal, "Sur l’accueil, ces trois réglages pilotent le lecteur. Utilise onChange pour recevoir le volume, l’état du son et les basses."])
export const featured = [catalog[0], controls, ...catalog.slice(2, 6)]

export const patterns: Item[] = [
  { id: "Crew", title: "Carte de membre", group: "Blocs", icon: Zap, tip: "Un formulaire avec validation, personnalisation et enregistrement local.", Preview: blocks["./blocks/Crew.tsx"] },
  { id: "Mix", title: "Mixtape", group: "Blocs", icon: Radio, tip: "Une file de titres à réordonner et à marquer comme favoris, indépendante du lecteur.", Preview: blocks["./blocks/Mix.tsx"] },
  { id: "Spots", title: "Défis de quartier", group: "Blocs", icon: Settings2, tip: "Des objectifs à cocher par quartier et une jauge pour suivre la progression.", Preview: blocks["./blocks/Spots.tsx"] },
  { id: "radio", title: "Radio pirate", group: "Blocs", icon: AudioLines, tip: "Le lecteur génère trois boucles avec Web Audio. Place radio.tsx et radio.css côte à côte et utilise <RadioPlayer volume={75} bass />.", Preview: RadioPlayer },
]
