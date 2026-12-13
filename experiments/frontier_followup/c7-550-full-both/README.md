# C7: 550 simultaneous prescribed strict traces, both 012 and 234 complete

Restore the sole trace temporarily lost on the transition from 544 to
549. On the 549 layout move just two middle labels in the positive
y direction by the following exact increments (all other coordinates
and all other labels unchanged):

| Label | dy (carrier units) |
|---:|---:|
| 65 | 512 times 2^-60 |
| 79 | 22528 times 2^-60 |

Starting from the 544 layout, all net offsets are in layer 2 and the
updated offsets in units 2^-60 are:

| Label | dx | dy | dz |
|---:|---:|---:|---:|
| 64 | 2560 | 7680 | -64 |
| 65 | 2048 | 2560 | 0 |
| 67 | 8192 | 8192 | 0 |
| 68 | 4096 | 8192 | 64 |
| 70 | 2048 | 6144 | -16 |
| 71 | 16384 | 16384 | 0 |
| 79 | 0 | 22528 | 0 |

The new layer-124 witness is [52,79,134]. No labels from the 549
layout are lost. Relative to 544, this arrangement adds exactly six
layer-012 traces, no losses. Both 012 and 234 have all 27 prescribed
traces, 124 has 27, and both prior 123 witnesses remain. All 324 original
endpoint witness balls have the identical centers and radii. Complete
classification checks 74,250 strict squared-distance signs. This is
a lower bound from a single rational layout, not an optimality claim,
and old movement lower bounds apply only to their reference layouts.

Replay with the previously published integer classifier:
node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl
