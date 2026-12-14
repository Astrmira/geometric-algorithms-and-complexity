#!/bin/sh
set -eu
cd "$(dirname "$0")"
t=$(mktemp -d)
trap 'rm -rf "$t"' EXIT
g++ -O3 -std=c++17 general.cpp -o "$t/general"
"$t/general" <"${1:-..}/c7-int32-621/grid.txt"
