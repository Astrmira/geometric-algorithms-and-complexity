#!/bin/sh
# Requires Python-SAT 1.9.dev28 for cardinality encoding; no solver calls.
set -eu
python restore.py
tar -xzf h3-d2-all-branch-proofs.tar.gz
c++ -O3 -std=c++17 h3_branch_reduce.cpp -o h3_branch_reduce
c++ -O3 -std=c++17 h3_branch_verify.cpp -o h3_branch_verify
c++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
for lo in $(seq 0 10 190); do
 hi=$((lo+10)); [ "$hi" -le 195 ] || hi=195
 python replay_h3_deficit2_branches.py "$lo" "$hi"
 for i in $(seq "$lo" "$((hi-1))"); do rm -f "replay-d2-case-$i.cnf" "replay-d2-case-$i.units" "replay-d2-case-$i.rup"; done
done
