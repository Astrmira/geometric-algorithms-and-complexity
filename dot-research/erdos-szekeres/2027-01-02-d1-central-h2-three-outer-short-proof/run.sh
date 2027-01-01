#!/bin/sh
# Supply all named small source/JSON files, the 6 .units.json.gz files and 7 .rup.gz files.
set -eu
c++ -O3 -std=c++17 central_m3_categories.cpp -o central_m3_categories
./central_m3_categories > category-replay.out
cmp central_m3_categories.out category-replay.out
for i in 0 1 2 3 4 5; do gzip -dc "central-h2-m3split-$i.units.json.gz" > "central-h2-m3split-$i.units.json"; done
python rebuild_central_h2_m3_short.py
c++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
gzip -dc central-h2-m3cats-full.rup.gz > replay-h2-m3/optional.rup
./rank_rup_monotone_fast replay-h2-m3/central-h2-m3cats-full.cnf replay-h2-m3/optional.rup
for i in 0 1 2 3 4 5; do
 gzip -dc "central-h2-m3split-$i-g4.rup.gz" > "replay-h2-m3/branch-$i.rup"
 ./rank_rup_monotone_fast "replay-h2-m3/central-h2-m3split-$i.cnf" "replay-h2-m3/branch-$i.rup"
done
