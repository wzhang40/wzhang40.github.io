# Notes for Claude

This repository follows https://github.com/wzhang40/workbench/blob/main/PRINCIPLES.md (the `safe-dev-principles` skill). In order of priority: safety, the core function, simplicity, portability. MIT licence. Record decisions in DECISIONS.md. Lessons go in the workbench's LESSONS.md, since this repository is small.

## This project

- **What it is:** the front page of https://wzhang40.github.io/. A hand-written list of the pages published from wzhang40's repositories, grouped by topic as a compact grid of names; tapping + on a name shows its one-sentence introduction and source link.
- **Adding a page:** copy a `<details>` block into the right `<section>` in `index.html`, and check the page is live first. Introductions must match the project's own README; don't claim anything it doesn't.
- **Before every commit:** `node --test` passes. After editing the `<style>` block, update its fingerprint (see the README).
- **Must stay true:** no script; every link is `https://` and goes to wzhang40.github.io or github.com/wzhang40; the policy keeps `default-src 'none'` and allows only the style fingerprint.
