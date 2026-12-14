#!/bin/sh
set -eu
cd "$(dirname "$0")"
r=${1:-..}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -B verify.py "$r" "$tmp"
q="$r/c7-pole-prisms-lower-80-82"
g++ -O3 -std=c++17 "$q/census.cpp" -o "$tmp/census"
"$tmp/census" "$q/groups.txt" "$tmp/80" 56
"$tmp/census" "$q/groups.txt" "$tmp/81" 55
"$tmp/census" "$q/groups.txt" "$tmp/82" 54
