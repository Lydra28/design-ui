# Immersive scroll

Source: `nateherkai/scroll-craft` (MIT licence, © 2026 Nate Herk, commit `75d81f7`; text in `../licenses/scroll-craft-LICENSE.txt`, notice in `NOTICE.md`). Rules reworded in English and adapted to the limits of design-ui. Cited path: `scroll-craft/` = `nateherkai/scroll-craft/plugins/nateherk-design/skills/scroll-craft/`.

Read from the direction step onward whenever scrolling carries the story of a brand, product or narrative page. Tool, documentation, dashboard: native scrolling ([motion.md](motion.md)). Devices and their settings: [motion.md](motion.md); timed page flow: [page-plans-by-industry.md](page-plans-by-industry.md); checks: [code-checks.md](code-checks.md).

## Limits of design-ui compared with scroll-craft

- **No generated images or video**: scroll-craft produces photos and clips through a paid service; here, shots and videos come from the user, otherwise typography, shapes, CSS material or neutral placeholders. (source: scroll-craft/SKILL.md; design-ui rule, SKILL.md § 1)
- **Neither the engine nor the repo scripts**: `scrollcraft.js` and the `doctor`, `serve`, `shoot`, `encode` scripts are neither copied nor run; a blank base is HTML and CSS only, Google Fonts, no dependency. (source: scroll-craft/SKILL.md; design-ui rule, SKILL.md § 3 and § 6)
- **CSS first**: pinned scene with `position: sticky`, scroll-linked animation with `animation-timeline: view()` or `scroll()`, cut with `clip-path` ([modern-web.md](modern-web.md)); a few lines of page script only for what CSS cannot do (scrubbed video, pointer, counter). (source: scroll-craft/references/devices.md, adapted; modern-web.md)
- **Reduced motion respected everywhere**: every device has a static version, complete and readable, with no extra pinned height and no hidden content. (source: scroll-craft/references/hero-depth.md)
- **No fingerprint registry file**: the fingerprint is written into the direction and compared with the immersive pages already built for this user. (source: scroll-craft/templates/FINGERPRINTS.md, adapted)

## Before the direction

On top of the `design-ui` intake (SKILL.md § 1), one question at a time:

- **Energy: where the page is calm, where it is intense**: a page that is loud from start to finish is as flat as a page that is calm from start to finish. (source: scroll-craft/SKILL.md)
- **The feeling step by step, and the one moment to remember**: energy is the volume, feeling is the emotion; on a loud page, the calm passage can be the most intense. (source: scroll-craft/SKILL.md; scroll-craft/references/feel.md)
- **One thing this site does that no site seen so far does**: the seed of the signature move; "being memorable" is not an answer. (source: scroll-craft/SKILL.md)
- **One continuous world or distinct scenes**: the biggest structural fork; the user decides. (source: scroll-craft/SKILL.md)
- **References from outside the web accepted (film, record sleeve, magazine, shop, game)**: citing only websites leads to remaking an existing website. (source: scroll-craft/SKILL.md)
- **For each animated reference kept: observed behaviour (intermediate states included), why it works, principle to adapt**: a list of links is not research. (source: scroll-craft/references/approved-collection.md § 1)

## Feeling curve and peak

