# Polish

Sources: Impeccable (`pbakaus/impeccable`, Apache 2.0, modified: rephrased and reorganized) and `jakubkrehel/skills` (MIT); texts in `../licenses/`.

Cited paths: `impeccable/` = `pbakaus/impeccable/.claude/skills/impeccable/reference/`; `jakubkrehel/` = `jakubkrehel/skills/skills/`.
Everything applies in plain CSS. In an existing project, its tokens, notation and conventions come before these values.

## Typography

- **Few roles**: one family, 3 to 4 sizes (below the first screen, 3 for a content page, 4 for a dense dashboard according to Gemini; hero heading and logo not counted), 2 to 3 weights are enough (more if weight is the named stance of the direction); beyond that, the hierarchy dilutes. (source: impeccable/distill.md)
- **One scale step per role**: heading, body, label, metadata and data are told apart at a glance; two sizes too close do not carry two roles. (source: impeccable/typeset.md)
- **Size, weight, space and tone together**: size alone does not make hierarchy. (source: impeccable/typeset.md)
- **Same role, same style**: a repeated role stays identical from one screen and one state to another. (source: impeccable/typeset.md)
- **Body at 16 px (1rem) minimum**: below that, reading suffers, unless a dense role justifies it. (source: impeccable/typeset.md)
- **Display heading capped at 6rem**: beyond that, it crushes the page without gaining strength. (source: impeccable/craft-floor.md)
- **Line of 45 to 75 characters** (`max-width` in `ch`); Impeccable's floor aims for 65 to 75 for body text. (source: impeccable/typeset.md, impeccable/craft-floor.md)
- **Line height inverse to the measure**: wider line, larger line height; tune it to the font, the width and the language, never a universal ratio. (source: impeccable/typeset.md)
- **Light text on a dark background compensated**: slightly more line height, slightly more letter spacing, one more weight if the font calls for it. (source: impeccable/typeset.md)
- **Letter spacing never below -0.04em**: tighter, the letters touch. (source: impeccable/craft-floor.md)
- **`text-wrap: balance` on headings and short centred blocks, `pretty` on body text**: no effect if the browser ignores it. (source: impeccable/typeset.md)
- **Manual line breaks only between word groups**: checked at every width, otherwise it falls mid-line on mobile. (source: impeccable/typeset.md)
- **Paragraphs: spacing or first-line indent, not both**: both mark the same boundary twice. (source: impeccable/typeset.md)
- **Tabular figures for data** (`font-variant-numeric`): number columns line up. (source: impeccable/typeset.md)
- **Only the weights used are loaded**: with a fallback of close metrics, no invisible text and no jump on load. (source: impeccable/typeset.md)
- **User zoom and font size respected**: sizes in `rem`, nothing breaks on zoom. (source: impeccable/typeset.md)
- **No system font as display heading** (Arial Black, Impact, platform sans-serif): pick a font that fits the subject's character. (source: impeccable/craft-floor.md)

## Colour

