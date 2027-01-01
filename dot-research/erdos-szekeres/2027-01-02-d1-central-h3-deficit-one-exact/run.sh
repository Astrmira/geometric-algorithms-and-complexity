#!/bin/sh
set -eu
python restore.py
cp central-h3-one-deficit-cases.json cases-expected.json
python central_h3_one_deficit.py
cmp cases-expected.json central-h3-one-deficit-cases.json
for i in 0 1 2 3 4 5; do gzip -dc "central-h3-one-deficit-$i.units.json.gz" > "central-h3-one-deficit-$i.units.json"; done
python rebuild_h3_one_deficit.py
c++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
for i in 0 1 2 3 4 5; do
 gzip -dc "central-h3-one-deficit-$i.rup.gz" > "replay-h3-one-deficit/$i.rup"
 ./rank_rup_monotone_fast "replay-h3-one-deficit/central-h3-one-deficit-$i.cnf" "replay-h3-one-deficit/$i.rup"
done
