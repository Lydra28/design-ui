# Variants

Sources: jakubkrehel/skills, `variant` skill (MIT license, © 2026 Jakub Krehel, text in `../licenses/jakubkrehel-skills-LICENSE.txt`, notice in `NOTICE.md`); nateherkai/scroll-craft (MIT license, © 2026 Nate Herk, text in `../licenses/scroll-craft-LICENSE.txt`), path `scroll-craft/` = `nateherkai/scroll-craft/plugins/nateherk-design/skills/scroll-craft/`. Rules rephrased.

Read as soon as more than one proposal is shown. Two cases: the first pass of a client project (directions), then any later pass or request for variants (a single axis).

## First pass of a client project: different directions

- **2 to 3 truly different directions, never color variants**: the client picks a stance, not a hue.
- **Each direction answers the brief through its own stance, named in one line**: the name states the choice, it is used for the verdict.
- **Say what sets each direction apart from the others**: two directions that can't be contrasted are a single direction.
- **Build on the validated sitemap and copy, no invented text**: a direction is judged on the real content.
- **Existing project: start from the critique or audit**: keep what works, rework what blocks, from a refresh to a clear redesign.
- **New project: start from the brief**: nothing else grounds the stance.
- **No direction resembles the counter-examples given in the brief**: the client has already said what they reject.
- **Check each direction on screen at 1440 and 375 px before showing it**: a render never opened is not showable.
- **Scroll-driven page: a different page grammar per direction, and two directions that differ on at least 4 of the 6 fingerprint dimensions** ([immersive-scroll.md](immersive-scroll.md)); changing only the palette, the material or the images re-dresses the same page. (source: scroll-craft/references/uniqueness.md § 1, § 2 and § 4)

## Later pass or request for variants: a single axis

### Choose the axis

- **A variant is another answer to the same brief, not another hue**: changing the accent or three words does not make a variant. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **A single main axis out of five: structure, density, emphasis, typography, voice**: each variant takes a different position on it. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Structure**: grouping, order, number of columns, what collapses. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Density**: spacing scale, amount visible at once. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Emphasis**: where the solid color goes, what moves to the background. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Typography**: scale step, weight contrast, line length. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Voice**: labels, tone, amount of text. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Secondary choices follow from the axis, they don't vary on their own**: a dense variant that takes smaller type stays consistent, it is not a second axis. (source: jakubkrehel/skills/skills/variant/SKILL.md)

### Common baseline

- **The baseline is identical for all variants, never traded for an axis**: a direction that only works by breaking it is dropped, and that is said. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Baseline: accessible name and visible focus on every control, everything reachable by keyboard**: the variant must be able to ship to production. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Baseline: reduced motion respected, nothing cut off or inaccessible at 320 px or 200% zoom**: same constraints as the final code. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Baseline: required text contrast, no meaning carried by color alone**: emphasis is not paid for in legibility. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Baseline: destructive action confirmed, undoable or set apart; every error says how to recover**: no variant removes a safeguard. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Baseline: semantic color keeps its meaning**: no "danger" hue on a harmless action. (source: jakubkrehel/skills/skills/variant/SKILL.md)

### Prepare

- **One piece per pass**: "the dashboard" is not a piece, its metric card is one; otherwise list the pieces and ask which. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Restate the brief in one sentence**: what the piece is, where it is shown, what it must do. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Read the ground before writing**: the product's styles, components, tokens, density and voice, the piece's background and neighbors. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **A dense pro tool caps the boldness of the strongest variant**: it must be shippable tomorrow. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **No project to read: neutral grays, one accent, fonts from the validated token plan, and say so**: a blank base is not invented silently. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Three variants by default, five only on request**: beyond that, the choice blurs. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Write the list before the code: a name and a position on the axis per variant**: it is done when no position is shared and each can be said in one sentence. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Name by direction (Sober, Editorial, Dense), never A, B, C or "option 1"**: the name says what is being chosen. (source: jakubkrehel/skills/skills/variant/SKILL.md)

### Build and show

- **Build in the real page, with its real neighbors and realistic data**: an isolated piece is hard to judge. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **No host page possible: a single standalone HTML file, same picker**: the comparison stays the same. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Pick the variant with a URL parameter (`?__variant=sober`)**: each variant becomes a link that can be sent. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Picker outside the design system: neutral dark background, system font, no project token**: a picker in the product's colors blends into what is being judged. (source: jakubkrehel/skills/skills/variant/picker.md)
- **Picker as a grouped list under the axis name, arrow keys to switch variants, `H` to hide it**: it stays readable and stays out of screenshots. (source: jakubkrehel/skills/skills/variant/picker.md)
- **One variant at a time, at full size, never as thumbnails**: thumbnails distort spacing, often what is being decided. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Real content: the product's copy, plausible names, real number of items**: fake text and three rows flatter every structure. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Open each variant in a browser: it renders, its interactions respond, the console is clean**: without a browser, say so and give the URL. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Return a table: variant, position on the axis, when it fits, what it costs**: the decision belongs to the user. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Say where the picker runs, the key that switches variants and the width judged**: the answer can change between 375 and 1440 px. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **No favorite in the table**: if asked, answer with the piece's frequency of use and the product's personality, never with taste. (source: jakubkrehel/skills/skills/variant/SKILL.md)

### After the choice

- **Build the chosen variant cleanly following the project's conventions, then delete the others, the picker and its imports**: nothing from the test bench remains. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **Search the diff for the variant names and `__variant`**: proof that the cleanup is complete. (source: jakubkrehel/skills/skills/variant/SKILL.md)
- **New round requested: keep the bench and redo the list around the preferred direction**: tighten instead of starting from zero. (source: jakubkrehel/skills/skills/variant/SKILL.md)