- **OKLCH for a new palette**: lightness and chroma adjust predictably; a hex project stays in hex; the direction always gives the hex of each colour. Gamut and contrasts computed by `tools/palette.mjs` (culori), never estimated by eye. (source: jakubkrehel/better-colors/SKILL.md, impeccable/colorize.md)
- **Notation**: `oklch(L C H / alpha)`, L from 0 to 1, chroma from 0 to about 0.4, hue from 0 to 360. (source: jakubkrehel/better-colors/color-formats.md)
- **A system is made of ramps**: one neutral (80 to 90 % of the interface), one accent, and 0 to 4 statuses only if they are displayed. (source: jakubkrehel/better-colors/palette-structure.md)
- **Each step has a role** (Tailwind): background 50, component 100, hover and subtle border 200, border 300, solid fill 600, solid-fill hover and weak text 700, strong text 900. (source: jakubkrehel/better-colors/palette-structure.md)
- **Solid fill on 600, not 500**: white on most 500s misses 4.5:1; some 600s (green, amber) too, so measure. (source: jakubkrehel/better-colors/palette-structure.md)
- **Primitives named by hue, semantics by role**: components use only semantics, a theme only changes the aliases. (source: jakubkrehel/better-colors/SKILL.md)
- **A token only in its role**: a border used as text breaks at the next theme change. (source: jakubkrehel/better-colors/color-usage.md)
- **Constant hue across the whole ramp**: a drifting hue reads as two colours mixed. (source: jakubkrehel/better-colors/palette-generation.md)
- **Chroma peaking in the middle, near neutral at the ends**: a 50 too vivid glows, a 950 too vivid stands out. (source: jakubkrehel/better-colors/palette-generation.md, impeccable/colorize.md)
- **Finer steps on the light side**: about 0.04 to 0.05 of L between 50 and 200, 0.07 to 0.10 in the middle of the ramp. (source: jakubkrehel/better-colors/palette-generation.md)
- **Two neighbouring steps less than 0.03 of L apart**: one too many, remove it. (source: jakubkrehel/better-colors/palette-generation.md)
- **In a generated ramp, neither pure black nor pure white at the ends**: the ramp loses its identity there, where the page background lives. A black and white wanted by the brief keeps #000 and #fff. (source: jakubkrehel/better-colors/palette-generation.md)
- **Several hues: same L at the same step, chroma in proportion to each hue's maximum**: otherwise yellow looks weak next to red. (source: jakubkrehel/better-colors/palette-generation.md)
- **Neutrals**: pure grey is valid; tinted towards the accent, chroma from 0.005 to 0.02; same temperature across the ramp. (source: jakubkrehel/better-colors/palette-structure.md)
- **Reserved accent**: a single filled action per view, colour on the button background and not on the label; never spent on decoration. (source: jakubkrehel/better-colors/SKILL.md, impeccable/colorize.md)
- **One or two brand colours plus neutrals**: not five to seven. (source: impeccable/distill.md)
- **The strong colour holds a zone or a role**: not small scattered touches. (source: impeccable/colorize.md)
- **One colour, one meaning**: two hues less than 15° apart in OKLCH are the same colour to the eye. (source: jakubkrehel/better-colors/color-usage.md, jakubkrehel/better-colors/SKILL.md)
- **Statuses at least 15° from the accent**: otherwise, treat the destructive action differently (outline and icon). (source: jakubkrehel/better-colors/palette-structure.md)
- **Colours too close merged**: two values less than 0.02 apart in OKLab ΔE are one colour that drifted; keep the most used one, do not average. (source: jakubkrehel/better-colors/palette-structure.md)
- **Never colour alone to carry a meaning**: add an icon, label, shape or position. (source: jakubkrehel/better-colors/SKILL.md, impeccable/colorize.md)
- **Secondary text on a coloured background**: a shade of the background's hue, never a washed-out grey. (source: impeccable/colorize.md, impeccable/craft-floor.md)
- **WCAG AA contrast**: text 4.5:1; large text (24 px, or 18.67 px bold) 3:1; components, icons and focus 3:1. (source: jakubkrehel/better-colors/contrast.md, impeccable/colorize.md)
- **Measure against the background actually rendered**: the card's, not the page's; in both themes and all states. (source: jakubkrehel/better-colors/contrast.md)
- **Fix a contrast through lightness**: move L at fixed hue, otherwise the fix changes the palette. (source: jakubkrehel/better-colors/contrast.md)
- **Avoid mid-lightness backgrounds under text**: around L 0.75, even black tops out near Lc 60; it is the background that must change. (source: jakubkrehel/better-colors/contrast.md)
- **Solid rather than translucent colours under text**: alpha makes contrast depend on whatever passes behind. (source: impeccable/colorize.md, jakubkrehel/better-colors/contrast.md)
- **Dark mode composed, not inverted**: lower the accent's chroma by one or two notches, spread the dark end, re-measure every pair. (source: jakubkrehel/better-colors/palette-generation.md, impeccable/colorize.md)
- **A single switching mechanism**: `prefers-color-scheme`, a `.dark` class or `light-dark()`, never two mixed. (source: jakubkrehel/better-colors/palette-generation.md)
- **Increased contrast per appearance**: one `prefers-contrast: more` block per theme, gap to the background at least 0.15 of L larger. (source: jakubkrehel/better-colors/color-usage.md)
- **Gradients `in oklab` by default**: `in oklch` when two opposite hues turn grey in the middle; text off the gradient if possible. (source: jakubkrehel/better-colors/color-usage.md)
- **Colour outside sRGB**: sRGB value declared first, vivid version under `@media (color-gamut: p3)`. (source: jakubkrehel/better-colors/color-formats.md)

