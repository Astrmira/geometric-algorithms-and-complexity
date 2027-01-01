# Constant strong transversals for microcloud rows: a colorful convex-core theorem

This strengthens the sharp disjoint packing classification of T14570. It uses actual ball traces of ANY sizes, not merely one label per cluster, disjoint rows, or a packing argument.

## 1. Abstract colorful-core lemma
Let P_1,...,P_m be finite nonempty labeled sets in R^D and let L:R^D->R^r be a linear projection of rank r. Suppose there is a point u in R^r that belongs to the convex hull of L(y_1),...,L(y_m) for EVERY choice y_i in P_i. Let
 C=conv(union P_i) intersect L^{-1}(u).
This is nonempty compact convex. For any affine halfspace A meeting every P_i, choose one y_i in A per color. A convex combination of them has projection u, hence belongs to C and to A (also for open halfspaces, because a finite convex combination of strict inequalities is strict).

If D-r=0, C is a single point. If D-r=1, C is a point or closed segment, so every affine halfspace intersecting C contains at least one of its two endpoints. Each endpoint can be expressed as a convex combination of at most r+1 ACTUAL input labels, not merely unrestricted points of the cloud. Indeed write the fiber as convex mixtures with nonnegative coefficients and r+1 equality rows (projection u and coefficients summing to 1). Optimize a linear coordinate in the one-dimensional kernel in either direction. The feasible polytope is compact and nonempty; a linear optimum occurs at a basic feasible solution with at most r+1 positive coefficients. The same argument in the zero-dimensional case simply takes an extreme feasible solution. If an endpoint belongs to a halfspace, some label in its chosen mixture belongs to that halfspace. Thus the union of these supporting label sets is a strong transversal of ALL halfspaces meeting every P_i, of size at most r+1 (point), or 2(r+1) (segment).

If the allowed halfspaces have a fixed sign of their coefficient along the kernel, just the appropriate endpoint suffices, size at most r+1. This statement includes equalities/boundary convention naturally: an endpoint on a closed allowed halfspace is a convex combination, and cannot have every support label strictly outside.

The common core condition is robust. If chosen parent projections z_i affinely span R^r, choose an r-simplex of r+1 of them and an interior point u. Its positive support margin
 gamma = min_{|w|=1} max_{i in simplex} w dot (z_i-u)
is strictly positive. Any perturbation of each of these simplex vertices by less than gamma preserves u in the interior of their convex hull, by the supporting-halfspace characterization of convex hull. Thus it suffices to use only these r+1 color classes. For projections of Euclidean lifted coordinates, small physical neighborhoods give uniformly small projected perturbations by local Lipschitz continuity of the lift. The argument also works without small clouds whenever a common core is given.

## 2. Euclidean balls: exact bounded/unbounded geometric dichotomy
Fix a finite distinct parent stock E in R^d, d>=2, and arbitrary finite distinct clouds P_i inside sufficiently small epsilon-neighborhoods of its labels. A true ball trace is transverse if it meets every P_i. The strong hitting number of the entire family of such open balls (or all closed balls) is at most
 - d+1 if aff(E) has dimension d;
 - 2(d+1) if aff(E) is a hyperplane and E is not cospherical in it.

No maximum trace-size parameter is needed. The epsilon cutoff depends only on E; cloud sizes and microscopic arrangement are arbitrary. The guards can be chosen from at most d+1 fixed parent classes.

PROOF. Lift each label p to (p,|p|^2) in R^(d+1), where a ball with center c and radius r is the affine halfspace
    h - 2 c dot p + |c|^2 - r^2 < 0
(or <=0 for closed). Its h coefficient is always POSITIVE.

In the full affine-dimensional parent case project the lift to p, dimension d. The common-core condition follows from an interior point of a physical parent simplex. The fiber is vertical in h and every ordinary ball halfspace has the fixed positive sign on h. Hence choose only the LOWER fiber endpoint. More explicitly, fix u and minimize sum lambda_p |p|^2 subject to sum lambda_p p=u, sum lambda_p=1, lambda_p>=0. The optimum's at most d+1 supporting actual labels hit every transverse ball, because any transverse choice lifts to some height at the same u, and that height is no lower than the minimizing height.

In the hyperplane case write p=(x,z) with z the normal coordinate and all parents at z=0. Project the lift to (x,h) of dimension d. The parent projections affinely span R^d because noncosphericity is exactly that the functions 1,x_1,...,x_(d-1),|x|^2 are independent on the parent stock. Again an interior point of a projected parent simplex is a robust common core. This time the fiber is the physical normal z coordinate (inside the lift hull) and a ball power on the fiber is affine in z; its sign of slope may vary. Select BOTH endpoints by separately minimizing and maximizing z in that fiber. Each uses at most d+1 actual labels by section 1. This proves the 2(d+1) bound. Both constructions work for all actual transverse balls regardless of radius; even arbitrary halfspaces of the lifted space work in the second case.

Conversely, in the remaining parent classes the unrestricted strong hitting number cannot be bounded solely by d or E. T14570 gives, for every desired M in arbitrarily small clouds, M pairwise disjoint true transverse ball traces, all strict. Thus their strong transversal requires at least M. For clarity these cases are aff(E) of dimension <=d-2, or aff(E) a hyperplane with E cospherical in it. In the first case bend the finite stock onto a very large-radius sphere in a containing hyperplane by arbitrarily small perturbations, and in the second use its existing sphere; then replicate along the hyperplane normal. Balls with same sphere radius marginally enlarged select mutually disjoint narrow normal layers exactly. The positive construction is proved with real powers in T14570.

