---
name: design-ui
description: "UX/UI design agent, reusable across projects - guided by your inspirations (images, links, words), it proposes a short direction to validate, then codes a full interface or a section, with no \"AI slop\" look, viewable on localhost; existing project to improve or blank base. Rules drawn from Impeccable, Refero, frontend-design, jakubkrehel, Emil Kowalski, Vercel, taste-skill, Gemini, Chrome modern-web-guidance, MengTo, scroll-craft and DESIGN.md. Triggers: design-ui, design me, build me an interface, build me a section, coded mockup, art direction, redesign, no AI slop, snow rain glass material, DESIGN.md."
---

# design-ui

Sources and licenses: [NOTICE.md](NOTICE.md). Overview:
[README.md](README.md).

## 1. Input

Before anything, have (ask if missing, one question at a time):

- **What is asked**: full interface or section; for which project.
- **Where**: existing project (repo, stack, tokens) or blank base.
- **Inspirations**: images, links or words, each with what is liked; and
  what is disliked. Never guess a taste, details included
  (corners, shadows, button, icons): ask for them on a board.
- **Copy**: validated by a copywriting step (if you have one). Without it,
  say so and ask whether to write it first; otherwise placeholder copy,
  class `placeholder` (dotted underline) and listed in the report; never a
  visible label in the page.
- **Photos**: supplied by the user in the render's `images/`; otherwise
  neutral slots (frame at the right ratio, caption of the expected image).
  No generated images.

## 2. Short direction, validated before any code

Rules: [direction.md](references/direction.md),
[page-plans-by-industry.md](references/page-plans-by-industry.md) and the
signs in [anti-slop.md](references/anti-slop.md), read at this step;
signature material: [materials.md](references/materials.md); the project's
`DESIGN.md` read, then written on validation
([design-md.md](references/design-md.md)). Show on one page: main reference
and 1 to 2 borrowings, token plan (named colors with hex, scale and
contrasts via `tools/palette.mjs`, role of each typeface), text sketch of
the page, each choice tied to its source. Several proposals:
[variants.md](references/variants.md); scroll-driven page:
[immersive-scroll.md](references/immersive-scroll.md). **No code before the
user's "yes".**

## 3. Code

- Rules: [polish.md](references/polish.md),
  [motion.md](references/motion.md); pattern or animation: guide from
  [modern-web.md](references/modern-web.md) first; page plan:
  [page-plans-by-industry.md](references/page-plans-by-industry.md).
- **Blank base**: folder given by the user, otherwise `design/<topic>/` of
  the requesting project (`index.html`, `styles.css`, `images/`), HTML and
  CSS only, Google Fonts, no dependency. Ask whether it is tracked by git
  (throwaway render: gitignored).
- **Existing project**: its stack and tokens, on a branch or a worktree,
  never `main`; its preview command.

## 4. Four passes before showing

Launch the render on localhost first (§ 5). Section only: skip the tests
specific to a full page (hero, first screen, `h1`, skip link).

1. Checklist, clusters, tests and removal test
   [anti-slop.md](references/anti-slop.md); one failing point = rework.
2. Polish (Impeccable) reviewed on the render.
3. [code-checks.md](references/code-checks.md); `designmd lint`
   error-free if a `DESIGN.md` exists.
4. Remove one decorative element.

Check on screen at 1440 and 375 px, first screen and scrolled sections
(built-in browser preview).

## 5. Render on localhost

- Blank base: `design-ui-<topic>` entry in `.claude/launch.json`:
  `python -m http.server <port> --bind 127.0.0.1 -d <folder>`, free port
  between 4450 and 4499; open with the preview.
- Handoff: address, 3 bullets max (gap, placeholder, unverified), one next
  action.

## 6. Guardrails

- No client photos or data in a render; Dribbble and Behance as links
  only, never read by a tool.
- `.env*` never opened; nothing pushed, merged or deployed without the
  user's go.
- Third-party repos: read, never executed; only tools run: those in
  `tools/` and pinned `modern-web-guidance` (NOTICE.md).
- Lesson learned: [references/pitfalls.md](references/pitfalls.md)
  (`symptom → cause → fix`).
