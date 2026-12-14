# A global vector-circulation reduction and the sharp limit of depth-order pruning

Take **any** n points p_u in real d-space and any finite list of tests
S_i. Write P_u=(p_u,1). The shared-height relaxation asks for one
H_u per point and affine functions f_i such that f_i(p_u)−H_u is
strictly positive on S_i and strictly negative elsewhere. Ordinary
balls have H_u=‖p_u‖², f_i(p)=2c_i·p+r_i²−‖c_i‖². Finite weak
membership with strict exclusion can be made strict by increasing
the constant. This reduction applies without a location or symmetry
assumption. It is necessary, not asserted sufficient, for ordinary balls.

## 1. Circulations

Orient each unordered pair of tests arbitrarily. For edge ij put

    G_ij = {P_u : u in S_i minus S_j} ∪ {−P_u : u in S_j minus S_i},
    K_ij = cone(G_ij),       K_ji = −K_ij.

Eliminating H_u merely requires every member score at u to exceed
every nonmember score there, since H_u can be chosen between the
two finite sets (with the obvious one-sided convention). In homogeneous
coordinates d_i for f_i this is

    (d_i−d_j)·g > 0      for all g in G_ij.

**Exact alternative.** Shared heights fail iff some nonnegative
weights on these edge generators, not all zero, give vectors
v_ij=Σ_g w_ijg g, v_ji=−v_ij satisfying Σ_j v_ij=0 at every test.
Indeed the strict homogeneous system is infeasible exactly when the
origin belongs to the convex hull of its rows: if outside, the nearest
hull point gives a strict separator. Weighting the rows and grouping
by test gives precisely the claimed equilibrium.

An edge carrying nontrivial weights with v_ij=0 already witnesses a
two-test failure: the convex hulls of the two exclusive sets intersect,
by the last coordinate of P. Otherwise a failure has nonzero vector
flow. A certificate supported on a minimal dependent set of rows uses
at most (d+1)(q−1)+1 generator terms on q incident tests: the row sums
across blocks vanish, and a positive dependence can be shortened while
the normalized coefficients have a nontrivial affine freedom. The
support graph may be taken connected and bridgeless, since summing
equilibrium over one side of a bridge makes its vector zero.

## 2. What one viewpoint can and cannot prove

For nonzero homogeneous h draw i→j when h∈K_ij. For h=(a,0), this
means a positive multiple of a is a difference of convex combinations
on the two exclusive sets: precisely a strict depth comparison in an
orthographic projection. For h=(a,1) or its negative the combinations
instead give a perspective comparison, allowing the viewpoint on one
hull. Use the cone definition even in degenerate cases.

A directed cycle is impossible under shared heights: each difference
(d_i−d_j)·h is positive yet they telescope. Conversely, after ruling
out the zero-edge case, a nonzero circulation of vector span one has
one common direction h after reversing some edges. The positive scalars
are conserved, hence contain a directed cycle. Any common-direction
cycle gives a circulation by putting the same vector on all its edges.

Thus the zero-edge test plus **all** homogeneous viewing directions
are complete for families of at most three tests: a connected simple
bridgeless support with at most three vertices must be the triangle,
whose equilibrium forces identical oriented vectors. More generally,
when there is no such cycle every minimal obstruction must have at
least two independent circulation directions. Detecting one cycle
does not require sampling: solve linear equations for a common vector
in its cones with nonnegative generator coefficients summing to one.
After zero-edge rejection the common vector cannot vanish.

## 3. First failure: four disjoint prescribed triples

Use the accompanying 21 integer sites from the p=7 45-hit construction;
columns x=0,2,1 consecutively with labels 0,…,6. Index i=7a+b by
endpoint labels, so S_i={a,7+b,14+(4(a+b) mod 7)}. Consider only
the four **disjoint** triples i=19,3,8,44. The following are simultaneous:

* Every pair of their triangles is strictly disjoint, and every
  homogeneous viewpoint has an acyclic graph.
* Every three admit shared heights (by §2).
* The four together admit no shared heights at all.

For the last claim, flow.txt contains i,u,w. Give the positive integer
w the sign of membership in test i. The 24 signed coefficients sum to
zero at each site, and for each test their weighted P_u sum vanishes.
They would give a strictly positive sum of signed margins equal to zero.
Equivalently one can split each site's positive weights among its
negative demands to get the vector circulation.

For the first claim, no-cycle.txt covers all 6 pairs, 4 triangles and
3 four-cycles up to rotation and reversal. Reversal negates the common
h. Each row gives length k, k test indices, then a homogeneous functional
t_e (four integers) for each edge in cyclic order. They sum to zero,
but t_e·g>0 for every g in G_e. Hence no edge has a nontrivial zero
combination, and no nonzero h can belong to all those cones. These
functionals vary per cycle; the point of the example is that they do
not come from a single assignment of test scores. Run
python3 check.py | diff - CHECK.txt, standard library, assertions on.

## 4. Global size bounds for pruning arbitrary candidate layouts

For fixed points of affine span dimension r, the admissible H for
each single test form a convex set invariant under adding any sampled
affine function. Quotienting by that (r+1)-dimensional space leaves
dimension n−r−1. By finite Helly, infeasibility already occurs on at
most n−r tests (18 at full span for p=7). If instead one seeks one
common positive definite quadratic H_u=p_uᵀQp_u, normalize trace to
one by positive scaling of all scores. On the affine span there are
r(r+1)/2−1 matrix dimensions for r≥1; include positive definiteness
in each convex feasibility set. The analogous bound is r(r+1)/2,
just six for r=3. Such a Q is equivalent to first applying an invertible
affine change and then fitting ordinary balls for nonempty tests, by
completing squares. Empty tests are trivial. Neither small-subfamily
bound fixes the points a priori in the unrestricted existence problem.
In particular the four-test example is a pruning boundary, not a
universal 45 upper bound.
