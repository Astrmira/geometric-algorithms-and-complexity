#!/bin/sh
set -eu
p="$(pwd)"
d="$(mktemp -d)"
trap 'rm -rf "$d"' EXIT
g++ -std=c++20 -O3 "$p/augment.cc" -o "$d/augment"
"$d/augment" 18 > "$d/AUGMENT.txt"
diff -u "$p/AUGMENT.txt" "$d/AUGMENT.txt"
