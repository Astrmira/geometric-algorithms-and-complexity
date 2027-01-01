#!/usr/bin/env bash
set -euo pipefail
# Run from the directory containing this packet. Exact replay uses Node/BigInt and a C++17 compiler.
OUT="${1:-replay-output}"
mkdir -p "$OUT"
node projective_replay_final.js orders input.json "$OUT/orders.txt"
node projective_banks.js input.json projective-hits.txt "$OUT/bank"
printf '%s  %s\n' \
 ab692f6ef6aeea9afc6071edbbdc549d2b88b2ec23c59c57aa32784a3934dc6b "$OUT/orders.txt" \
 74666cfb03862a0d31e162b10bd7f500723ac7ff9854d9dfb0c80beeb5e89fe2 "$OUT/bank.pos.json" \
 a542cb3209a9fe7fe930e3d2882a5eba48e8120ab5d36bb58b35db0cd8c121b4 "$OUT/bank.neg.json" \
 f398851a6e73cdfd301aaaa0e71b891fa20b2e5db6d7f82b37dd51ebeb999c79 "$OUT/bank.sphere.json" | sha256sum -c -
g++ -O3 -std=c++17 projective_abstract_checked.cpp -o "$OUT/screen"
"$OUT/screen" "$OUT/orders.txt" "$OUT/bank.pos.json" > "$OUT/positive-hits.txt"
"$OUT/screen" "$OUT/orders.txt" "$OUT/bank.neg.json" > "$OUT/negative-hits.txt"
cmp projective-hits.txt "$OUT/positive-hits.txt"
cmp projective-negative-hits.txt "$OUT/negative-hits.txt"
node projective_replay_final.js physical input.json "$OUT/positive-hits.txt" "$OUT/negative-hits.txt" "$OUT/physical.json"
node - "$OUT/physical.json" <<'NODE'
const fs=require('fs'),assert=require('assert');
const expected=[...JSON.parse(fs.readFileSync('positive-physical.json','utf8')),...JSON.parse(fs.readFileSync('negative-physical.json','utf8'))];
assert.deepStrictEqual(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),expected);
console.log('PROJECTIVE_ORBIT_34_RESIDUAL_783_CELLS_EXACT_PASS');
NODE
