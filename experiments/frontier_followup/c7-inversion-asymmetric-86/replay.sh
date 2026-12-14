#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 -B verify.py .. "$tmp"
g++ -O3 -std=c++17 ../c7-inversion-origin-cube-86/orig2.cpp -o "$tmp/census"
for b in top lower1 lower2 mid; do
 "$tmp/census" ../c7-grid-strong-net-75/groups.txt "$tmp/$b" > "$tmp/$b.out"
 printf '%s ' "$b"; tail -1 "$tmp/$b.out"
done
