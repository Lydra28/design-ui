# Materials and signature effects

Sources: `MengTo/Skills` (MIT, © 2026 Meng To), folder `agent-skills/`;
`GoogleChrome/modern-web-guidance` (Apache 2.0), `visual-design/` guides.
Modified: rephrased and reorganized. Licences in `../licenses/`.

Cited paths: `mengto/` = `MengTo/Skills/agent-skills/web-design/`,
`mwg/` = `modern-web-guidance/skills/modern-web-guidance/guides/`.

A material (snow, rain, wet glass, metal, paper, moulded plastic) gives
the site a tangible stance. It is the "named stance" of
[anti-slop.md](anti-slop.md) when the direction chooses it, never a decoration
added at the end of a pass.

## When to use one

- **A single signature material per page, named in the validated direction**: it carries the memorable moment; the rest of the page stays calm. (source: mengto/../ui/no-ai-design-slop/SKILL.md; anti-slop.md, boldness in one place only)
- **The material comes from the subject** (snow for a ski resort, rain and glass for the ocean or architecture, paper for publishing): otherwise it sticks onto any product, a sign of AI. (source: mengto/../ui/no-ai-design-slop/ARTICLE.md, Color, Lighting, and Material)
- **Glass only if there is a real front and back** (a panel above a moving scene); on a plain background, it is decoration. (source: mengto/../ui/no-ai-design-slop/ARTICLE.md)
- **Never blur + glow + gradient + border + shadow + noise on the same component**: one layer per role.
- **Rails, flashlight, light sweep, skeuomorphism: signature materials**, exempt from anti-slop's "decorative grid", "halo" and "glow" tells only when the direction names them; one per page. (source: mengto/../ui/no-ai-design-slop/ARTICLE.md, Decorative stacking)
- **Blank base (HTML and CSS only)**: CSS version of the material; WebGL version (Three.js, shader) only if the project already has it or if the user approves the dependency at the direction step. (source: design-ui SKILL.md § 3)
- **Source code of an effect**: read the repo's `SKILL.md` and `assets/`, adapt them in the render; never run a repo script as is. (source: design-ui SKILL.md § 6)

## Rules common to all materials

- **Text, focus and click area stay in the DOM, above the optical pass**: the material is drawn underneath; the label stays sharp while the material reacts. (source: mengto/refract-rain-glass/SKILL.md)
- **The interface stays clickable and keyboard-navigable, WebGL off included**: fallback to a translucent CSS fill. (source: mengto/refract-rain-glass/SKILL.md, mengto/rain-on-controls/SKILL.md)
- **Measure controls after layout, font loading and resize**, and during a hover or drag that transforms them: otherwise the water or snow falls beside them. (source: mengto/rain-on-controls/SKILL.md)
- **Reduced motion = a still image of the material** (frozen water film, snow at rest), not a shortened animation. (source: mengto/render-depth-snow/SKILL.md; mwg/ui-behaviors/motion.md)
- **No light flashing more than three times per second**, whatever the motion preference. (source: mwg/ui-behaviors/motion.md)
- **Continuous animation over 5 s next to content: a way to pause it.** (source: mwg/ui-behaviors/motion.md)
- **Contrast checked at the material's worst point** (light drop on the text, flake on a heading): 4.5:1 body text, 3:1 large text. (source: mwg/visual-design/visual-effects.md)
- **Check in slow motion, at 30 and 60 fps, at 1× and 2×**: streaks crossing the screen on loop, square cut-off in bursts, water passing over a label. (source: mengto/render-depth-snow/SKILL.md, mengto/rain-on-controls/SKILL.md)

## Snow in depth (`render-depth-snow`)

- **The subject sharp first; flakes fine enough that you follow their motion before their shape**: starting radius around 0.06 to 0.17 % of the frame height, mostly small grains. (source: mengto/render-depth-snow/SKILL.md)
- **Radius, rotation, depth and opacity varied independently**; faceted plates that rotate; near the camera, more blur and less opacity; narrower distant haze. (source: mengto/render-depth-snow/SKILL.md)
- **Wind integrated in seconds, trail over ~36 ms limited to six radii**; on a small device, reduce samples before enlarging the flakes. (source: mengto/render-depth-snow/SKILL.md)
- **The depth buffer hides flakes behind the subject.** Three.js, module `assets/snow.mjs`. (source: mengto/render-depth-snow/SKILL.md)

## Rain on buttons (`rain-on-controls`)

- **Each rain streak brings the water you see on the button**: no random splash emitter, it gives the effect away as soon as the button moves. (source: mengto/rain-on-controls/SKILL.md)
- **Impact on the curved edge, ripple running along the edge, a few beads thrown off, rivulet running down, drop that hangs then detaches.** (source: mengto/rain-on-controls/SKILL.md)
- **Irregular cycles of 1.8 to 2.7 s, resting film below the pixel**; never a row of simultaneous drops. (source: mengto/rain-on-controls/SKILL.md)
- **No rain: pass turned off.** Shader `assets/impacts.glsl`, four slots for capsule buttons. (source: mengto/rain-on-controls/SKILL.md)

## Refracting wet glass (`refract-rain-glass`)

