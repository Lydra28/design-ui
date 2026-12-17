# Motion

Sources: `emilkowalski/skills` (MIT) and Impeccable (`pbakaus/impeccable`, Apache 2.0, modified: rephrased and reorganized); license texts in `../licenses/`.

Cited paths: `emil/` = `emilkowalski/skills/skills/emil-design-eng/` (this skill has no separate reference file); `impeccable/` = `pbakaus/impeccable/.claude/skills/impeccable/reference/`.
Everything applies in plain CSS; React, Motion, gestures and Sonner are left out.

## When to animate

- **Frequency of use decides**: more than 100 times a day, never; dozens of times, remove or reduce heavily; occasional (modal, drawer, toast), standard animation; rare or first time, room for delight. (source: emil/SKILL.md)
- **Never animate a keyboard action**: repeated hundreds of times, it feels slow and detached from the gesture. (source: emil/SKILL.md)
- **Every animation has a purpose**: spatial consistency, state, explanation, feedback, avoiding an abrupt change; "it looks nice" is not enough on a frequent element. (source: emil/SKILL.md)
- **Motion explains** a state, a relationship or a hierarchy; a static area is not animated just because it exists. (source: impeccable/animate.md)
- **One signature moment**: no scattered effects, no identical entrance on every section. (source: impeccable/craft-floor.md, impeccable/animate.md)
- **Work and reading screens**: fast transitions, no choreography to wait through on load. (source: impeccable/animate.md)
- **Motion follows personality**: a pro dashboard stays crisp and fast, a playful component can be looser. (source: emil/SKILL.md)
- **No dependency for an effect CSS can do**: transitions and keyframes for states and bounded sequences. (source: impeccable/animate.md)

## Easing curves

