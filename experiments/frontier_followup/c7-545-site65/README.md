# C7: 545 simultaneous strict prescribed traces via one additional middle edit

Start from 544/621. In those exact carrier units move only labelled point
65, in layer 2, by (2^-49,2^-49,0). In the generator this is
2048*(D/E) in each of its first two coordinates. All **324 original**
endpoint balls remain valid at the same centers and radii, all 220 old
nonendpoint traces remain feasible, and the new nonendpoint triple
is [11,38,65] of layer 012. Both old 123 and all 27 layer 234 traces remain.
The complete classifier checks exactly 545*135=73,575 strict squared
distance comparisons on the new arrangement. The generated point set
is still distinct. No global optimality or lower bound on edits for
completion from the new arrangement is asserted.

Replay `node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`
or pass the absolute path to the same earlier all-fast.cjs classifier.
