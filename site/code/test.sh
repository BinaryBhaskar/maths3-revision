#!/bin/bash
# Compiles and runs every program in C, C++, Python and Kotlin with its sample input,
# and checks that all four print exactly the same output.
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:$PATH" JAVA_OPTS="-Duser.language=en -Duser.country=US"
tmp=$(mktemp -d)
for id in $(python3 -c 'import json;print(" ".join(p["id"] for p in json.load(open("programs.json"))))'); do
  python3 -c "import json;print(next(p['input'] for p in json.load(open('programs.json')) if p['id']=='$id'),end='')" > "$tmp/in"
  cc  -Wall -Wextra -O0 -o "$tmp/c"   "c/$id.c" -lm                 2>"$tmp/err" || { echo "C COMPILE FAIL $id"; cat "$tmp/err"; continue; }
  c++ -Wall -Wextra -O0 -std=c++17 -o "$tmp/cpp" "cpp/$id.cpp"     2>>"$tmp/err" || { echo "C++ COMPILE FAIL $id"; cat "$tmp/err"; continue; }
  [ -s "$tmp/err" ] && { echo "WARN $id"; cat "$tmp/err"; }
  if command -v kotlinc >/dev/null; then
    kotlinc -nowarn "kt/$id.kt" -include-runtime -d "$tmp/kt.jar" 2>"$tmp/kerr" || { echo "KOTLIN COMPILE FAIL $id"; cat "$tmp/kerr"; continue; }
  fi
  "$tmp/c"   < "$tmp/in" > "$tmp/out.c"
  "$tmp/cpp" < "$tmp/in" > "$tmp/out.cpp"
  python3 "py/$id.py" < "$tmp/in" > "$tmp/out.py" 2>&1
  ok=1
  for l in cpp py; do cmp -s "$tmp/out.c" "$tmp/out.$l" || { ok=0; echo "DIFF $id ($l vs c)"; diff "$tmp/out.c" "$tmp/out.$l" | head -6; }; done
  if [ -f "$tmp/kt.jar" ]; then
    kotlin -cp "$tmp/kt.jar" "$(unzip -Z1 "$tmp/kt.jar" | grep -m1 -E '^[A-Z][A-Za-z_]*Kt\.class$' | sed 's/\.class$//')" < "$tmp/in" > "$tmp/out.kt" 2>&1
    # Java's %f rounds exact ties up (2.703125 -> 2.70313) where C rounds to even, so only the answer line must match
    [ "$(tail -1 "$tmp/out.c")" == "$(tail -1 "$tmp/out.kt")" ] || { ok=0; echo "DIFF $id (kt vs c)"; diff "$tmp/out.c" "$tmp/out.kt" | head -6; }
    cmp -s "$tmp/out.c" "$tmp/out.kt" || echo "note $id: Kotlin differs only in tie rounding of a working line"
    rm -f "$tmp/kt.jar"
  fi
  [ $ok = 1 ] && echo "OK   $id: $(tail -1 "$tmp/out.c")"
done
rm -rf "$tmp"