Therefore the bounded/unbounded classification is SHARP (we do not claim the finite constant d+1 or 2(d+1) itself is always optimal). In R^3 this is particularly simple:
 - noncoplanar parent row: strong net <=4 labels, even if all parents cospherical;
 - coplanar but nonconcyclic parent row: strong net <=8 labels;
 - actual circle or line rows: arbitrary child-level hitting cost is possible.
It is impossible to use a noncircular/nonlinear coarse row to obtain a growing per-row hitting cost by tiny finite clouds, even if the new traces overlap and have arbitrarily large cardinalities. This is stronger than the pairwise disjoint packing obstruction.

## 3. A uniform two-scale geometric guard, with an explicit budget
Let a finite coarse stock P0 of M distinct parents in R^d be partitioned into arbitrarily small clouds. For each (d+1)-element subset T of parent labels whose homogeneous ball lifts (1,p,|p|^2) are linearly independent, do the following:
 - if the physical points span R^d, use the d+1 guard of section 2;
 - otherwise the physical affine dimension must be d-1 and the points are not cospherical in that hyperplane, so use its 2(d+1) guard.

There are only finitely many such parent tuples, so choose the minimum of their positive neighborhood cutoffs. Then the union G of all these guards, of size at most 2(d+1) binom(M,d+1), hits EVERY ball whose set of hit parent classes has lifted rank at least d+1. Indeed such a support contains a (d+1)-element independent subset, and the ball meets all those clouds, so the corresponding guard works. Its proof is entirely insensitive to other clouds hit by the same ball.

Thus every ball missed by G hits only parent classes whose lift rank is at most d. In R^3 its entire parent support lies on AN ACTUAL CIRCLE OR LINE (possibly one or two points), not merely near a carrier and not an approximate rank statement. The selected labels are actual microcloud labels. No assumptions on constancy of query parameters or integer height are needed.

For an explicit strong-net corollary, suppose the largest number of parents on any circle or line in R^3 is at most C, with C>=1. For a k-heavy query on the union of the clouds, if it misses G, it hits at most C parent clouds. Therefore some cloud contributes at least ceil(k/C) labels. Select an ordinary strong net at threshold ceil(k/C) separately on every parent cloud (empty if that threshold exceeds its size). With these local nets plus G all k-heavy balls are hit. In symbols

    tau_k(P) <= 8 binom(M,4) + sum_i tau_ceil(k/C)(P_i).

In particular no-four-concyclic/no-four-collinear parent sets (allowing arbitrary large cospherical configurations on surfaces) have C<=3. This condition is weaker than the usual full general-position assumption (no four coplanar and no five co-spherical), and permits arbitrarily many co-spherical parents. The isolated no-five-co-spherical condition alone is not an equivalent hypothesis. Unequal local thresholds t_i work whenever sum_{i in E}(t_i-1)<k for every circle/line parent support E, since a ball missing all these local nets has at most t_i-1 labels in cloud i.

This two-scale guard is useful when M is a fixed coarse stock and the microcloud populations grow very large, or when its explicit M^4 price is acceptable. It is NOT a free C1/C3 upper bound: M may itself grow quickly, neighborhood cutoffs depend on the coarse geometry, and the surviving circular supports and within-cloud complexities are not automatically cheap.

## 4. Constructive implementation and exactness
Finding a robust projected parent simplex and a core point uses only the coarse parent labels. Each guard endpoint can be found by a linear program in coefficient weights with d+1 equality rows; its dual has d+1 variables and one inequality per fine label. In fixed dimension classical fixed-dimensional LP algorithms (e.g., R. Seidel, *Small-Dimensional Linear Programming and Convex Hulls Made Easy*, Algorithmica, 1991, DOI 10.1007/BF02574699, https://link.springer.com/content/pdf/10.1007%2FBF02574699.pdf) therefore give a linear expected real-arithmetic-time method for finding the dual optimum and a corresponding primal basis, after reading the cloud stock, or one may simply enumerate all d+1 independent supports and solve their barycentric equations. The latter is finite and exact even with degeneracies: a smaller support can be extended to a projected basis and padded by zero coefficients because full projected affine span holds. At most d+1 (or twice that) actual labels are retained. No bit-complexity or wall-clock advantage on production systems is claimed.

The independent rational replay explicitly solves these small LP endpoints by support enumeration, verifies the common-core condition on every colorful tuple, independently evaluates actual balls at open/closed cutoffs (including boundary ties), and checks the selected guards. It also builds a mixed 3D coarse stock where all independent parent quadruple guards jointly catch actual high-rank parent supports. The geometric theorem is analytic, not inferred from those controls.

Prior input for the sharp unbounded branch is the independent T14570. The proof relies on elementary convex hull separation, linear-programming support and the physical positive height coefficient of a Euclidean ball. These ingredients are classical; no priority claim is made. This is a new precise obstruction for the arbitrary-cloud amplification architecture, not a resolution of the general C1/C2/C3 original problems.
