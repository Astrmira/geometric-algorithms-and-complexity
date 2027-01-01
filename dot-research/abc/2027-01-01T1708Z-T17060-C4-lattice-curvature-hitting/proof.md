# Lattice curvature: universal exact strong hitting via local boundary witnesses

## 1. General theorem and C4 precision consequence

Let P⊂ℤ^d∩[−M,M]^d (d≥2, integer M≥1) be any finite set. Let the query family consist of full-dimensional convex sets with a uniform **inner rolling-ball radius τ**: at every boundary point there is an interior tangent ball of radius τ, contained in the closed set (its interior contained in the interior of the convex set). Queries can be open interiors or closed convex sets. For balls of radius≥τ this property is immediate. We do not assume a bound on the number of queries, common query radii, or any distribution.

There is a subset Q⊂P meeting **every nonempty query trace**, not merely the heavy ones, of cardinality

    |Q| ≤ C_d min{|P|,
                    (M+1)^d/max(1,τ^(1/(d+1))) + (M+1)^(d−1)}.       (1)

Constants depend only on d. The second term covers τ so large that the whole input box should be used as one cell. A stronger local assertion is available: every p∈P has an independently precomputable witness subset W(p)⊂Q of cardinality at most 2d(d+1), such that every allowed query containing p contains at least one point of W(p). The same map works for all queries. No approximation of membership occurs, even for exact boundary contacts.

Consequently any finite positive weights on P can be transferred to Q by giving each witness of p the full weight of p. The total weight increases by at most 2d(d+1), and every query retains at least its original weight on Q. Thus a relative ε/[2d(d+1)] strong net on the weighted Q is a relative ε net for the original weighted P. This can be used alongside other shape-specific upper theorems.

**C4 application.** For the strict near-circle narrow integer bucket 1<a/b<1+w≤2, positive integer axes a,b≤M imply b>1/w. Inner rolling disk radius is at least b²/a>b/2>1/(2w). Therefore for arbitrary integer sites in the same coordinate box the full-coordinate strong primal cost, at *every* threshold R, also has the upper

    P_full(R) ≤ C min{|P|, (M+1)² w^(1/3)+(M+1)}.           (2)

Combine this with the prior finite-defect bound O(R[1+α(min(Mw,R))]). The universal bound (2) does not require integer query centers; it applies even to arbitrary real centers. A fixed rational reference r_0=p/q and strict bucket (r_0,r_0+w) with w≤r_0/4 has the same bound with constants depending on r_0, because q a−p b≥1 forces b>1/(q w). For irrational reference ratios use the actual minimum rolling radius among allowed integer shapes; there is no uniform 1/w lower for their axes from this argument. A closed bucket containing the circle ratio one likewise permits radius-one axes, so the strict-bucket conclusion (2) must not be applied to that closed bucket.

This is a precision–curvature upper independent of the square-root R packing lower. It is not asserted sharp; in particular it does not make √R necessary or settle the unrestricted-full-coordinate critical window. Nor do we claim (1) bounds the dual cost of selecting arbitrary ellipse labels on the input.

For arbitrary common grid mesh Δ and physical box magnitude M_phys, apply (1) after scaling by 1/Δ, replacing M by ceil(M_phys/Δ) and τ by τ_phys/Δ. In dimension three with minimum ball radius τ on the integer grid, (1) gives O(M³/τ^(1/4)+M²) when τ≥1 (plus the trivial |P| cap). The proof applies in every fixed dimension and explicitly uses the lattice facet-height scale, rather than a smoothness assertion about an arbitrary finite stock.

## 2. A lattice facet gap inside one cell

Partition the integer box into axis-aligned cells containing at most ℓ consecutive grid coordinate values per axis, for a positive integer ℓ. The Euclidean diameter of a cell is strictly less than √d ℓ. Let S be its points and H=conv S.

