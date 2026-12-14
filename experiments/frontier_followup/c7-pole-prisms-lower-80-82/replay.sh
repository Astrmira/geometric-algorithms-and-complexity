#!/bin/sh
set -eu
cd "$(dirname "$0")"
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
python3 -B verify.py "$t"
g++ -std=c++17 -O3 census.cpp -o "$t/census"
"$t/census" groups.txt "$t/wide80" 56
"$t/census" groups.txt "$t/wide81" 55
"$t/census" groups.txt "$t/cube82" 54
