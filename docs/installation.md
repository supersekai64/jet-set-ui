# Installer Jet Set UI

Le registre fournit les 40 composants React, le thème clair et sombre et leurs dépendances. Les illustrations de la galerie restent à part.

## Depuis la galerie

Dans le dossier de Jet Set UI, exécute `npm ci` puis `npm run dev`. Utilise le port affiché par Vite si le port 5173 est déjà pris.

Dans un autre projet React et TypeScript avec Tailwind CSS 4 et shadcn/ui initialisé, lance la commande suivante. Si le dossier de composants contient déjà des adaptations, compare les fichiers avec `--dry-run` avant d’accepter les remplacements.

```sh
npx shadcn@latest add http://localhost:5173/r/jet-set-ui.json
```

Sans serveur, copie `public/r/jet-set-ui.json` à la racine du projet cible et lance `npx shadcn@latest add ./jet-set-ui.json`. La commande `node scripts/registry.mjs` régénère ce fichier après toute modification des composants.

## Appliquer le thème

Dans `src/index.css`, conserve les imports dans cet ordre. Adapte le chemin à l’alias `ui` de `components.json`. Si le thème shadcn par défaut est présent, retire les anciennes définitions de couleurs, de polices et de rayons qui redéfiniraient les variables Jet Set UI après ces imports.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./components/ui/jet-set.css";
```

Ajoute la classe `dark` à `<html>` pour basculer en mode sombre. Les polices sont fournies par les paquets Fontsource.

```tsx
import { Button } from "@/components/ui/button"

export default function Example() {
  return <Button>Tester</Button>
}
```

Les composants dérivent de [shadcn/ui](https://ui.shadcn.com/docs/installation/vite). La [licence MIT](SHADCN-LICENSE.md) est incluse dans la feuille de style distribuée.
