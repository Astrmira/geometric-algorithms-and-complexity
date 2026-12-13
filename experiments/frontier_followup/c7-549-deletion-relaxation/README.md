# Exactly 25 deletions are also needed for the 549-trace layout

For the [549-trace C7 layout](../c7-549-full-012-234/README.md), an independently checked fractional packing of 52 blockers has weight 73/3 and load at most one per label; a separate packing has 24 disjoint blockers. The certificate tests the exact newer coordinates, includes missing triples in the actual 549 roster only, and applies to every center. Any simultaneous full realization thus moves at least 25 labelled sites from this layout.

Conversely, the existing [25-label deletion relaxation](../c7-544-deletion-relaxation-exact/README.md) applies unchanged. The six new coordinates (64, 65, 67, 68, 70, 71) are all within the published 25-label set. Deleting those 25 therefore leaves the same 110 points as before; the exact same 621 restricted traces are feasible, including the restriction of the 124 triple lost in moving to 549. This is not a placement of the 25 deleted coordinates and does not give an upper bound on moves for the actual full completion.

Run `python -B check.py | diff - CHECK.txt`. Discovery used randomized blocker generation and numerical optimization, but this replay checks only exact rational convex combinations, exact packing loads and the inherited exact upper certificate.
