// Maths-III revision site: static files + a bridge to the `agy` CLI.
// Each chat thread keeps ONE agy process alive (stream-json over stdin/stdout), so later
// turns skip startup and hit the prompt cache. Idle processes are killed after IDLE_MS.
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, createReadStream } from 'node:fs'
import { homedir, networkInterfaces, tmpdir } from 'node:os'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import qrcode from 'qrcode-generator'
import { basename, delimiter, extname, join, normalize } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('./', import.meta.url))
const PUBLIC = join(ROOT, 'public')
const WORK_DIR = join(ROOT, 'agy')
const DATA = join(ROOT, 'data', 'state.json')
const PORT = Number(process.env.PORT || 5174)
const IDLE_MS = 15 * 60 * 1000
// Phone access: listen on the Wi-Fi too (LAN=0 turns it off). Anything not from this Mac must carry
// the secret key (in the QR code's URL, then an HttpOnly cookie), because /api/run runs code here.
const LAN = process.env.LAN !== '0'
const KEY_FILE = join(ROOT, 'data', 'lan-key')
const LAN_KEY = (() => {
  try { const k = readFileSync(KEY_FILE, 'utf8').trim(); if (/^[0-9a-f]{32,}$/.test(k)) return k } catch {}
  const k = randomBytes(18).toString('hex')
  mkdirSync(join(ROOT, 'data'), { recursive: true }); writeFileSync(KEY_FILE, k + '\n', { mode: 0o600 })
  return k
})()
const isLocal = (req) => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
const keyOk = (k) => typeof k === 'string' && k.length === LAN_KEY.length && timingSafeEqual(Buffer.from(k), Buffer.from(LAN_KEY))
const cookieKey = (req) => (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith('m3k='))?.slice(4)
function lanAddrs() {
  const out = []
  for (const [name, list] of Object.entries(networkInterfaces()))
    for (const a of list || []) if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')) out.push({ name, ip: a.address })
  const rank = (a) => (/^en0$/.test(a.name) ? 0 : /^en\d/.test(a.name) ? 1 : /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.ip) ? 2 : 3)
  return out.sort((a, b) => rank(a) - rank(b))
}
function qrSvg(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make()
  const n = q.getModuleCount(); let d = ''
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#000" d="${d}"/></svg>`
}
function lanInfo() {
  const urls = LAN ? lanAddrs().map((a) => ({ ...a, url: `http://${a.ip}:${PORT}/?k=${LAN_KEY}` })) : []
  return { enabled: LAN, port: PORT, urls }
}
const TURN_TIMEOUT_MS = 6 * 60 * 1000

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' }

// Vendor files served from node_modules.
const VENDOR = {
  '/vendor/marked.js': 'node_modules/marked/lib/marked.umd.js',
  '/vendor/katex.js': 'node_modules/katex/dist/katex.min.js',
  '/vendor/katex.css': 'node_modules/katex/dist/katex.min.css',
  '/vendor/marked-katex.js': 'node_modules/marked-katex-extension/lib/index.umd.js',
}

// ───── agy sessions ─────
const sessions = new Map()

function kill(id) {
  const s = sessions.get(id)
  if (!s) return
  sessions.delete(id)
  clearTimeout(s.idle)
  if (s.turn) { clearTimeout(s.turn.timer); s.turn.emit({ type: 'error', message: 'Session ended.' }) }
  s.proc.kill()
}
const armIdle = (id, s) => { clearTimeout(s.idle); s.idle = setTimeout(() => kill(id), IDLE_MS) }

function toolLabel(u) {
  const name = u.tool_name ?? u.name ?? u.tool?.name ?? 'tool'
  let a = u.input ?? u.args ?? u.arguments ?? u.parameters ?? {}
  if (typeof a === 'string') { try { a = JSON.parse(a) } catch { a = { text: a } } }
  const d = [a.path, a.file_path, a.AbsolutePath, a.TargetFile, a.command, a.CommandLine, a.query, a.Query, a.pattern].find((x) => typeof x === 'string')
  return { name: String(name), detail: d ? String(d).replace(WORK_DIR + '/', '').slice(0, 80) : '' }
}

