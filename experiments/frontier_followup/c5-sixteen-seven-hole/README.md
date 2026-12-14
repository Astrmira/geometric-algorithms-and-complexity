# A physical 16-site near cover and its single-relocation obstruction

This is a search checkpoint, **not** a proof of $H_{16}=12$ or a
claim of optimality. The integer points in `check.py` give exactly
85 full pair traces, 208 full triple traces, and exactly seven
exceptions among 4,368 five-sets to containing a full triple.
All 8,008 six-sets contain one. Hence $\tau_3=11$; the seven
exceptional complements are precisely the seven minimum strong nets.
The pair count need not satisfy any bound conditional on $\tau_3=12$.

**No replacement of a single site by any point can reach 12.** Recompute
the full triple traces after each deletion, allowing formerly absent
triples to appear. Every one of the sixteen resulting 15-site sets
still has a triple-free five-set. Adding one arbitrary point cannot
create a full trace inside those five old labels: restrict its ball
to the old sample. Thus the search must change at least two sites.
For the net interpretation, a ball containing more than three sites
can be tightened, perturbed generically and shrunk to its first three.

The search started with note 39's fifteen points plus an extra point
and varied the entire configuration, not just the last point. A
one-point line scan at fixed 15 uses old four-contact spheres and
three-contact planes as events: a pair may extend to a triple at the
moving site, and old triples may be lost or recovered. We selected
low uncovered counts under randomized auxiliary weights and then
rounded and scaled to integers. The search and its approximate
scores are not used by the proof.

Run `python3 -B check.py` for a standard-library integer replay.
For every four sites the determinant is nonzero; every other site
is strictly inside or outside their sphere. Include all possible
choices of boundary ties, realizable by a tiny affine perturbation
of the power function since the four sites are affinely independent.
Conversely the closed signed inequalities for any realizable nonempty
trace in the four coefficients of $b\cdot x+c-\|x\|^2$ form a
nonempty pointed polyhedron (the affine site rows span four dimensions),
so a vertex exists and has four independent contacts. This proves
completeness, not just the existence of the listed traces. Every
perturbed power containing a site has strictly positive squared
radius and represents a bounded open ball. Same verification on
each deletion. Labels are zero-based.
