#!/bin/sh
set -eu
python -B verify_bank.py
python -B verify_orbits.py
for c in 0 1 2 5 6 10 18; do
 cp bank.json "case-$c/bank.json"
 python -B verify_native_up.py "case-$c/manifest.json"
done
