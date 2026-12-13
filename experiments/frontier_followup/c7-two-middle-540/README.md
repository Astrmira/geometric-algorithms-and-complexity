# C7: 540 strict traces, including two genuine middle-only balls

Use the signed macro 536 arrangement and move exactly two middle-layer
sites to the following Euclidean coordinates, in normalized carrier units:

* Site 54: (648725594, 93717310, 54930830)/2^28.
* Site 56: (7366819157, −838673631, 14407209)/2^28.

All other coordinates remain fixed, with **135 distinct sites**. The
two moves are macroscopic, no longer simple normal offsets. The
**same 324 endpoint ball witnesses** survive: every point inequality
is checked with their original centers and radii. The exact unconstrained
strict-ball audit yields a further **216** nonendpoint traces, for a
total of **540/621**. Exactly 81 prescribed traces fail on these
particular coordinates, not any general lower obstruction.

There are now **two genuine layer-123 traces**: (27,54,81) and
(29,56,83). Both are checked by direct inside/outside squared-distance
comparison over all 135 sites, using the own-slot endpoint-equidistance
center and a radius *smaller* than the endpoint distances; the exact
radius can be the midpoint of the inside and outside extrema. This
direct witness does not depend on the feasibility classifying algorithm.
The new points were found by insertion into the intersection/avoidance
constraints of the old witness balls and their respective candidate
123 ball, then rounded and checked exactly. Neither discovery solver
nor numerical tolerances are used by the proof.

| Layers | Realized | Prescribed |
|---|---:|---:|
| 012 | 19 | 27 |
| 013 | 54 | 54 |
| 023 | 35 | 54 |
| 123 | 2 | 27 |
| 124 | 27 | 54 |
| 134 | 54 | 54 |
| 234 | 25 | 27 |

Exact replay: `node site.cjs` checks the endpoint/nonendpoint direct
certificates. Then use
`node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`
and `python -B summary.py FAST.jsonl | diff - CHECK.txt` for the
complete 621-trace classification. The older literal `all.cjs` is an
optional slower independent elimination, not needed for the direct
strict checks. No result claims a solution for all 621.
