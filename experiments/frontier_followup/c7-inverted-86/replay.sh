#!/bin/sh
set -eu
cd "$(dirname "$0")"
r=${1:-..}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -B verify.py "$r" "$tmp/traces"
g++ -O3 -std=c++17 census.cpp -o "$tmp/census"
"$tmp/census" "$r/c7-grid-strong-net-75/groups.txt" "$tmp/traces"
