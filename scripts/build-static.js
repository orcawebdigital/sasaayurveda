// Builds a fully static copy of the site into ./dist (every page as a flat .html file, relative links).
// Usage: node scripts/build-static.js   (used for the live preview; the Node server stays the main way to host)
const fs = require('fs'), path = require('path');
const { pages, layout } = require('../lib/site');
const root = path.join(__dirname, '..'), out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
const cp = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const pub = path.join(root, 'public');
walk(pub).forEach(f => cp(f, path.join(out, path.relative(pub, f))));
const file = p => (p === '/' ? 'index' : p.replace(/^\//, '').replace(/\//g, '-')) + '.html';
const fix = h => h.replace(/(href|src)="(\/[^"]*)"/g, (m, a, u) => /^\/(img|css|js|fonts)\//.test(u) ? `${a}="${u.slice(1)}"` : `${a}="${file(u.split('#')[0] || '/')}${u.includes('#') ? '#' + u.split('#')[1] : ''}"`);
for (const p of Object.keys(pages)) {
  let h = fix(layout(p, pages[p]));
  if (p === '/') { // main page is wrapped by the preview host, so drop document tags
    h = h.replace(/<!doctype html><html[^>]*><head>/i, '').replace(/<meta charset="utf-8">|<meta name="viewport"[^>]*>/g, '').replace('</head>', '').replace(/<body[^>]*>/, '<script>document.body.dataset.page="home"</script>').replace(/<\/body><\/html>\s*$/, '');
  }
  fs.writeFileSync(path.join(out, file(p)), h);
}
const css = path.join(out, 'css/style.css'); fs.writeFileSync(css, fs.readFileSync(css, 'utf8').replace(/url\(\/fonts\//g, 'url(../fonts/'));
for (const j of ['app.js', 'hero.js']) { const f = path.join(out, 'js', j); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/"\/img\//g, '"img/').replace(/src="\/img\//g, 'src="img/').replace(/href="\/(order|products)"/g, (m, x) => `href="${x}.html"`)); }
console.log('built', Object.keys(pages).length, 'pages');