Keep the minimum and maximum of S on every line parallel to each coordinate axis that contains sample points. The resulting local subset Q_S has at most 2d ℓ^(d−1) points (and at most |S|). It contains every point of S on the boundary of H: a supporting hyperplane at that point has a nonzero coordinate of its normal, and along that coordinate line the point must be one of its extremes. If H has affine dimension less than d, every point is on its ambient boundary, so Q_S=S and the same bound holds. This is also a direct elementary lattice boundary-count proof.

Suppose p∈S\Q_S. It is therefore in the full-dimensional interior of H. Every facet of H has d affinely independent lattice vertices. Its affine hull has an integer normal n≠0, obtained by the determinant cross-product of their d−1 difference vectors. Its Euclidean norm is at most (√d ℓ)^(d−1) by Hadamard. The facet constant is an integer. Since p is an integer point strictly on the inner side, its distance to the facet hyperplane is at least 1/||n||. Thus the closed ball of radius

    r_ell=(√d ℓ)^(−(d−1))

about p lies in H, since H is the intersection of its facet halfspaces. In particular for any unit direction u there is a hull vertex q (hence q∈Q_S) with u·(q−p)≤−r_ell.

For the stronger constant-witness map, apply Carathéodory's theorem to each of the 2d points p±r_ell e_j in H. Each is a convex combination of at most d+1 vertices of H. Take the union W(p) of all these vertices, choosing a representation once and for all. Its size is at most 2d(d+1), and conv W(p) contains the cross-polytope with those 2d points, hence the ball of radius r_ell/√d about p. In particular for every unit u it contains a witness q with

    u·(q−p) ≤ −r_ell/√d = −d^(−d/2) ℓ^(−(d−1)).         (3)

For p∈Q_S use W(p)={p}. This construction is independent of any query.

## 3. Inner rolling curvature beats the lattice facet gap

Assume

    τ ≥ 4 d^(d/2+1) ℓ^(d+1).                               (4)

Let a query contain p∈S. If p∈Q_S it is already hit by its own witness. Otherwise use W(p) from §2.

If the distance t from p to the boundary of the convex query is at least √d ℓ, its ball of that radius lies in the closed query, and every other point of the cell is strictly closer by the diameter bound. Thus every witness is actually inside. Queries without any boundary are trivial. If the query is open, membership makes t>0; for a closed query we also handle t=0.

Otherwise t<√d ℓ≤τ/2 by (4). If t>0 choose a nearest boundary point b. The open ball of radius t around p is inside the convex query; its closure is contained in the closed query. Any supporting hyperplane of the latter at b supports that ball too, so its outward unit normal is uniquely u=(b−p)/t. By inner rolling, the closed ball of radius τ centered at o=b−τ u is contained in the closed query, with its interior inside. The point p lies in it, and p−o=(τ−t)u. If t=0 use the prescribed inner tangent ball at b=p, with outward direction u=(p−o)/τ; the same formula holds. No differentiation of the query boundary is needed.

Take a witness q with (3). The exact squared-distance difference to this tangent-ball center satisfies

    ||q−o||²−||p−o||²
       = 2(τ−t)u·(q−p)+||q−p||²
       ≤ −τ d^(−d/2) ℓ^(−(d−1)) + d ℓ²
       < 0

by (4). In particular q is strictly inside the tangent ball even if p was exactly on its boundary. Thus q is in the query, for either boundary convention. This proves the cell-wise constant witness property and exact hitting.

The key scale is ℓ^(d+1): lattice facets give an inward directional margin ℓ^(−(d−1)), and the quadratic curvature displacement costs ℓ²/τ. This is a deterministic interaction of integer geometry and curvature, not a probabilistic density assumption.

## 4. Size bound, algorithm, and scale transfer

Take

    ℓ=min{2M+1, floor((τ/(4 d^(d/2+1)))^(1/(d+1)))}

if this is at least two; otherwise choose ℓ=1 and simply keep every input point. In the nontrivial case (4) holds. Collect all cell-wise Q_S into Q. The number of cells is at most (ceil((2M+1)/ℓ))^d, so

    |Q|≤ 2d ℓ^(d−1) (ceil((2M+1)/ℓ))^d
        = O_d((M+1)^d/ℓ + (M+1)^(d−1)).

