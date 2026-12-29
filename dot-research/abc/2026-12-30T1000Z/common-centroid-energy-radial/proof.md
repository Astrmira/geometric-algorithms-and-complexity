# C5 common-centroid energy order and exact near-half thresholds for radial pairs

Status: uniform physical-ball structural theorem, plus exact finite extremal values within this specified paired class. Not an unrestricted H(16,3) result.

## 1. The common-centroid energy barrier

Let a finite set P in R^d contain pairwise disjoint nonempty groups G_i (i=1,...,m). In each group choose strictly positive weights lambda_{i,p} with sum one and common weighted centroid o. Put

    E_i = sum_{p in G_i} lambda_{i,p} ||p-o||².

For an ordinary Euclidean ball B(c,R) write rho=R²-||c-o||². The membership inequality is
    ||p-o||² - 2(c-o)·(p-o) < rho
for an open ball, and <= for a closed ball. Taking the weighted average within a group exactly cancels the center-dependent term. Therefore if the ball contains an entire group G_i, rho>E_i in the open convention or rho>=E_i in the closed convention. If it avoids every point of G_j, rho<=E_j in the open convention or rho<E_j in the closed convention. In either convention these conditions cannot hold simultaneously when E_j<=E_i.

Thus every ball containing G_i hits at least one point from every other group G_j with E_j<=E_i. Because groups are disjoint, such a ball contains at least

    |G_i| + #{j != i : E_j <= E_i}                             (1)

distinct sites. This argument applies regardless of other sites outside the groups, and permits ties in energy.

For a fixed threshold k, call G_i protected when (1) exceeds k. No exact k ball trace contains it completely. For any collection J of protected groups with
    sum_{i in J} (|G_i|-1) <= k-1,
their union is a safe omission: any k-subset of the union contains an entire selected group by the pigeonhole principle, so cannot itself be an exact k trace. Every heavy ball containing only omitted sites would yield an exact k ball subtrace by the standard perturb-center/shrink argument for the full ball family. Hence the complement is a valid strong k-net. This certifies the omission for any subfamily of balls too, by using the full-family net.

For equal group size q in [2,k], sort groups in nondecreasing energy. Every group of rank >=k-q+2 is protected by (1), and ties may protect more. If
    t=floor((k-1)/(q-1)),   m>=k-q+1+t,
there are t such groups and a safe omission of q t sites. For q=2 this yields 2(k-1) omitted sites for m>=2k-2; it gives omission four, not five, at k=3 on the 16-point paired family.

## 2. Radial pairs and exact near-half thresholds

Consider exactly m disjoint radial pairs in R^d through o, of the form
    p_i=o+r_i u_i,    q_i=o-s_i u_i,
with r_i,s_i positive and u_i unit, sites distinct. (If nonunit u_i are used, replace energy below by r_i s_i||u_i||².) The positive barycentric weights s_i/(r_i+s_i) and r_i/(r_i+s_i) give weighted centroid o, and energy E_i=r_i s_i. No equality of radii is required.

For every 1<=k<=m,

    tau_k(P) <= 2(m-k+1).                                    (2)

Select both endpoints of the m-k+1 pairs of lowest energy, resolving ties arbitrarily. A ball missing the selected set cannot contain any entire remaining pair: its energy is at least that of every selected pair, so by the energy barrier it would hit the selected pair. Thus such a ball contains at most one endpoint from each of the k-1 remaining pairs, fewer than k labels. This argument directly concerns all heavy balls, not just exact traces.

In fact the following values of tau_k are exact.

**Theorem.** Suppose every set of at most d distinct radial directions is linearly independent. For every nonnegative integer h with 2h+1<=d and m-h>=1, set k=m-h. Then

    tau_{m-h}(P) = 2(h+1).                                    (3)

The upper bound is (2). To prove the lower bound let S be any selected subset of at most 2h+1 sites. It contains both endpoints of s pairs and one endpoint of t additional pairs, so 2s+t<=2h+1, s<=h and s+t<=d. Let L be the orthogonal complement of the span of the s complete-pair directions (take L=R^d for s=0). The t signed directions of the selected single endpoints project to linearly independent vectors in L by the assumed independence of the s+t directions. Therefore there is v∈L whose inner product with every selected single-endpoint vector p-o is strictly negative: the map of L onto the t coordinate values is surjective, so prescribe all -1 values. If t=0 choose any element of L generically. Choose v nonzero and in addition avoid perpendicularity to every pair direction not among the s complete pairs. The strict negative requirements form a nonempty relatively open set in L, and each extra perpendicularity is a proper hyperplane in L (since that direction is not in the span of the s directions). A finite union of proper hyperplanes cannot cover that open set. This proves such v exists even when t=0, since d-s>=1.

Now for a large positive M take c=o+M v, radius R=M||v||, so the sphere passes through o. The power of a site p is
    ||p-c||²-R²=||p-o||²-2M v·(p-o).
