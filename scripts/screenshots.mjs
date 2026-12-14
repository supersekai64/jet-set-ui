import assert from "node:assert/strict"
import { mkdir, readdir } from "node:fs/promises"
import { chromium } from "@playwright/test"
import { preview } from "vite"

const directory = "docs/screenshots"
const desktop = { width: 1440, height: 1100 }
const options = { animations: "disabled", caret: "hide" }
const file = id => directory + "/" + id + ".png"
const sources = async path => (await readdir(path))
  .filter(name => name.endsWith(".tsx")).map(name => name.slice(0, -4))

async function capture(page, base) {
  const tile = id => page.locator('article[data-preview="' + id + '"]')
  const ids = () => page.locator("article[data-preview]").evaluateAll(nodes => nodes.map(n => n.dataset.preview))
  const ready = () => page.evaluate(async () => {
    await Promise.all([...document.images].map(image => image.decode()))
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
  async function visit(section, selector) {
    await page.setViewportSize(desktop)
    await page.mouse.move(0, 0)
    await page.goto(base + "#" + section)
    await page.locator(selector).first().waitFor()
    await ready()
  }
  async function center(target) {
    await target.evaluate(node => node.scrollIntoView({ block: "center", behavior: "instant" }))
  }

  // Include the hard shadow and anything Radix renders in a separate portal.
  async function shot(id, ...targets) {
    for (const target of targets) await target.waitFor({ state: "visible" })
    await ready()
    const boxes = await Promise.all(targets.map(target => target.boundingBox()))
    const x = Math.floor(Math.min(...boxes.map(b => b.x))) - 9
    const y = Math.floor(Math.min(...boxes.map(b => b.y))) - 9
    const width = Math.ceil(Math.max(...boxes.map(b => b.x + b.width))) + 13 - x
    const height = Math.ceil(Math.max(...boxes.map(b => b.y + b.height))) + 13 - y
    const size = page.viewportSize()
    assert(x >= 0 && y >= 0 && x + width <= size.width && y + height <= size.height, id + " is outside the viewport")
    await page.screenshot({ ...options, path: file(id), clip: { x, y, width, height } })
  }

  await visit("accueil", ".hero")
  const hero = await page.locator(".hero").boundingBox()
  await page.screenshot({ ...options, path: file("hero"), scale: "css",
    clip: { x: 0, y: 0, width: desktop.width, height: Math.ceil(hero.y + hero.height) } })
  await center(tile("controls"))
  await shot("controls", tile("controls"))
  await page.locator(".tools .theme").click()
  await center(page.locator(".highlights .tiles"))
  await shot("dark", page.locator(".highlights .tiles"))
  await page.locator(".tools .theme").click()

  await visit("fondations", ".swatches")
  await shot("palette", page.locator(".swatches"))

  await visit("composants", ".tiles article")
  const components = await ids()
  assert.deepEqual([...components].sort(), (await sources("src/components/ui")).sort())
  const floating = ["select", "dropdown-menu", "popover", "hover-card", "tooltip"]
  const modals = ["command", "dialog", "alert-dialog", "sheet"]
  for (const id of components) {
    if ([...floating, ...modals, "sonner"].includes(id)) continue
    const content = tile(id).locator(".tile-content")
    const fill = { input: "Beat_99", "input-group": "gum", textarea: "Big love to the GGs!\nKeep Tokyo-to moving." }
    if (fill[id]) {
      await content.getByRole("textbox").fill(fill[id])
      await content.getByRole("textbox").blur()
    }
    if (["toggle", "accordion", "collapsible", "card"].includes(id)) await content.locator("button").first().click()
    if (id === "pagination") await content.getByRole("link").nth(1).click()
    if (id === "tabs") await content.getByRole("tab").nth(1).click()
    if (id === "toggle-group") await content.locator("button").nth(1).click()
    await center(tile(id))
    await page.mouse.move(0, 0)
    await shot(id, tile(id))
  }

  for (const id of ["button", "badge"]) {
    await tile(id).locator(".tile-heading button").click()
    const dialog = page.locator(".library-dialog")
    await dialog.getByText("Variantes", { exact: true }).click()
    await dialog.getByRole("combobox").first().click()
    await page.getByRole("option", { name: id === "button" ? "accent" : "boost", exact: true }).click()
    await page.mouse.move(0, 0)
    await shot(id + "-variants", dialog)
    await page.keyboard.press("Escape")
    await dialog.waitFor({ state: "hidden" })
  }

  // Filter the actual gallery to keep adjacent examples out of open menus.
  const filter = page.locator(".catalog-search input")
  for (const id of floating) {
    await filter.fill(id)
    const trigger = tile(id).locator(".tile-content button")
    const popup = page.locator('[data-slot="' + id + '-content"]')
    if (["hover-card", "tooltip"].includes(id)) await trigger.hover()
    else await trigger.click()
    await shot(id, tile(id), popup)
    await page.keyboard.press("Escape")
    await page.mouse.move(0, 0)
    await popup.waitFor({ state: "hidden" })
  }

  for (const id of modals) {
    await page.setViewportSize(id === "sheet" ? { width: 500, height: 286 } : { width: 450, height: 720 })
    await filter.fill(id)
    await center(tile(id))
    await tile(id).locator(".tile-content button").click()
    const slot = id === "command" ? "dialog" : id
    const popup = page.locator('[data-slot="' + slot + '-content"]')
    if (id === "sheet") {
      await popup.waitFor()
      await ready()
      await page.screenshot({ ...options, path: file(id) })
    } else await shot(id, popup)
    await page.keyboard.press("Escape")
    await popup.waitFor({ state: "hidden" })
  }

  await page.setViewportSize({ width: 438, height: 608 })
  await filter.fill("sonner")
  await tile("sonner").locator(".tile-content button").click()
  await page.mouse.move(0, 0)
  await tile("sonner").evaluate(node => {
    const top = node.getBoundingClientRect().bottom + 54 - innerHeight
    window.scrollBy({ top, behavior: "instant" })
  })
  await shot("sonner", tile("sonner"), page.locator("[data-sonner-toast][data-mounted=true]"))

  await visit("blocs", ".blocks article")
  const blocks = await ids()
  assert.deepEqual([...blocks].sort(), [...await sources("src/blocks"), "radio"].sort())
  await tile("Crew").getByRole("textbox").fill("Beat")
  await tile("Crew").getByRole("textbox").blur()
  for (const id of blocks) {
    if (id === "radio") await page.setViewportSize({ width: 438, height: 900 })
    await page.mouse.move(0, 0)
    await center(tile(id))
    await shot(id, tile(id))
  }
  console.log("Captured", components.length, "components and", blocks.length, "blocks in", directory)
}

await mkdir(directory, { recursive: true })
const server = await preview({ preview: { host: "127.0.0.1", open: false } })
let browser
try {
  browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "chrome" })
  const page = await browser.newPage({ viewport: desktop, deviceScaleFactor: 1.5, reducedMotion: "reduce", colorScheme: "light" })
  page.setDefaultTimeout(5000)
  await capture(page, server.resolvedUrls.local[0])
} finally {
  await browser?.close()
  await server.close()
}