- **Curve written before the sections: one line per section, the emotion then what causes it on screen**: the device comes second, chosen by the feeling and never the other way round. (source: scroll-craft/references/feel.md § 1)
- **Two neighbouring sections with the same feeling: one of them is filler**, to cut or change before building. (source: scroll-craft/references/feel.md § 1)
- **An emotion is defined by what precedes it**: relief after tension, wonder after calm, intimacy after large scale. (source: scroll-craft/references/feel.md § 1)
- **With equal information, the curve decides the order**: nothing is remembered from a page that made you feel nothing. (source: scroll-craft/references/feel.md § 1)
- **A single peak, written as the sentence a visitor would say to a friend**, with a before and an after ("the screen went black, then the whole ocean lit up beneath me"). (source: scroll-craft/references/feel.md § 2)
- **The peak gets the best visual, the silence just before it and the largest scroll height**, at the expense of the other sections. (source: scroll-craft/references/feel.md § 2)
- **Three peaks make none**: downgrade the competitor (less height, simpler visual, plainer device). (source: scroll-craft/references/feel.md § 2)
- **The peak is measured by contrast with its own page**: on a page made of fast cuts, the only slow moment is the peak. (source: scroll-craft/references/feel.md § 1)
- **The "it's the site where…" test**: the blank describes what happens to the visitor, from their point of view; a device name ("there's a scroll video") fails. (source: scroll-craft/references/feel.md § 3)
- **Intended silence written into the curve**: a planned empty screen reads as anticipation, an unplanned empty screen reads as a page that failed to load. (source: scroll-craft/references/feel.md § 5)
- **The ending resolves and holds**: the last screen stops on content (a split closing again, a place reached, typography back to its calmest, a field waiting for input); never a fade into the void or a footer starting. (source: scroll-craft/references/feel.md § 2)
- **A choice made along the way (preset, selection) carries into the final action** instead of being reset. (source: scroll-craft/references/approved-collection.md § 5)

## Signature move

- **An interaction invented for this site alone, coded into the page**: it is the "Memorable detail" of the direction format ([direction.md](direction.md)). (source: scroll-craft/references/uniqueness.md § 3)
- **Examples that count**: a fixed track at the bottom of the screen where scrolling is the playhead, leaving a mark at each section passed; an SVG technical drawing that traces itself on scroll (`stroke-dashoffset`), then its dimensions; a receipt that grows by one line for each claim passed, with real figures; a single control (time of day, temperature) that changes the whole page at once. (source: scroll-craft/references/uniqueness.md § 3)
- **Do not count**: an existing effect recoloured, a changed setting (angle, radius, curve), more items of the same device, an existing device renamed. (source: scroll-craft/references/uniqueness.md § 3)
- **Test**: described to someone who has seen the previous pages, it must stand apart from what already exists. (source: scroll-craft/references/uniqueness.md § 3)
- **Signature and peak target the same moment**, otherwise one of the two is decoration: merge them, or cut the one that is not the peak. (source: scroll-craft/references/feel.md § 3)
- **With a signature material ([materials.md](materials.md)), material and signature move carry that same moment**: never two signature moments on one page. (source: scroll-craft/references/feel.md § 3; materials.md)

## Page grammars

- **The world (palette, material, images) changes the appearance; the grammar changes what the page is**: changing only the world means re-dressing the same page. (source: scroll-craft/references/uniqueness.md § 1)
- **One grammar per page, never two mixed**; its prohibitions matter more than what it allows: they are what keeps it from drifting back to the default along the way. (source: scroll-craft/references/uniqueness.md § 2)
- **A new grammar only if navigation, order, ending and prohibitions form a different structure**: a new name is not enough. (source: scroll-craft/SKILL.md)
- **The continuous film carries the burden of proof**: choosing it means saying why the seven others did not fit. (source: scroll-craft/references/uniqueness.md § 2.1)

Devices cited: scrubbed video, pinned scene, side rail, `clip-path` reveal, assembled title, parallax, counter, sliding background, pointer effects; settings in [motion.md](motion.md).

### Continuous film

- **For a linear argument with a single arc (consumer product, launch), the visitor feels carried**; prohibited: visible sequence (numbers, index, progress), hard cuts, tool chrome, multiple entry points. (source: scroll-craft/references/uniqueness.md § 2.1)
- **Nav, hero, ending**: minimal fixed bar (brand and one action); full-bleed hero (supplied photo or video) with the title in a corner, readable on arrival; ending pinned on the action. (source: scroll-craft/references/uniqueness.md § 2.1)

### Editorial chapters

