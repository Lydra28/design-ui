# Anti-slop checklist

Sources: author's anti-slop checklist, Impeccable (Apache 2.0), refero_skill (MIT), anthropics/skills frontend-design (Apache 2.0), google-gemini/demolab gemini-frontend-design (Apache 2.0), MengTo/Skills no-ai-design-slop and audit-ai-design-slop (MIT); modified: rephrased and reorganized. Licenses in `../licenses/`.

Path shorthands: `gemini/` = `google-gemini/demolab/skills/gemini-frontend-design/SKILL.md` (commit `6a5e364`); `mengto/` = `MengTo/Skills/agent-skills/ui/` (commit `ce62413`).

Run on every render before showing it. One sign present = rework. If the brief explicitly asks for one of these traits, the brief wins; only the eyebrow stays forbidden in every case.

## Rejected signs

(source: author's anti-slop checklist)

- **Purple gradients (or default "tech" blue-violet)**: a flat no.
- **Rounded cards everywhere, same radius and same shadow on everything**: the page becomes a kit, no longer a composition.
- **Ultra-standard layout: centered hero, three benefit cards, testimonials, call to action, footer, in that order**: the stock order prepares no specific action.
- **Uppercase headings aligned left, the same everywhere**: a repeated tic replaces hierarchy.
- **Zero personality: you could change the brand name and nothing else**: the render belongs to no one.

## What gives personality

(source: author's anti-slop checklist)

- **One named stance, held throughout (a material, a grid, a typeface, a motif, a motion)**: that is what makes the page recognizable.
- **A typeface chosen for the brand, not the default font**: the site's voice goes through the letterforms first.
- **A palette drawn from the brand or the subject, with an accent color reserved for the main action**: the accent guides, it does not decorate.
- **Sections that serve the visitor's expected action, in an order that prepares it, not the stock order**: structure follows from the goal.
- **Concrete copy from the trade, never interchangeable slogans**: copy looks as "AI" as the visuals do.

## Benchmark

A vibe-coded site can still avoid the signs above: no purple, no generic cards, one art direction held end to end. Use such a site as a benchmark of consistency and personality, not as a style to imitate: each base takes its own stance, never another site's pixels by default.

## Color and surfaces

- **No indigo or violet (e.g. #6366f1, #8b5cf6, #7c3aed) unless the brand asks for it**: the most frequent fingerprint of AI renders. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **No cream background (around #F4F1EA) + high-contrast serif + terracotta accent (around #D97757) by reflex**: the new "calm editorial" default, to be justified by the subject and a reference. (source: anthropics-skills/skills/frontend-design/SKILL.md; refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **No near-black background with a single acid green or vermilion accent by default**: another typical cluster of generated renders. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Light or dark chosen from the usage scene, not by category; with no indication, light**: dark by default is an AI fingerprint. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md; refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **No tinted black (#0B0B0B, #111) used instead of black out of habit**: a template detail that comes back whatever the subject. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **No gradient text**: emphasis goes through weight or size. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No glass or blur as decoration**: only as a precise, intended effect. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **A shadow has an offset and a soft blur; no colored halo without offset, no hard offset shadow outside a neo-brutalist world**: otherwise it is a costume, not depth. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Not the same soft gray shadow under every block, nor gradient washes to decorate**: signature of the SaaS card kit. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Colored stripe on the left or right edge only if it says something (status, priority, selection), and no more than 1 px as decoration**: if its color cannot be named in one word, remove it. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md; impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Never gray text on a colored background**: use a shade of the background color, otherwise the text looks washed out. (source: impeccable/.claude/skills/impeccable/reference/quieter.md)

## Structure

- **Cards only when the block carries an interaction; never nested cards**: the card is the lazy default container. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md; impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No rows of identical icon + title + text cards as page structure**: a template, not a decision. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No "big number, small caption, stats, accent" block by default**: the most banal hero treatment, use it only if it really is the best. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md; anthropics-skills/skills/frontend-design/SKILL.md)
- **No eyebrow (small label) above a heading**: forbidden without exception, the heading carries its meaning alone. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Numbers 01 / 02 / 03 only if the content really is a sequence (steps, timeline)**: structure is information, not decoration. (source: anthropics-skills/skills/frontend-design/SKILL.md; impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No hero, feature grid, pricing, FAQ, call to action sequence without a reason drawn from the references**: stock order, never chosen. (source: refero_skill/skills/refero-design/SKILL.md)
- **No hero with text on the left + image on the right by reflex, nor symmetry everywhere**: without tension, the page is forgotten. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **No "newspaper" layout (thin rules, zero radius, tight columns) by default**: another typical cluster of generated renders. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **No modal for a task that needs neither to interrupt nor to protect attention**: gratuitous interruption. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No mini charts, progress rings or rounded rectangles in place of content**: shapes that mimic information. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Keep the role of images: supplied photo or a slot at the right ratio with a caption; never a fake photo in CSS nor a hero reduced to text** (except content or work pages, without a hero: [direction.md](direction.md)): the image often carries the style. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)

## Typography and text

- **Not a single word of the heading switched to italic, serif or color to "look tasteful"**: a tic of generated renders; only if a strong reference and the role of the text justify it. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md; anthropics-skills/skills/frontend-design/SKILL.md)
- **No uppercase for labels; if uppercase remains, letterspace it**: a very frequent typographic default. (source: anthropics-skills/skills/frontend-design/SKILL.md; refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **No template "chrome": metadata joined by middle dots, "WORD — fragment" labels, arrow added to links and buttons**: these details appear whatever the subject. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **No monospace as a "technical" costume; only for code, data or measurements**: otherwise it is a disguise. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md; anthropics-skills/skills/frontend-design/SKILL.md)
- **No system font (Arial, Impact, the platform sans) as the heading voice**: the closest installed font is a failure, not a fallback. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **No emoji or Unicode glyphs in place of icons; SVG icons with a single stroke style and a single weight**: emoji immediately signal a sloppy render. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md; impeccable/.claude/skills/impeccable/reference/craft-floor.md)