function startAgy(id, model, resumeId) {
  const args = ['--input-format', 'stream-json', '--output-format', 'stream-json', '--print=', '--sandbox', '--disable-slash-commands']
  if (model) args.push('--model', model)
  if (resumeId) args.push('--conversation', resumeId)
  const proc = spawn('agy', args, { cwd: WORK_DIR, env: process.env, stdio: ['pipe', 'pipe', 'pipe'] })
  const s = { proc, model, conversationId: resumeId,
    send: (text) => proc.stdin.write(JSON.stringify({ event: 'user', message: { role: 'user', content: text } }) + '\n') }

  const finish = (ev) => {
    const t = s.turn
    if (!t) return
    clearTimeout(t.timer)
    s.turn = undefined
    t.emit({ ...ev, seconds: Math.round((Date.now() - t.started) / 100) / 10 })
    armIdle(id, s)
  }
  s.finish = finish

  createInterface({ input: proc.stdout }).on('line', (line) => {
    let e
    try { e = JSON.parse(line) } catch { return }
    if (e.event === 'init') { s.conversationId = e.conversation_id ?? s.conversationId; return }
    const t = s.turn
    if (!t) return
    if (e.event === 'step_update') {
      const u = e.step_update ?? {}
      if (u.step_type === 'agent_response' && u.text_delta) t.emit({ type: 'delta', text: u.text_delta })
      else if (u.step_type === 'tool' && u.state === 'ACTIVE') t.emit({ type: 'tool', count: ++t.tools, ...toolLabel(u) })
    } else if (e.event === 'result') {
      const r = e.result ?? {}
      s.conversationId = r.conversation_id ?? s.conversationId
      if (r.status === 'SUCCESS') finish({ type: 'done', conversationId: s.conversationId })
      else finish({ type: 'error', message: r.error ?? `agy finished with status ${r.status}` })
    }
  })
  let stderr = ''
  proc.stderr.on('data', (d) => { stderr = (stderr + d).slice(-2000) })
  proc.on('error', (err) => { finish({ type: 'error', message: `Could not start agy: ${err.message}` }); sessions.delete(id) })
  proc.on('exit', (code) => {
    if (sessions.get(id) === s) sessions.delete(id)
    finish({ type: 'error', message: `agy exited (${code}). ${stderr.trim().split('\n').pop() ?? ''}` })
  })
  sessions.set(id, s)
  armIdle(id, s)
  return s
}

// `agy models`, cached for a day.
let models = { at: 0, list: [] }
let listing
function listModels() {
  if (models.list.length && Date.now() - models.at < 864e5) return Promise.resolve(models.list)
  listing ??= new Promise((resolve) => {
    const proc = spawn('agy', ['models'], { cwd: WORK_DIR, stdio: ['ignore', 'pipe', 'ignore'] })
    let out = ''
    proc.stdout.on('data', (d) => { out += d })
    const timer = setTimeout(() => proc.kill(), 60_000)
    const done = () => {
      clearTimeout(timer); listing = undefined
      const list = out.split('\n').map((l) => l.split('\t')).filter((c) => c.length >= 2 && /^[\w.:-]+$/.test(c[0].trim()))
        .map(([id, label]) => ({ id: id.trim(), label: label.trim() }))
      if (list.length) models = { at: Date.now(), list }
      resolve(list)
    }
    proc.on('error', done); proc.on('exit', done)
  })
  return listing
}