- **For long-form substance (method, manifesto, founder story, evidence-backed product): you read, you did not watch**; full-bleed interstitial titles between chapters, dense asymmetric spreads, hard cuts, each chapter on its own background; prohibited: continuously sliding background, full-bleed video hero, pinned text cross-fading, magnetic button, centred hero; the image never goes under the text, it has its own column and caption. (source: scroll-craft/references/uniqueness.md § 2.2)
- **Nav, hero, ending**: no fixed bar, a folio in the margin (chapter number and title) updated as you read; hero as a title page, typography on the background, no image above the fold; ending as a colophon, small type, action as running text. (source: scroll-craft/references/uniqueness.md § 2.2)

### Live surface

- **For software, a tool, a dashboard whose demo is the argument: you handle it**; prohibited: marketing dressing (brand-and-action bar, overlays, full-bleed photo, stacked titles, giant section title); copy speaks the product's language (labels, tooltips, empty states, status bar). (source: scroll-craft/references/uniqueness.md § 2.3)
- **Nav, hero, ending**: the application's real chrome (sidebar, tabs, status bar) serves as navigation; hero = the surface already in a state; ending = a real field to put the cursor in, not a magnetic button. (source: scroll-craft/references/uniqueness.md § 2.3)
- **Honesty**: real markup that computes its state from data on the page, sample data announced as such; an image or static blocks imitating the product remain prohibited ([anti-slop.md](anti-slop.md), fake screen); if the panels compute nothing, the grammar is unavailable. (source: scroll-craft/references/uniqueness.md § 2.3)

### Continuous world

- **For a real journey (supply chain, physical steps, place, building site): you cross a single space that never cuts**; prohibited: any section boundary, a second scene, content scrolling over it; copy arrives inside the scene, at stops. (source: scroll-craft/references/uniqueness.md § 2.4)
- **Nav, hero, ending**: a clickable map (list of stops, position marker); hero = opening position in the world; ending = arrival at a place, the action is an object in that place. (source: scroll-craft/references/uniqueness.md § 2.4)
- **design-ui limit**: scroll-craft assembles it from generated videos; here only from a continuous video supplied by the user or a world in SVG or CSS, one fixed scene, a single speed; never faked with successive pinned scenes, whose seams show. (source: scroll-craft/references/uniqueness.md § 2.4; scroll-craft/references/worldflight.md § 7c)

### Typographic poster

- **For a brand whose asset is a sentence (manifesto, agency with a strong voice, single-claim launch), or when good images are lacking**: rhythm comes from scale (a word at 40vw, a paragraph at 16 px, then silence); prohibited: photo background, scrubbed video, overlays, cards, decorative motion. (source: scroll-craft/references/uniqueness.md § 2.5)
- **Nav, hero, ending**: the brand is part of the composition, at its scale, sometimes with no navigation; hero = one word or line at extreme scale, with a real `h1`; ending = the smallest type on the site, action as a simple underlined link. (source: scroll-craft/references/uniqueness.md § 2.5)
- **The 6rem display cap ([polish.md](polish.md)) is lifted here, but letter-spacing, measure and optical corrections tighten**: at 40vw, a botched kern is the whole page; the only grammar where a character-by-character assembled title can be justified. (source: scroll-craft/references/uniqueness.md § 2.5)

### Gallery or catalogue

- **For a range (variants, portfolio, menu, material library, case studies): the question is "what are the options?", not "should I believe you?"**; you walk through a room; prohibited: pinned argumentative text, a single promise in the hero, text on an overlay, persuasion in the labels. (source: scroll-craft/references/uniqueness.md § 2.6)
- **Museum labels, same pattern for every object** ("Cedar. Dried 18 months. Kiln-finished.", not "Craftsmanship you can feel"): the pattern makes the collection; it stays readable when half cut off. (source: scroll-craft/references/uniqueness.md § 2.6)
- **Nav, hero, ending**: an index of objects that jumps from one to the next; hero = object no. 1 already there and labelled; ending = last object or an enquiry plate composed like a label. (source: scroll-craft/references/uniqueness.md § 2.6)

