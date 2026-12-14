import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"

const root = new URL("../", import.meta.url)
const read = path => readFileSync(new URL(path, root), "utf8").replaceAll("\r\n", "\n")
const { dependencies } = JSON.parse(read("package.json"))
const notice = read("docs/SHADCN-LICENSE.md").trim()
const ui = "src/components/ui"
const components = readdirSync(new URL(ui, root)).filter(name => name.endsWith(".tsx")).sort()

const item = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "jet-set-ui",
  type: "registry:block",
  title: "Jet Set UI",
  description: "Composants shadcn/ui et thème clair et sombre pour Tailwind CSS 4.",
  dependencies: Object.keys(dependencies)
    .filter(name => !["react", "react-dom"].includes(name))
    .map(name => `${name}@${dependencies[name]}`),
  files: [...components, "jet-set.css"].map(name => {
    const isStyle = name.endsWith(".css")
    const path = `${ui}/${name}`
    return {
      path,
      target: `@ui/${name}`,
      type: isStyle ? "registry:file" : "registry:ui",
      content: (isStyle ? `/*!\n${notice}\n*/\n` : "") + read(path),
    }
  }),
}

mkdirSync(new URL("public/r/", root), { recursive: true })
writeFileSync(new URL("public/r/jet-set-ui.json", root), JSON.stringify(item, null, 2) + "\n")
console.log(`Jet Set UI · ${components.length} composants et thème dans public/r/jet-set-ui.json`)
