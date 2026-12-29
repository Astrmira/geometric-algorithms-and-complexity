# Residual A=H excluded through 59/25=2.36, two independent integer square-root replays agree

The sign-independent five-variable compression and exact joint Apollonius contrast proof of `c4-seven-residual-234.md` and `c4-seven-residual-235.md` apply unchanged at G=59/25=2.36. The A=L coloring remains excluded through 19/8.

Two independently implemented exact integer square-root kernels were compiled and used for the same checked-rational interval verifier: the original binary integer search in `c4-seven-residual-235-H5-replay.cpp`, and a new integer Newton iteration in `c4-seven-residual-236-H5-replay-fast.cpp`. The latter independently verifies every computed root by x≤n/x and x+1>n/(x+1), avoiding overflow. Both checked __int128 arithmetic programs terminate exit 0, with **identical deterministic complete tree digest**:
```
nodes 2,714,017; leaves 1,357,009; max depth 47.
E:1, F:1306, H:14610, M:833918, U:351, X:506823.
treePrefix length 2714017,
SHA256 849aedcddafa485030c2b15882f912c76ea39d7429f2e2039b7eebcbcf6ac39f
```
Build and run either C++ source using `g++ -O3 -std=c++20 source.cpp -o check; ./check 59 25`. The JSON includes each leaf and subdivision in its deterministic `treePrefix`; recompute its SHA256 over ASCII to compare with the exact recorded digest. Because this tree is large, the canonical archival result records the digest and deterministic verifier rather than duplicating all 2.7 million tree characters in the prose archive. Both full JSONs were generated and saved in the cloud scratch during verification. No optimizer or floating point participates.

The direct wave-ratio angle candidate is `c4-seven-wave-236-manifest.json` (54 cases, 78 colorings, 690 leaves, 226 splits, 20352 exact positive integer weights). Together with the new residual physical exclusion, this is a complete **candidate** global bound at 2.36, subject to root's independent physical checker replay. The difference to the existing upper construction is now only about 0.0055008384 (0.233% relative to that upper bound).