## Method

- **Do not average the references**: dark background turned cream, bright accent turned clay, geometric sans turned polished serif = research destroyed. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Do not change a token's role (action accent as background, code color as decoration)**: the role is part of the token. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Not the same fade-slide entrance on every section nor a hover on every card; a single orchestrated moment of motion**: scattered effects look "generated". (source: anthropics-skills/skills/frontend-design/SKILL.md; impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Style the browser surfaces (selection, cursor, scrollbars, focus, underline, table figures)**: the cheapest signal of a page that was built, not assembled. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)

## Refero's 6 tests

- **Card test**: remove a block's border, shadow, background and radius; it passes if use or understanding suffers; it fails if nothing is lost, then it is not a card, remove it. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Image test**: hide the hero image; it passes if the first screen no longer holds without it; it fails if all is fine without it, then make it dominant or remove it. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Brand test**: hide the navigation; it passes if the brand stays visible; it fails if it disappears, then bigger logo, brand color in the hero, distinctive typography. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Copy test**: delete 30 % of the text; it passes if the page loses something; it fails if it improves, then keep cutting. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Identity test**: look at the first screen alone; it passes if it belongs only to this brand; it fails if it would suit another company, then add the detail that fits only this one. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Editorial test**: replace the logo with a café, a boutique hotel or a literary magazine; it passes if the hero becomes absurd; it fails if it stays plausible, then make the visual language specific to the product. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)

## Other checks before showing

- **Specificity test: could an unrelated product take the page as is?**: if yes, composition and visual language are generic. (source: impeccable/.claude/skills/impeccable/reference/critique.md)
- **Screenshot test: placed next to real products, the screenshot holds up**: otherwise it betrays the template. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Every choice has its own project-specific "why"**: "because everyone does it" is not a reason. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **At least one memorable detail (visual, interaction, layout or copy)**: what the visitor will remember. (source: refero_skill/skills/refero-design/SKILL.md)
- **Boldness in one place only, the rest calm and disciplined**: the single striking element stands out all the more. (source: anthropics-skills/skills/frontend-design/SKILL.md)

## Remove a decorative element before showing

