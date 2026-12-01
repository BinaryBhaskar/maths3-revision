#!/bin/zsh
# Stops the Maths-III revision site server (and its agy tutor processes).
cd "${0:A:h}/site" || exit 1
if [[ -f data/server.pid ]] && kill "$(cat data/server.pid)" 2>/dev/null; then echo "Stopped."; else pkill -f "node server.mjs" && echo "Stopped." || echo "Server was not running."; fi
rm -f data/server.pid
