// Checks index.html's safety rules and links without a browser.
// Run from the repository folder: node --test
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

let failures = 0;
const check = (name, ok, got) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : '  ' + got)); if (!ok) failures++; };
const fingerprint = text => 'sha256-' + crypto.createHash('sha256').update(text.replace(/\r\n?/g, '\n'), 'utf8').digest('base64');
const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/)[1];
const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];

check('the style fingerprint in the policy matches the styles', csp.includes(`style-src '${fingerprint(style)}'`), fingerprint(style));
for (const rule of ["default-src 'none'", "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'"])
  check(`the policy includes ${rule}`, csp.includes(rule), csp);
check("the policy allows no scripts and nothing 'unsafe-'", !/script-src|unsafe-/.test(csp), csp);
check('the page has no script, frames, forms or images', !/<(script|iframe|object|embed|form|img)\b/i.test(html));
check('the page loads nothing (no src attributes)', !/\ssrc=/.test(html));

const links = [...html.matchAll(/href="([^"]*)"/g)].map(m => m[1]);
const allowed = /^https:\/\/(wzhang40\.github\.io\/[\w./-]*|github\.com\/wzhang40(\/[\w./-]*)?)$/;
check('every link is https and goes to wzhang40\'s pages or repositories', links.length > 0 && links.every(link => allowed.test(link)),
      links.filter(link => !allowed.test(link)));
check('no link opens a new window', !/target=/.test(html));

const cards = [...html.matchAll(/<details>([\s\S]*?)<\/details>/g)].map(m => m[1]);
const complete = card => /^\s*<summary><a href="https:\/\/wzhang40\.github\.io\/[^"]+">[^<]+<\/a><\/summary>/.test(card) &&
                         /<p>[^<]{20,}<\/p>/.test(card) && /class="source">Source: <a href="https:\/\/github\.com\/wzhang40\//.test(card);
check(`all ${cards.length} entries have a page link as their name, an introduction and a source link`, cards.length > 0 && cards.every(complete),
      cards.filter(card => !complete(card)).map(card => card.slice(0, 80)));
check('every entry is inside a category section', (html.match(/<details>/g) || []).length === cards.length &&
      [...html.matchAll(/<section[\s\S]*?<\/section>/g)].reduce((n, s) => n + (s[0].match(/<details>/g) || []).length, 0) === cards.length);
const pages = cards.map(card => card.match(/href="([^"]+)"/)[1]);
check('no page is listed twice', new Set(pages).size === pages.length, pages);
check('the file is plain ASCII', /^[\x00-\x7F]*$/.test(html));

process.exitCode = failures ? 1 : 0;
