# C7: 549 simultaneous strict prescribed traces with both 012 and 234 complete

Start from 544/621. Move only six labelled layer-2 points. The exact offset
numerators, in units 2^-60 of the carrier coordinates, are:

| Label | dx | dy | dz |
|---:|---:|---:|---:|
| 64 | 2560 | 7680 | -64 |
| 65 | 2048 | 2048 | 0 |
| 67 | 8192 | 8192 | 0 |
| 68 | 4096 | 8192 | 64 |
| 70 | 2048 | 6144 | -16 |
| 71 | 16384 | 16384 | 0 |

All **324 original** endpoint balls remain valid at the same centers and
radii. Six new 012 triples appear, completing all 27 in that layer; the
124 triple [52,79,134] is lost. Both old 123 and all 27 layer 234 traces
remain. Thus the geometry simultaneously completes both 012 and 234.
The complete classifier checks exactly 549*135=74,115 strict squared
distance comparisons on the new arrangement. The generated point set
is still distinct. No global optimality or lower bound on edits for
completion from the new arrangement is asserted.

Replay `node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`
or pass the absolute path to the same earlier all-fast.cjs classifier.
