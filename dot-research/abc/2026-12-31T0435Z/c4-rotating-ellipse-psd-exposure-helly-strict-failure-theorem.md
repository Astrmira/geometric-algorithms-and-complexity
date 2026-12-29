# A sharp rotated-ellipse counterexample to covariance-exposure equality

The diagonal-metric uniform enclosing Helly theorem does not extend to noncommuting positive-definite quadratic forms by replacing componentwise positive exposure with positive-semidefinite matrix exposure. Here is an explicit rational planar palette for which the PSD-exposure bound is 12 but the true uniform maximum is exactly 9, for both open and closed ellipses.

## Model and four exact shapes

For a real positive-definite symmetric matrix Q, ellipses are translates of {x:x^TQx≤1} (or <1 for open). Consider

    Q_0=I,
    Q_j=(19/20)I+(9/10) A_j, j=1,2,3,
    A_j=[[a_j,b_j],[b_j,−a_j]],
    (a_j,b_j)=(1,0), (−3/5,4/5), (−3/5,−4/5).

Each A_j has eigenvalues ±1, so the eigenvalues of Q_j are 37/20 and 1/20. All four are rational positive definite.

For general ellipsoid palettes the upper proof of the diagonal theorem still works with variance/covariance matrices L_i≥0 in place of vectors: a minimum Q-ball is supported by ≤3 sites with center in their positively weighted convex hull. Their weighted sum of squared Q-distances about any center = tr(Q L_i)+(center displacement)^T Q (center displacement); hence tr(Q L_i) is an affine lower bound independent of the metric tested. Apply the same minimal covering and private-node normalization argument. Strict PSD-exposure independence of k matrices means each Q_i has some M_i≥0 with tr(Q_i M_i)=1>tr(Q_j M_i) for other selected j. A small positive-definite perturbation of M_i and renormalization preserves all strict slacks, so PSD or positive-definite exposers give the same finite subsets. The general upper bound is 3κ_PSD.

All four of our shapes are strictly PSD exposed: choose M_0=I/2, giving trace 1 at Q_0 and 19/20 at others. For j≥1 choose

    P_j=(I+A_j)/2 (orthogonal rank-one large-eigenvalue projector),
    M_j=(20/37)P_j.

Then tr(Q_j M_j)=1; tr(Q_0 M_j)=20/37<1, and for l≠j with l≥1, tr(Q_l P_j)=19/20+(9/10)(a_j a_l+b_j b_l)<37/20. Hence κ_PSD=4 and the covariance bound is 12.

## A collective domination relation, despite pairwise PSD exposure

The triangle with vertices (1,0),(−3/5,±4/5) is the intersection of three halfplanes

    x+2y≤1, x−2y≤1, −x≤3/5.

It contains the closed origin-centered disk of radius 4/9, because 5(4/9)^2<1 and 4/9<3/5. For every x∈R², the vector t=(x_1²−x_2²,2x_1x_2) has Euclidean length ||x||². Maximizing t dot v over the three vertices gives at least (4/9)||x||² by this containment. Since x^T A_j x=t dot (a_j,b_j),

    max_{j=1,2,3} x^T Q_j x ≥ (19/20+(9/10)(4/9))||x||²
                            = (27/20)||x||².

If a finite stock Y fits separately into a translate of each of Q_1,Q_2,Q_3 at arbitrary (possibly different) centers, then for all p,q∈Y, the norm triangle inequality gives (p−q)^T Q_j(p−q)≤4 for all j. Thus Euclidean diameter²≤80/27.

For completeness, the planar minimum enclosing circle of diameter-D stock has radius≤D/sqrt(3). Indeed its center lies in the convex hull of at most three active sites; with one or two sites the claim is immediate. With three spanning the center, some consecutive angular gap is at least 120° and at most 180°, giving a pair chord length≥sqrt(3) times circle radius. If center lies on an edge, a diameter pair gives the easier bound. Therefore Y fits into a Euclidean circle of radius²≤80/81<1, hence into an **open** translate of Q_0. This holds even if the other three containments were only closed.

In contrast no pairwise containment is claimed. In fact Q_0 cannot have a rank-one exposer, because for every nonzero direction x, at least one other form is strictly >x^T Q_0 x. Its strict PSD exposure is genuinely matrix-dependent.

## Exact uniform Helly upper 9

Take any actual nonempty subpalette S of the four shapes and arbitrary finite minimally infeasible P. For each single deletion p_i choose one actual shape that fits P\p_i; assign index i to that shape's group D_j. The nonempty D_j are disjoint and partition P. For every used metric j, let T_j⊆P be a ≤3-site minimum enclosing support for full P under that metric. Its infeasibility property implies D_j⊆T_j: if i∈D_j outside T_j then that support would fit in P\p_i, contradiction. This works for both open and closed conventions, using strict or weak threshold correctly. If ≤3 groups are used, |P|≤9.

Otherwise all four are used. If for each j=1,2,3 there exists a deletion index i∈D_j outside T_0, then T_0⊆P\p_i fits at that metric. The collective domination relation above gives a strict unit disk Q_0 containing T_0, contradiction to its full-stock minimum enclosing support's infeasibility at Q_0. Therefore some j≥1 satisfies D_j⊆T_0. Also D_0⊆T_0; these groups disjoint, so |D_0|+|D_j|≤3. The other two used groups each have size≤3, giving |P|≤9. This proves h(S)≤9 for every subpalette S.

## Lower 9 in a literal three-shape subpalette

Take S={Q_1,Q_2,Q_3}. For each Q_j its large-eigenvalue direction e_j (respectively (1,0),(1,2),(1,−2)) has strictly greater Q_j value than any other selected form, since e_j's rank-one projector was a strict exposer. Normalize z_j so z_j^TQ_j z_j=1; then z_j is strictly inside all other selected ellipses centered at zero. Choose w_j metric-orthogonal with same Q_j-unit norm. Use a very flat triangle in coordinates along z_j,w_j:

    L=1−h²/64, d=h²/(4L),
    (-L,0), (L,0), (L−d,h).

Its own Euclidean unit model has circumcenter (0,h/4+d²/(2h)), squared radius >1, and positive barycentric weights there, so it is infeasible in own unit ellipse. Every deletion fits strictly, with pair centers (h²,0), (−d/2,h/2), or (0,0), in order of deleting these three vertices. All pair centers tend to zero. Triangles tend to ±z_j, different for each j. The strict other-metric margins persist for sufficiently small h, even after any chosen deletion-center shift. Thus the union of nine sites is infeasible at all three actual shapes but deleting any site gives strict feasibility at its own group shape. Both open and closed h(S)≥9.

Therefore the supremum over subpalettes is exactly 9, whereas 3κ_PSD=12. The equality of the diagonal result relies essentially on its rank-one representability of positive linear exposures, rather than just the existence of a covariance matrix. This statement does NOT determine h of the full four-shape palette (it is ≤9).

## Exact replay

The companion Fraction replay checks all four PSD exposing matrices and positive-definite perturbations (16 inequalities each), the three rational disk-in-triangle walls, 16,640 signed integer direction instances of the universal quadratic inequality, the exact ratio 80/81, and a genuine rational nine-site witness for the three-shape subpalette. The lower witness uses rational approximations only for construction, then checks 72 strict physical deletion signs and independently solves all three exact minimum enclosing supports (circumcenters, positive barycentric weights, full-stock norm signs). The universal direction/Jung and counting proofs are analytic, not inferred from finite samples.