- **Before showing, remove one accessory (Chanel's advice)**: last gesture before showing, one ornament fewer. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Cut any decoration that does not serve the brief**: only what serves the goal stays. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Candidates for removal: gradients, shadows, patterns, textures, halos, multiple shadows without a function**: these are the most common sources of noise. (source: impeccable/.claude/skills/impeccable/reference/quieter.md)
- **Removing is not flattening: keep hierarchy, some color and a point of view**: calm without intent falls back into the generic (gray on white, a single weight, identical cards). (source: impeccable/.claude/skills/impeccable/reference/quieter.md)

## The principle (MengTo)

- **Slop is not a color, a font or an effect: it is a choice made by reflex and not for the product**: a purple gradient can be right for one brand and lazy for another. (source: mengto/no-ai-design-slop/SKILL.md)
- **A choice is suspect when several of these are true**: it would fit as is on an unrelated product; it repeats a known generated pattern; it contradicts the local system or the neighboring sections; it carries no information, state, action, hierarchy or brand meaning; it competes with the content or makes use harder. (source: mengto/no-ai-design-slop/SKILL.md)
- **Judge the visible result, never guess whether an AI made it.** (source: mengto/no-ai-design-slop/SKILL.md)
- **Do not neutralize a distinctive choice in the name of cleanliness**: keep density, edge, humor, asymmetry and expressive motion when they serve. (source: mengto/no-ai-design-slop/SKILL.md)

## Added signs (Gemini, MengTo)

### First screen and structure

- **No strip of 3 or 4 figures, specs or metadata at the bottom of the hero, nor a horizontal rule to set it on**: template filler. (source: gemini/ § 2 and § 4)
- **No decorative pill or badge, whatever its shape (capsule or bordered square), above a heading, on an image or in a card**: bordered shapes are reserved for controls and real statuses. (source: gemini/ § 4)
- **No fake telemetry: pulsing "LIVE" dot, "SCROLL" hint, rotated text on the screen edge, blinking cursor on a non-editable heading**: a status stays still if it does not reflect changing data. (source: gemini/ § 4; mengto/no-ai-design-slop/ARTICLE.md § 7 and 8)
- **No stock sequence of hero, logo wall, figures, bento, testimonials, FAQ, call to action whatever the journey**; a section that only exists to "look complete" is removed. (source: mengto/no-ai-design-slop/ARTICLE.md § 9)
- **No bento because it is trendy**: only if the contents have truly different importance. (source: mengto/no-ai-design-slop/ARTICLE.md § 3)
- **No sentence blown up to fill the whole first screen, nor emptiness as a show**: space serves hierarchy. (source: mengto/no-ai-design-slop/ARTICLE.md § 2)
- **After the first screen, keep the same ambition down to the footer**: no drop into rows of three generic cards. (source: gemini/ § 2)

### Actions and controls

- **A single primary button per content section; no underlined link or ghost button added by reflex next to it**: a second action only if the journey really has two (accepted pairs: [page-plans-by-industry.md](page-plans-by-industry.md)). (source: gemini/ § 4)
- **Choosing a mode, a size, a filter: a selection control (segmented, tabs, radios, toggle, `<select>`), never a group of separate bordered buttons.** (source: gemini/ § 4)
- **Group with space, a 1 px rule or a surface tint, not with cards inside cards.** (source: gemini/ § 4)
- **Clear active navigation state, in the page's language**: not an uneven border or an arbitrary outline. (source: mengto/no-ai-design-slop/ARTICLE.md § 2 and 7)
- **A destructive action does not look like a routine action; a disabled button does not look active.** (source: mengto/no-ai-design-slop/ARTICLE.md § 7)

### Color, light, shapes

- **No saturated radial halo floating behind a section without a physical or narrative source.** (source: mengto/no-ai-design-slop/ARTICLE.md § 5)
- **No cyan accent on a dark background as a "futuristic" costume, nor a dark mode reduced to black + neon**: dark is a complete tonal system. (source: mengto/no-ai-design-slop/ARTICLE.md § 5)
- **No decorative grid or stripes on a surface** except for a canvas, map, measurement or technical task. (source: mengto/no-ai-design-slop/ARTICLE.md § 5)
- **Surface grays tuned to the temperature of the accent**; light borders adapted to each surface, not a uniform white. (source: mengto/no-ai-design-slop/ARTICLE.md § 5)
- **Glow reserved for one precise state, never on every hover, active and highlight.** (source: mengto/no-ai-design-slop/ARTICLE.md § 5)
- **A thin border and a wide diffuse shadow do not define the same edge**; no stack of border + inner ring + highlight + shadow on a single surface. (source: mengto/no-ai-design-slop/ARTICLE.md § 3)
- **Radii from one family**: no drift from one component to another, no extreme radius on a small card, no pill for content that is neither status, filter nor action. (source: mengto/no-ai-design-slop/ARTICLE.md § 3)
- **The pricing card follows the shape of the rest of the page**; the highlighted plan differs by its content, not by a glow. (source: mengto/no-ai-design-slop/ARTICLE.md § 3 and 9)

### Images and icons

- **No abstract illustration or hand-coded SVG decoration for lack of a visual idea** (landscapes, mascots, assembled shapes): they look like an unfinished mockup. (source: mengto/no-ai-design-slop/ARTICLE.md § 6)
- **No fake screen: dashboard, code window, browser or phone frame that does not show the real product.** (source: mengto/no-ai-design-slop/ARTICLE.md § 6; gemini/ § 4)
- **No rounded square tile with an icon above each feature heading**; an icon container never heavier than what it presents. (source: mengto/no-ai-design-slop/ARTICLE.md § 6)
- **A single icon family, consistent (stroke, weight, scale); official logos, never redrawn in SVG.** (source: mengto/no-ai-design-slop/ARTICLE.md § 6)
- **Image hover: no zoom or rotation by default** without meaning for the product. (source: mengto/no-ai-design-slop/ARTICLE.md § 8)

### Motion

- **No auto-scrolling marquee that hides content and demands attention, no competing perpetual animations, no looping float at rest.** (source: mengto/no-ai-design-slop/ARTICLE.md § 8; gemini/ § 3)
- **No bounce or elastic on a routine state change.** (source: mengto/no-ai-design-slop/ARTICLE.md § 8)
- **Smooth scroll only after testing keyboard, anchors and back navigation; sticky storytelling never too long for its content.** (source: mengto/no-ai-design-slop/ARTICLE.md § 8)

### Copy

- **No filler ("seamless", "elevate", "reimagined"), no adjectives stacked before every noun, no philosophical manifesto, no commentary on its own design.** (source: gemini/ § 4)
- **Headings that state the benefit, not the spec sheet** ("Light shell", not "Cabin mass 2.6 kg"). (source: gemini/ § 4)
- **Heading in one piece, no `<br><em>` break in italics.** (source: gemini/ § 4)
- **No em dash nor spaced en dash in generated copy**; no repeated "contrarian" cadence; copy supplied by the user kept as is. (source: gemini/ § 4; mengto/no-ai-design-slop/ARTICLE.md § 9)
- **Outcome verb on buttons** ("Book a visit", not "Submit"); empty state that helps the next action; error that says how to recover; success that says what happens next. (source: mengto/no-ai-design-slop/ARTICLE.md § 9)
- **No fake proof: invented clients, figures, testimonials, ratings, prices, logos, portraits or activity**; an honest slot instead. (source: mengto/no-ai-design-slop/SKILL.md; mengto/audit-ai-design-slop/SKILL.md)

Exception: the signature material named in the direction ([materials.md](materials.md)) does not count as a grid, halo, glow or decorative stack; only one per page.

## Sign clusters (MengTo)

Do not count isolated signs: look for the cluster, fix the cause once. (source: mengto/no-ai-design-slop/ARTICLE.md, High-Signal Clusters)

- **Generic AI SaaS**: letterspaced eyebrow, giant sentence as heading, purple gradient, radial halos, glass cards, icon tiles, bento, vague copy.
- **Card apocalypse**: section-as-card, nested cards, pills, double borders, independent shadows, extreme radii.
- **Motion theater**: content hidden at rest, identical entrances, marquee, pulsing statuses, hover zoom, smooth scroll, no reduced version.
- **Fake sophistication**: monospace micro-labels, decorative grid, fake dashboard, invented figures, browser frame, technical jargon without proof.
- **Pasted-on reference**: imported section, wrong font, foreign radii, new accents, unrelated images, density that breaks the system.
- **Polish before truth**: nice effects on vague copy, weak actions, missing states, broken responsive or unverified proof.

## Removal test (MengTo)

For each suspect element, before showing:

1. Name it precisely (selected state, eyebrow, radial halo, nested card, icon tile, marquee, fake proof, clipped popover…).
2. State its job: information, state, action, hierarchy or brand meaning.
3. Remove it in your head: if the meaning survives and clarity gains, delete it.
4. If removal loses something real, the smallest fix using the existing system.
5. Replace only if the interface needs it; never compensate with a new effect.

(source: mengto/no-ai-design-slop/SKILL.md, Removal Test)

Naming the exact problem makes surgical fixes: "remove the eyebrow, the heading already carries the hierarchy", "flatten the nested cards, group with space and rules", not "make it prettier". (source: mengto/no-ai-design-slop/ARTICLE.md, Prompt Vocabulary)