### Split scene

- **For a two-sided argument (before and after, cost and saving, manual and automated): you watch a scale tip**; both columns carry real content to the end; prohibited: full-bleed before the resolution, centred text, symmetrical ending; a column that becomes the caption of the other breaks the grammar. (source: scroll-craft/references/uniqueness.md § 2.7)
- **Nav, hero, ending**: the divider is the chrome, it carries the labels of both sides and the progress; hero split in half, both titles readable (two opposing contents, not the title-and-media template rejected by [direction.md](direction.md)); ending = the collapse: the divider leaves towards an edge, the winning column takes the full width with the action. (source: scroll-craft/references/uniqueness.md § 2.7)

### Rhythmic cuts

- **For an energy brand (streetwear, sport, event, music, drink): one cut per second, 12 to 20 short sections**; prohibited: a section taller than about 1.4 screens, pinned scene, overlapping text, slow easings. (source: scroll-craft/references/uniqueness.md § 2.8)
- **Nav, hero, ending**: strong bar, full width, high contrast, action with the same weight as the brand (marquee only if it hides no content, [anti-slop.md](anti-slop.md)); one-screen hero that cuts fast; abrupt ending: the last cut is the action, full-bleed. (source: scroll-craft/references/uniqueness.md § 2.8)
- **Each section readable within the first third of its height**: speed does not excuse an entry the reader scrolls past. (source: scroll-craft/references/uniqueness.md § 2.8)
- **When the grammar prohibits what the peak needs, take the peak out of the section stack**: here, the fixed bar expands and holds while the sections keep cutting. (source: scroll-craft/references/uniqueness.md § 2.8)

## Aesthetic range

- **Premium-minimal (dark, one accent, lots of air) is not the default**: brutalist, maximalist, playful, retro (one specific decade), dense or editorial, according to what the user's inspirations say. (source: scroll-craft/references/uniqueness.md § 5)
- **A "bold" brief rendered in charcoal with one accent: the intake was useless.** (source: scroll-craft/references/uniqueness.md § 5)
- **The floor does not move in any family**: spacing scale, measure, measured contrast, motion on `transform` and `opacity`, visible focus, reduced motion that keeps the meaning, real copy and real figures; the denser a page, the more rhythm it needs. (source: scroll-craft/references/uniqueness.md § 5)

## Page fingerprint

- **Six dimensions: grammar, navigation, hero, shape of the sequence (order of devices, number of sections, total height), ending, signature move.** (source: scroll-craft/references/uniqueness.md § 4)
- **A new page differs from each immersive page already built for this user, taken one by one, on at least 4 of the 6**; the signature counts automatically, so 3 others are needed. (source: scroll-craft/references/uniqueness.md § 4)
- **A plan that fails: change the plan, never the fingerprint of a previous page.** (source: scroll-craft/references/uniqueness.md § 4)
- **Fingerprint written into the direction, in six lines, with what it shares with the previous pages.** (source: scroll-craft/templates/FINGERPRINTS.md, adapted)

## Score: one device per beat

- **After the curve, a table: beat, device, why this one**; a section has only one reason to exist, the rest supports it. (source: scroll-craft/SKILL.md; scroll-craft/references/devices.md)
- **At least 4 device families, never the same one twice in a row**, always within the grammar's prohibitions. (source: scroll-craft/SKILL.md)
- **Two scrubbed videos at most**: the third is no longer a surprise and it is the heaviest element on the page. (source: scroll-craft/SKILL.md)
- **Each section earns its height**: 8 to 14 screen heights is a benchmark for a long cinematic page, not a quota; gallery, editorial and live surface stay short; never empty pinning to add length. (source: scroll-craft/SKILL.md; scroll-craft/references/approved-collection.md § 5)
- **Rhythm is an emotion**: short cuts = pulse; long pinned scene (3 screens or more) on a single idea = held breath; empty screen before a reveal = silence before the drop; fast arrival then long plateau = confidence; slow build = hesitation, once at most because it is close to looking like a bug. (source: scroll-craft/references/feel.md § 5)
- **The peak has the largest height on the page, by a visible margin**: if all sections are the same height, the page has no shape. (source: scroll-craft/references/feel.md § 5)
- **Continuous world: a single speed**, the peak is the only long stop; a camera that changes speed looks broken. (source: scroll-craft/references/feel.md § 5; scroll-craft/references/worldflight.md § 7c)