// ───── run C / Python locally (practice programs) ─────
const CODE = join(ROOT, 'code')
// feed: give stdin one line at a time, when the program seems to be waiting (output ends in a prompt
// with no newline, or it has gone quiet), and record where each line went in. The Code tab shows those
// lines in the output like a terminal would. `out` stays the plain stdout, so Check compares the same text.
function exec(cmd, args, { stdin = '', cwd, timeout = 5000, env, feed = false } = {}) {
  return new Promise((resolve) => {
    const proc = spawn(cmd, args, { cwd, stdio: ['pipe', 'pipe', 'pipe'], env: env ? { ...process.env, ...env } : process.env })
    let out = '', err = '', killed = false, done = false
    const events = [], cap = (s, d) => (s.length > 100_000 ? s : s + d)
    let last = Date.now()
    proc.stdout.on('data', (d) => {
      const t = String(d); out = cap(out, t); last = Date.now()
      if (feed && out.length < 100_000) { const e = events.at(-1); if (e && 'o' in e) e.o += t; else events.push({ o: t }) }
    })
    proc.stderr.on('data', (d) => { err = cap(err, d) })
    proc.stdin.on('error', () => {})
    let lines = [], tick = null
    if (feed) {
      lines = stdin.replace(/\r/g, '').split('\n'); if (lines.at(-1) === '') lines.pop()
      const t0 = Date.now()
      tick = setInterval(() => {
        if (done) return
        if (!lines.length) { clearInterval(tick); proc.stdin.end(); return }
        const quiet = Date.now() - last
        // a prompt like "Enter n: " → answer quickly; otherwise wait for a pause. Before any output at all
        // (Kotlin's JVM is still starting) wait longer, so the input doesn't show up before the prompt.
        const prompt = out && !out.endsWith('\n')
        const ready = prompt ? quiet >= 25 : out ? quiet >= 150 : Date.now() - t0 >= 2500
        if (!ready) return
        const l = lines.shift(); events.push({ i: l }); last = Date.now()
        proc.stdin.write(l + '\n')
      }, 10)
    } else proc.stdin.end(stdin)
    const timer = setTimeout(() => { killed = true; proc.kill('SIGKILL') }, timeout)
    const fin = (r) => { done = true; clearTimeout(timer); clearInterval(tick); resolve(feed ? { ...r, events } : r) }
    proc.on('error', (e) => fin({ code: -1, out, err: err + e.message, killed }))
    proc.on('close', (code) => fin({ code, out, err, killed }))
  })
}
// C/C++: make stdout unbuffered so prompts arrive before the program waits for input (a pipe is fully buffered)
const UNBUF_C = '#include <stdio.h>\n__attribute__((constructor)) static void m3_unbuf(void) { setvbuf(stdout, NULL, _IONBF, 0); }\n'
// Kotlin: print() without a newline isn't flushed by System.out; run main through an autoflushing, unbuffered stream
const KT_LAUNCH = 'object M3Run { @JvmStatic fun main(args: Array<String>) { System.setOut(java.io.PrintStream(java.io.FileOutputStream(java.io.FileDescriptor.out), true)); val c = Class.forName("MainKt"); try { c.getMethod("main", Array<String>::class.java).invoke(null, args as Any) } catch (e: java.lang.reflect.InvocationTargetException) { throw e.cause ?: e } } }\n'
async function runCode(lang, code, stdin) {
  const dir = mkdtempSync(join(tmpdir(), 'm3run-'))
  try {
    const t0 = Date.now()
    const KILLED = '\nKilled: took too long (infinite loop?)'
    if (lang === 'c' || lang === 'cpp' || lang === 'kt') {
      const T = {
        c: { src: 'main.c', cc: 'cc', args: ['-Wall', '-O0', '-o', 'main', 'main.c', 'm3_unbuf.c', '-lm'], need: 'a C compiler (xcode-select --install)', extra: ['m3_unbuf.c', UNBUF_C] },
        cpp: { src: 'main.cpp', cc: 'c++', args: ['-Wall', '-O0', '-std=c++17', '-o', 'main', 'main.cpp', 'm3_unbuf.cpp'], need: 'a C++ compiler (xcode-select --install)', extra: ['m3_unbuf.cpp', UNBUF_C] },
        kt: { src: 'main.kt', cc: 'kotlinc', args: ['main.kt', 'm3run.kt', '-include-runtime', '-d', 'main.jar'], need: 'Kotlin (brew install kotlin)', extra: ['m3run.kt', KT_LAUNCH] },
      }[lang]
      const cc = which(T.cc)
      if (!cc) return { stage: 'compile', ok: false, out: '', err: `Can't run ${lang === 'kt' ? 'Kotlin' : lang === 'cpp' ? 'C++' : 'C'}: install ${T.need}, then restart the site.` }
      writeFileSync(join(dir, T.src), code); writeFileSync(join(dir, T.extra[0]), T.extra[1])
      const c = await exec(cc, T.args, { cwd: dir, timeout: lang === 'kt' ? 60000 : 15000 })
      const cerr = c.err.replaceAll(dir + '/', '')
      if (c.code !== 0) return { stage: 'compile', ok: false, out: '', err: cerr + (c.killed ? '\nKilled: the compiler took too long' : '') }
      // Kotlin: a file main.kt with fun main() compiles to class MainKt; JAVA_OPTS keeps %.4f using a decimal point
      const r = lang === 'kt'
        ? await exec(which('kotlin') || 'kotlin', ['-cp', 'main.jar', 'M3Run'], { cwd: dir, stdin, feed: true, timeout: 10000, env: { JAVA_OPTS: '-Duser.language=en -Duser.country=US -Xshare:auto' } })
        : await exec(join(dir, 'main'), [], { cwd: dir, stdin, feed: true, timeout: 8000 })
      return { stage: 'run', ok: r.code === 0 && !r.killed, out: r.out, events: r.events, err: (cerr ? 'Warnings:\n' + cerr + '\n' : '') + r.err.replaceAll(dir + '/', '') + (r.killed ? KILLED : ''), ms: Date.now() - t0 }
    }
    writeFileSync(join(dir, 'main.py'), code)
    const r = await exec('python3', ['-I', '-u', 'main.py'], { cwd: dir, stdin, feed: true, timeout: 8000 })
    return { stage: 'run', ok: r.code === 0 && !r.killed, out: r.out, events: r.events, err: r.err.replaceAll(dir + '/', '') + (r.killed ? KILLED : ''), ms: Date.now() - t0 }
  } finally { rmSync(dir, { recursive: true, force: true }) }
}

