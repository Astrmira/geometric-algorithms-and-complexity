# Complete p=5 three-column affine menu, by 25 strict 3D balls

All 15 labels (x,y), x=0,1,2 and y in F₅, admit the full
25-query menu y=c+jx. The certificate is integer: maximum absolute
site coordinate 200, center coordinate 416, squared radius 225427.
All 375 signed squared-distance tests have slack at least 12.
In particular this closes the one-pair hole of a previous layout by
**changing the sites**, not by contradicting its infeasibility test.
This is strict incidence, not a simultaneous boundary realization.

## Structure

An endpoint pair A_i,B_k forces c=i, j=(k−i)/2 and midpoint
label (i+k)/2. Thus the requested triples form the cyclic Latin
square up to relabelling. Each site occurs five times, each
cross-column pair exactly once, no within-column pair at all.
A circular placement in which every triple occupies at most two
runs is impossible: each would consume an adjacency unique to
that triple, but 25>15. In particular these are not cubic-curve
sites, on which the residual has positive fourth derivative.

Negation of field labels preserves each column and sends query
(c,j) to (−c,−j). The layout implements this by the genuine spatial
half-turn (X,Y,Z)↦(−X,−Y,Z). Three fixed sites lie on the axis.
The remaining twelve sites form six pairs. The zero query is axial;
the other 24 balls form twelve pairs. Thus **nine site representatives
and thirteen ball representatives suffice**. For any odd prime p
the same symmetry ansatz has three axial sites and 3(p−1)/2
site pairs, one axial query and (p²−1)/2 ball pairs. On the
nonzero query orbits exactly 3(p−1)/2 contain a zero label (one
of the three columns); the other (p−1)(p−2)/2 contain no fixed
site. The count does not imply feasibility for other p.

For fixed sites a ball exists exactly when a center C satisfies
2 C·(b−a)<||b||²−||a||² for every target a and outsider b.
Then take the squared radius between the maximum target and
minimum outsider squared distances. The search moved orbit
representatives, tested these center inequalities and reduced
the center magnitudes after integer rounding. No solver output
is trusted in the proof.

## Exact replay

In full.txt the first 15 lines are x y X Y Z and the next 25 are
c j Cx Cy Cz R². Run python3 check.py, no dependencies. The replay
checks every query including the paired copies, every site, and
the realization of the half-turn on both lists.
