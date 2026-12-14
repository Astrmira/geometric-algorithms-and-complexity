# Four-fiber finite C6 obstruction for nonlinear convex-plane or independent quadratic fibers

For the scalar degree-one shared support problem, ambient affine dimension is at least five in either of these strictly scoped classes:

1. **Nonlinear convex-plane fibers.** The six selected points in each fiber are coplanar, with convex boundary order agreeing up to reversal and cyclic rotation with the order of their original scalar labels. The planes may be arbitrary and unrelated. There is no quantitative constraint on margins or the map.
2. **Independent quadratic scores.** After multiplying site rows by any one fixed positive factor per site, the six graph scores on each fiber are quadratics in the scalar label. Their leading coefficients may be completely independent across both fiber and graph (no separability, bounds, or geometry of the corresponding map).

For either class the finite lower bound is sharp in the worst case: the existing five-dimensional exact scalar polynomial-square feature map achieves arbitrary finite scalar degree-one panels, and its fixed-fiber images are parabola arcs in an affine plane.

## Exact four-fiber panel

Use six lines \(p_j(x)=A_j+B_jx\) with
\[
A=(19,-4,2,13,-19,9),\qquad B=(-5,-17,-10,-13,3,10),
\]
at four base coordinates \((-21/4,-319/120,-81/920,123/104)\). Their respective increasing orders (zero-based labels) are
\[
(5,4,0,2,3,1),\quad(4,5,2,0,1,3),\quad
(4,1,2,5,3,0),\quad(1,4,2,3,0,5).
\]
Together these circular orders contain each of the 62 nonempty proper label subsets as one contiguous interval. Equivalently, every bipartition can be separated by a real quadratic in the ordinates at one base. Odd or even rotations of the linear orders are irrelevant for the first formulation. Four is the minimum possible count for this *six-label interval-cover method*, since the ten antipodal three-versus-three bipartitions require at least four circular orders (each covers three). This does not say three fibers are feasible.

For class 1 the sites need only be the six displayed ordinates on each of the four fibers. For class 2 also include the grid sites \(y=0,1,2\) and both unit neighbors \(p_j(x)\pm1\) for each displayed contact. These are rational; if integer coordinates are desired, clear denominators by global positive coordinate rescalings and scale all unit-neighbor/test ordinates together. The six graphs remain degree one, and the restrictions of all scores remain quadratic in the rescaled ordinate.

## Proof: arbitrary nonlinear convex-plane fibers

Suppose a real linear dependence of the six score columns has coefficients \(\lambda_j\), not all zero. Each graph column is nonnegative and has positive entries, hence a relation cannot have all its nonzero coefficients of one sign. Choose a base where the set of positive \(\lambda_j\) is a circular interval among the six ordered distinct contact points. Restrict all six scores to the affine plane of that fiber. Each restricts to a supporting line vanishing at its own contact and strictly positive at every other contact, so the contact points are distinct exposed vertices and their hull is a true convex polygon. Choose any interior point of this polygon for the origin. The restricted scores take the form \(h_j (1-a_j\cdot z)\) with \(h_j>0\).

The polar polygon has one edge associated to each primal vertex. The strict off-contact inequalities place \(a_j\) in the relative interior of that edge, not at a vertex. The selected \(a_j\)'s are themselves in strictly convex position (the corresponding primal contact strictly exposes each one), in the same cyclic order as the primal vertices up to reversal. Therefore there exists an affine functional \(L(a)=L_0+L_1\cdot a\) strictly positive on the interval of positive coefficients and strictly negative on the complementary arc of labels. To see this directly, cut the polygon of \(a_j\)'s by a line passing through relative-interior points on the two connecting edges at the interval endpoints; the two arc interiors lie on opposite sides.

The row relation evaluated at the six contact sites implies that the sum of the restricted affine scores with coefficients \(\lambda_j\) is the zero affine function, since these sites span the plane. Hence
\[
\sum_j\lambda_j h_j=0,\qquad
\sum_j\lambda_j h_j a_j=0.
\]
But then \(\sum_j\lambda_j h_j L(a_j)=0\), whereas every nonzero summand is strictly positive. This contradiction proves that the six score columns have rank six. A shared representation in ambient \(d\) gives affine score rank at most \(d+1\), so \(d\ge5\). Note that arbitrary ordering within arbitrary nonlinear nonplanar fibers is not addressed.

## Proof: independent quadratic factors

The vanishing at \(p=p_j(x)\) and strict positivity at \(p\pm1\) force the leading coefficient \(a_{ij}>0\) and the score to have the form
\[
 a_{ij}[(y-p)^2+e_{ij}(y-p)],\qquad |e_{ij}|<1.
\]
Take any purported signed column relation, and at a base whose order covers its positive sign set choose a quadratic \(Q(u)\) strictly separating the signs. Specifically a nonwrapping interval is bracketed by roots at the neighboring midpoints (or one unit past an endpoint); use either sign to realize that interval or its complement. Write \(Q(u)=\sum_{t=0}^2\alpha_t(t-u)^2\), always possible because these three polynomials form a basis. Applying this linear combination of the three evaluation rows to the relation gives for column \(j\)
\[
  a_{ij}\bigl(Q(p_j(x))-\tfrac12 e_{ij} Q'(p_j(x))\bigr).
\]
The checker verifies for each sign set that the indicated best base/quadratic achieves
\[
 \max_j |Q'(p_j(x))|/(2|Q(p_j(x))|)\le275/566 <1.
\]
Thus these evaluations have precisely the separating signs, for **all independently positive \(a_{ij}\)** and all admissible \(e_{ij}\). Again the relation cannot exist. Arbitrary common positive site row normalization does not change rank. This is different from the companion affine-fiber rank test which required a common separable leading factor. The same argument accommodates arbitrary stronger perturbations so long as these finitely many row functionals retain their strict signs.

## Replay and scope

Run `python -B check.py | diff - CHECK.txt`: exact fractions verify all 62 signs, the four ordinate orders, the best maximal derivative ratio, and the three-versus-three counting control. The classical elementary polar argument uses only strict positivity and rank. Unrestricted finite non-affine maps, unrelated cyclic orders, and degree larger than one are not addressed.
