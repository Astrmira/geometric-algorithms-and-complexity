#!/bin/sh
set -eu
node d1_insertions.js input.json samples.json
node sector_weight_search.js input.json samples.json weight
node sector_coeff_search.js weight.data.json coeff-s0.json
node sector_coeff_search.js weight.data.json coeff-alls.json all
sha256sum input.json samples.json weight.data.json weight.result.json coeff-s0.json coeff-alls.json