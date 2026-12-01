#!/bin/bash
# Compiles and runs every program in C and Python with its sample input; prints the last lines of each.
cd "$(dirname "$0")"
tmp=$(mktemp -d)
for id in $(python3 -c 'import json;print(" ".join(p["id"] for p in json.load(open("programs.json"))))'); do
  inp=$(python3 -c "import json,sys;print(next(p['input'] for p in json.load(open('programs.json')) if p['id']=='$id'),end='')")
  cc -Wall -Wextra -O0 -o "$tmp/$id" "c/$id.c" -lm 2>"$tmp/err" || { echo "COMPILE FAIL $id"; cat "$tmp/err"; continue; }
  [ -s "$tmp/err" ] && { echo "WARN $id"; cat "$tmp/err"; }
  c=$(printf "%s" "$inp" | "$tmp/$id" | tail -2)
  p=$(printf "%s" "$inp" | python3 "py/$id.py" 2>&1 | tail -2)
  if [ "$c" == "$p" ]; then echo "OK   $id: $(echo "$c" | tr '\n' ' ')"; else echo "DIFF $id"; echo " C : $c"; echo " PY: $p"; fi
done
rm -rf "$tmp"