- **Pick the curve for the case**: entering or exiting, ease-out; moving on screen, ease-in-out; hover or color, ease; continuous motion, linear; default, ease-out. (source: emil/SKILL.md)
- **Never ease-in for UI**: the slow start delays the moment the eye watches most. (source: emil/SKILL.md)
- **Custom curves, the native ones are too soft**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`. (source: emil/SKILL.md)
- **Confident arrival**: natural deceleration `cubic-bezier(0.16, 1, 0.3, 1)`; no bounce or elastic by reflex. (source: impeccable/animate.md)
- **Exponential ease-out from an already visible state**: content stays visible by default, a failed script hides nothing. (source: impeccable/craft-floor.md, impeccable/animate.md)

## Durations by component

- **Button press feedback**: 100 to 160 ms. (source: emil/SKILL.md)
- **Tooltips, small popovers**: 125 to 200 ms. (source: emil/SKILL.md)
- **Dropdown menus, selects**: 150 to 250 ms. (source: emil/SKILL.md)
- **Modals, drawers**: 200 to 500 ms; explanatory or marketing animation: can be longer. (source: emil/SKILL.md)
- **General rule: under 300 ms** for UI, except modals, drawers, panels and toasts; above that on a common element, go back to 150-250 ms. (source: emil/SKILL.md)
- **Benchmarks by use**: immediate feedback 100 to 150 ms, common state change 150 to 300 ms, layout, overlay or view change 300 to 500 ms, signature entrance 500 to 800 ms. (source: impeccable/animate.md)
- **Shorter feels more responsive**: a menu at 180 ms feels faster than at 400 ms; feedback that is too long looks like latency. (source: emil/SKILL.md, impeccable/animate.md)

## Enter and exit

- **Exit faster than enter** (e.g. enter 250 ms, exit 200 ms). (source: emil/SKILL.md, impeccable/animate.md)
- **Slow when the user decides, fast when the system responds**: hold-to-delete over 2 s linear, release in 200 ms ease-out. (source: emil/SKILL.md)
- **Never from `scale(0)`**: start from `scale(0.95)` (0.9 at least) with `opacity: 0`. (source: emil/SKILL.md)
- **Visible press**: `transform: scale(0.97)` on `:active` (between 0.95 and 0.98), 160 ms ease-out transition. (source: emil/SKILL.md)
- **Popover that grows from its trigger**: `transform-origin` on the trigger side; a modal stays centered. (source: emil/SKILL.md)
- **`@starting-style` to animate appearance without script.** (source: emil/SKILL.md)
- **Transitions rather than keyframes for anything triggered quickly**: a transition can be interrupted mid-way, a keyframe restarts from zero. (source: emil/SKILL.md)
- **Named properties, never `transition: all`.** (source: emil/SKILL.md)
- **Movement in percentages** (`translateY(100%)`) rather than pixels: it follows the content size. (source: emil/SKILL.md)
- **Crossfade that snags**: add a slight `filter: blur(2px)` during the transition; blur always under 20 px. (source: emil/SKILL.md)
- **Reveal with `clip-path: inset()`**: curtain, image reveal, active tab; a good CSS animation tool. (source: emil/SKILL.md)
- **Hover only for pointers that hover**: `@media (hover: hover) and (pointer: fine)`; on touch, hover sticks after a tap. (source: emil/SKILL.md)

## Stagger

- **30 to 80 ms between elements, non-uniform** (e.g. 0, 50, 90, 120 ms); longer, the interface feels slow. (source: emil/SKILL.md)
- **Stagger never blocks interaction.** (source: emil/SKILL.md)
- **Only for a real list, total delay capped**: each scrolling section is not a list. (source: impeccable/animate.md)

## Performance

- **Animate `transform` and `opacity`**: they avoid layout and paint; avoid `width`, `height`, `top`, `left`, margins. (source: emil/SKILL.md, impeccable/animate.md)
- **Blur, filters, shadows limited to small areas**; `will-change` only during a known animation. (source: impeccable/animate.md)
- **Non-essential loops stopped off-screen or in a hidden tab.** (source: impeccable/animate.md)
- **Check in slow motion** (duration ×2 to ×5 or the devtools Animations panel) and look again the next day. (source: emil/SKILL.md)

## Reduced motion

- **Every animation has a designed `prefers-reduced-motion: reduce` variant**, not a plain stop. (source: impeccable/animate.md)
- **Reduced means less and gentler, not zero**: remove movement and position changes, keep opacity and color (e.g. 0.2 s ease fade). (source: emil/SKILL.md, impeccable/animate.md)
- **Feedback that confirms an action stays readable** under reduced motion. (source: impeccable/animate.md)

## Additions (Gemini, Chrome)

Sources: `google-gemini/demolab/skills/gemini-frontend-design/SKILL.md` (Apache 2.0, modified: rephrased and reorganized, cited as `gemini/`); modern-web-guidance (Apache 2.0, modified), details in [modern-web.md](modern-web.md).

- **Snappy UI transitions: 140 to 240 ms, with the `--ease-out` above** (Gemini suggests a close curve, `cubic-bezier(0.22, 1, 0.36, 1)`: no second token); animate `transform`, `opacity`, `clip-path`. (source: gemini/ § 3)
- **Scroll moments only when they tell something** (pinned scene that advances a diagram or a product view, scroll-linked reveals); on a tool, a feed, a recipe or data, native and immediate scrolling. (source: gemini/ § 3)
- **No idle floating loops.** (source: gemini/ § 3)
- **Before writing a scroll animation, an entrance or a page transition: look up the guide** (`scroll-entry-exit-effects`, `animate-element-entry-exit`, `cross-document-transitions`) in [modern-web.md](modern-web.md). (source: modern-web-guidance SKILL.md)

## Additions (scroll-craft)

Source: `nateherkai/scroll-craft` (MIT, © 2026 Nate Herk), cited as `scroll-craft/` = `nateherkai/scroll-craft/plugins/nateherk-design/skills/scroll-craft/`. Devices for a scroll-driven page, coded CSS-first (`position: sticky`, `animation-timeline`), without the repo's engine or generated images; grammar, feeling curve and peak: [immersive-scroll.md](immersive-scroll.md).

### Scroll entrance

- **Entrance that feels premium: opacity from 0 and a rise of about 14 px, around 620 ms ease-out, children staggered in reading order, triggered a little inside the viewport (about 12% above the bottom)**; fade without rise = loading bug, rise beyond 24 px = slide; bigger, slower or bouncy is never more premium. (source: scroll-craft/references/devices.md § 8)
- **Once only, never re-hidden when scrolling back up**: with `animation-timeline: view()`, the animation follows scrolling both ways, so limit `animation-range` to `entry` so it is finished once the element is well visible; truly one-time entrance: a few lines of `IntersectionObserver` that set a class. (source: scroll-craft/references/devices.md § 8, adapted to CSS)
- **Regular section right after a pinned scene: reduced top margin and early first entrance**, otherwise an almost empty screen while the scene leaves. (source: scroll-craft/references/devices.md § 8)
- **A fully pinned page is exhausting**: regular sections make the pinned scenes stand out. (source: scroll-craft/references/devices.md § 8)

### Pinned scene and text windows

- **Travel of at least 1.2 viewports**: at 1 viewport or less, progress jumps from 0 to 1 between two scroll notches and everything snaps; shorter, it is a regular section. (source: scroll-craft/references/devices.md § 2)
- **Each text has a plateau at full opacity**, otherwise it only reaches it for an instant and looks washed out; successive texts overlap by about 15% of the section, a gap reads as a failed load. (source: scroll-craft/references/devices.md § 2)
- **Hero text is already fully visible on arrival, then fades out; only the last section keeps its text to the end**: a text left on in the middle of the page rides up over the next section. (source: scroll-craft/references/devices.md § 2)
- **Background or welcome**: a pinned scene is visible about one viewport before its progress starts; so it has a background already at work or a first text already visible, otherwise the screen stays empty. (source: scroll-craft/references/devices.md § 2)
- **One reason to exist per scene**: if a section's moment can't be said in one sentence, it has none. (source: scroll-craft/references/devices.md)
- **Scroll-driven video only with a video supplied by the user**, muted, encoded outside the render with tight keyframes (a normal web encode plays well and scrubs badly); time spread over the scene's whole visible life, entrance and exit included, otherwise a frozen photo slides; playhead smoothed toward its target each frame, never `currentTime` written on every event; fixed poster and video never loaded under reduced motion; on iOS, prime with `play()` then `pause()`, otherwise the frame stays frozen. (source: scroll-craft/references/devices.md § 1; scroll-craft/references/verify.md)

### Horizontal rail, reveal, assembled heading

- **Horizontal rail for a range, a timeline, a selection, never a hierarchy**: the first item is not read as the most important. (source: scroll-craft/references/devices.md § 3)
- **Section height: about one viewport per item, plus one; real overflow of at least half a viewport**; if it is missing, add the heading as first item and an end note rather than widening the cards. (source: scroll-craft/references/devices.md § 3)
- **Card titles in one or two short words**: read half cut off, two neighboring halves form a false word. (source: scroll-craft/references/devices.md § 3)
- **Cards that settle in staggered, the first already there, opacity floor around 0.55**, only under `prefers-reduced-motion: no-preference`. (source: scroll-craft/references/devices.md § 3)
- **Reduced motion: the rail becomes a native scroll area** (`overflow-x: auto`, `scroll-snap-type` in proximity), section heading outside the area; never frozen on its first screen. (source: scroll-craft/references/devices.md § 3; scroll-craft/references/verify.md)
- **`clip-path` reveal for a state change, at large size**; on a small element, it is a tic; circle cut (iris) once per page at most. (source: scroll-craft/references/devices.md § 4)
- **Heading assembled by lines almost always, by words for a short punchline, by characters never** (except a typographic poster); one per section; line mask that leaves room for descenders; `span`s separated by a space, otherwise copied text glues the words together. (source: scroll-craft/references/devices.md § 5; scroll-craft/references/verify.md)

### Parallax

- **Subtle or nothing: beyond about 200 px of total travel, it reads as a bug**; three layers are enough, five look like a mockup. (source: scroll-craft/references/devices.md § 6)
- **Neighboring layers 10 to 30% apart in speed, text at page speed; never body text on a parallax layer.** (source: scroll-craft/references/devices.md § 6)
- **A parallax element only transitions `opacity`**: a `transition: transform` makes the layer lag behind the thumb on mobile. (source: scroll-craft/references/devices.md § 6)
- **Absolutely positioned layer: `max-width: none` and fixed width**, otherwise `img { max-width: 100% }` shrinks it on mobile; replaced image = new file name (phone cache). (source: scroll-craft/references/devices.md § 6)
- **Off under reduced motion, depth remaining in the static composition.** (source: scroll-craft/references/hero-depth.md)

### Counter, background, pointer, presence

- **Counter only on a real figure** ([anti-slop.md](anti-slop.md)): strong ease-out, 1.2 to 1.8 s, started when half visible, once only; final value directly under reduced motion; fictional brand or pre-launch: no counter. (source: scroll-craft/references/devices.md § 7)
- **Background shifting from one tint to another: 3 to 5 tints of one family, invisible from frame to frame, obvious from top to bottom**; never from near-black to cream mid-page; with many short sections, background set per section, with a hard edge. (source: scroll-craft/references/devices.md § 10)
- **Pointer effects: tilt of 5 to 9°, magnet of 0.2 to 0.35 on the primary action only, with inertia**; never two transforms on one element (wrap it); reserved for `(hover: hover) and (pointer: fine)`, off under reduced motion. (source: scroll-craft/references/devices.md § 9)
- **Visitor presence, one or two per page at most**: scenery that moves slightly with the pointer, a detail that appears if you pause, grain or blur that rise with scroll speed, a single "you" sentence at the turning point, a trace of the path taken; a page that reacts to everything feels haunted, none of this carries meaning, absent on touch. (source: scroll-craft/references/feel.md § 4)
