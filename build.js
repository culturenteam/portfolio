#!/usr/bin/env node
/**
 * build.js — inject shared partials (nav, footer) into every HTML page.
 *
 * Usage:  node build.js
 *
 * Partials live in _partials/. Each HTML file marks its injectable zones:
 *   <!-- #NAV -->   ...   <!-- /NAV -->
 *   <!-- #FOOTER --> ...  <!-- /FOOTER -->
 *
 * The {{root}} placeholder is replaced with the correct relative prefix
 * per file depth: '' for root-level pages, '../' for works/ pages.
 *
 * To add a new case study:
 *   1. Add a <a> entry to _partials/nav.html (inside #works-menu)
 *   2. Run:  node build.js
 *   All pages update in one shot.
 */

const fs   = require('fs');
const path = require('path');

// ── Load partials ─────────────────────────────────────────────────────────────
const NAV            = fs.readFileSync(path.join(__dirname, '_partials/nav.html'),            'utf8');
const FOOTER         = fs.readFileSync(path.join(__dirname, '_partials/footer.html'),         'utf8');
const FOOTER_MINIMAL = fs.readFileSync(path.join(__dirname, '_partials/footer-minimal.html'), 'utf8');

// Pages that use the minimal footer (contact page — links already on page)
const MINIMAL_FOOTER_PAGES = new Set(['contacts.html']);

// ── Helpers ───────────────────────────────────────────────────────────────────
function rootFor(absPath) {
  const rel   = path.relative(__dirname, absPath);
  const depth = rel.split(path.sep).length - 1;
  return depth > 0 ? '../'.repeat(depth) : '';
}

function render(template, root) {
  return template.replace(/\{\{root\}\}/g, root);
}

/**
 * Replace content between open/close markers (markers are preserved).
 * Returns html unchanged if markers are not found.
 */
function inject(html, partial, open, close) {
  const start = html.indexOf(open);
  const end   = html.indexOf(close);
  if (start === -1 || end === -1) {
    return null; // markers not found
  }
  return (
    html.slice(0, start + open.length) +
    '\n' + partial.trimEnd() + '\n' +
    html.slice(end)
  );
}

// ── Discover HTML files ───────────────────────────────────────────────────────
const rootFiles  = fs.readdirSync(__dirname)
  .filter(f => f.endsWith('.html'))
  .map(f => path.join(__dirname, f));

const worksDir   = path.join(__dirname, 'works');
const worksFiles = fs.existsSync(worksDir)
  ? fs.readdirSync(worksDir).filter(f => f.endsWith('.html')).map(f => path.join(worksDir, f))
  : [];

const allFiles = [...rootFiles, ...worksFiles];

// ── Inject & write ────────────────────────────────────────────────────────────
let updated = 0;

allFiles.forEach(file => {
  const root    = rootFor(file);
  const base    = path.basename(file);
  const footer  = MINIMAL_FOOTER_PAGES.has(base) ? FOOTER_MINIMAL : FOOTER;

  let html = fs.readFileSync(file, 'utf8');
  const original = html;

  const withNav    = inject(html, render(NAV,    root), '<!-- #NAV -->',    '<!-- /NAV -->');
  const withFooter = inject(withNav ?? html, render(footer, root), '<!-- #FOOTER -->', '<!-- /FOOTER -->');
  html = withFooter ?? withNav ?? html;

  const hasMarkers = withNav !== null || withFooter !== null;

  if (!hasMarkers) {
    console.log(`  ⚠  ${path.relative(__dirname, file)}  (no markers — run node init-partials.js first)`);
  } else if (html !== original) {
    fs.writeFileSync(file, html, 'utf8');
    console.log(`  ✓  ${path.relative(__dirname, file)}`);
    updated++;
  } else {
    console.log(`  ·  ${path.relative(__dirname, file)}  (up to date)`);
  }
});

console.log(`\n  Done — ${updated}/${allFiles.length} files updated.\n`);
