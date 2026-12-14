#!/bin/sh
set -eu
cd "$(dirname "$0")"
r=${1:-..}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -B verify.py "$r" "$tmp"
g++ -O3 -std=c++17 census.cpp -o "$tmp/census"
"$tmp/census" groups.txt "$tmp/79" 6
"$tmp/census" groups.txt "$tmp/78" 5
