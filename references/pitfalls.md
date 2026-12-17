# design-ui pitfalls

Format: `symptom → cause → fix`.

- Render opened as `file:///` in the preview → page without
  `styles.css` and no screenshot → always go through the localhost server
  (§ 5) before the four passes.
- Direction validated then changed during coding (solid button, photo
  placement) → `page-plans-by-industry.md` read too late → read it at the
  direction step (§ 2).
- `designmd lint` flags the `motion` key as
  "token-like-ignored" → the npm CLI 0.4.0 does not read it (repo spec
  at 0.4.1) → durations and curves in the "Motion" prose, not as tokens.
- Full-screen WebGL effect laid over the buttons → the water
  passes over the labels if an ancestor creates a stacking context → body
  in `::before` (z1), fixed canvas (z2), label (z3), no `transform`
  on the button or its ancestors (`scale` on `::before` and the label).
- Page scrolls horizontally at 375 px even though the table is
  in an `overflow-x: auto` container → the hidden labels
  (`position: absolute`) of the cells escape the container, whose
  containing block is the page → `position: relative` on the scrolling
  container.
- Lighthouse best practices at 96 on a blank base →
  `/favicon.ico` 404 in the console → SVG favicon as `data:` in the
  `<head>` from the first render.
- Direction shown with rounded corners although the user
  rejects them → taste details (radius, shadows, button color,
  icons) chosen without them, colors taken from Figma variables instead of
  styles → board of details and questions before the direction; colors
  read from styles (`getLocalPaintStylesAsync`), gradients included.
