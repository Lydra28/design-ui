# design-ui

A UX/UI design skill for coding agents (Claude Code and any agent that reads
`SKILL.md`). You give it your inspirations (images, links, words), it proposes
a short art direction for you to approve, then codes a full interface or a
single section you can open on localhost. No generic "AI slop" look.

It works on an existing project (it reads your stack and tokens first) or
from a blank page.

## How it works

1. **Brief**: what to build, where (existing repo or blank), your
   inspirations with what you like and dislike in each, your copy and photos.
   It asks one question at a time when something is missing and never
   guesses a taste.
2. **Short direction, approved before any code**: type, colour, layout,
   material and motion, written so you can say yes or no.
3. **Build**: plain HTML and CSS by default, modern native CSS and motion,
   no dependency you did not approve.
4. **Check**: the rules in `references/code-checks.md` and the anti-slop
   test in `references/anti-slop.md` before showing anything.

## What's inside

- `SKILL.md`: the entry point the agent reads.
- `references/`: the rules, loaded only when the task needs them
  (direction, anti-slop, polish, motion, materials, immersive scroll, page
  plans by industry, variants, modern web, DESIGN.md, code checks,
  pitfalls).
- `tools/`: local helpers, never shipped in a render.

## Install

Copy the folder where your agent looks for skills, for Claude Code:

```bash
git clone https://github.com/lydra28/design-ui ~/.claude/skills/design-ui
```

Or into a project: `.claude/skills/design-ui/`. Then ask for it by name
("design-ui: build me a pricing section") or describe the job.

## Tools

```bash
npm --prefix tools ci                         # once
node tools/palette.mjs "#2f6f4f"              # 11-step OKLCH ramp + WCAG contrast
node --test tools/palette.test.mjs
npm --prefix tools exec -- designmd lint path/to/DESIGN.md
npx -y modern-web-guidance@1.0.3 search "<pattern>"
```

## Sources and license

The rules are rewritten and reorganised from several open-source skills and
guides (Impeccable, Anthropic's frontend-design, Refero, Jakub Krehel, Emil
Kowalski, Vercel, taste-skill, Gemini demolab, Google's design.md, Chrome's
modern-web-guidance, MengTo, scroll-craft). Credits, versions and license
texts: [NOTICE.md](NOTICE.md) and [licenses/](licenses/).

This repository: [Apache License 2.0](LICENSE).