Since ℓ is bounded below by a d-dependent constant times min{M+1, max(1,τ^(1/(d+1)))}, up to the ℓ=1 convention, this is (1). Axis-line extrema can be found directly by grouping sample points in their cells and then by the d choices of remaining coordinate tuple; no geometric hull or rolling-ball test is necessary to compute Q when the query class is known. The more detailed W(p) map may use a hull vertex representation, but proves the stated size and transfer independently of computational choices.

On the grid Δℤ^d, divide coordinates and rolling radii by Δ and use the same proof. If min inner radius greatly exceeds the whole box's curvature scale, a single cell suffices and all required points can be drawn from O_d((M+1)^(d−1)) axis extremes. The bound cannot exceed the original number of sites.

To verify the weighted transfer explicitly, suppose p has weight w_p and give each q∈W(p) that full weight. Define the weight of q by summing the contributions from all p. The total is at most C_w∑_p w_p with C_w=2d(d+1). For each p inside a query E, at least one of these contributions lies in Q∩E, irrespective of any overlap between different p witnesses, so the weight of Q∩E is at least the original weight of P∩E. Thus an E of original relative weight ε has new relative weight at least ε/C_w. Selecting a weighted strong net from Q at that threshold suffices, and all its vertices are original sample points. No transfer of query shapes or enlargement is used.

## 5. Ellipsoid and narrow integer-ratio corollaries

For an ellipsoid centered c with positive semiaxes whose minimum and maximum are a_min,a_max, write Q(z)=(z−c)^T B(z−c) with B SPD, λ_max(B)=a_min^(−2). On its boundary ||∇Q||≥2/a_max. At a boundary point p let u=∇Q(p)/||∇Q(p)||. Any vector v with ||v+ρu||≤ρ satisfies

    u·v≤−||v||²/(2ρ).

Thus if ρ≤a_min²/a_max,

    Q(p+v)−1
      = ∇Q(p)·v+v^T Bv
      ≤ (−||∇Q(p)||/(2ρ)+a_min^(−2))||v||²≤0.

This proves the inner rolling-ball property at radius ρ=a_min²/a_max. Its ball is in the closed ellipsoid, and by full-dimensional convexity the interior is in the open ellipsoid. The proof permits rotated ellipsoids in any dimension.

For strict near-circle integer axes a>b≥1, positivity of the integer difference and a/b<1+w imply b>1/w. Since a≤2b, ρ=b²/a≥b/2>1/(2w). Apply (1) in d=2 with τ=1/(2w), using τ≥1/2 when w≤1, and absorb the bounded case into the constant. This gives (2). If there is no legal ellipse under the axis bound, the result is empty-trivial. The strict fixed rational reference argument in §1 similarly gives ρ≥c(r_0)/w from integer q a−p b≥1 and the fixed aspect span. The real-center shape law, arbitrary-axis precision theorem, and previous square-root full-coordinate packing lower remain separate and are not altered.

## 6. Exact native controls

check.py constructs 48 lattice stocks in dimensions 2,3,4,5 with cell sides 3,5,9, retaining only the indicated axis-line extrema; many stocks have actual unselected interior points. It checks the exact local size bound and samples rational unit directions via stereographic coordinates to define actual huge-radius balls and diagonal ellipsoids, both strictly interior and exactly tangent at chosen lattice points. All query membership powers are checked by exact Fraction arithmetic. If the chosen point is not in Q, the checker verifies some retained point has strictly smaller power (stronger than merely hitting the query). It also checks six multi-cell integer grid banks and their exact extrema counting bound. No floating-point curvature estimate or numerical hull classification is involved. The analytic witness proof establishes every range, not only these finite controls.

Scope: independent geometric lattice/rolling-curvature universal hitting upper, with exact constant-size witness map; no claim of sharp exponent or arbitrary distinct rational denominators.
