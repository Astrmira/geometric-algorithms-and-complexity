# No abnormal nonnegative equilibrium stress in a nondegenerate weak seven-point cover

This is a genuinely new qualitative result about the seven-point critical ellipse ratio. For every distinct-site, no-three-collinear weak realization of the two-metric full-pair crossing inequalities, with g>1 and fixed crossing ownership, **every nonzero nonnegative site-equilibrium stress has strictly positive g derivative**. In particular the entire active system has the strict increase-direction property: one can increase g by t and perturb the points by O(t) so all owned crossing inequalities become strict. It proves that nondegenerate weak feasible configurations are not spurious points outside the closure of strict feasibility. It does not treat collinear or collision limits and does not raise the current proven global lower bound 107/50.

## 1. A common active four-site circle has four globally uncrossed edges

Use the source crossing criterion in the fixed order type, as in `c4-seven-active-stress-core.md`. Weak owned crossing inequalities imply weak empty-pair supports for each proper-crossing edge in its owner metric: all inequalities for an empty-circle center constrained to the chord's perpendicular-bisector line are satisfied nonstrictly. The proper-crossing edge has sites on both sides, so its possible supporting heights are finite. This is also the closed-limit conclusion for the nondegenerate limits of strict realizations used in the stress analysis.

For a convex quartet with crossing diagonals e and f, if it is active at both endpoint metrics, each endpoint has one weak-supportable diagonal and equality of its two chord interpolation heights. The supporting affine lifted plane of the owner diagonal in a given metric must pass through all four sites: at the diagonals' interior intersection, equality of both chord interpolation heights forces equality at both endpoints of the other diagonal. Thus the quartet is an empty circumellipse face in both metrics. There cannot be a fifth site on either ellipse, since five sites on one strictly convex ellipse give a convex pentagon, whose diagonal crossing graph is an odd cycle, incompatible with a bipartite full-pair crossing ownership.

Let uv be any of this common empty quadrilateral's four boundary edges. Suppose a pair ab properly crosses uv. The pair ab has an owned metric m. In that metric, write L for the common four-site supporting affine plane, and M for the empty-pair supporting affine plane through a,b. At the crossing point z, L(z) equals the interpolated lifted heights along uv, while M(z) equals those along ab. Because both planes lie below every lifted site,

    M(z) <= L(z)   (interpolate along uv),
    L(z) <= M(z)   (interpolate along ab).

Equality follows. Since the crossing on ab is internal, its two endpoint heights must both lie on L. Hence a,b are also among the four sites of this empty ellipse. A boundary edge of a strictly convex quadrilateral cannot be properly crossed by any segment joining two of its own vertices. Contradiction.

Therefore any common active quadrilateral has all four of its polygon boundary edges uncrossed by every one of the 21 complete-graph edges. This statement does **not** assert that each such uncrossed-boundary empty quadrilateral is active in both metrics; it is a necessary condition only.

## 2. Exact small atlas count

For the already verified complete set of 31 directed seven-point classes, enumerate each of the 35 four-subsets. An empty convex quadrilateral is characterized purely by oriented-triple tests: no physical site, including a member of the four-subset, is inside a triangle formed by three of its vertices. The hull consists of the four pairs with both remaining vertices on the same side. Test each of its four hull edges against all 21 proper-crossing pairs.

The exhaustive orientation-only computation finds:

    21 classes: no common-eligible quadrilateral.
    10 classes: exactly one common-eligible quadrilateral.
    0 classes: two or more.

The ten class identifiers and quad bitmasks are 0:15, 5:99, 10:15, 11:15, 19:75, 21:39, 22:39, 26:90, 27:90, 30:120. In particular both hard classes 28 and 29 have no common-eligible quad. The standard-library Python replay `c4-seven-common-empty-face-replay.py` contains the previously certified 31 orientation representatives and recomputes all emptiness, convexity, hull and crossing tests from integer determinant signs. The JavaScript scan was coded separately and produced exactly the same 10 masks.

