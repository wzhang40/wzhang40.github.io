# wzhang40.github.io

The front page of my GitHub Pages: a list of the pages published from my repositories, grouped by topic. It shows only the names, so it fits on a small phone; tap + beside a name for a short introduction and a link to its source.

Live: https://wzhang40.github.io/

The page is plain HTML and CSS, with no script. Its Content Security Policy allows only its own styles, matched by SHA-256 fingerprint, and blocks everything else.

## Adding a page

1. Turn on GitHub Pages in the new repository (**Settings > Pages**, deploy from the `main` branch, root folder). Its page appears at `https://wzhang40.github.io/REPOSITORY/`.
2. In `index.html`, copy a `<details>` block into the right section's `<div class="list">`, or copy a whole `<section>` to start a new category. Change the name, the two links and the introduction.
3. Run `node --test`. It checks that every entry has a page link, an introduction and a source link, and that every link goes to these pages or repositories.

## Changing the styles

If you edit the `<style>` block, update its fingerprint in the Content Security Policy line, or the browser will ignore the styles. This prints it:

```bash
python3 -c "import re,hashlib,base64;h=open('index.html',encoding='utf-8').read();print('sha256-'+base64.b64encode(hashlib.sha256(re.search('<style>(.*?)</style>',h,re.S).group(1).encode()).digest()).decode())"
```

## Other files

| File | What it is |
| --- | --- |
| `DECISIONS.md` | Why the page is built the way it is |
| `CLAUDE.md` | Working notes for Claude |
| `tests/page.test.js` | The checks that `node --test` runs |

## Licence

[MIT](LICENSE)
