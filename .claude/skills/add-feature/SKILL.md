---
name: add-feature
description: Use this skill whenever the user asks to add, change, or build a new feature for the Color Palette Generator project. It walks through understanding the request, planning, getting approval, implementing, manual browser testing, and committing/pushing — one step at a time, never skipping ahead.
---

# Add Feature

This project's owner is a designer learning to code (see this project's
CLAUDE.md). Explanations at every step should stay in plain, everyday
language — no unexplained developer jargon.

Follow these steps **in order**, and do not skip or combine steps:

## 1. Understand the request
Read the feature request carefully. If anything about scope, behavior, or
appearance is ambiguous, ask a short clarifying question before moving on.
Re-read this project's `CLAUDE.md` if unsure whether the request fits the
plain HTML/CSS/JS, no-frameworks constraint.

## 2. Write a short plan
Before writing any code, write a brief plan that covers:
- Which files will change (e.g. `index.html`, `style.css`, `script.js`)
- What will change in each, in plain language (what the user will see/do
  differently), not a line-by-line code preview

Keep it short — a few bullet points, not an essay.

## 3. Stop and wait for approval
After presenting the plan, **stop**. Do not write or edit any code yet.
Explicitly ask the user to confirm before proceeding — e.g. "Want me to go
ahead with this?" Wait for a clear yes before continuing to step 4.

## 4. Implement
Once approved, implement exactly what the plan described. Keep changes
scoped to the plan — don't add extra polish or unrelated fixes without
flagging them first.

## 5. Give manual test steps
After implementing, tell the user exactly how to test the change themselves
in their browser — step by step, e.g.:
- "Open `index.html` in your browser (or refresh if it's already open)"
- "Type in [specific input]"
- "Click [specific button]"
- "Confirm you see [specific expected result]"

Do not just say "test it" — spell out the concrete steps and what they
should expect to see.

## 6. Wait for confirmation, then offer a commit message
Wait for the user to confirm the feature works as expected. Once confirmed,
offer a pre-filled commit message summarizing the change in one line (plus
a short body if useful), and ask if they'd like you to commit with it —
don't commit without that confirmation.

## 7. After committing, ask about pushing
After making the commit, ask whether the user wants to push it to GitHub
now. Do not push automatically.
