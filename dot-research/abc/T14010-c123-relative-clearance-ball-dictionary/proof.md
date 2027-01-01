# 277. Shrunk-empty-ball containment dictionary and sharp single-sphere angular dependence

The constant-per-nearest conflict seed cover of 274 can be strengthened from covering individual query centers to covering entire relative-clearance neighborhoods. A fixed cone resolution depending only on a chosen shrink parameter works simultaneously at every spatial scale. The condition is strict shrink relative to distance to the sample, rather than mere avoidance of the old stock. We also give a matching angular-order lower bound for the single elementary tangent-ball version and a weaker lower for unions of same-site balls.

## 1. Exact range-wise dictionary theorem

Let P⊂R^d be any full-dimensional finite stock of N distinct sites, fixed d>=2, and let 0<eta<1, delta=1-eta. There is a family of O_d(delta^(-(d-1)) N) genuine empty balls, stored in O_d(delta^(-(d-1))) lists per old site (all on that site's boundary), such that for every center x in the closed convex hull and any exact nearest site p≠x, one member of its list contains the entire true open ball

    B(x, eta dist(x,P)).

Thus all shrunken empty balls of any radius <=eta dist(x,P) are handled simultaneously, without a scale hierarchy. Moreover each elementary selected ball can be replaced by at most 2^d actual Voronoi-vertex Delaunay circumballs retaining the containment as a union cover **inside conv(P)**. The resulting dictionary still has O_d(delta^(-(d-1))N) balls; for a given x, choosing p and its cone identifies one constant-size subfamily covering the entire shrunk query range clipped to the hull. This is stronger than 274's pointwise cover, but does not cover arbitrary unshrunk avoidance ranges.

The same elementary statement before Delaunay replacement works on any prescribed bounded center domain contained in a sufficiently large relative box for every p. We focus on the hull because the replacement's recession control there is exact.

## 2. Angular LP proof with a uniform containment margin

For p in P use the ordinary relative Voronoi cell C_p of 274. Let alpha=delta/4 and choose a fixed angular alpha-net of unit directions. Its cardinality is O_d(alpha^(-(d-1))) by spherical cap packing. As in 274 define the closed polyhedral cones K_i where direction w_i maximizes dot product among these net directions. Every nonzero c in K_i makes angle <=alpha with w_i, and two nonzero points of K_i have mutual angle <=2alpha.

Let L be the maximum coordinate span of the stock, so any x in conv(P) has y=x-p∈[-L,L]^d. For each p,i solve

    maximize w_i·a on C_p ∩ K_i ∩ [-L,L]^d.

These are exactly the bounded LPs used in 274, now with finer angular resolution. Suppose p is nearest x, y≠0 and y∈K_i. Let D=||y||=dist(x,P), R=||a||. The same optimization comparison gives

    R>=cos(alpha) D,    angle(a,y)<=2alpha.

The representative ball B(p+a,R) is truly empty of P. To contain B(p+y,eta D) it suffices that

    ||a-y|| + eta D <= R.

Since cos(alpha)>eta, R>eta D and squaring is legitimate. Writing t=R/D, the sufficient condition is

    2t(cos(2alpha)-eta) >= 1-eta².                             (1)

We have cos(alpha)>=1-alpha²/2 and cos(2alpha)>=1-2alpha². Also cos(2alpha)-eta>=delta-2alpha²>0. Thus the left side of (1) is at least

    2(1-alpha²/2)(delta-2alpha²)
       >= 2delta-(4+delta)alpha²
       >= 2delta-5delta²/16
       > 2delta-delta² = 1-eta².

The inequalities are uniform in t, including very large R/D; they do not bound or approximate the physical radius ratio. Consequently containment is strict even for the closed shrunk ball of positive radius, and in particular valid for the stated open balls. The dictionary contains only one elementary representative per nontrivial p,i.

To upgrade to true Delaunay spheres, apply 274's active-rank decomposition to a in the ORIGINAL C_p. Its at most 2^d actual Voronoi vertices b_j and recession member r satisfy a=sum lambda_j b_j+r. For any z∈B(p+a,R)∩conv(P), the same strict power and recession argument gives membership in one B(p+b_j,||b_j||). This conclusion holds for every point of the representative ball's clipped range with the SAME finite subfamily (which depends only on p,i, not on z). Applying it pointwise to the already established contained shrunk query ball proves the range-wise union covering assertion, with no change to the identity of chosen physical spheres. The covering balls can have extra traces; this is a containment guarantee, not an exact equality or conflict enumeration.

The implementation keeps 274's fixed-dimensional LP and decomposition method. The angular fan contributes O_d(delta^(-(d-1))) cones. For any fixed delta, expected real-arithmetic build work is O_{d,delta}(N²) and output storage O_d(delta^(-(d-1))N). More explicitly the dimensional fixed-LP work per cone includes both N-1 site constraints and O_d(delta^(-(d-1))) directional cone inequalities; the resulting raw bound is O_d(N A (N+A)) with A=O_d(delta^(-(d-1))) if all fan inequalities per cone are used. A smaller facet description of each cone (e.g. precomputed from the fixed fan) can reduce that angular-dependent overhead. We do not claim uniform O(delta^(-(d-1))N²) when A itself dominates N. In the fixed-eta setting the original O(N²) order is unchanged.

A single query's geometric list is relevant conditional on its nearest site (any tie works) and its direction cone. This is not a way to find the nearest site itself. Delaunay degeneracies and actual triangulation-cell identification are as in 274. The clipping to conv(P) is essential for the recession replacement.

## 3. Sharp angular lower for one containing tangent ball

The above angular power is necessary in the worst case for the elementary requirement of a dictionary of balls all touching one supplied nearest site p, with every shrunk query ball contained in a SINGLE dictionary ball. This lower does not rely on the centers being actual Voronoi vertices; they may be arbitrary allowable empty-ball centers.

Fix small delta>0, eta=1-delta, and choose epsilon=sqrt(delta)/4. Take p=0 and a finite epsilon-angular net U of directions on S^{d-1}; the other stock sites are 2u for u∈U. This full-dimensional stock has

    C_p={a: a·u<=1 for every u∈U},

which contains the unit ball and lies in the ball of radius 1/cos(epsilon)<=1+epsilon²=1+delta/16 (for epsilon<=1/4). Also conv(P) contains the ball of radius 2cos(epsilon)>=2-epsilon², since the support function of conv{2u} is at least 2cos(epsilon) in every direction. In particular all unit query centers y have p as a nearest site, and the entire open query ball B(y,eta) is contained in conv(P), as 1+eta=2-delta<2-epsilon².

An arbitrary dictionary ball empty of P and touching p has center a∈C_p and actual radius R=||a||<=1+delta/16. If it contains the whole open B(y,eta), then necessarily ||a-y||+eta<=R, by taking the farthest directions in the closure of this query ball. In particular R>=eta>0 and

    cos(angle(a,y)) >= eta+(1-eta²)/(2R).

Hence

    1-cos(angle(a,y))
       <= delta - delta(1-delta/2)/(1+delta/16)
       <= (9/16) delta².

The elementary angle bound 1-cos(theta)>=2theta²/pi² for theta∈[0,pi] shows that such a center's direction is within O(delta) of y. Since all directions y on S^{d-1} occur, the surface-area bound for angular caps forces at least Omega_d(delta^(-(d-1))) dictionary centers at p. Thus the exponent in section 2 is sharp for a *single-containing same-site ball* architecture. It remains sharp for clipped-to-hull queries in this example since the entire query ball lies strictly inside that hull. It is not a lower on a dictionary allowed to use balls from other sites or arbitrary nonempty balls.

## 4. Lower for arbitrary unions of same-site empty balls

On the same stock, even if one lets a query use an arbitrary union of finitely many selected empty balls touching p, their total number at p must be Omega_d(delta^(-(d-1)/2)) to contain every shrunken query B(y,eta). Indeed the point z=(1+eta)y is a limit of many points within the query ball. If some finite union of open selected balls covers the whole query ball, the union of their closures contains z. One selected closed ball of radius R centered at a therefore satisfies

    ||a-z||² <= R²,
    2 a·z >= ||z||²,
    cos(angle(a,y)) >= (1+eta)/(2R) >= (2-delta)/(2(1+delta/16)).

Consequently 1-cos(angle)<=9delta/16, and the cap angular radius is O(sqrt(delta)). Again angular area coverage gives the lower bound. This is valid even when the number of selected balls allowed per query is unrestricted. There is a gap between this lower and the single-sphere upper when several balls may be used; no tight multi-ball exponent is asserted.

## 5. Implication and scope

For a sample S and a real query ball B with center c inside conv(S), if the radius is at most eta times the distance from c to S, the above selected Delaunay dictionary of S covers B clipped to conv(S) by one constant-size subfamily associated with a true nearest sample site. Thus there is a genuinely range-wise covering theorem when the query has a fixed geometric clearance relative to the sample, complementing 274. The case eta→1 is singular in the required cone resolution and the theorem does NOT give a bounded-size per-nearest dictionary for arbitrary exactly tangent maximal empty ranges. It does not bound the total number of original-stock points in the chosen Delaunay balls, their overlap, or the memory/reads in a fully realized ANN system, so those are not inferred. This is different from an epsilon-net theorem phrased via the clearance of individual data points inside a ball (e.g. 238). No general strong-net closure of C1/C2 follows.

Native controls independently check exact sphere-containment squared inequalities with diverse radius ratios, and actual rational near-round Voronoi cells in the lower architecture together with their allowable tangent-ball centers. The surface area packing lower and constructive upper bounds are analytic, not statistical fits.
