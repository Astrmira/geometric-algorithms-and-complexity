#!/bin/sh
# In a directory containing all named sources and the two .rup.gz files.
# Python-SAT version 1.9.dev28; replay does not call solver.
set -eu
python rebuild_central_h2_cnfs.py
c++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
for stem in central-h2-optional-residual-4-6 central-h2-global-residual-4-6-light; do
 gzip -dc "$stem.rup.gz" > "replay-h2/$stem.rup"
 ./rank_rup_monotone_fast "replay-h2/$stem.cnf" "replay-h2/$stem.rup"
done
