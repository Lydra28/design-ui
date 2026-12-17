# DESIGN.md

Source: `google-labs-code/design.md` (Apache 2.0, commit `db977b3`, read on
2026-12-07), spec `docs/spec.md` and `README.md`; modified: rephrased and
condensed. License in `../licenses/design-md-LICENSE.txt`.

Google's open format to describe a design system to an agent: tokens in
YAML (normative values) and prose (the why). The same file is reread from
one session to the next and from one agent to another. Format still in
`alpha`: it may change.

## When design-ui uses it

- **Existing project with a `DESIGN.md`**: read it before the direction; its tokens and its "do / don't" override default tastes, like code tokens. (source: spec.md, Consumer Behavior; MengTo/Skills ui/no-ai-design-slop/SKILL.md)
- **Direction validated by the user**: write it as `DESIGN.md` at the root of the render, together with the CSS variables; it is the memory of the art direction for the next pass and for another agent. (source: spec.md, Overview)
- **Project with its own token format**: that format stays the reference; `DESIGN.md` in addition, never instead.

## Structure

- **Tokens at the top of the file (front matter `---`) or in ```` ```yaml ```` blocks in each section**; the blocks are merged into a single tree. (source: spec.md, Design Tokens)
- **Top-level keys**: `version` (`alpha`), `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, `motion` (ignored by CLI 0.4.0, see pitfalls.md), `components`, `omitted`. (source: spec.md, Schema)
- **Sections as `##`, in this order, unused ones omitted**: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. (source: spec.md, Section Order)
- **Deliberately missing section**: declare it in `omitted` with its reason, the linter stays quiet. (source: spec.md, Omitted)

## Tokens

- **Colors**: at least `primary`; usual names `primary`, `secondary`, `tertiary`, `neutral`, `surface`, `on-surface`, `error`; hex `#RRGGBB` by default, `oklch()` accepted (converted to sRGB for contrasts). (source: spec.md, Colors)
- **Light and dark**: brand roles at the top level, surfaces and text in `light` and `dark` groups. (source: spec.md, Colors)
- **Typography**: `fontFamily`, `fontSize` (px, em, rem), numeric `fontWeight`, `lineHeight` preferably unitless, `letterSpacing`; `sm`, `md`, `lg`, `xl` groups for per-screen sizes. (source: spec.md, Typography)
- **Radii and spacing**: named scales (`xs` to `xl`, `full`); spacing also accepts a number (columns). (source: spec.md, Shapes, Layout)
- **Motion named by use, not by speed**: `state-change`, `surface-enter`, `surface-exit`, with `duration`, `delay`, `timingFunction`; an entrance decelerates, an exit accelerates. (source: spec.md, Motion)
- **Components**: properties `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`; values by reference `{colors.primary}`; variants as sibling keys (`button-primary-hover`). (source: spec.md, Components)
- **References to files**: `` `@components/button.html#button-primary` `` as code in the prose, always relative to the `DESIGN.md` folder. (source: spec.md, External References)

## Prose

- **Overview**: personality, audience, intended emotion; used when no token settles it. (source: spec.md, Overview)
- **Colors named with their role** ("deep ink for headings, earth red reserved for the main action"). (source: spec.md, Colors)
- **Voice & Content Strategy**: tone in 2 or 3 adjectives, case (sentence case), canonical vocabulary, button labels with the outcome verb, empty states and errors, date and unit formats. (source: spec.md, Voice & Content Strategy)
- **Do's and Don'ts**: record the named stance and the project-specific anti-slop signs there. (source: spec.md, Do's and Don'ts)

## Check

Tool installed in `tools/` (exact version 0.4.0):

```bash
npm --prefix tools exec -- designmd lint <folder>/DESIGN.md
npm --prefix tools exec -- designmd diff <before>.md <after>.md
npm --prefix tools exec -- designmd export --format dtcg <folder>/DESIGN.md
```

- **`lint` before showing**: zero `error` (`broken-ref`); address `contrast-ratio`, `missing-primary`, `missing-typography`, `orphaned-tokens`, `section-order`. (source: README.md, Linting Rules)
- **`diff` between two passes**: exit code 1 = regression (more errors or warnings). (source: README.md, diff)
- **`export`**: `dtcg` (W3C tokens, bridge to Figma), `css-tailwind` (`@theme` block); export does not block on warnings, run `lint` first. (source: README.md, export)
- Known limit: `npm audit` reports a `zod` vulnerability (memory consumption on huge collections); harmless on your own files, to revisit at the next package version. (source: `npm audit` on 0.4.0)
