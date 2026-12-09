// Builds the hosted copy (static, no server) into ../hosted/dist for Vercel.
// Only public/ and the reference programs go in: never data/ (progress, chats, LAN key), agy/ or models/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
const site = new URL('..', import.meta.url).pathname, out = join(site, '..', 'hosted', 'dist')
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
for (const f of ['app.js', 'app.css', 'notes.json', 'hub.js', 'hub.css', 'md.js', 'sims.js', 'sims2.js', 'circ.js', 'figs.js']) cpSync(join(site, 'public', f), join(out, f))
writeFileSync(join(out, 'data.js'), readFileSync(join(site, 'public', 'data.js'), 'utf8').replace("'Review the mock with agy'", "'Review the mock'"))
cpSync(join(site, 'public', 'content'), join(out, 'content'), { recursive: true })
mkdirSync(join(out, 'vendor'), { recursive: true })
// the same vendor files the local server serves (server.mjs VENDOR + KaTeX fonts)
const nm = join(site, 'node_modules')
const VENDOR = { 'marked.js': 'marked/lib/marked.umd.js', 'katex.js': 'katex/dist/katex.min.js', 'katex.css': 'katex/dist/katex.min.css', 'marked-katex.js': 'marked-katex-extension/lib/index.umd.js' }
for (const [k, v] of Object.entries(VENDOR)) cpSync(join(nm, v), join(out, 'vendor', k))
cpSync(join(nm, 'katex/dist/fonts'), join(out, 'vendor/fonts'), { recursive: true })
const hosted = (f) => readFileSync(join(site, 'public', f), 'utf8')
  .replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">\n  <script>window.M3_STATIC = 1</script>')
const code = join(site, 'code'), progs = JSON.parse(readFileSync(join(code, 'programs.json'), 'utf8'))
for (const p of progs) for (const l of ['c', 'py', 'cpp', 'kt']) p[l] = readFileSync(join(code, l, `${p.id}.${l}`), 'utf8')
writeFileSync(join(out, 'code.json'), JSON.stringify(progs))
for (const f of ['index.html', 'maths.html']) writeFileSync(join(out, f), hosted(f))
cpSync(join(site, 'tools', '403.html'), join(out, '403.html'))
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
console.log('Built', out)
