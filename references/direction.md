# Short direction before coding

Sources: refero_skill (MIT), anthropics/skills frontend-design (Apache 2.0), Impeccable (Apache 2.0), google-gemini/demolab gemini-frontend-design (Apache 2.0, commit `6a5e364`, cited as `gemini/`), MengTo/Skills (MIT, commit `ce62413`, cited as `mengto/` = `agent-skills/ui/`); modified: reworded and reorganised in English. Licences in `../licenses/`.

A short direction, validated by the user, before any line of code. The inspirations are the user's (images, links, words): no research through MCP or paid services.

## Before the direction

- **No code before the user says yes to the direction**: a brief is not a build target, a locked direction comes first. (source: refero_skill/skills/refero-design/SKILL.md)
- **Brief in a few lines: what, for whom, main goal, tone, objection to overcome, constraints**: only ask what would really change the result, otherwise assume and move on. (source: refero_skill/skills/refero-design/SKILL.md)
- **Start from the subject: trade, materials, vocabulary, audience**: that is where distinctive choices come from. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **The hero opens on the most characteristic thing about the subject (title, image, animation, demo)**: the first screen is what everyone sees. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **What the brief imposes on an axis is followed to the letter; an axis left open is not spent on a default**: the brief's words always win. (source: anthropics-skills/skills/frontend-design/SKILL.md)

## Reference lock

- **A single main reference, which sets the mood, density and structure**: without a dominant direction, everything dilutes. (source: refero_skill/skills/refero-design/SKILL.md)
- **1 to 2 precise borrowings from the other references, no more**: secondary references add a detail, never a direction. (source: refero_skill/skills/refero-design/SKILL.md)
- **Never the average of the references**: dark + acid + serif does not give cream + muted orange + polite serif; choose and keep the strong traits. (source: refero_skill/skills/refero-design/SKILL.md)
- **Name 3 to 5 signature traits of the main reference that must survive (background, font, accent, layout, density, image)**: these are what you defend while coding. (source: refero_skill/skills/refero-design/SKILL.md)
- **Give each source a bounded job (one sets the background and font, the other the call to action)**: originality comes from composition, not from diversion. (source: refero_skill/skills/refero-design/SKILL.md)
- **Keep the role of each borrowed token (accent reserved for the action, code colour in code)**: otherwise remove it. (source: refero_skill/skills/refero-design/SKILL.md)
- **State what you reject: the defaults or averages that would make the direction collapse**: the refusal is part of the lock. (source: refero_skill/skills/refero-design/SKILL.md)
- **Image: a photo supplied by the user or a placeholder at the right format with an art direction note; no generated image**: a reference carried by its imagery does not survive as text alone. (source: refero_skill/skills/refero-design/SKILL.md)
- **Do not copy a reference: a new direction inspired by several**: locking traits is not cloning. (source: refero_skill/skills/refero-design/SKILL.md)
- **If the code drifts from the lock, stop and correct, without softening (safer colours, gentler radius, generic sections)**: drift always goes towards the bland. (source: refero_skill/skills/refero-design/SKILL.md)

## Sourced decisions

- **Every major choice (visual, layout, content, interaction) is tied to one of the user's inspirations, to the brief or to a `design-ui` rule**: no design "from a remembered vibe". (source: refero_skill/skills/refero-design/SKILL.md)
- **A choice with no source: tie it to the brief, look for it in the inspirations, or remove it**: it does not ship as a design decision. (source: refero_skill/skills/refero-design/SKILL.md)
- **Short register before coding: decision, source, role to keep, why**: it makes every choice verifiable. (source: refero_skill/skills/refero-design/SKILL.md)
- **The why is specific to the project ("2 pricing columns because there are only 2 plans")**: "everyone does it" is not a reason. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)

## First screen by format (Gemini)

- **Content or working pages (news, blog, documentation, dashboard, tool, directory, CV): no hero**; they open directly on the content, the workspace or the typographic sheet; never articles or controls pushed below a 100vh banner. (source: gemini/ § 2)
- **Brand, product, shop, event, portfolio, story pages: a bold hero, never the 50/50 template** (title in a half column, paragraph, button, link, rule, figures, media on the right); title and visual take the full width, the centre or the depth. (source: gemini/ § 2)
- **Short hero copy: 1 to 2 lines, 25 words at most, one main action**; the title's scale (around `clamp(3.5rem, 7.5vw, 8rem)`, line height 0.9 to 1) or the full-page image does the work. (source: gemini/ § 2)
- **Hero that goes up to the top of the screen (y = 0) behind a borderless header**; fixed header: a clean separation only once the page has scrolled. (source: gemini/ § 1)
- **Navigation on a single compact line, the brand clearly more present (size or weight) than the links.** (source: gemini/ § 1)

### Hero composition options

To adapt, combine or invent, never assigned by industry. (source: gemini/ § 2)

- **Monumental centred title + large interactive stage**: title over 70 to 92% of the width (a cut-out portrait, a live thumbnail or an animated token can slot between two words of the title), 1 to 2 lines, one button, above a work surface or a touch preview visible from the first screen.
- **Full-bleed photo or live canvas**: edge to edge, `min-height: 100dvh`, from the top, text and action placed in a clear area (lower third or centre); contrast obtained through composition rather than a dark overlay; otherwise a minimal overlay, contrast measured at 4.5:1.
- **Depth and occlusion**: giant lettering from edge to edge *behind* a cut-out subject or an object, crisp title and action on the horizon line.
- **Wall poster or diagonal**: tight poster typography on flat colour fields, shapes breaking out of the frame, title in tension from one corner to the other.
- **Animated typography when it serves**: staggered entrance per line or word, `<svg><textPath>` ribbon, variable weight; the title stays readable at rest and in reduced motion. (source: gemini/ § 2)

