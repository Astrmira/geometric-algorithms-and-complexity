# C7: 544 strict traces, the same old endpoint balls, and all layer 234

Starting with the two-middle 540 layout, lower only the local z coordinates
of middle sites 57, 58, 60 and 61 by exactly 12·2^-60. All other
coordinates stay fixed, including the two previously relocated middle
sites 54 and 56. The resulting 135 rational sites are distinct and retain
all 324 original endpoint ball witnesses at their identical centers and
radii. The same two direct genuine 123 balls remain valid.

There are 220 nonendpoint traces: by layer 012:21, 013:54, 023:35,
123:2, 124:27, 134:54, 234:27. Thus all 27 requested 234 traces
are now represented. Exact set subtraction gives *four new labels, zero
regressions* relative to the previous 540 layout; see NEW.txt. These
are all simultaneous on one layout and verified by 73,440 strict
squared-distance comparisons. The 77 excluded prescribed labels are
specific to these coordinates, not a global upper bound.

Replay `node site.cjs`, then
`node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`,
then `python -B summary.py FAST.jsonl | diff - CHECK.txt`.