Consequently **a weak nondegenerate seven-site full pair configuration can have at most one geometric quad simultaneously active at both metrics**.

## 3. Positive objective derivative for every nonnegative coordinate equilibrium stress

Normalize the metric endpoints Q1=I, Q2=diag(g,g^-1). Use the affine loads mu and the grouped circuit moment matrices M1,M2 from `c4-seven-stress-moment-closure.md`. Its equilibrium-balance calculation does not assume minimization: site-force equilibrium alone gives

    Q1 M1 + Q2 M2 = 0,
    tr(Q_m M_m)=0.

Symmetry and the distinct principal eigenvalues imply

    M2 = diag(a,-g² a),   M1=diag(-g a,g a)

for some real a, not yet sign-restricted. For any active row in metric m with positive multiplier, its oriented circuit load is, up to a positive factor, the barycentric interpolation at the crossing on the losing diagonal f minus that on the winning diagonal e. The other metric owns f, so its weak crossing inequality gives the opposite interpolation order there. In particular the cross-metric moment of that row is nonpositive. Adding the metric-2 rows yields

    tr(Q1 M2)=(1−g²)a <= 0,

so a>=0 because g>1. The g derivative of the whole stress is

    lambda^T h = tr(Q2' M2)=2a.

If a=0, then both M1 and M2 vanish. Their cross-metric moment sums are zero, even though every positive-loaded row contributes a nonpositive term. Each positively loaded row must therefore have zero cross-metric moment, which is exactly a tie at the other metric. Thus every stress-loaded geometric face is a simultaneous active quadrilateral, and by section 2 all such positive rows use the same four sites, at most one face in each metric.

That is impossible by the previously proved minimum four distinct loaded face theorem (or directly: the two different-metric ellipses through these four points cannot be tangent at any of them, whereas each loaded point has degree two and needs opposing normals; a one-face stress is already impossible). The contradiction proves a>0, hence

    lambda>=0, lambda !=0, L^T lambda=0  ==>  lambda^T h>0.

This is stronger than the earlier necessary Farkas stress at a local minimum, for which only lambda^T h>=0 was established.

## 4. Strict feasible first-order direction and a uniform local closure statement

The strict affine alternative says there exists a coordinate direction v with

    L v + h > 0

unless a nonzero lambda>=0 satisfies L^T lambda=0 and lambda^T h<=0. Section 3 excludes every such certificate. Thus for any fixed positive nondegenerate weak configuration, the path

    P(t)=P+t v,  g(t)=g+t,  t>0 sufficiently small

satisfies every active crossing constraint strictly to first order. Previously positive constraints remain positive by continuity, and the oriented order type persists. The strict crossing criterion then yields a true full-pair realization. The no-abnormal-stress statement also implies the usual full-variable Mangasarian--Fromovitz constraint qualification.

There is a useful compact version. Fix a positive area-separation margin eta>0 for all 35 oriented site triangles after diameter-one, translated normalization, and a bounded interval 1+delta<=g<=G. Among weak feasible labeled configurations in this compact domain, fixed owner choices and order types range over a finite set. At each configuration a strict first-order direction for raising g exists. By continuity the same v has a positive derivative margin for its active rows throughout some neighborhood, while the other rows retain a positive slack. Finite subcover gives uniform constants C,t0>0, depending on the compact domain, so every such weak feasible configuration can be made strict by g+t with a point displacement of norm <=C t for every 0<t<t0. Original general position is maintained (area margin at least eta/2 for sufficiently small t); no effective estimate of C or t0 is asserted. This legitimizes weak feasibility as a compact-domain surrogate and rules out abnormal nonnegative equality dependencies there.

The result neither provides a global minimum nor ensures a uniform closure bound as eta tends to zero. It cannot exclude all possible different collision regimes; those remain the principal obstruction to a full global exact threshold.
