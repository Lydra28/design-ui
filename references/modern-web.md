# Modern web (Chrome modern-web-guidance)

Source: `GoogleChrome/modern-web-guidance` (Apache 2.0, commit `9eb7c28`;
maintained by Chrome, Edge, Firefox and MDN); modified: reworded and
condensed in English. Licence in
`../licenses/modern-web-guidance-LICENSE.txt`.

Cited path: `mwg/` = `skills/modern-web-guidance/guides/`. Models often
know outdated ways of doing things: this corpus gives the current way, in
native HTML, CSS and JS, with no dependency.

## Look up the guide before coding a pattern

For any interface pattern (dialog, popover, tabs, carousel, form, dark
theme, scroll animation, page transition): search for and read the guide
**before** writing the solution.

```bash
npx -y modern-web-guidance@1.0.3 search "<2 to 5 words in English>"
npx -y modern-web-guidance@1.0.3 retrieve "<id>,<id>"
```

- **Short query, a single pattern, no framework name** (`light dismiss dialog`, `scroll entry reveal`, not `dialog` or `React modal dark mode`). (source: SKILL.md, Step 1)
- **Name the component behind the intent** ("confirm first" → `confirmation modal dialog`). (source: SKILL.md, Step 1)
- **Weak results: rephrase once, then move on**; do not force an unrelated guide. (source: SKILL.md, Step 1)
- **Also retrieve the discipline guide** (`css`, `motion`, `color`, `typography`, `accessibility`). (source: SKILL.md, Step 2)
- **"Baseline widely available" features without fallback; the others with the guide's fallback.** (source: SKILL.md, Browser Support)
- Version pinned at 1.0.3, bumped by hand after reading the release notes: an `@latest` package changes without warning. On Windows, `npx.cmd` if `npx` fails. Network needed on the first call.

## Guides useful for design

| Theme | Ids |
| --- | --- |
| Motion | `motion`, `animate-element-entry-exit`, `physics-based-easing`, `same-document-transitions`, `cross-document-transitions`, `scroll-entry-exit-effects`, `scrollytelling`, `parallax-scroll-effects`, `shrinking-header-on-scroll`, `scroll-progress-indicator` |
| Material and colour | `visual-effects`, `visually-texture-content`, `color`, `contrast-color`, `dark-mode`, `complex-shapes`, `shaped-cutouts`, `apply-webgl-shaders`, `custom-text-decorations` |
| Typography | `typography`, `improve-text-layout-and-legibility`, `equal-width-text-lines`, `visually-stable-font-fallbacks`, `fluid-scaling` |
| Components | `dialog`, `navbar`, `navigation-drawer`, `tabs`, `carousel`, `accordion`, `hovercard`, `position-aware-tooltips`, `dark-mode-toggle`, `branded-select-styling` |
| Experience | `content-first-noise-reduction`, `natural-interactions`, `form-factor-adaptation` |

## Rules kept

### Motion

- **`@starting-style` + `transition-behavior: allow-discrete` (declared separately, not in the shorthand) + `display` in the transition** to animate an appearance and a disappearance without script; `overlay` as well for a `<dialog>` or a `popover`. (source: mwg/ui-behaviors/animate-element-entry-exit.md)
- **Scroll animations in CSS (`animation-timeline: view()` or `scroll()`, `animation-range: entry`/`exit`)**, rather than a JS listener; under `@supports`, `animation-timeline` declared after the `animation` shorthand. (source: mwg/ui-behaviors/scroll-entry-exit-effects.md, mwg/ui-behaviors/motion.md)
- **View Transitions to move from one layout state to another**, and between two pages of a static site (`@view-transition { navigation: auto; }`). (source: mwg/ui-behaviors/motion.md, mwg/ui-behaviors/cross-document-transitions.md)
- **Spring and bounce in CSS with `linear()`**, only if the direction embraces them and never on an everyday state change; on `transform` only, never on `opacity` (flicker). (source: mwg/ui-behaviors/physics-based-easing.md)
- **Separate `translate`, `scale`, `rotate`** rather than `left`/`top`. (source: mwg/ui-behaviors/motion.md)
- **No motion by default, added under `@media (prefers-reduced-motion: no-preference)`** when the reduced version has no animation; under `reduce` only to change a parameter. (source: mwg/ui-behaviors/motion.md)
- **Animation turned off = final state displayed** (never an element left at `opacity: 0`, focus always visible); a script waiting for `animationend` must not stay stuck. (source: mwg/ui-behaviors/motion.md)
- **`clip-path` and `mask-image` also clip the focus outline**: on a focusable element, draw the focus inside or on a parent. (source: mwg/ui-behaviors/motion.md)

### Typography

- **Sizes in `rem`, unitless `line-height`, fluid titles with `clamp(min, rem + vw, max)`, never `vw` alone.** (source: mwg/visual-design/typography.md)
- **`text-wrap: balance` on short titles, `text-wrap: pretty` on paragraphs**, never on `*`; no `balance` on a block with a visible background (empty on the right). (source: mwg/visual-design/typography.md, mwg/visual-design/improve-text-layout-and-legibility.md)
- **No fixed height on an element that contains text** (button, tab, card): `min-block-size` if needed, otherwise the text overflows on zoom. (source: mwg/visual-design/typography.md)
- **Text zoom at 200% and a width of 320 px without horizontal scrolling** (WCAG 1.4.10). (source: mwg/visual-design/typography.md)
- **Measure capped in `ch` (value: [polish.md](polish.md)), no justified text** (otherwise `hyphens: auto` with `lang` declared). (source: mwg/visual-design/typography.md)
- **Fluid size of a component based on its container**: `cqi` units in `clamp()`. (source: mwg/css/fluid-scaling.md)

### Colour

- **3:1 contrast also for field borders, checkmarks, switch thumbs and focus.** (source: mwg/visual-design/color.md)
- **Generated shades: `color-mix(in oklab, …, white|black)`**, not just lightness in `oklch` (unpredictable out-of-gamut results); an existing token first. (source: mwg/visual-design/color.md)
- **`color-scheme` with `prefers-color-scheme`** so that fields and scrollbars follow the theme. (source: mwg/visual-design/color.md)
- **Forced colours mode: no border, separation or state carried only by `box-shadow`, `background-image` or `border-image`** (they disappear). (source: mwg/visual-design/color.md)

### Page

- **No modal, interstitial or full-screen promo on load**; non-blocking legal banner under 15% of the screen. (source: mwg/user-experience/content-first-noise-reduction.md)
- **Interruption proportionate to the stakes**: blocking dialog only to delete, pay, or modify personal data. (source: mwg/user-experience/content-first-noise-reduction.md)
- **Nothing moves while reading**: space reserved for images (`width`, `height`), nothing inserted above the visible screen. (source: mwg/user-experience/content-first-noise-reduction.md)
- **Secondary content in a `popover`, side drawer or `<details>`.** (source: mwg/user-experience/content-first-noise-reduction.md)