// ───── on-device speech to text (whisper.cpp) ─────
// Uses `whisper-cli` (brew install whisper-cpp) and the first ggml model found:
// $WHISPER_MODEL, site/models/, ~/.cache/whisper/, ~/Library/Application Support/*/whisper/ (e.g. Recordly), Homebrew's share dir.
const which = (cmd) => [...(process.env.PATH || '').split(delimiter), '/opt/homebrew/bin', '/usr/local/bin']
  .map((d) => join(d, cmd)).find((f) => existsSync(f)) ?? null
function findWhisperModel() {
  const env = process.env.WHISPER_MODEL
  if (env && existsSync(env)) return env
  const AS = join(homedir(), 'Library', 'Application Support')
  const dirs = [join(ROOT, 'models'), join(homedir(), '.cache', 'whisper'), '/opt/homebrew/share/whisper-cpp', '/usr/local/share/whisper-cpp']
  try { for (const app of readdirSync(AS)) dirs.push(join(AS, app, 'whisper'), join(AS, app, 'models')) } catch {}
  const rank = (f) => ['large-v3-turbo', 'large', 'medium', 'small', 'base', 'tiny'].findIndex((k) => f.includes(k)) >>> 0
  for (const d of dirs) {
    let files; try { files = readdirSync(d).filter((f) => /^ggml-.+\.bin$/.test(f) && !/silero|vad/.test(f)) } catch { continue }
    files = files.filter((f) => statSync(join(d, f)).size > 3e7).sort((a, b) => rank(a) - rank(b))
    if (files.length) return join(d, files[0])
  }
  return null
}
let stt
const sttInfo = () => (stt ??= { cli: which('whisper-cli'), model: findWhisperModel() })
// biases spelling of subject words
const STT_PROMPT = 'Numerical methods: Liebmann, Gauss-Seidel, Gauss-Jordan, Jacobi, Runge-Kutta, RK4, Newton-Raphson, regula falsi, bisection, Simpson 1/3, Simpson 3/8, trapezoidal, Weddle, Lagrange, Newton forward and backward difference, Stirling, Bessel, Laplace, Poisson, Crank-Nicolson, Bender-Schmidt, Taylor series, Euler, Milne, Adams, least squares.'
async function transcribe(buf) {
  const { cli, model } = sttInfo()
  if (!cli || !model) return { error: 'On-device speech is not set up (needs whisper-cli and a ggml model).' }
  const dir = mkdtempSync(join(tmpdir(), 'm3stt-'))
  try {
    writeFileSync(join(dir, 'a.wav'), buf)
    const r = await exec(cli, ['-m', model, '-l', 'en', '-nt', '-np', '-t', '4', '--prompt', STT_PROMPT, '-f', join(dir, 'a.wav')], { timeout: 90_000 })
    if (r.code !== 0) return { error: `whisper failed: ${r.err.trim().split('\n').pop()}` }
    const text = r.out.replace(/\[(BLANK_AUDIO|MUSIC|NOISE|SILENCE)[^\]]*\]|\((?:silence|music|noise)[^)]*\)/gi, '').replace(/\s+/g, ' ').trim()
    return { text }
  } finally { rmSync(dir, { recursive: true, force: true }) }
}
const readRaw = (req, max = 30e6) => new Promise((resolve, reject) => {
  const chunks = []; let n = 0
  req.on('data', (c) => { n += c.length; if (n > max) { reject(new Error('too large')); req.destroy() } else chunks.push(c) })
  req.on('end', () => resolve(Buffer.concat(chunks)))
})

