#!/bin/bash
set -euo pipefail
# Run in packet directory. Set PLANTRI to an existing executable compiled from pinned plantri 5.8 to skip download.
if [ -z "${PLANTRI:-}" ]; then
 d=$(mktemp -d)
 curl -fsSL https://users.cecs.anu.edu.au/~bdm/plantri/plantri58.tar.gz -o "$d/plantri58.tar.gz"
 echo "e78a944116fec9f2c9f5e484206276cc2b0043bae803e9815f4b2683614629b8  $d/plantri58.tar.gz" | sha256sum -c -
 tar -xzf "$d/plantri58.tar.gz" -C "$d"
 echo "3f70de5a3cacc78b2ed25b6a257588da94a518d8ae1dae74bcd0bf259cea07e8  $d/plantri58/plantri.c" | sha256sum -c -
 gcc -O3 "$d/plantri58/plantri.c" -o "$d/plantri"
 PLANTRI="$d/plantri"
fi
for method in primary independent; do
 for n in 7 8 9 10 11 12 13; do
  "$PLANTRI" "$n" | node --max-old-space-size=1024 -e "$(cat "$method-replay.js")" "$n" > "$method-$n-replayed.json"
 done
 node -e 'const fs=require("fs"),assert=require("assert/strict");let m=process.argv[1],data=JSON.parse(fs.readFileSync(m+"-native.json","utf8"));for(let x of data)assert.deepEqual(JSON.parse(fs.readFileSync(m+"-"+x.n+"-replayed.json","utf8")),x);console.log(m+" all 7 sizes exact match")' "$method"
done
