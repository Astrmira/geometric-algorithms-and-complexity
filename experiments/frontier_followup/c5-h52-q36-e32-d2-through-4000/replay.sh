#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=$(CDPATH= cd -- "${FRONTIER:-..}" && pwd)
prior="$f/c5-h52-q36-e32-d4third-complete"
base="$f/c5-h52-q36-e32-degree4-at-most4"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
if [ "${RECEIPT:-0}" != 1 ]; then
 build(){
  g++ -std=c++17 -O3 -march=native -I"$prior" -I"$base" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$1" -o "$2"
 }
 build "$base/r28.cpp" "$w/core-enum"
 build enum.cpp "$w/prefix-enum"
 "$w/core-enum" > "$w/core" 2> "$w/coretypes"
 awk '{print $1,$2}' COUNTS.txt > "$w/shards"
 export SHARD_ROOT="$w"
 xargs -P "${JOBS:-4}" -n 2 sh -c '
 set -eu
 d=$SHARD_ROOT; lo=$1; hi=$2
 "$d/prefix-enum" "$lo" "$hi" < "$d/core" > "$d/$lo-$hi.labels" 2> "$d/$lo-$hi.log"
 ' shard < "$w/shards"
 while read -r lo hi; do cat "$w/$lo-$hi.labels"; done < "$w/shards" | diff - LABELS.txt
 while read -r lo hi; do tail -1 "$w/$lo-$hi.log" | sed 's/ *$//'; done < "$w/shards" | diff - COUNTS.txt
fi
cp LABELS.txt CLASSES.txt "$prior/profiles.py" "$prior/profiles.hpp" "$w/"
cp "$prior/replay.sh" "$w/post.sh"
FRONTIER="$f" RECEIPT=1 sh "$w/post.sh"