## Colour beyond beige (Gemini)

- **Palette drawn from the subject's real materials, place and audience**, not from a category reflex ("artisanal" or "warm" do not mean cream + rust). (source: gemini/ § 1)
- **Options to explore**: bold flat chromatic fields; roast, forest, ink or navy darks; cold architectural stone or silver; sunny pastels; crisp gallery light. (source: gemini/ § 1)
- **Minimum theme tokens**: background, discreet secondary surface, primary text, muted text at 4.5:1, one intentional accent; status colours only for a real state. (source: gemini/ § 1)

## Token plan, pass 1

- **Colours: 4 to 6 named values with their hex**: a described base palette, not one improvised while coding. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **One dominant colour and a sharp accent, not an even split; the accent reserved for the main action**: colour hierarchy guides the eye. (source: refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Light or dark chosen from who is looking, where and under what light**: never by product category. (source: impeccable/.claude/skills/impeccable/reference/craft-floor.md)
- **Fonts: one or two families, each with its role; if two, clearly distinct**: typography carries the personality. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **No third monospace font for prices, timers or counters: `font-variant-numeric: tabular-nums` on the body font** (except for a code tool or terminal). (source: gemini/ § 1)
- **Not the display serif + generic sans reflex for every creative brief**: a grotesque, a geometric or an expressive sans is often the best title. (source: gemini/ § 1)
- **Subtitles, buttons and labels are distinguished by weight, family or colour, not by intermediate sizes**; hero title and logo do not count, at large scale; number of sizes: [polish.md](polish.md). (source: gemini/ § 1)
- **Nothing below 13 px on the first screen; paragraphs and lists at the same size (no enlarged intro paragraph); measure: [polish.md](polish.md); display titles tightened by -0.02 to -0.05 em; labels in sentence case.** (source: gemini/ § 1)
- **Fonts chosen for this brief, not the ones you would pick for any project; intentional scale and weights**: the title is an active element of the design. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Type scale, spacing, radii and shadows set before the code**: tokens come before implementation. (source: refero_skill/skills/refero-design/SKILL.md)
- **Layout: one sentence and a text sketch, with the alignment (left, centre, justified)**: plans are compared before coding. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Principles: what makes this page unique, in two or three lines**: the thread to hold everywhere. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **One visual thesis and a single focal point per screen**: typography, image, colour, material and motion serve the same idea; one strong idea beats five unrelated ones. (source: mengto/no-ai-design-slop/SKILL.md)
- **Signature material, if any, named here** (snow, rain, glass, paper, moulded plastic), with its CSS or WebGL version: [materials.md](materials.md). (source: mengto/../web-design/)
- **Project with a `DESIGN.md`: read it first; once the direction is validated: write it** ([design-md.md](design-md.md)). (source: google-labs-code/design.md; mengto/no-ai-design-slop/SKILL.md)

## Token plan, pass 2

- **Reread the plan against the brief: any part that looks like the default you would produce for a neighbouring page is revised**: a choice must be made for this brief. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Method: imagine a neighbouring brief; if you land on the same plan, that part is generic**: a simple uniqueness test. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **Run the plan through the signs in [anti-slop.md](anti-slop.md) (colour, structure, typography)**: a flaw spotted in the plan costs less than in code. (source: anthropics-skills/skills/frontend-design/SKILL.md; refero_skill/skills/refero-design/references/anti-ai-slop.md)
- **Say what changed in pass 2 and why**: the user sees what was discarded. (source: anthropics-skills/skills/frontend-design/SKILL.md)

## Text sketch of the page

- **ASCII sketch of the page, with a sentence describing the layout idea**: the structure is compared and judged before the pixels. (source: anthropics-skills/skills/frontend-design/SKILL.md)
- **The section order serves the expected action, not the stock order**: see [anti-slop.md](anti-slop.md) and [page-plans-by-industry.md](page-plans-by-industry.md). (source: refero_skill/skills/refero-design/SKILL.md)

## Format shown to the user

Short: one page at most; it is text to validate, so it is exempt from any reply-length limit you follow, but the message around it stays short. No list of all the inspirations, only what is kept. (source: refero_skill/skills/refero-design/SKILL.md)

```text
Direction: <short name> - <one sentence>
Main reference: <user's inspiration>
  Keep: <3 to 5 traits>
Borrowings: <detail 1> (from <source>); <detail 2> (from <source>)
Rejected: <defaults discarded>
Colours: <name> <#hex> - <role>   (4 to 6 lines)
Fonts: <font> - <role>   (1 or 2)
First screen: <no hero | chosen hero option>
Material: <none | material, CSS or WebGL>
Principles: <2 or 3 lines>
Sketch:
  +---------------------------+
  | <section>: <what it does>
  +---------------------------+
  | ...
Memorable detail: <just one>
Images: <supplied photos or placeholders, format>
Revised in pass 2: <what changed and why>
Register: decision | source | role to keep | why
```

The user validates or corrects. No code before their yes.