- **The glass distorts a real moving scene**: the scene rendered into a texture, read by a separate pass. (source: mengto/refract-rain-glass/SKILL.md)
- **Distortion at the bevelled edge, readable centre**: a striped image behind the button must bend near the edge and stay recognizable in the centre. (source: mengto/refract-rain-glass/SKILL.md)
- **Light chromatic aberration on the edge only** (red and blue shifted in opposite directions), none on the flat face; no extra thick CSS border. (source: mengto/refract-rain-glass/SKILL.md)
- **The glass responds to press (contact area, pressure weight)**, the label stays sharp. Shaders `assets/lens.glsl` and `assets/water.glsl`. (source: mengto/refract-rain-glass/SKILL.md)

## Rails and diagonals (`align-diagonal-guides`)

- **Few rails, aligned on edges that already exist** (header and control edges, text or image column). (source: mengto/align-diagonal-guides/SKILL.md)
- **Diagonals in mirrored SVG, more discreet than the rails, hollow 6 px squares centred at the ends**; non-clickable layer hidden from screen readers. (source: mengto/align-diagonal-guides/SKILL.md)
- **Animation limited to the entry draw and a light gleam**; no horizontal scroll created. Pure CSS and SVG version (`assets/guides.css`). (source: mengto/align-diagonal-guides/SKILL.md)

## Sweep that reveals a panel (`project-scan-ui`)

- **A single clock for the subject's gaze, the light, the panel mask and its letters**: a second CSS timer leaves a light line floating. (source: mengto/project-scan-ui/SKILL.md)
- **The light goes out at the exact frame where the panel is fully revealed**; words appearing every 70 to 105 ms, rule under the first sentence. (source: mengto/project-scan-ui/SKILL.md)
- **Panel held open on hover, focus or drag**; reduced motion: panel opened on demand, without sweep. (source: mengto/project-scan-ui/SKILL.md)

## CSS-only materials (blank base)

- **Frosted glass**: translucent background + `backdrop-filter: blur() saturate()` + light `inset 0 1px 0` highlight at the top; contrast checked on the lightest scene behind. (source: mengto/glass-dark-ui/SKILL.md)
- **Gradient border**: `::before` pseudo-element, `padding: 1px`, `mask` in `exclude` (and `-webkit-mask-composite: xor`); hues taken from the project's palette, never the example's default purple. (source: mengto/glass-dark-ui/SKILL.md; anti-slop.md)
- **Moulded plastic or metal (skeuomorphic), only if the direction names it** (deliberate exception to anti-slop's "no border + highlight + shadow stack"): vertical gradient light at the top, dark at the bottom; 1 px gradient edge; outer shadows for elevation and inner ones for recess; highlight on the top third; pressed state = inverted shadows; transitions of 160 to 240 ms. (source: mengto/skeuomorphic-ui/SKILL.md)
- **Layered neutral shadows**: several thin stacked shadows rather than one big one; a single shadow strength per state; never tinted with a vivid colour. (source: mengto/beautiful-shadows/SKILL.md; mwg/visual-design/visual-effects.md)
- **Flashlight on borders**: a single pointer lights the surface and the nearest bit of border of each card, neighbours included; off on touch, in forced colours and under reduced motion; keyboard focus stays visible. (source: mengto/gradient-border-flashlight/SKILL.md)
- **Liquid shapes that merge**: SVG gaussian blur filter + threshold colour matrix; slow, continuous motion, never jerky, only if it is the signature material; pausable, still version under reduced motion. (source: mengto/gooey-blob-system/SKILL.md)
- **Worn texture, paper, grain**: repeated `mask-image` on the element (the content itself becomes textured); the content stays readable if the mask is not supported. (source: mwg/visual-design/visually-texture-content.md)
- **Lighting by blending**: `mix-blend-mode` or `background-blend-mode` (`soft-light`) contained by `isolation: isolate`. (source: mwg/visual-design/visual-effects.md)
- **Shadow of a non-rectangular shape or a cut-out PNG**: `filter: drop-shadow()`, not `box-shadow`. (source: mwg/visual-design/visual-effects.md)
- **Patterns (stripes, checkerboard, dots) as hard-stop gradients** rather than images: they read CSS variables. (source: mwg/visual-design/visual-effects.md)
- **Gradients and blends `in oklab`** (neutrals, transparencies) or `in oklch` (two saturated hues); never `in srgb` without reason. (source: mwg/visual-design/visual-effects.md)

## Other materials in the repo, to read if the direction chooses them

WebGL or a dependency: to be approved by the user at the direction step. Third-party packages (`metal-fx`, `border-beam`, Shaders library): check licence and version before any reuse.

| Effect | Folder | Needs |
| --- | --- | --- |
| Weather in a 3D scene (rain, storm, lightning) | `web-design/threejs-weather` | Three.js |
| Leaves falling while spinning on their axis | `web-design/falling-leaves` | Three.js |
| Drops on the lens, windscreen | `game-development/build-lens-raindrops` | WebGL |
| Harbour water, reflections, rain rings | `3d/3d-harbour-water` | Three.js |
| Paper (fibres, torn edge) | `3d/3d-paper-material` | Three.js |
| Woven fabric | `3d/3d-cloth-material` | Three.js |
| Paper burning between two pages | `web-design/paper-cinder-transition` | WebGL |
| Fluid ripples under the cursor on an image | `web-design/shaders-cursor-ripples` | WebGPU, Shaders library |
| Liquid metal border | `web-design/liquid-metal-border` | React, `metal-fx` package |
| Light states on edges (loading, selection) | `web-design/beam-glow-states` | React, `border-beam` package |
| Progressive blur at top or bottom | `web-design/progressive-blur` | CSS only |

Meng To's demos: <https://threeui.com/exuvia> (snow, rain, glass),
<https://threeui.com/saltmere> (flashlight).
