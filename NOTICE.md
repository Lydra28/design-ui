# Sources and licenses

design-ui, copyright 2026 lydra28, Apache License 2.0 (see [LICENSE](LICENSE)).

The rules in `references/` are rephrased and reorganized from the sources
below (read on 2026-11-30, never executed). No file is copied verbatim;
short excerpts are in quotes. License texts in [licenses/](licenses/).

| Source | License | Used in | Text |
| --- | --- | --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus and contributors) | Apache 2.0, modified | anti-slop, direction, polish, motion | `impeccable-LICENSE.txt`, `impeccable-NOTICE.md` |
| [anthropics/skills, frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Apache 2.0, modified | anti-slop, direction | `anthropics-skills-LICENSE.txt` |
| [referodesign/refero_skill](https://github.com/referodesign/refero_skill) | MIT, © 2026 Refero | anti-slop, direction | `refero-LICENSE.txt` |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | MIT, © 2026 Jakub Krehel | polish, variants | `jakubkrehel-skills-LICENSE.txt` |
| [emilkowalski/skills, emil-design-eng](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | MIT | motion | `emilkowalski-skills-LICENSE.txt` |
| [vercel-labs/agent-skills, web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | MIT stated in the README, no LICENSE file in the repo | code-checks | none |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT, © 2026 Leonxlnx | page-plans-by-industry, code-checks | `taste-skill-LICENSE.txt` |
| [google-gemini/demolab, gemini-frontend-design](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design) (commit `6a5e364`, read on 2026-12-07) | Apache 2.0, modified | anti-slop, direction, motion | `gemini-demolab-LICENSE.txt` |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) (commit `db977b3`, read on 2026-12-07) | Apache 2.0, modified | design-md | `design-md-LICENSE.txt` |
| [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) (commit `9eb7c28`, read on 2026-12-07) | Apache 2.0, modified | modern-web, materials, motion | `modern-web-guidance-LICENSE.txt` |
| [MengTo/Skills](https://github.com/MengTo/Skills) (commit `ce62413`, read on 2026-12-07): `ui/no-ai-design-slop`, `ui/audit-ai-design-slop`, `web-design/` (Exuvia and materials) | MIT, © 2026 Meng To | anti-slop, direction, materials | `mengto-skills-LICENSE.txt` |
| [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) (commit `75d81f7`, read on 2026-12-15): skill `scroll-craft` | MIT, © 2026 Nate Herk | immersive-scroll, motion, code-checks, variants, page-plans-by-industry | `scroll-craft-LICENSE.txt` |

Executed tool (not a borrowed rule): [culori](https://github.com/Evercoder/culori)
4.0.2, MIT, installed by npm in `tools/`, license in
`licenses/culori-LICENSE.txt`.

Other executed tools:

- [`@google/design.md`](https://www.npmjs.com/package/@google/design.md)
  0.4.0, Apache 2.0, installed by npm in `tools/` (exact version):
  `lint`, `diff`, `export` of a `DESIGN.md`.
- [`modern-web-guidance`](https://www.npmjs.com/package/modern-web-guidance)
  1.0.3, Apache 2.0, run with `npx` at a pinned version: `search` and
  `retrieve` of guides, nothing written into the project.

scroll-craft: the `scrollcraft.js` engine, scripts (`doctor`, `serve`,
`shoot`, `encode`, `kie`) and image or video generation are neither
borrowed nor run.

The Impeccable repo also includes ehmo/platform-design-skills content
(MIT, iOS and Android files): not used here.

Apache 2.0 "modified": content rephrased, reorganized by theme, partially
used. Anti-slop checklist: the author's own.
