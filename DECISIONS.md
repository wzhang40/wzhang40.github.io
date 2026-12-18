# Decisions

Principles: https://github.com/wzhang40/workbench/blob/main/PRINCIPLES.md

## D1. A hand-written list with no script (14 December 2026)

- **Context:** The front page lists the pages published from the other repositories.
- **Options:**
  - Build the list automatically from GitHub's API when the page loads: needs a script and network access, depends on GitHub's API, and can't give hand-written introductions.
  - Generate the page with a build tool: an extra tool to trust and maintain.
  - Write the list by hand in plain HTML.
- **Decision:** plain HTML and CSS with no script, and a policy that allows only its own styles.
- **Trade-offs:** A new page has to be added by hand, but it's one copied block, checked by `node --test`.

## D2. Only repositories with a live page, grouped by kind (14 December 2026)

- **Context:** Some repositories (course work, forks of R packages) have no page.
- **Decision:** list only live pages, grouped as Tools, Music and Archive. Each has a one-sentence introduction and a link to its source.
- **Trade-offs:** Repositories without a page aren't shown. The footer links to the GitHub profile for everything else.

## D5. Names only, tap + for details, grouped by topic (18 December 2026)

- **Context:** With 18 pages, the full cards took several screens on a phone. Z asked for most of the list to fit on the smallest supported phone, with names only and details on demand, ordered survival and outdoors first, then travel, tools, science and art.
- **Options:**
  - Tap a name to expand it, with an Open link inside: two taps to reach any app.
  - Tap a name to open the app, and a separate + to expand: one tap to any app, which matters for emergency tools.
- **Decision:** the second, with HTML `<details>` so it needs no script. Names sit in a grid (two columns at 320 px, more on wider screens), and an opened entry spans the full row. Sections, in order: Emergency and outdoors, Travel, Tools, Science and maths, Music, Archive. This replaces D2's grouping (Tools, Music, Science, Archive).
- **Trade-offs:** Introductions are hidden until asked for. At 320 by 568 px the whole list is about two screens instead of about seven.

## D3. Full https links (14 December 2026)

- **Decision:** every link is a full `https://` address, which the tests check.
- **Trade-offs:** The links would need updating if the site moved to a custom domain, but full addresses are explicit and easy to check.

## D4. MIT Licence (14 December 2026)

See the workbench's decision W2: https://github.com/wzhang40/workbench/blob/main/DECISIONS.md
