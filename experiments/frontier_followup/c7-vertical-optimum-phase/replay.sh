#!/bin/sh
set -eu
cd "$(dirname "$0")"
r=${1:-..}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -B "$r/c7-vertical-window-77/verify.py" "$r"
python3 -B verify.py "$r" "$tmp"
g++ -O3 -std=c++17 census.cpp -o "$tmp/census"
"$tmp/census" groups.txt "$tmp/0" 3
"$tmp/census" groups.txt "$tmp/1" 4
