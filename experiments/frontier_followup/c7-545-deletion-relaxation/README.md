# The 545-trace C7 layout still needs at least 25 sites moved to complete

The [545 layout](../c7-545-site65/README.md) changes point 65 relative to the 544 layout. Some old blockers have therefore ceased to apply. The new exact certificate checks 61 signed barycentric blockers at the actual 545 coordinates. Their fractional packing has total 74/3, every label has load at most 1, and each listed missing trace is genuinely among the 76 absent traces of the new layout. Any full realization must move at least 25 labels, even if all ball centers and radii are replaced. There are also 24 disjoint independently verified blockers.

In the weaker [deletion problem](../c7-544-deletion-relaxation-exact/README.md), 25 still suffices: the only coordinate changed by the 545 improvement is label 65, which is among the 25 removed. Therefore both layouts leave the exact same 110 labelled points after deletion; every restricted trace has a strict rational ball by the earlier replay. This proves the relaxation's optimum is 25 from both layouts, not that the removed labels can be relocated to complete the full problem.

Run `python -B check.py | diff - CHECK.txt` for the independent arithmetic checks. The proof uses only the published certificates, not the packing solver.
