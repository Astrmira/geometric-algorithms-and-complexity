# C7: 536 of 621 strict traces on the signed macro carrier variant

This exact rational configuration keeps **135 distinct sites** and all
**324 endpoint traces**; **212** of the **297** other specified traces
are strictly realized on the same site arrangement. The prior exact
arbitrary-center classifier proves 85 failures for these coordinates
only. This is not an upper bound across all 135-site configurations.

Starting from the macro-spaced 529 variant, set all routing masks to
**78**, keep left carrier group starts **[2,16,30]** and right starts
**[2,22,42]**, and shift middle-layer sites by group using the signed
heights **[−8,−8,+8]ε** on both carriers, ε=2^-60. The sign is measured
outward from each carrier: the low and middle groups move inward,
and the high group outward. The grouping is by a on the left carrier
and by c on the right carrier. This changes every middle site's height;
it is not the previous high-only rule. The source rechecks all 43,740
strict endpoint point classifications with the preserved witness
projection times. All min slack statements are exact.

| Nonendpoint layers | Realized | Prescribed |
|---|---:|---:|
| 012 | 21 | 27 |
| 013 | 54 | 54 |
| 023 | 33 | 54 |
| 123 | 0 | 27 |
| 124 | 25 | 54 |
| 134 | 54 | 54 |
| 234 | 25 | 27 |

Use the exact integer feasibility classifier in
`c7-516-exact-layout/all-fast.cjs` (each positive directly revalidated
by the maximum inside/minimum outside squared distance, the 85 negatives
from exact projected halfplanes). On the displayed layout this comprises
72,360 strict site classifications across the 536 positive traces:
`node check.cjs ../c7-516-exact-layout/all-fast.cjs | diff - FAST.jsonl`;
`python -B summary.py FAST.jsonl | diff - CHECK.txt`.
For a second independent, slower full-elimination replay, run the
previous packet's `all.cjs` instead and pass its receipt as the second
argument to summary.py. No claim is made about 123 in any different
geometry or about the remaining general realization problem.
