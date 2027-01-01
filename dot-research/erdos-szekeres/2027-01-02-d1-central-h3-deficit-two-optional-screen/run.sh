#!/bin/sh
set -eu
c++ -O3 -std=c++17 central_h3_deficit2_screen.cpp -o central_h3_deficit2_screen
./central_h3_deficit2_screen 2 > replay-strong.out
cmp central-h3-deficit2-strong.out replay-strong.out
python verify_h3_deficit2_screen.py
python rebuild_h3_deficit2_optional.py
c++ -O3 -std=c++17 rank_rup_monotone_fast.cpp -o rank_rup_monotone_fast
gzip -dc central-h3-deficit2-optional.rup.gz > replay-h3-deficit2/optional.rup
./rank_rup_monotone_fast replay-h3-deficit2/optional.cnf replay-h3-deficit2/optional.rup
