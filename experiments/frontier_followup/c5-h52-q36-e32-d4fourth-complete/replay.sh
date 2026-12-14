#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=$(CDPATH= cd -- "${FRONTIER:-..}" && pwd)
prior="$f/c5-h52-q36-e32-d4third-complete"
base="$f/c5-h52-q36-e32-degree4-at-most4"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
cmp profiles.hpp /dev/stdin <<S
$(python3 -B profiles.py)
S
if [ "${RECEIPT:-0}" = 1 ]; then
 cp LABELS.txt "$w/LABELS.txt"
else
 build() {
  g++ -std=c++17 -O3 -march=native -I"$base" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$1" -o "$2"
 }
 build "$base/r28.cpp" "$w/core-enum"
 build "$prior/screened.cpp" "$w/prefix-enum"
 "$w/core-enum" > "$w/cores" 2> "$w/core-types"
 awk '$1==53' "$w/core-types" | diff - CORE-TYPE.txt
 "$w/prefix-enum" 1126 1738 prefilter < "$w/cores" > "$w/prefilter" 2>/dev/null
 awk '{n++; if($2>0)a++; if($3==-1)f++; c+=$2} END{print n+0,f+0,n-f-a,a+0,c+0}' "$w/prefilter" | diff - PREFILTER.txt
 [ "${PREFILTER:-0}" != 1 ] || { cat PREFILTER.txt; exit 0; }
 export SHARD_ROOT="$w"
 xargs -P "${JOBS:-4}" -n 2 sh -c '
  set -eu
  d=$SHARD_ROOT; lo=$1; hi=$2
  "$d/prefix-enum" "$lo" "$hi" < "$d/cores" > "$d/$lo-$hi.labels" 2> "$d/$lo-$hi.log"
 ' shard < SHARDS.txt
 : > "$w/LABELS.txt"
 : > "$w/SHARD-COUNTS.txt"
 while read -r lo hi; do
  cat "$w/$lo-$hi.labels" >> "$w/LABELS.txt"
  tail -1 "$w/$lo-$hi.log" | sed 's/ *$//' >> "$w/SHARD-COUNTS.txt"
 done < SHARDS.txt
 cmp LABELS.txt "$w/LABELS.txt"
 cmp SHARD-COUNTS.txt "$w/SHARD-COUNTS.txt"
fi
cp profiles.py profiles.hpp CLASSES.txt "$w/"
cp "$prior/replay.sh" "$w/post.sh"
FRONTIER="$f" RECEIPT=1 sh "$w/post.sh"
