# C7: 547 simultaneous strict prescribed traces via one additional middle edit

Start from 544/621. Move only three labelled layer-2 points: 64 and 65
by (2^-49,2^-49,0), and 68 by (2^-48,2^-48,0), in the exact carrier units.
Equivalently these are 2048 and 4096 times (D/E,D/E,0) in the generator. All **324 original**
endpoint balls remain valid at the same centers and radii, all 220 old
nonendpoint traces remain feasible, and the three new nonendpoint triples
are [10,37,64], [11,38,65], and [14,41,68], all of layer 012. Both old 123 and all 27 layer 234 traces remain.
The complete classifier checks exactly 547*135=73,845 strict squared
distance comparisons on the new arrangement. The generated point set
is still distinct. No global optimality or lower bound on edits for
completion from the new arrangement is asserted.

Replay `node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`
or pass the absolute path to the same earlier all-fast.cjs classifier.
