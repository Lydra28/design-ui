# Interface code checks

Source: vercel-labs/agent-skills, skill `web-design-guidelines` (MIT licence stated in the repo's `README.md`, which has no LICENSE file; noted in `NOTICE.md`). Rules rephrased; left out: React-specific rules (hydration, `useState`, list libraries), English title case and writing rules (left to a copywriting skill). Typography adapted to French.

Run these on the code before showing a render. Path of every source: `vercel-labs/agent-skills/skills/web-design-guidelines/references/command.md`, shortened to `vercel/command.md`.

## Focus and keyboard

- **Every interactive element has a visible focus**: without it, keyboard navigation is blind. (source: vercel/command.md)
- **Never `outline: none` without a replacement focus**: it is the most common defect. (source: vercel/command.md)
- **`:focus-visible` rather than `:focus`**: no ring on mouse click, ring on keyboard. (source: vercel/command.md)
- **`:focus-within` for a compound control**: the group shows where you are. (source: vercel/command.md)
- **Sticky headers, footers and overlays never cover the focused element**: hidden focus is the same as no focus. (source: vercel/command.md)
- **`scroll-margin-top` on headings targeted by an anchor**: the heading does not land under the sticky header. (source: vercel/command.md)
- **`autofocus` rare: desktop only, a single main field**: on mobile it opens the keyboard unasked. (source: vercel/command.md)

## Semantics

- **`<button>` for an action, `<a>` for navigation, never a clickable `<div>` or `<span>`**: keyboard, Ctrl+click and middle click work on their own. (source: vercel/command.md)
- **Semantic HTML before ARIA**: `<button>`, `<a>`, `<label>`, `<table>` already carry the role. (source: vercel/command.md)
- **Icon-only button: `aria-label`**: otherwise the screen reader announces an empty button. (source: vercel/command.md)
- **Decorative icon: `aria-hidden="true"`**: it does not clutter the reading. (source: vercel/command.md)
- **Image: `alt`, or `alt=""` if decorative**: each image says what it brings or stays silent. (source: vercel/command.md)
- **Hierarchical headings from `h1` to `h6` and a skip link to the content**: the page can be browsed by its headings. (source: vercel/command.md)
- **Asynchronous update (toast, validation): `aria-live="polite"`**: it is announced without cutting off the reading. (source: vercel/command.md)
- **Meaningful media: captions, transcript or description; keyboard controls**: the content stays accessible without sound or mouse. (source: vercel/command.md)

## Forms

- **Every field has a `<label>` (or `aria-label`), clickable**: a field without a label is a guessing game. (source: vercel/command.md)
- **Meaningful `autocomplete` and `name` on every field**: the browser fills in for the user. (source: vercel/command.md)
- **Right `type` (`email`, `tel`, `url`, `number`) and right `inputmode`**: the right mobile keyboard opens. (source: vercel/command.md)
- **Never block pasting**: blocking `paste` breaks password managers. (source: vercel/command.md)
- **`spellcheck="false"` on e-mails, codes and usernames**: no red underline on exact data. (source: vercel/command.md)
- **Checkbox or radio button and label form a single clickable area**: no dead zone between the two. (source: vercel/command.md)
- **Submit button active until the request starts, indicator while sending**: a button greyed out in advance does not say why. (source: vercel/command.md)
- **Inline errors next to the field, focus on the first one on submit**: you see where to fix. (source: vercel/command.md)
- **Placeholder text ending with "…" and showing an example of the format**: it guides without replacing the label. (source: vercel/command.md)
- **`autocomplete="off"` on non-login fields that trigger the password manager**: no off-topic suggestion. (source: vercel/command.md)
- **Warn before leaving a page with unsaved changes**: nothing is lost without warning. (source: vercel/command.md)

## Images and media

- **Explicit `width` and `height` on every `<img>`**: the page does not jump while loading (CLS). (source: vercel/command.md)
- **`loading="lazy"` below the fold**: the first screen loads first. (source: vercel/command.md)
- **`fetchpriority="high"` on the critical first-screen image**: it arrives first. (source: vercel/command.md)
- **Video `autoplay muted loop playsinline` rather than an animated GIF, with a still fallback image**: lighter, and an alternative exists. (source: vercel/command.md)

## Zoom, touch and layout

- **Never `user-scalable=no` or `maximum-scale=1`**: blocking zoom excludes visually impaired users. (source: vercel/command.md)
- **`touch-action: manipulation`**: removes the double-tap delay. (source: vercel/command.md)
- **`-webkit-tap-highlight-color` set on purpose**: no default grey flash on tap. (source: vercel/command.md)
- **`overscroll-behavior: contain` in modals, drawers and panels**: scrolling does not pass to the page behind. (source: vercel/command.md)
- **Drag, swipe, pinch: always an alternative by click and keyboard, unless the gesture is essential**: the gesture alone excludes. (source: vercel/command.md)
- **During a drag: text selection disabled, dragged element `inert`**: no stray selection. (source: vercel/command.md)
- **Full-width layout: `env(safe-area-inset-*)`**: nothing under the notch. (source: vercel/command.md)
- **No unwanted scrollbar: fix the overflow at its source**: a horizontal overflow breaks mobile. (source: vercel/command.md)
- **Flex and grid rather than JavaScript measuring**: the layout holds without a script. (source: vercel/command.md)

## Transitions and animation

- **Respect `prefers-reduced-motion`: reduced variant or animation turned off**: motion can make people sick. (source: vercel/command.md)
- **Animate only `transform` and `opacity`**: the compositor animates them without jank. (source: vercel/command.md)
- **Never `transition: all`, list the properties**: otherwise everything animates, including the unexpected. (source: vercel/command.md)
- **Correct `transform-origin`; in SVG, transform a `<g>` with `transform-box: fill-box`**: the element rotates or grows from the right point. (source: vercel/command.md)
- **Animations interruptible by the user**: an action in progress does not wait for them. (source: vercel/command.md)
- **Automatic motion over 5 seconds next to other content: pause, stop or hide**: it distracts from reading. (source: vercel/command.md)
- **Silent decorative loop stopped under reduced motion**: same rule for decoration. (source: vercel/command.md)

## Typography (adapted to French)

- **"…" (a single character) rather than three dots**: correct spacing, no break between the dots. (source: vercel/command.md)
- **French quotation marks « » with a non-breaking space inside, never straight quotes**: the source asks for typographic quotes, here the French way. (source: vercel/command.md, adapted to French)
- **Non-breaking space between number and unit (`10&nbsp;MB`), in a keyboard shortcut and in a brand name**: they do not split at the end of a line. (source: vercel/command.md)
- **Non-breaking space before ":" and inside quotation marks, narrow non-breaking space (U+202F) before ";", "!", "?"**: high punctuation does not wrap alone to the next line. (source: vercel/command.md, adapted to French)
- **Loading states ending with "…": "Loading…", "Saving…"**: the action is in progress, the text says so. (source: vercel/command.md)
- **`font-variant-numeric: tabular-nums` for number columns and comparisons**: the digits line up. (source: vercel/command.md)
- **`text-wrap: balance` or `pretty` on headings**: no single word on the last line. (source: vercel/command.md)

## Content

- **Containers handle long text: truncation, `line-clamp` or word breaking**: a long name does not break the card. (source: vercel/command.md)
- **Flex child containing text: `min-width: 0`**: otherwise truncation does not work. (source: vercel/command.md)
- **Empty states planned: nothing broken for an empty string or list**: the empty screen is a real state. (source: vercel/command.md)
- **User-entered content: plan for short, medium and very long**: the render holds for all three. (source: vercel/command.md)

## States, hover and navigation

- **Buttons and links have a visible hover state**: you know what reacts. (source: vercel/command.md)
- **Hover, active and focus more contrasted than rest**: the active state shows more than the neutral one. (source: vercel/command.md)
- **The URL reflects the state: filters, tabs, pagination, open panels**: the state can be shared and survives a reload. (source: vercel/command.md)
- **Destructive action: confirmation dialog or undo delay, never immediate**: a misclick destroys nothing. (source: vercel/command.md)

## Dark theme and language

- **Dark theme: `color-scheme: dark` on `<html>`**: scrollbars and fields follow the theme. (source: vercel/command.md)
- **`<meta name="theme-color">` equal to the page background**: the mobile browser bar matches. (source: vercel/command.md)
- **Native `<select>`: explicit `background-color` and `color`**: otherwise unreadable in dark mode on Windows. (source: vercel/command.md)
- **Dates and numbers via `Intl.DateTimeFormat` and `Intl.NumberFormat`, never formatted by hand**: the format follows the language. (source: vercel/command.md)
- **Language detected via `Accept-Language` or `navigator.languages`, not via IP**: the IP gives the location, not the language. (source: vercel/command.md)
- **Brand names, code and identifiers: `translate="no"`**: automatic translation does not distort them. (source: vercel/command.md)

## Performance

- **`<link rel="preconnect">` to font and media domains**: the connection opens earlier. (source: vercel/command.md)
- **Critical fonts: `<link rel="preload" as="font">` and `font-display: swap`**: text shows without waiting for the font. (source: vercel/command.md)
- **Long list (more than 50 items): `content-visibility: auto` or virtualization**: only what is visible gets painted. (source: vercel/command.md)
- **DOM reads and writes batched, never interleaved**: avoids forced layout recalculations. (source: vercel/command.md)

## Scroll-driven pages

Source: `nateherkai/scroll-craft` (MIT, © 2026 Nate Herk), cited as `scroll-craft/` = `nateherkai/scroll-craft/plugins/nateherk-design/skills/scroll-craft/`. Their capture scripts are not run: check with the built-in browser preview (SKILL.md § 4). Build rules: [immersive-scroll.md](immersive-scroll.md), [motion.md](motion.md).

- **A scrolling page has no single state: capture each section at several positions (entry, middle, exit, about six), not at a fixed interval over the whole page**, then look at the captures side by side; a fixed step shifts every position as soon as one section changes height. (source: scroll-craft/references/verify.md)
- **Dead scroll: two positions in a row where nothing changes** → shorten the section or add a landmark, unless a silence is written into the curve. (source: scroll-craft/references/verify.md)
- **Every text reaches full opacity somewhere**: otherwise the window is too narrow or the fades eat it. (source: scroll-craft/references/verify.md)
- **Contrast measured on the composited image, at the worst spot under each line**: the lightest under light text, the darkest under dark text; text at 4.5:1 on the starting image can fail 300 px further. (source: scroll-craft/references/verify.md)
- **Text caught mid-fade in a capture is a real defect**: shorten its exit so it goes from full to gone between two positions, instead of adding captures. (source: scroll-craft/references/verify.md)
- **Horizontal rail: measure `scrollWidth - innerWidth` at 1440 and at 375 px**; a rail narrower than the screen does not move, and nothing flags it. (source: scroll-craft/references/verify.md; scroll-craft/references/devices.md § 3)
- **Reduced motion: the page stays understandable and complete** (nothing removed, rail still scrollable, last screen not empty); it is also the low-bandwidth test. (source: scroll-craft/references/verify.md)
- **Mobile: 375 px and a compact phone (360 × 640)**; pinned scene in `100svh` (the address bar does not make the page jump); hero heading one step smaller below about 700 px; portrait crop of each visual; text that does not bump into the fixed bar; each intermediate state checked (a successful opening can end under a frame that covers the text). (source: scroll-craft/references/verify.md; scroll-craft/references/taste.md; scroll-craft/references/approved-collection.md § 6)
- **Keyboard: tab order equals visual order, visible focus on every background crossed, no focusable element at opacity 0**; in a pinned scene, focus brings the page back to the progress where that control's text is visible (page script); in a rail, it brings the card on screen. (source: scroll-craft/references/verify.md; scroll-craft/references/approved-collection.md § 6)
- **Proof by pixels**: a `transform` or progress value that changes does not prove the image changes; compare captures. (source: scroll-craft/references/approved-collection.md § 7)
- **The right site on the port**: check the served `<title>` before judging, another server may hold the port. (source: scroll-craft/references/verify.md)
- **The desktop browser is not a phone** (iOS video decoding, low-power mode, touch scrolling): say so under "not verified" in the handoff. (source: scroll-craft/references/verify.md)
- **Measured CSS pitfalls**: `max-width` in `ch` on a container is computed on the container's font, not the heading's (heading on six lines); `inset-inline` declared after `left: 50%` resets `left` to `auto`; a `position` rule set on a scene stops it from sticking; `width` overridden in CSS without `height` (or the reverse) keeps the raw HTML attribute, so override both or neither; redefining an ink token on a section without redeclaring `color` leaves the text in the old colour. (source: scroll-craft/references/verify.md; scroll-craft/references/taste.md)
