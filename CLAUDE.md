# Color Palette Generator

## What this is
A simple web page where you type in one hex color and it generates a full color
scale from that color — 10 shades, labeled the way design tools like Tailwind
label them (50 = lightest, 100, 200, 300... up to 900 = darkest). Each shade
shows its own hex code and whether white text or black text would be readable
on top of it, based on the official WCAG accessibility contrast rules.

There's also a button to copy the whole scale as CSS variables, ready to paste
into a project.

## Tech constraints
- Plain HTML, CSS, and JavaScript only.
- No frameworks (no React, Vue, etc.) and no build tools (no npm, no bundlers,
  no compiling anything).
- You should be able to just double-click `index.html` and have it work in
  the browser, with no setup step.

## How to talk to me about this project
I'm a designer who is learning to code — I'm not a professional developer.
When explaining anything about this codebase:
- Use plain, everyday language, not developer jargon.
- If a technical term is unavoidable, explain what it means in a sentence,
  as if talking to someone who's never coded before.
- Prefer explaining the "why" (what problem this solves, what the user sees)
  over the "how" (implementation detail), unless I ask for the how.
