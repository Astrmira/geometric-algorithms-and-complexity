#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
g++ -std=c++17 -O3 -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
result=$("$d/check")
echo "$result"
test "$result" = '331776 40832 2624 0 '
