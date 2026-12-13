# Exactly 25 deletions are also needed for the 547-trace layout

For the [new 547-trace C7 layout](../c7-547-three-site/README.md), an independently verified fractional packing of 42 blockers has weight 73/3 and per-label load at most one. A separate packing has 24 disjoint blockers. In any simultaneous completion, at least 25 labelled coordinates must differ from this layout, even if all ball centers and radii are allowed to change.

Conversely, in the [deletion relaxation](../c7-544-deletion-relaxation-exact/README.md) the existing 25-label deletion set still works. Relative to the original 544 layout, precisely labels 64, 65 and 68 move, and all three are deleted in that certificate. The same 110 sites remain, so the same restricted traces are realizable. This is not a placement of the deleted sites and gives no upper bound on how many labels must move to obtain all 621 full traces.

Run `python -B check.py | diff - CHECK.txt`. Only the discovery step used optimization; this replay checks all rational convex combinations, packing weights, coordinate identities and the inherited upper certificate exactly.