For every nonzero site vector with v·(p-o)>0, choose M large enough to make this negative, simultaneously for the finite stock. Negative or zero dot product yields strictly positive power. Thus the ball avoids every selected site. For every pair not entirely selected, v has nonzero dot product with its direction, so exactly one endpoint is inside; for the s complete selected pairs both power signs are positive. The trace therefore has m-s>=m-h=k labels. This works for every S with at most 2h+1 sites, proving the lower bound. All signs are strict, so both open and closed ball versions satisfy (3).

In particular in physical 3D, any m pairs with generic independent direction triples have tau_m=2 and tau_{m-1}=4 (when m>=2). The tau_m=2 conclusion in fact needs *no* direction-independence assumption beyond directions nonzero and sites distinct: use the upper bound selecting the minimum-energy pair; for the lower bound, generic v not perpendicular to any direction gives two disjoint m-traces for v and -v, so one selected site cannot hit both. For 16 sites (=8 radial pairs), this is exact tau_8=2 for arbitrary radial directions and exact tau_7=4 when any three distinct directions are independent. No result for free 16 sites or radial r=3 exact optimum is inferred.

## 3. Simultaneous shapes via covariance ordering

For weighted groups with common centroid define their centered second-moment matrices
    M_i=sum lambda_{i,p}(p-o)(p-o)^T.
A positive definite quadratic form Q defines the ellipsoid by (p-c)^T Q(p-c) < R² (or <=). The same group averaging cancels the linear center term, with energy E_i(Q)=trace(Q M_i). If M_j <= M_i in Loewner order (M_i-M_j positive semidefinite), then E_j(Q)<=E_i(Q) for every positive definite Q; e.g. trace(Q^{1/2}(M_i-M_j)Q^{1/2})>=0. The barrier (1) thus transfers simultaneously to all such ellipsoid shapes with the count of groups j satisfying this partial order. For axis-aligned ellipses/ellipsoids it suffices that coordinatewise diagonal second moments are ordered, since Q is diagonal with positive entries. Scaled copies of a single centroided group have ordered second moments (positive scalar multiples), so this is a direct construction of shape-independent protected groups. For fixed metric ellipsoids, or all metrics with a common ordering, the paired upper argument also applies. The lower witnesses in (3) are ordinary balls; if the ellipsoid family contains all ordinary balls and the upper ordering holds for the whole family, their lower bound carries over, otherwise no lower transfer is claimed. For arbitrary radial directions, rank-one covariances are generally not Loewner comparable, so the all-shape extension is not silently asserted for them.

## 4. Exact finite controls

The replay uses an actual 16-site irregular radial stock with integer direction vectors u_i=(1,i,i²) for i=1,...,8 and varying independent positive integer r_i,s_i (not required unit because the energy uses squared norm). Every 3-direction determinant is a nonzero Vandermonde determinant, checked exactly. For h=0 and h=1 it enumerates every possible selected set of sizes 1 and 3, respectively; smaller sizes extend to the tested size. For each selected set it constructs a rational direction satisfying the exact perpendicularity and negative-dot constraints. Integer direction construction: solve the independent row constraints A v=b with b=0 for complete-pair directions, b=-1 for signed single endpoints, via the Gram system A A^T alpha=b and v=A^T alpha. The adjugate/determinant formulas give an integer v0 with values scaled by the positive Gram determinant. Choose an integer perturbation direction q orthogonal to any completed-pair direction and nonperpendicular to every other direction, and take v=Mv0+q with large integer M preserving all nonzero signs of v0. For s=0 take q=(1,0,0); for s=1 scan q=u_i cross (1,z,z²), using the fact that dot products with other nonparallel directions are nonzero polynomials in z of degree at most two. The finite scan succeeds and is exact. Each selected single remains negative, each complete pair perpendicular, every other pair direction nonzero.

Then choose integer center scalar M' sufficiently large (strictly exceeding every ratio ||p||²/(2v·p) for positive dot); squared radius ||M'v||² is integer. Exact BigInt powers verify every label's membership, avoidance of the selected set, and hit count m-s>=k. Tests cover 16 one-site and 560 three-site selections (576 disjoint avoidance requirements, 9216 exact membership comparisons); the exact combinatorial upper bound is the energy proof. We also explicitly check the sharpness of energy barrier count (1) for radial pairs: for each rank i=1,...,8 construct a distinct actual collinear eight-pair stock and radius-100 sphere centered at o containing both endpoints of rank i, exactly one endpoint from each earlier pair, and none from later pairs. All products are strictly ordered across the relevant rank and all point signs strict, with exactly i+1 hits, so no stronger lower count is claimed based on energy order alone.

For the covariance transfer, disjoint groups consisting of scaled coordinate octahedra (six points with equal weights) have M_i=(scale_i²/3)I. The replay checks exact powers for a finite bank of nonisotropic positive definite integer quadratic forms, integer centers and integer squared radii; every fully included higher-scale group implies an actual hit in all lower-scale groups. These are controls of the physical formula, not an empirical proof in place of the averaging argument.

The theorem concerns one restricted geometric family and near-half thresholds, distinct from the difficult unrestricted three-point finite threshold.