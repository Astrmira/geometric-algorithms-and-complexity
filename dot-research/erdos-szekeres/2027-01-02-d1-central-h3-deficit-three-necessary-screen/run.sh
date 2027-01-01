#!/bin/sh
# Python-SAT 1.9.dev28 cardinality encoder; no solver calls.
set -eu
python restore.py
g++ -O3 -std=c++17 central_h3_deficit2_screen.cpp -o screen
./screen 3 > central-h3-deficit3-strong.out
g++ -O3 -std=c++17 central_h3_order_screen.cpp -o order-screen
./order-screen < central-h3-deficit3-strong.out > central-h3-deficit3-order.out
g++ -O3 -std=c++17 central_h3_rank_propagation.cpp -o prop-screen
./prop-screen < central-h3-deficit3-order.out > central-h3-deficit3-prop.out
sha256sum -c expected-screen.sha256
python rebuild_h3_deficit3_bridge.py got.cnf
g++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o checker
gzip -dc central-h3-deficit3-bridge-optional.rup.gz > additions.rup
./checker got.cnf additions.rup