## Spacing and rhythm

- **Group by proximity before adding a box**: space is often enough, without a card. (source: impeccable/layout.md, impeccable/distill.md)
- **Tight gaps within a group, generous between groups**: the same gap everywhere gives everything the same weight. (source: impeccable/layout.md, impeccable/polish.md)
- **More space above a heading than below**: the heading belongs to what follows it. (source: impeccable/craft-floor.md)
- **Documented spacing scale, base 4**: it gives the intermediate steps a base 8 alone lacks; no isolated value. (source: impeccable/layout.md)
- **`gap` for rhythm between siblings**: more direct than margins on the children. (source: impeccable/layout.md)
- **Grid and optical alignment**: align to the project's grid, then correct by eye what looks off. (source: impeccable/polish.md)
- **One alignment per block**: left or centred, and stick to it. (source: impeccable/distill.md)
- **No card inside a card**: flatten the nesting. (source: impeccable/distill.md)
- **Structural responsive**: reorder, collapse, wrap according to what stays important; DOM order follows visual order. (source: impeccable/layout.md)
- **Usable touch targets** even when the visible mark is small: header links and brand at 48 px high (`padding-block`), 24 px = WCAG 2.2 minimum only. (source: impeccable/layout.md; web.dev)

## Shapes

- **Outer radius = inner radius + padding + border**: two equal nested radii look wrong (e.g. 12 px inside, 8 px padding, 20 px outside). (source: jakubkrehel/better-ui/surfaces.md)
- **Beyond 24 px of padding or if the padding is asymmetric**: separate surfaces, each keeps its own radius. (source: jakubkrehel/better-ui/SKILL.md)
- **Image outline**: `outline: 1px solid`, `outline-offset: -1px`, `oklch(0 0 0 / 0.1)` in light and `oklch(1 0 0 / 0.1)` in dark; never a palette grey nor the accent; not on logos or cut-out illustrations. (source: jakubkrehel/better-ui/SKILL.md, jakubkrehel/better-ui/surfaces.md)
- **`outline` rather than `border` on an image**: does not change its size and follows the radius. (source: jakubkrehel/better-ui/surfaces.md)
- **Shadows for elevation, borders for structure**: borders kept on dividers, cells, selection and fields. (source: jakubkrehel/better-ui/SKILL.md)
- **Three-layer shadow (light)**: `0 0 0 1px oklch(0 0 0 / 0.06)`, `0 1px 2px -1px oklch(0 0 0 / 0.06)`, `0 2px 4px 0 oklch(0 0 0 / 0.04)`; in dark, a single ring `0 0 0 1px oklch(1 0 0 / 0.08)`. (source: jakubkrehel/better-ui/surfaces.md)
- **`border: 1px solid transparent` under a ring shadow**: forced-colours mode removes shadows and draws this border. (source: jakubkrehel/better-ui/SKILL.md)
- **Shadow = offset and soft blur**: a coloured halo without offset is decoration; depth only if it clarifies a state or a hierarchy. (source: impeccable/craft-floor.md, impeccable/layout.md)
- **Button with icon: 2 px less padding on the icon side**, then judge by eye. (source: jakubkrehel/better-ui/surfaces.md)
- **Icons**: a single family, `currentColor`, size from 1em to 1.25em of the neighbouring text, stroke of 1.5 px (text 400), 2 px (500 to 600), 2.5 px (700). (source: jakubkrehel/better-ui/icons.md)

## Hierarchy

- **Squint test**: blurred, you still spot the main thing, then the secondary, then the large groups. (source: impeccable/layout.md)
- **One main action, few secondary ones**, the rest set back or hidden. (source: impeccable/distill.md)
- **One decisive move, the rest calmer**: if everything gets louder, the section flattens. (source: impeccable/bolder.md)
- **Skeleton test**: without the text, the structure still says what the section is and why it matters. (source: impeccable/bolder.md)
- **Density by use**: frequency of use and complexity of the decision set the amount of information per zone. (source: impeccable/layout.md)
- **Simplify without levelling everything**: some elements must stand out. (source: impeccable/distill.md)
