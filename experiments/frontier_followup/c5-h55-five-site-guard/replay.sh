#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.tmp.XXXXXXXX)
trap 'rm -f "$d/check"; rmdir "$d"' EXIT
TMPDIR=$(cd "$d";pwd)
export TMPDIR
g++ -std=c++17 -O2 check.cpp -o "$d/check"
("$d/check" < LINK.txt; "$d/check" < K4.txt) | diff - CHECK.txt
