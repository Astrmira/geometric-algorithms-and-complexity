# Full independent root overlay check

2026-12-31: fresh copy of verified T7955 union400 parent plus 33 new source files. `python3 -B replay-v7.py manifest-ancestor-wave2.json` exit 0; C2 1240 / C3 1857 remaining hashes exactly match manifest, total 3097. Pinned old base and every overlay increment checked, 33,742 leaves, 14,763 branches and 2,571,861 positive weights, five other classes remain closed. Independent-variable projection counterexamples not added as closures. For replay build on T7955 and its referenced immutable ancestors. No global G11 closure.
