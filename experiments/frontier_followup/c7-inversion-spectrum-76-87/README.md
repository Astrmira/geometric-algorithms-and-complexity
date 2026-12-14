# The C7 inversion spectrum contains every integer 76 through 87

Take the first 135 integer sites X and Yᵢ=(Xᵢ−p)/||Xᵢ−p||².
For **almost every sufficiently small fixed horizontal offset** (a,b),
as p=(a,b,z) travels on the single ray −∞<z<0, the strong-net minimum
for bounded balls containing ≥3 sites visits, in order, the subsequence

    87,86,…,77,76,77,…,85,86.

Each listed visit can be taken in a full-dimensional open pole cell.
Thus the intermediate values 83–85 in particular occur on both sides of
the 76 window, arbitrarily near the negative vertical ray. This is an
existence result, not a numerical location of the transitions, monotonicity,
or exclusion of other values. It does not concern the restricted 621 tests.

## A unit-jump lemma for every threshold

Let d≥2 and take n≥d+2 distinct sites in R^d with every d+2 vectors
Vᵢ=(Xᵢ,||Xᵢ||²,1) independent. On the pole space use the walls

    V(p) ∈ span(Vᵢ : i in B),    |B|=d+1.

These are spheres or affine hyperplanes. They contain d+1 distinct sites
and no others, so are smooth and distinct. Call a crossing simple when
transverse to just one wall, away from sites, with all coefficients in
V(p)=Σ_{i∈B} λᵢ Vᵢ nonzero. The exceptional zero coefficients can occur
only at multiple walls: replace a zero's index by any outside index.

For any nonempty label set T, its being the exact trace of an open
bounded ball after inversion is equivalent to a strict linear separator

    ℓ(Vᵢ)>0 on T,   ℓ(Vᵢ)<0 off T,   ℓ(V(p))<0.

Indeed shrink a witnessing radius slightly to clear exterior ties and
substitute the inversion, clearing the positive squared denominator.
Conversely the last inequality gives a negative quadratic coefficient
after inverse substitution; positivity on T gives a genuine ball.
Thus closed balls give the same traces too.

Ignore T if its site signs alone are infeasible. Otherwise put εᵢ=+1
on T and −1 elsewhere. By strict separation from a closed convex cone,
T is **absent** precisely when V(p) belongs to

    K_T = cone(εᵢ Vᵢ : all i).

One direction follows by evaluating any candidate separator. For the
other, a separator nonnegative on the cone and negative at V(p) can be
perturbed by a small positive multiple of a strict site separator.
K_T is full dimensional, pointed by the latter separator, and its facets
are spanned by d+1 generators, exactly that many by independence. Hence
traces are constant on each open cell.

At a simple crossing a changing T must have the crossed hyperplane as
a facet plane of K_T. On B, membership in the facet forces εᵢ=sign λᵢ
by uniqueness and nonvanishing of the coefficients. Off B, the signs
are forced by which side of the plane contains K_T: the generators must
all be strictly on that side. Thus **at most one trace is added and at
most one removed**. For any fixed positive threshold adding a single
qualifying trace increases transversal size by at most one (take one of
its labels), and deletion is the reverse. Comparing via the common
family proves the absolute jump is at most one even when both occur.

## Application and audit

general.cpp checks all 346,700,277 quintuples modulo 2147483647: subtract
the first point in lifted affine coordinates, expand the four-row determinant
along its last row using signed cyclic minors (cycling three columns is
even), and require nonzero residue. Products are below 2^62 in magnitude;
each three-minor term is reduced before accumulation into the final
four-term sum. Nonzero residues imply nonzero integer determinants.
The checker also requires every pair of projected xy vectors to have
nonzero determinant modulo the same modulus, so no vertical plane through
the axis is a wall. Replay: sh replay.sh | diff - CHECK.txt (g++, assertions on).

Consequently the negative axis meets each wall in at most two points.
Choose an off-wall z strictly between −7400000 and −7000000: the
[vertical optimum phase](../c7-vertical-optimum-phase/README.md)
gives 76 there, hence also in a neighborhood. The
[origin cube](../c7-inverted-86/README.md) gives 86 near zero.
At large distance r=||p||, put u=p/r. The similarity taking Yᵢ to
(I−2uuᵀ)(r²Yᵢ+p) gives Xᵢ+O(1/r) uniformly in direction, by expanding
the denominator. Thus [original stability](../c7-grid-exact-87-open-stability/README.md)
gives 87 for all sufficiently distant poles.

Almost every offset near zero misses sites and all projected wall
intersections (finite unions of curves or points), vertical planes
parallel to the ray and projected spherical tangencies. Thus that line
crosses only finitely many walls, all simply. The open-cell sequence
connects the three established values with jumps of at most one,
proving the asserted subsequence without needing to count crossing events.
