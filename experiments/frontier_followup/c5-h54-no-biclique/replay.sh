#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
g++ -std=c++17 -O3 -march=native -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
for st in 22 21 20 11 10 00; do
  s=${st%?}; t=${st#?}
  case $st in
    22) edges="20 19 18";;
    21|20) edges="20 19 18 17";;
    11) edges="20 19 18 17 16";;
    10) edges="19 18 17";;
    00) edges="19 18";;
  esac
  for e in $edges; do "$d/check" "$s" "$t" "$e" >> "$d/log"; done
done
diff -u COUNTS.txt "$d/log"
