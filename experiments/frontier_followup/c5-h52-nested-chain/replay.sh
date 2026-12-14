#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
g++ -std=c++17 -O2 -I"$f/c5-h55-k4-exterior32" -I"$f/c5-h54-eight-site-one-clique" profiles.cpp -o "$d/profiles"
"$d/profiles" >"$d/all"
diff -u PROFILES.txt "$d/all"
python3 -B check.py <"$d/all" >"$d/log"
diff -u COUNTS.txt "$d/log"
