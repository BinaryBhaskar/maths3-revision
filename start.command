#!/bin/zsh
# Double-click (or run ./start.command) to start the Maths-III revision site.
cd "${0:A:h}/site" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
URL=http://localhost:5174

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is missing. Install it from https://nodejs.org (LTS) or with: brew install node"
  read -k1 "?Press any key to close…"; exit 1
fi
command -v clang   >/dev/null 2>&1 || echo "Note: no C compiler, so the Code tab can't run C. Install it with: xcode-select --install"
command -v python3 >/dev/null 2>&1 || echo "Note: python3 not found, so the Code tab can't run Python."
command -v kotlinc >/dev/null 2>&1 || echo "Note: no Kotlin compiler, so the Code tab can't run Kotlin. Install it with: brew install kotlin"
command -v agy     >/dev/null 2>&1 || echo "Note: the agy CLI is not on PATH, so the 'Ask agy' tutor won't work. Everything else does."

if [[ ! -d node_modules/katex || package.json -nt node_modules ]]; then
  echo "Installing dependencies (first run only)…"
  npm install --no-audit --no-fund || exit 1
  touch node_modules
fi
# rebuild the notes if the source parts changed
if [[ ! -f public/notes.json ]] || [[ -n "$(find ../parts tools agy/sources/handwritten_transcribed.md -newer public/notes.json 2>/dev/null)" ]]; then
  node tools/build-notes.mjs || exit 1
fi

if curl -fs "$URL/api/state" >/dev/null 2>&1; then
  echo "Already running at $URL"
else
  mkdir -p data
  nohup node server.mjs >> data/server.log 2>&1 &
  echo $! > data/server.pid
  for i in {1..40}; do curl -fs "$URL/api/state" >/dev/null 2>&1 && break; sleep 0.25; done
  echo "Started at $URL (log: site/data/server.log)"
fi
curl -fs "$URL/api/lan?fmt=txt" 2>/dev/null
open "$URL"
