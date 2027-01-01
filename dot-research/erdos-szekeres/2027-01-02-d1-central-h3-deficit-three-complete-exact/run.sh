#!/bin/sh
# Python-SAT 1.9.dev28 cardinality encoder only; no solver calls.
set -eu
python restore.py
tar -xzf h3-d3-all-branch-proofs.tar.gz
g++ -O3 -std=c++17 h3_branch_reduce.cpp -o h3_branch_reduce
g++ -O3 -std=c++17 h3_branch_verify.cpp -o h3_branch_verify
g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
python replay_h3_deficit3_branches.py "${1:-0}" "${2:-1858}"
