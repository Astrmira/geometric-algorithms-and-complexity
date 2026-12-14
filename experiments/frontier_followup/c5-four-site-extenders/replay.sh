#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
g++ -O2 -std=c++17 -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
"$d/check"
