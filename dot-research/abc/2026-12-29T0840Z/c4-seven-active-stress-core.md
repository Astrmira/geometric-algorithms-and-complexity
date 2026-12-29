# A necessary geometric stress core for a nondegenerate minimizer of the critical seven-site ratio

This note records a rigorous alternative to improving angular branch counts. It does not give a new bound beyond the current verified 2.14. The full seven-site critical-ratio minimization can be normalized compactly: use a common affine map taking the first metric to I, rotate to diagonalize the second, and rescale that metric by a positive factor so its eigenvalues are g and 1/g. Translate one site to the origin and scale the point-set diameter to one. For any bounded sequence of g, the points and normalized metric thus have convergent subsequences. The degenerating source construction and its local neighborhood were treated separately; here we consider a possible limiting minimizer with seven distinct points and no collinear triple.

## 1. Active determinant constraints must support a nonnegative equilibrium stress

At a distinct-site general-position limit the signs of all proper-crossing circuit labels, and hence the crossing graph, persist locally. Pass to a subsequence with the same two crossing owner assignments. For fixed assignments, each crossing condition is a strict signed four-row determinant inequality

    f_j(P,g)=sigma_j det[(x_i,y_i,Q_j(x_i,y_i),1)]_(i in quartet j) > 0,

where Q_j is the normalized first or second metric and sigma_j is the appropriate sign. The original strict-pair crossing criterion makes these equivalent to full coverage in this order type. At a putative limiting local minimizing ratio g0, let J be constraints with f_j=0; others are positive. In fact J cannot be empty, since strict feasibility would persist while lowering g slightly.

Let L be the Jacobian of the active constraints in the physical site coordinates, and h their derivatives in g. If there exists a vector of displacements v such that L v > h coordinatewise, then the perturbation P+epsilon v, g0−epsilon realizes every active constraint strictly by the first-order Taylor expansion; all originally positive constraints remain positive, and general position persists. Hence it realizes a smaller ratio, contradiction. Consequently the following finite-dimensional alternative is necessary:

    lambda_j≥0, not all zero,   L^T lambda=0,   sum_j lambda_j h_j ≥ 0.

This is the strict affine alternative (or directly separate the affine subspace Lv−h from the open positive orthant). It is more information than mere rank deficiency. In particular if the active row Jacobian L has full row rank, the alleged minimizer cannot be genuine. This is an exact symbolic or rational necessary test for a candidate. It need not be sufficient for a minimum (higher-order directions may still improve it).

## 2. Exact geometric formula for the active rows

For one active quartet with metric Q, its four sites lie on a Q-circumellipse. There is a unique affine form ell(p)=alpha·p+beta equal to Q(p) at all four sites (noncollinear triples). Let c_i be the cofactor of the quadratic-height column in row i, a signed nonzero affine triangle determinant of the other three points. Subtract ell from that height column: at the active configuration it is the zero column, and this elementary column operation does not change the determinant. Consequently its differential is

    d det = sum_i c_i (2 Q p_i−alpha)·d p_i
                 + sum_i c_i p_i^T (dQ) p_i.

The differential of every other column vanishes in the determinant expansion because the remaining height column is zero. No derivatives of alpha,beta are needed; fixing their values at the base configuration is sufficient, and their would-be terms also cancel by the affine cofactor dependencies.

Thus the nonnegative dual alternative is the explicit site-by-site equilibrium condition

    sum_{active j containing i} lambda_j sigma_j c_(j,i) (2 Q_j p_i−alpha_j)=0
    for every site i,

together with the nonnegative g-derivative condition above. In our normalization Q1=I has zero g derivative, Q2=diag(g,g^(-1)) has Q2'=diag(1,−g^(-2)). This is an exact geometric stress obstruction, not a condition on a graph without its geometry.

The radial vector in each summand is nonzero: each active ellipse through four distinct noncollinear sites has a nonzero radius. The cofactors are nonzero as well. Therefore the support hypergraph of a nonzero stress has the following elementary necessary properties:

* no site of support degree one;
* at a site of support degree two, the two signed radial vectors must point in opposite directions. In particular two nonparallel vectors forbid such a support.

This gives a safe stress-core peeling rule. Start with possible active rows. A private site eliminates its one incident row from every possible positive equilibrium support. At a degree-two site, two signed vectors which are not opposite eliminate both rows. Repeat. If the core becomes empty, there is no nondegenerate local minimum with those active rows. This holds regardless of the values of the metric derivative h.

When both rows at a degree-two site come from the same metric and distinct empty circumellipses sharing another site, their radial directions cannot be parallel: after an affine metric normalization the two circles would have collinear centers and the common point and thus be tangent there, impossible at a second distinct common point. This gives a geometrically meaningful nonparallel test without evaluating a determinant. When several active circuits occur within the same cocircular lower face, use independent affine circuit constraints or account for possible same-face dependencies; those cannot be dismissed by this rule.

## 3. Why this can address the remaining global gap

At any active crossing in a nondegenerate limit with all pair requirements satisfied nonstrictly, if one chord has a finite supporting lower plane and its interpolation value matches the crossing chord, the same plane is below all sites and touches all four endpoints. Thus the active quartet lies in an empty Q-Delaunay face. In general position the crossing-coordinate support feasibility is finite (the opposite-side inequalities bound the possible supporting slope), so this observation is applicable to the nondegenerate limiting model. It organizes the active stresses into actual cocircular empty faces rather than arbitrary metric-angle constraints. Collisions or nearly collinear triples can evade this nondegenerate argument and must be classified separately.

Together with the closed ordinary neighborhood of the presently known upper-bound degeneration, the stress-core necessity points to a possible global strategy: classify possible active empty-face incidence patterns at other nondegenerate candidates and rule out every nonnegative equilibrium core, and separately enumerate genuine collision strata. We have not done that exhaustive classification, so this note is not a proof that the published limiting configuration is globally optimal.