## Layered hero

- **Marketing hero: depth through independent layers designed from the start**; a beautiful full-bleed photo with a text fade stays flat; not for a working page; a request for something static or simpler is followed. (source: scroll-craft/references/hero-depth.md)
- **Layer contract before assembling**: far (smallest movement), middle (scale and distance), subject (intended path, stays on its support), foreground (strongest but restrained movement, frames the subject), atmosphere (slow, separates without washing out), text and actions (stable HTML); only the layers the scene needs. (source: scroll-craft/references/approved-collection.md § 2)
- **Several blocks moving together make a single layer**: depth comes from visibly different speeds, occlusion and near against far. (source: scroll-craft/references/hero-depth.md; scroll-craft/references/approved-collection.md § 2)
- **Subject placed between the middle and the foreground, overtaken by the foreground on scroll**; foreground cut out where the action is, to keep it visible longer. (source: scroll-craft/references/devices.md § 6)
- **Anchored contact points (the person stays on the rock, the product on its base), each layer solid under its silhouette, gradient to the page background over the last 200 to 300 px** to hide where the layers are cut. (source: scroll-craft/references/hero-depth.md; scroll-craft/references/devices.md § 6)
- **design-ui limit: layers taken from the user's photos, already cut out with real transparency and a rebuilt background plate, or from typography, shapes and CSS material**; edges checked on a light and on a dark background; no generated cut-out or plate. (source: scroll-craft/references/hero-depth.md, adapted)
- **Opening, middle and exit written in one sentence each, a single camera idea**: scrolling reveals a relationship (outside becomes inside, scattered becomes ordered); scenery floating at different speeds does not make meaning. (source: scroll-craft/references/approved-collection.md § 2)
- **The opening holds on its own before any scroll, full title readable**: readability is not sacrificed to show a subject passing in front of the text. (source: scroll-craft/references/hero-depth.md)
- **Pointer reaction as an extra, never alone, never with cursor lock.** (source: scroll-craft/references/hero-depth.md)
- **All layers loaded before leaving the fallback image**: no partial scene, flash or ghost subject. (source: scroll-craft/references/hero-depth.md)
- **Mobile composed separately, not shrunk**: crop, subject placement, title size, layer order, travel and duration; on mobile, the title may move above the subject. (source: scroll-craft/references/hero-depth.md)

## Text over image

- **No full-bleed overlay, density only where the text is**: corner (text anchored in a corner on large screens), band (full-width text, what corners become below about 860 px), column (text over one half of the image). (source: scroll-craft/references/taste.md)
- **Better than an overlay: mask the image away from the text column** (`mask-image` or a cut that stops where the column starts); the photo keeps all its contrast. (source: scroll-craft/references/taste.md)
- **Overlay set by measurement, not by eye**: set by eye, it ends up at 9:1 where 4.5:1 was enough, or at 2.8:1 on the lightest image. (source: scroll-craft/references/taste.md)
- **Light background: the overlay lightens, text over the image stays dark, shadows and highlights tuned for dark reduced by half.** (source: scroll-craft/references/worlds.md)
- **A page alternating light and dark backgrounds in hard cuts: one accent in two lightnesses, same hue, redefined with the ink in each section**; two different hues remain prohibited. (source: scroll-craft/references/taste.md)
