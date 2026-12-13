# 25 is exact for the 550-trace deletion relaxation

In the [550 layout](../c7-550-full-both/README.md), a new exact packing of 47 five-site blockers totals 73/3, plus a disjoint packing of 24 blockers. For every true completion from this layout at least 25 labelled coordinates must change. There is no restriction on how far they can change or how the ball centers can be reassigned.

The earlier 25-element deletion roster also works at 550, **but not because the surviving coordinates are identical**: the surviving label 79 moved in the latest construction. For that reason the checker constructs and verifies all 71 formerly absent traces directly on the new 110 surviving sites, using 7,810 strict integer-based comparisons. The other 550 traces remain feasible upon deletion because their old full witnesses restrict to the surviving sites. The deletion relaxation optimum is exactly 25. Actual simultaneous relocation of those labels, or some other 25 labels, is still open.

Run `python -B check.py | diff - CHECK.txt`. The projected halfplane code only proposes the centers; `check.py` independently verifies strict inclusion/exclusion and `lower.py` checks the rational blocker load certificate.