// ───── http ─────
const readBody = (req, max = 2e6) => new Promise((resolve, reject) => {
  let body = ''
  req.on('data', (c) => { body += c; if (body.length > max) { reject(new Error('too large')); req.destroy() } })
  req.on('end', () => { try { resolve(body ? JSON.parse(body) : {}) } catch (e) { reject(e) } })
})
const json = (res, code, data) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)) }

function serveFile(res, file) {
  if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('Not found'); return }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' })
  createReadStream(file).pipe(res)
}

// ───────── progress: one shared copy, changed by small patches, pushed live to every open page ─────────
let STATE = (() => { try { return JSON.parse(readFileSync(DATA, 'utf8')) } catch { return {} } })()
delete STATE.savedAt
let REV = Date.now()
const LISTENERS = new Set()
const BAD_KEY = new Set(['__proto__', 'constructor', 'prototype'])
function setPath(obj, path, v, del) {
  if (!Array.isArray(path) || !path.length || path.length > 6 || path.some((k) => typeof k !== 'string' || BAD_KEY.has(k))) return
  let o = obj
  for (const k of path.slice(0, -1)) { if (!o[k] || typeof o[k] !== 'object' || Array.isArray(o[k])) { if (del) return; o[k] = {} } o = o[k] }
  const last = path[path.length - 1]
  if (del) delete o[last]; else o[last] = v
}
let writeTimer
function commit(client) {
  REV++
  clearTimeout(writeTimer)
  writeTimer = setTimeout(() => { mkdirSync(join(DATA, '..'), { recursive: true }); writeFileSync(DATA, JSON.stringify(STATE, null, 2)) }, 200)
  const msg = `data: ${JSON.stringify({ rev: REV, client })}\n\n`
  for (const r of LISTENERS) r.write(msg)
  return REV
}
setInterval(() => { for (const r of LISTENERS) r.write(': ping\n\n') }, 25000).unref()
const flushState = () => { clearTimeout(writeTimer); try { writeFileSync(DATA, JSON.stringify(STATE, null, 2)) } catch {} }

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  const p = decodeURIComponent(url.pathname)
  try {
    if (!isLocal(req)) {
      const k = url.searchParams.get('k')
      if (keyOk(k)) {
        url.searchParams.delete('k')
        res.writeHead(302, { 'set-cookie': `m3k=${LAN_KEY}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000`, location: url.pathname + url.search })
        return res.end()
      }
      if (!keyOk(cookieKey(req))) {
        res.writeHead(403, { 'content-type': 'text/html; charset=utf-8' })
        return res.end('<!doctype html><meta name="viewport" content="width=device-width"><body style="font:17px system-ui;padding:2rem;max-width:30rem;margin:auto"><h2>Maths·III</h2><p>Scan the QR code on your Mac to connect: open the site there and click the phone icon at the top.</p>')
      }
    }
    if (p === '/api/lan') {
      if (!isLocal(req)) return json(res, 403, { error: 'Only from this Mac.' })
      const info = lanInfo()
      if (url.searchParams.get('fmt') === 'txt') {
        res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' })
        if (!info.urls.length) return res.end(info.enabled ? 'Phone: no Wi-Fi network found.\n' : 'Phone access is off (LAN=0).\n')
        const q = qrcode(0, 'L'); q.addData(info.urls[0].url); q.make()
        return res.end(`On your phone (same Wi-Fi), scan this or open:\n${info.urls[0].url}\n${q.createASCII(1, 2)}\n`)
      }
      return json(res, 200, { ...info, urls: info.urls.map((u) => ({ ...u, svg: qrSvg(u.url) })) })
    }
    if (p === '/api/chat' && req.method === 'POST') {
      const { threadId, text, conversationId, model, fresh } = await readBody(req)
      if (typeof threadId !== 'string' || typeof text !== 'string' || !text.trim()) return json(res, 400, { error: 'threadId and text required' })
      let s = sessions.get(threadId)
      // after an edit / rewind / fork the old agy conversation is stale: start a new one
      if (s && fresh && !s.turn) { kill(threadId); s = undefined }
      if (s && (s.model || '') !== (model || '')) { kill(threadId); s = undefined }
      if (s?.turn) return json(res, 409, { error: 'Still answering the previous message.' })
      s ??= startAgy(threadId, model || '', typeof conversationId === 'string' ? conversationId : undefined)
      res.writeHead(200, { 'content-type': 'application/x-ndjson', 'cache-control': 'no-cache', 'x-accel-buffering': 'no' })
      const emit = (ev) => { res.write(JSON.stringify(ev) + '\n'); if (ev.type === 'done' || ev.type === 'error') res.end() }
      const session = s
      s.turn = { emit, started: Date.now(), tools: 0, timer: setTimeout(() => { session.finish({ type: 'error', message: 'Timed out after 6 minutes.' }); kill(threadId) }, TURN_TIMEOUT_MS) }
      clearTimeout(s.idle)
      res.on('close', () => { if (session.turn?.emit === emit && !res.writableEnded) { /* client left: let agy finish quietly */ session.turn.emit = () => {} } })
      s.send(text)
      return
    }
    if (p === '/api/chat/stop' && req.method === 'POST') { const { threadId } = await readBody(req); kill(threadId); return json(res, 200, { ok: true }) }
    if (p === '/api/warm' && req.method === 'POST') {
      const { threadId, conversationId, model } = await readBody(req)
      if (typeof threadId === 'string' && !sessions.has(threadId)) startAgy(threadId, model || '', conversationId || undefined)
      return json(res, 200, { ok: true })
    }
    if (p === '/api/stt' && req.method === 'GET') { const { cli, model } = sttInfo(); return json(res, 200, { ok: !!(cli && model), model: model ? basename(model) : null }) }
    if (p === '/api/stt' && req.method === 'POST') {
      const r = await transcribe(await readRaw(req))
      return json(res, r.error ? 500 : 200, r)
    }
    if (p === '/api/models') return json(res, 200, { models: await listModels() })
    if (p === '/api/code') {
      const list = JSON.parse(readFileSync(join(CODE, 'programs.json'), 'utf8'))
      for (const prog of list) {
        prog.c = readFileSync(join(CODE, 'c', prog.id + '.c'), 'utf8')
        prog.py = readFileSync(join(CODE, 'py', prog.id + '.py'), 'utf8')
        prog.cpp = readFileSync(join(CODE, 'cpp', prog.id + '.cpp'), 'utf8')
        prog.kt = readFileSync(join(CODE, 'kt', prog.id + '.kt'), 'utf8')
      }
      return json(res, 200, list)
    }
    if (p === '/api/run' && req.method === 'POST') {
      const { lang, code, stdin } = await readBody(req)
      if (!['c', 'cpp', 'py', 'kt'].includes(lang) || typeof code !== 'string') return json(res, 400, { error: 'lang and code required' })
      return json(res, 200, await runCode(lang, code, typeof stdin === 'string' ? stdin : ''))
    }
    if (p === '/api/state/sync') {
      if (req.method === 'GET') return json(res, 200, { rev: REV, state: STATE })
      if (req.method === 'POST') {
        const { client, set, del } = await readBody(req, 16e6)
        if (!Array.isArray(set) || !Array.isArray(del)) return json(res, 400, { error: 'set and del required' })
        for (const [path, v] of set) setPath(STATE, path, v)
        for (const path of del) setPath(STATE, path, undefined, true)
        return json(res, 200, { rev: commit(typeof client === 'string' ? client : '') })
      }
    }
    if (p === '/api/state/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', 'x-accel-buffering': 'no' })
      res.write(`retry: 2000\ndata: ${JSON.stringify({ rev: REV, client: '' })}\n\n`)
      LISTENERS.add(res); req.on('close', () => LISTENERS.delete(res))
      return
    }
    if (p === '/api/state') {
      if (req.method === 'GET') return json(res, 200, STATE)
      if (req.method === 'PUT') {
        // old pages (loaded before live sync) send their whole copy: merge it in instead of replacing,
        // so they can't wipe changes made on another device
        const body = await readBody(req)
        if (body && typeof body === 'object') for (const [k, v] of Object.entries(body)) {
          if (v && typeof v === 'object' && !Array.isArray(v) && STATE[k] && typeof STATE[k] === 'object') Object.assign(STATE[k], v)
          else if (k !== 'savedAt') STATE[k] = v
        }
        commit('')
        return json(res, 200, { ok: true })
      }
    }
    if (VENDOR[p]) return serveFile(res, join(ROOT, VENDOR[p]))
    if (p.startsWith('/vendor/fonts/')) return serveFile(res, join(ROOT, 'node_modules/katex/dist/fonts', p.slice('/vendor/fonts/'.length).replace(/[^\w.-]/g, '')))
    const file = normalize(join(PUBLIC, p === '/' ? 'index.html' : p))
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); res.end(); return }
    return serveFile(res, file)
  } catch (e) {
    if (!res.headersSent) json(res, 500, { error: String(e?.message ?? e) })
  }
}).listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`Maths-III site: http://localhost:${PORT}`)
  for (const u of lanInfo().urls) console.log(`  phone (${u.name}): ${u.url}`)
  listModels().catch(() => {})
})

process.on('exit', flushState)
process.on('SIGINT', () => { for (const id of [...sessions.keys()]) kill(id); process.exit(0) })
process.on('SIGTERM', () => { for (const id of [...sessions.keys()]) kill(id); process.exit(0) })
