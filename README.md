# Jet Set UI

[![Jet Set UI home page with Beat, graffiti lettering and the Tokyo Rush radio player](docs/screenshots/hero.png)](docs/screenshots/hero.png)

**40 customized shadcn/ui components and 4 interactive blocks** inspired by *Jet Set Radio* and *Jet Set Radio Future*. Built with React, TypeScript, Radix and Tailwind CSS 4. The local shadcn registry includes the components and both color themes.

[Component gallery](#component-gallery) · [Blocks](#blocks) · [Theme and variants](#theme-and-variants) · [Installation](#installation) · [Development](#development) · [Credits](#credits)

## Run the gallery

Run these commands from the project root with Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open [the gallery](http://localhost:5173/). If port 5173 is busy, use the URL Vite prints. Press **Ctrl + K** or **⌘ + K** to search, use the arrow keys to select a result and press **Enter** to open it. **Esc** closes the search.

The gallery and its screenshots use French labels. You can also preview the full [desktop](docs/galerie.png) and [mobile](docs/mobile.png) layouts.

## Component gallery

[Actions](#actions) · [Input and selection](#input-and-selection) · [Content and layout](#content-and-layout) · [Navigation](#navigation) · [Overlays](#overlays) · [Feedback](#feedback)

Choose a **component name** to read its source, **Example** for the working TSX, or **a screenshot** to see it full size.

Search [Composants](http://localhost:5173/#composants) by file name, such as `alert-dialog`, or by French title. Use the code icon on a tile to copy either file.

### Actions

| [**Button**](src/components/ui/button.tsx) · [Example](src/examples/button.tsx) | [**Button Group**](src/components/ui/button-group.tsx) · [Example](src/examples/button-group.tsx) |
| :---: | :---: |
| [![Primary, secondary, outline and accent buttons with icons](docs/screenshots/button.png)](docs/screenshots/button.png) | [![Tempo controls with minus, reset and plus buttons at 100 BPM](docs/screenshots/button-group.png)](docs/screenshots/button-group.png) |

| [**Toggle**](src/components/ui/toggle.tsx) · [Example](src/examples/toggle.tsx) | [**Toggle Group**](src/components/ui/toggle-group.tsx) · [Example](src/examples/toggle-group.tsx) |
| :---: | :---: |
| [![Shuffle toggle in the pressed state](docs/screenshots/toggle.png)](docs/screenshots/toggle.png) | [![Text alignment controls with center alignment selected](docs/screenshots/toggle-group.png)](docs/screenshots/toggle-group.png) |

### Input and selection

| [**Input**](src/components/ui/input.tsx) · [Example](src/examples/input.tsx) | [**Input Group**](src/components/ui/input-group.tsx) · [Example](src/examples/input-group.tsx) |
| :---: | :---: |
| [![Rider name field filled with Beat_99 and a 7 of 14 character counter](docs/screenshots/input.png)](docs/screenshots/input.png) | [![Username field with an at sign before gum and Tokyo-to after it](docs/screenshots/input-group.png)](docs/screenshots/input-group.png) |

| [**Label**](src/components/ui/label.tsx) · [Example](src/examples/label.tsx) | [**Textarea**](src/components/ui/textarea.tsx) · [Example](src/examples/textarea.tsx) |
| :---: | :---: |
| [![Crew name label above the field with a GGs placeholder](docs/screenshots/label.png)](docs/screenshots/label.png) | [![Two-line radio dedication with a live character count](docs/screenshots/textarea.png)](docs/screenshots/textarea.png) |

| [**Checkbox**](src/components/ui/checkbox.tsx) · [Example](src/examples/checkbox.tsx) | [**Radio Group**](src/components/ui/radio-group.tsx) · [Example](src/examples/radio-group.tsx) |
| :---: | :---: |
| [![Checked music, unchecked sound effects and a disabled DJ option](docs/screenshots/checkbox.png)](docs/screenshots/checkbox.png) | [![Stereo selected from three audio outputs](docs/screenshots/radio-group.png)](docs/screenshots/radio-group.png) |

| [**Switch**](src/components/ui/switch.tsx) · [Example](src/examples/switch.tsx) | [**Slider**](src/components/ui/slider.tsx) · [Example](src/examples/slider.tsx) |
| :---: | :---: |
| [![Turbo on, power saving off and the DJ switch disabled](docs/screenshots/switch.png)](docs/screenshots/switch.png) | [![Tempo slider with a yellow track and a 90 BPM readout](docs/screenshots/slider.png)](docs/screenshots/slider.png) |

| [**Select**](src/components/ui/select.tsx) · [Example](src/examples/select.tsx) | [**Dropdown Menu**](src/components/ui/dropdown-menu.tsx) · [Example](src/examples/dropdown-menu.tsx) |
| :---: | :---: |
| [![Open district selector with Shibuya-cho selected](docs/screenshots/select.png)](docs/screenshots/select.png) | [![Open game mode menu with Arcade, Libre and Chrono options](docs/screenshots/dropdown-menu.png)](docs/screenshots/dropdown-menu.png) |

### Content and layout

| [**Card**](src/components/ui/card.tsx) · [Example](src/examples/card.tsx) | [**Aspect Ratio**](src/components/ui/aspect-ratio.tsx) · [Example](src/examples/aspect-ratio.tsx) |
| :---: | :---: |
| [![Gum’s illustrated profile card with the favorite heart selected](docs/screenshots/card.png)](docs/screenshots/card.png) | [![Beat illustration framed in a 16 by 9 container](docs/screenshots/aspect-ratio.png)](docs/screenshots/aspect-ratio.png) |

| [**Avatar**](src/components/ui/avatar.tsx) · [Example](src/examples/avatar.tsx) | [**Badge**](src/components/ui/badge.tsx) · [Example](src/examples/badge.tsx) |
| :---: | :---: |
| [![Overlapping portraits of Beat and Gum with a GGs text fallback](docs/screenshots/avatar.png)](docs/screenshots/avatar.png) | [![Five badge styles including a cyan live indicator and an outlined star](docs/screenshots/badge.png)](docs/screenshots/badge.png) |

| [**Accordion**](src/components/ui/accordion.tsx) · [Example](src/examples/accordion.tsx) | [**Collapsible**](src/components/ui/collapsible.tsx) · [Example](src/examples/collapsible.tsx) |
| :---: | :---: |
| [![Expanded radio host answer above a collapsed crew question](docs/screenshots/accordion.png)](docs/screenshots/accordion.png) | [![Expanded bonus tracks showing Neon Steps and Deep Cut](docs/screenshots/collapsible.png)](docs/screenshots/collapsible.png) |

| [**Table**](src/components/ui/table.tsx) · [Example](src/examples/table.tsx) | [**Scroll Area**](src/components/ui/scroll-area.tsx) · [Example](src/examples/scroll-area.tsx) |
| :---: | :---: |
| [![Leaderboard with three riders and right-aligned scores](docs/screenshots/table.png)](docs/screenshots/table.png) | [![Scrollable list showing the first three radio frequencies](docs/screenshots/scroll-area.png)](docs/screenshots/scroll-area.png) |

| [**Separator**](src/components/ui/separator.tsx) · [Example](src/examples/separator.tsx) | [**Kbd**](src/components/ui/kbd.tsx) · [Example](src/examples/kbd.tsx) |
| :---: | :---: |
| [![Horizontal rule separating the radio name from its frequency](docs/screenshots/separator.png)](docs/screenshots/separator.png) | [![Ctrl and K rendered as individual keycaps](docs/screenshots/kbd.png)](docs/screenshots/kbd.png) |

| [**Empty**](src/components/ui/empty.tsx) · [Example](src/examples/empty.tsx) | [**Skeleton**](src/components/ui/skeleton.tsx) · [Example](src/examples/skeleton.tsx) |
| :---: | :---: |
| [![Empty mixtape message with a disc icon and a dashed border](docs/screenshots/empty.png)](docs/screenshots/empty.png) | [![Yellow circular portrait placeholder and two lines of different lengths](docs/screenshots/skeleton.png)](docs/screenshots/skeleton.png) |

### Navigation

| [**Breadcrumb**](src/components/ui/breadcrumb.tsx) · [Example](src/examples/breadcrumb.tsx) | [**Pagination**](src/components/ui/pagination.tsx) · [Example](src/examples/pagination.tsx) |
| :---: | :---: |
| [![Three-level path from the home page to the navigation section](docs/screenshots/breadcrumb.png)](docs/screenshots/breadcrumb.png) | [![Page two selected for Benten-cho](docs/screenshots/pagination.png)](docs/screenshots/pagination.png) |

| [**Tabs**](src/components/ui/tabs.tsx) · [Example](src/examples/tabs.tsx) | [**Command**](src/components/ui/command.tsx) · [Example](src/examples/command.tsx) |
| :---: | :---: |
| [![Gum selected in the rider tabs with her description below](docs/screenshots/tabs.png)](docs/screenshots/tabs.png) | [![Open track search with Tokyo Rush highlighted above two other tracks](docs/screenshots/command.png)](docs/screenshots/command.png) |

### Overlays

| [**Dialog**](src/components/ui/dialog.tsx) · [Example](src/examples/dialog.tsx) | [**Alert Dialog**](src/components/ui/alert-dialog.tsx) · [Example](src/examples/alert-dialog.tsx) |
| :---: | :---: |
| [![Open welcome dialog with a Shibuya-cho meeting point and an acknowledgment button](docs/screenshots/dialog.png)](docs/screenshots/dialog.png) | [![Open graffiti deletion confirmation offering erase and cancel actions](docs/screenshots/alert-dialog.png)](docs/screenshots/alert-dialog.png) |

| [**Popover**](src/components/ui/popover.tsx) · [Example](src/examples/popover.tsx) | [**Sheet**](src/components/ui/sheet.tsx) · [Example](src/examples/sheet.tsx) |
| :---: | :---: |
| [![Audio options popover with bass boost on and treble reduction off](docs/screenshots/popover.png)](docs/screenshots/popover.png) | [![Right-side settings panel with subtitle and timer switches](docs/screenshots/sheet.png)](docs/screenshots/sheet.png) |

| [**Hover Card**](src/components/ui/hover-card.tsx) · [Example](src/examples/hover-card.tsx) | [**Tooltip**](src/components/ui/tooltip.tsx) · [Example](src/examples/tooltip.tsx) |
| :---: | :---: |
| [![Professor K’s profile open below the handle](docs/screenshots/hover-card.png)](docs/screenshots/hover-card.png) | [![Add to favorites hint above the yellow star button](docs/screenshots/tooltip.png)](docs/screenshots/tooltip.png) |

### Feedback

| [**Alert**](src/components/ui/alert.tsx) · [Example](src/examples/alert.tsx) | [**Sonner**](src/components/ui/sonner.tsx) · [Example](src/examples/sonner.tsx) |
| :---: | :---: |
| [![Inline message confirming a signal on 99.5 FM](docs/screenshots/alert.png)](docs/screenshots/alert.png) | [![Success notification with an undo action below the trigger](docs/screenshots/sonner.png)](docs/screenshots/sonner.png) |

| [**Progress**](src/components/ui/progress.tsx) · [Example](src/examples/progress.tsx) | [**Spinner**](src/components/ui/spinner.tsx) · [Example](src/examples/spinner.tsx) |
| :---: | :---: |
| [![Striped boost meter at 60 percent with a button to add ten points](docs/screenshots/progress.png)](docs/screenshots/progress.png) | [![Disabled loading button with a spinner](docs/screenshots/spinner.png)](docs/screenshots/spinner.png) |

[Back to the component index](#component-gallery)

## Blocks

Open [Blocs](http://localhost:5173/#blocs) to try these four compositions. Install the components first, then copy the block files you need from this repository. The blocks and their demo data ship separately from the registry.

### [Crew card](src/blocks/Crew.tsx)

Enter a rider name, choose a district and change the ink color. The card updates as you type. Saving a valid profile keeps it in the current browser.

[![Yellow Beat membership card beside the name, district and color controls](docs/screenshots/Crew.png)](docs/screenshots/Crew.png)

### [Mixtape](src/blocks/Mix.tsx)

Reorder three tracks with the arrow buttons, shuffle the queue or mark favorites. The queue keeps its own state independently of the radio player.

[![Jet Set FM track queue with colored record covers, favorite hearts and reorder buttons](docs/screenshots/Mix.png)](docs/screenshots/Mix.png)

### [District challenges](src/blocks/Spots.tsx)

Check off spots across three neighborhoods. The progress bar and district counters update together. Use the switch to hide completed neighborhoods.

[![Three illustrated district cards with six of nine spots marked and a shared progress bar](docs/screenshots/Spots.png)](docs/screenshots/Spots.png)

### Pirate radio

Keep [radio.tsx](src/components/jet/radio.tsx) and [radio.css](src/components/jet/radio.css) together. Render `<RadioPlayer volume={75} bass />` and press play to hear one of three loops synthesized locally with Web Audio.

| [**Radio player**](src/components/jet/radio.tsx) | [**Audio controls example**](src/examples/controls.tsx) |
| :---: | :---: |
| [![Compact Tokyo Rush player with play and skip controls](docs/screenshots/radio.png)](docs/screenshots/radio.png) | [![Volume set to 75 percent with sound and bass enabled](docs/screenshots/controls.png)](docs/screenshots/controls.png) |

On the [home page](http://localhost:5173/#accueil), the controls combine Slider, Switch and Checkbox. See [App.tsx](src/App.tsx) for how the controls update the player.

## Theme and variants

[Foundations](http://localhost:5173/#fondations) lets you copy color values and icon imports, inspect text styles and spacing, and download the theme. Edit [jet-set.css](src/components/ui/jet-set.css) to change the palette. The semantic tokens in `:root` and `.dark` map the same components to light and dark surfaces.

[![Eight light theme swatches with token names, roles and hex values, including Jet Yellow, Spray Orange and Boost Cyan](docs/screenshots/palette.png)](docs/screenshots/palette.png)

Anton sets the poster lettering. Barlow Condensed is used for headings and controls, Inter for body text and IBM Plex Mono for values and code. Spacing follows a 4 px grid. A 2 px outline and hard shadows of 2, 3 or 5 px define the edges.

### Dark mode

Add the `dark` class to `<html>` in your app. In the gallery, the moon button switches themes and saves your choice in the browser.

[![Dark theme applied to buttons, audio controls, a character card, a text input, badges and tabs](docs/screenshots/dark.png)](docs/screenshots/dark.png)

### Button and Badge variants

Open the code icon on the Button or Badge tile and choose **Variantes**. Change the style, label or icon to update both the preview and the generated JSX. For buttons, you can also change the size or preview the disabled state.

| [**Button configurator**](src/Variants.tsx) | [**Badge configurator**](src/Variants.tsx) |
| :---: | :---: |
| [![Orange accent button with the variant controls and generated React code](docs/screenshots/button-variants.png)](docs/screenshots/button-variants.png) | [![Cyan boost badge with its variant selector, icon switch and generated React code](docs/screenshots/badge-variants.png)](docs/screenshots/badge-variants.png) |

## Installation

Start the gallery, then run this command **in your target project** with React, TypeScript, Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com/docs/installation/vite) configured. Use the port shown by Vite. If you have customized existing shadcn components, add `--dry-run` to review the changes first.

```sh
npx shadcn@latest add http://localhost:5173/r/jet-set-ui.json
```

The [registry generator](scripts/registry.mjs) packages 40 TSX files, the theme and a list of dependencies before each development server start and build. To install from a file, run `node scripts/registry.mjs` here, copy `public/r/jet-set-ui.json` into your target project and run `npx shadcn@latest add ./jet-set-ui.json` there.

### Load the theme

Put these imports at the top of your app’s global stylesheet. Adjust the last path to match the `ui` alias in `components.json`. Remove any default theme declarations that would override Jet Set UI colors, fonts or radii.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./components/ui/jet-set.css";
```

### Use a component

```tsx
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function TrackActions() {
  const [queued, setQueued] = useState(false)

  return (
    <div className="flex items-center gap-4">
      <Button type="button" onClick={() => setQueued(!queued)}>
        {queued ? "Remove from queue" : "Queue track"}
      </Button>
      <Badge variant="boost">114 BPM</Badge>
    </div>
  )
}
```

For notifications, mount one `<Toaster />` from `@/components/ui/sonner` at the app root. To reuse the Avatar, Card or Aspect Ratio examples, copy [beat.png](public/beat.png) and [gum.png](public/gum.png) into your app’s public directory or supply your own images. See the [installation notes in French](docs/installation.md) for additional setup details.

## Development

The [catalog](src/catalog.ts) connects each [component](src/components/ui) to a [working example](src/examples), its search terms and usage notes. The [gallery layout](src/gallery.css) is separate from the installable theme.

```sh
npm run check
npm run build
npm test
npm run screenshots
```

Build first so both Playwright commands can serve the compiled gallery from `dist/`. The [test suite](tests/gallery.spec.ts) uses port 4186 and covers the catalog, variant generation, registry, keyboard interactions, themes, blocks and audio. It also runs automated axe checks in both themes.

The [screenshot script](scripts/screenshots.mjs) starts a local preview, checks the gallery against the source files and writes the PNGs in [docs/screenshots](docs/screenshots). It opens menus, dialogs, tooltips and other interactive examples before capture. Run it again after changing a component or theme.

Both commands use Chrome by default. To use Playwright’s Chromium build, run `npx playwright install chromium` and set the environment variable `PW_CHANNEL` to `chromium`.

## Credits

Jet Set UI is an unofficial fan project. The game characters and trademarks belong to SEGA. Visual references include [SEGA’s Jet Set Radio page](https://dc.sega.jp/game_jsr.html), the [Dreamcast manual](https://www.oldiesrising.com/noticespdfV2/Sega%20Dreamcast/Jet%20Set%20Radio.pdf), [GameSpot’s interview with the Jet Set Radio Future team](https://www.gamespot.com/articles/jet-set-radio-future-qanda/1100-2778750/) and the [BFI retrospective](https://www.bfi.org.uk/jet-set-radio-grinding-cutting-edge-cool-25-years).

The gallery uses three illustrations generated with ImageGen. The [artwork notes and prompts](docs/illustrations.md) are in French. The three music loops are original demo compositions synthesized in JavaScript.

The components adapt the [shadcn/ui New York registry](https://ui.shadcn.com/docs/registry/registry-item-json) under its [MIT license](docs/SHADCN-LICENSE.md). Icons come from [Lucide](https://lucide.dev/) and local fonts from [Fontsource](https://fontsource.org/).
