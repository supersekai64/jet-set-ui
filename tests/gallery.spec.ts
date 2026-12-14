import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

test("the home page controls the radio and offers three tracks", async ({ page }) => {
  await page.goto("/")
  const radio = page.getByRole("group", { name: "Jet Set Radio" })
  await expect(radio).toHaveAttribute("data-playing", "false")
  await radio.getByRole("button", { name: "Écouter Tokyo Rush" }).click()
  await expect(radio).toHaveAttribute("data-playing", "true")
  const volume = page.getByRole("slider", { name: "Volume" })
  await volume.press("ArrowRight")
  await expect(volume).toHaveAttribute("aria-valuenow", "76")
  await page.getByRole("switch", { name: "Son" }).click()
  await expect(page.getByText("0%", { exact: true })).toBeVisible()
  await page.getByRole("switch", { name: "Son" }).click()
  await expect(page.getByText("76%")).toBeVisible()
  for (const track of ["Neon Steps", "Deep Cut", "Tokyo Rush"]) {
    await radio.getByRole("button", { name: "Piste suivante" }).click()
    await expect(radio).toContainText(track)
  }
  await radio.getByRole("button", { name: "Mettre en pause" }).click()
  await expect(radio).toHaveAttribute("data-playing", "false")
})

test("keyboard search, source code and copying", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await page.getByRole("heading", { name: "Composants" }).waitFor()
  await page.keyboard.press("Control+k")
  await page.getByRole("combobox").fill("badge")
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog", { name: "Badges" })
  await expect(dialog.locator("pre")).toContainText("BadgeDemo")
  await dialog.getByRole("button", { name: "Composant" }).click()
  await expect(dialog.locator("pre")).toContainText("badgeVariants")
  await dialog.getByRole("button", { name: "Copier" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("badgeVariants")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
})

test("the button configurator updates its preview and copyable code", async ({page}) => {
  await page.goto("/")
  await page.getByRole("button", {name: "Voir le code · Boutons"}).click()
  const dialog = page.getByRole("dialog")
  await dialog.getByRole("button", {name: "Variantes"}).click()
  await dialog.getByRole("combobox", {name: "Taille"}).click()
  await page.getByRole("option", {name: "icon-lg", exact: true}).click()
  await dialog.getByRole("textbox").fill("Favori")
  await dialog.getByRole("switch", {name: "Désactivé"}).click()
  await expect(dialog.getByRole("button", {name: "Favori"})).toBeDisabled()
  await expect(dialog.locator("pre")).toContainText('size="icon-lg" disabled aria-label={"Favori"}')
})

test("catalog navigation, filtering and controls", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Explorer les composants" }).click()
  await expect(page.locator("article.tile")).toHaveCount(40)
  await page.getByRole("button", { name: "Saisie", exact: true }).click()
  const search = page.getByRole("textbox", { name: "Filtrer les composants" })
  await search.fill("selecteur")
  await expect(page.locator("article.tile")).toHaveCount(1)
  await page.getByRole("combobox").click()
  await page.getByRole("option", {name: "Benten-cho"}).click()
  await expect(page.getByRole("combobox")).toContainText("Benten-cho")
  await search.fill("zzz")
  await page.getByRole("button", {name: "Réinitialiser"}).click()
  await expect(page.locator("article.tile")).toHaveCount(40)
  await page.getByRole("tab", {name: "Gum"}).click()
  await expect(page.getByRole("tabpanel")).toContainText("Gum enchaîne")
  await page.getByRole("button", { name: "Ouvrir la fenêtre" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("button", { name: "Ouvrir la fenêtre" })).toBeFocused()
})

test("all documented examples and component sources resolve", async ({ page }) => {
  test.setTimeout(80000)
  const errors: string[] = []
  page.on("pageerror", e => errors.push(e.message))
  for (const hash of ["accueil", "composants", "blocs"]) {
    await page.goto("/#" + hash)
    const tiles = page.locator("article.tile")
    await expect(tiles).toHaveCount(hash === "blocs" ? 4 : hash === "accueil" ? 6 : 40)
    for (const tile of await tiles.all()) {
      await tile.getByRole("button", { name: /Voir le code/ }).click()
      const dialog = page.getByRole("dialog")
      await expect(dialog.locator("pre")).toContainText("import")
      if (hash === "composants") {
        await dialog.getByRole("button", {name: "Composant"}).click()
        await expect(dialog.locator(".codebox span")).toContainText("components/ui/")
        await expect(dialog.locator("pre")).toContainText("export")
      }
      if (await tile.getAttribute("data-preview") === "radio") {
        await dialog.getByRole("button", {name: "CSS"}).click()
        await expect(dialog.locator("pre")).toContainText(".jet-radio")
      }
      await page.keyboard.press("Escape")
      await expect(dialog).toHaveCount(0)
    }
  }
  expect(errors).toEqual([])
})

test("theme persists and palette follows the active theme", async ({page}) => {
  await page.goto("/#fondations")
  await expect(page.locator(".swatches")).toContainText("#F6F5EE")
  await page.getByRole("button", { name: "Thème sombre" }).click()
  await expect(page.locator(".swatches")).toContainText("#19191B")
  await page.reload()
  await expect(page.locator(".swatches")).toContainText("#19191B")
  await page.getByRole("button", { name: "Thème clair" }).click()
  await expect(page.locator(".swatches")).toContainText("#F6F5EE")
})

test("mobile navigation, profile, queue and neighbourhood progress", async ({page}) => {
  await page.setViewportSize({width: 390, height: 844})
  await page.goto("/")
  await page.getByRole("button", { name: "Menu" }).click()
  await page.getByRole("link", { name: "Blocs" }).click()
  const input = page.getByRole("textbox", {name: "Pseudo"})
  const save = page.getByRole("button", {name: "Enregistrer la carte"})
  await save.click()
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await input.fill("Gum")
  await save.click()
  await page.reload()
  await expect(input).toHaveValue("Gum")
  await page.getByRole("button", { name: "Descendre Tokyo Rush" }).click()
  await expect(page.getByRole("button", {name: "Monter Tokyo Rush"})).toBeEnabled()
  await page.getByRole("checkbox", { name: "Passage souterrain" }).click()
  await expect(page.locator('[data-preview="Spots"]').getByRole("status")).toContainText("7/9")
})

test("the packaged registry matches the catalog", async ({ page, request }) => {
  await page.goto("/")
  await page.locator(".hero-links button").click()
  await expect(page.getByRole("dialog").locator("pre").first()).toContainText("4186/r/jet-set-ui.json")
  const response = await request.get("/r/jet-set-ui.json")
  expect(response.ok()).toBe(true)
  const data = await response.json()
  expect(data.files).toHaveLength(41)
  await page.goto("/#composants")
  await expect(page.locator("article.tile")).toHaveCount(40)
  for (const tile of await page.locator("article.tile").all()) {
    const name = await tile.getAttribute("data-preview")
    expect(data.files).toContainEqual(expect.objectContaining({target: "@ui/" + name + ".tsx"}))
  }
})

for (const hash of ["accueil", "fondations", "composants", "blocs"]) {
  test("accessibility and responsive layout · " + hash, async ({page}) => {
    await page.goto("/#" + hash)
    await page.locator("h1").waitFor()
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({width, height: 840})
      expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width)
      if (hash === "accueil") {
        const cta = await page.locator(".hero-links button").boundingBox()
        expect(cta!.x + cta!.width).toBeLessThan(width - 9)
      }
    }
    for (const dark of [false, true]) {
      if (dark) await page.getByRole("button", { name: "Thème sombre" }).click()
      const result = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","best-practice"]).analyze()
      expect(result.violations.map(v => [v.id,v.nodes.map(n => n.target)])).toEqual([])
    }
  })
}
