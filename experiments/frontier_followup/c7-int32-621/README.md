# All 621 prescribed C7 triples, on one signed 32-bit grid

This is an independent, standalone certificate for the full 135-site
roster, not an assertion that there are no other realizable triples.
No old layout, negative list, LP package or JSON files are needed.
Run `python3 verify.py` (normal assertions enabled).

**Roster.** A site in layer h in 0..4 with ternary word u has index
27h + 9u₁ + 3u₂ + u₃. For layers a<b<c choose endpoint words u,v
differing in exactly the coordinates k strictly between a and c except b.
The middle word takes v before b and u elsewhere. Thus a fixed layer
triple contributes 27·2^(c−a−2) labels. Summing gives 81+216+324=621.
The first 135 rows of grid.txt are the sites in index order; the remaining
621 are centers in lexicographically sorted order of the three site indices.

**Proof.** For each center compute L, the largest squared distance to
a requested site, and H, the smallest squared distance to any other.
The replay verifies H>L and the integer test

    H−L > floor(2·(isqrt(H)+1)/8).

Consequently √H−√L = (H−L)/(√H+√L) > 1/8. Choose the ordinary radius
(√H+√L)/2. All 83,835 signs then have radial clearance greater than 1/16.
Even changing *every* site coordinate, center coordinate and radius
independently by at most 1/80 in these grid units preserves every sign:
the distance minus radius changes by at most (2√3+1)/80 < 1/16.
In particular the open realization region contains a full-dimensional
box; it does not rely on ties or zero-radius balls. The sites remain
distinct since they are distinct integer triples. One may also round
the radii to the nearest multiple of 1/16 instead of perturbing them.

All coordinates fit in signed int32, and the largest squared distance
is 4,544,008,375,829,728,533 < 2^63. For a fixed-width port, widen both
operands to signed int64 *before* subtraction. The three nonnegative
squares and their partial sums fit. The guard divides on the right
rather than multiplying the gap; use an integer square root.

**How the layout was found.** Start from the rational 621 layout,
refit the ball centers inside bounded horizontal search windows, then
move all 135 sites and all 621 centers jointly. In each trust region,
linearize the near-active outer-minus-inner squared-distance gaps and
weight the desired gap roughly in proportion to the inner distance,
to target *radial* clearance even for distant centers. A temporary
violation is allowed during the search. Refit very distant centers,
multiply by 1,061,003 and round to the integer grid. Only the final
integer data and inequalities are used in the proof.
