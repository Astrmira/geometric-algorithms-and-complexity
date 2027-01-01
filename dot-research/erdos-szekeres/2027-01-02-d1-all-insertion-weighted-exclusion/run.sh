#!/bin/sh
set -eu
OUT="${1:-replay-output}"
mkdir -p "$OUT"
node d1_insertions.js input.json "$OUT/samples.json"
node sector_weight_search.js input.json "$OUT/samples.json" "$OUT/weight"
node sector_coeff_search.js "$OUT/weight.data.json" "$OUT/coeff-s0.json"
node sector_coeff_search.js "$OUT/weight.data.json" "$OUT/coeff-alls.json" all
sha256sum "$OUT/samples.json" "$OUT/weight.data.json" "$OUT/weight.result.json" "$OUT/coeff-s0.json" "$OUT/coeff-alls.json"
