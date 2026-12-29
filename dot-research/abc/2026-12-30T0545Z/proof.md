# C5 — rational spherical flip for every nontrivial saturated minimal nonface, and a genuine reverse 3→2 control

This generalizes the saturated-missing-edge sphere path and gives an actual signed-cap saturated missing-triangle path in physical R³. The strongest current physical 16-stock remains 13 safe fives, but a new rational 13-hole stock has 209 true ordinary triples (previous 13-hole stock had 207). The local core flip is independently verified exactly in its reverse direction. These are ordinary convex/spherical geometry results, not a resolution of unrestricted H(16,3).

## 1. General sphere-preserving complementary saturated-core flip

Let an affine GP convex-position stock P of n≥d+3 vertices lie on the unit sphere S^{d−1}. Suppose T is a saturated minimal nonface of k vertices, with q=d−k+1 single-vertex strict cap unlockers E, where 2≤k≤d−1 (so q≥2). The earlier projection and saturation theorem says C=T∪E is an affine basis (d+1 vertices) and every exterior y has strictly positive barycentric coefficients β_t on each t∈T and strictly negative coefficients β_e on each e∈E. Every facet C\{t} with t∈T is supporting; all these facets are genuine.

Choose any vertex a∈T to move, and b∈T\{a} as the fixed radial projection center. Take u in relint conv(E), with all E coefficients positive. This point lies strictly inside the unit ball since |E|≥2. If k=2 set w=u. If k≥3 take c in relint conv(T\{a,b}) (for a singleton just that vertex) and set
    w=(1+t)u−t c
for positive t sufficiently small. Then w still lies inside the unit ball, has affine coefficient zero at a,b, negative coefficients on all T\{a,b}, and positive coefficients on E, in the old basis C.

Project w radially from the unit-sphere vertex b to the other spherical intersection:
    λ=−2 b·(w−b)/||w−b||² >1,
    x=b+λ(w−b).
The point x lies in the supporting hyperplane aff(C\{a}), with strictly negative affine coefficients on every T\{a} (coefficient 1−λ<0 at b; other old T coefficients scaled), and positive coefficients on every E. In that hyperplane the d+1 contact vertices {x}∪(C\{a}) have exactly the k+q Radon partition T'=(T\{a})∪{x} versus E: moving the negative old T coefficients to the left shows a positive weighted average of all T' equals a positive weighted average of E. No contact coefficient vanishes.

Now set, for 0≤s≤1,
    v_s=((1−s)a+s x)−b,
    L_s=−2 b·v_s/||v_s||²,
    a_s=b+L_s v_s.
For 0<s<1 the interior chord point (1−s)a+s x lies strictly in the ball, hence L_s>1. Its radial spherical image a_s has old affine coefficients α_a=L_s(1−s)>0; all other α_t<0 (at b the added 1−L_s is also negative); all α_e>0. At s=0 one recovers a. For each exterior y, solve for a in the moved affine basis:
    β'_a=β_a/α_a>0,
    β'_t=β_t−β'_a α_t>0 for t≠a in T,
    β'_e=β_e−β'_a α_e<0.
Thus the original saturated minimal nonface and unlocker set persist uniformly for every s<1 along the spherical path (even through unrelated degeneracies). The moved site cannot coincide with an old exterior site, whose mixed-sign coordinates are opposite on T\{a},E, or any core site with zero α_a; all sites stay distinct and on the sphere, hence convex.

At s=1 the contact hyperplane is the original supporting hyperplane aff(C\{a}), and all outside y lie on its strictly positive α_a side. For s just greater than one the construction remains on the sphere, α_a<0, α_t<0 for t≠a, α_e>0 persist. In the expression for outside y the term |β'_a| tends to infinity as α_a→0⁻, giving reversed signs: all T coordinates strictly negative and all E strictly positive, for sufficiently small crossing. The facets C_s\{e}, e∈E, are then supporting; every proper subset of E is a face (contained in one of these facets), and E itself is nonface by the reversed affine-circuit sign against T+y. Thus the new saturated minimal nonface has type q=|E| and unlocker set T of size k, which is exactly its sharp permissible maximum d−q+1. This is the complementary facet-clique flip, converting k facets into q facets.

There is no issue obtaining a generic isolated wall. The original facet plane section is a (d−2)-sphere. For k=2, varying u in relint E maps by radial projection from b to an open patch of this section. For k≥3, the choice of (u,c,t) spans an open set in aff(E∪(T\{a,b})), which has dimension d−2; its points have all E coefficients positive and all coefficients on T\{a,b} negative. The image through b is an open patch in the same facet sphere section. The finitely many other hyperplanes of old (d−1)-simplices have lower-dimensional intersections with this section (old GP), so avoid them. A desired finite physical stereographic pole N can likewise be avoided on all a_s: their plane aff(a,b,x) contains N only if x lies in the fixed plane aff(a,b,N), whose intersection with the facet hyperplane is at most a line (a is not in the facet). Thus generic choices avoid that lower-dimensional set. The entire path may still cross unrelated walls before reaching x; only the limiting wall can be made isolated.

For rational sphere input points, choose all simplex weights and t rational and small. Second spherical intersection from b uses only rational operations (−2 b·v/||v||²), and a_s is rational for rational s. In the physical R³ sphere chart, use inverse stereographic S³ coordinates of rational sites and return by division by 1−U_4, preserving exact rationality. This is not free R⁴ optimization; it stays on the sphere, back in ordinary physical ball geometry.

The hypotheses |E|≥2 and |T|≥2 are essential for this two-sided spherical construction. No complementary flip is asserted to a singleton minimal nonface in a convex-position sphere stock.

## 2. Actual minimal nonface triangle controls on the near-witnesses

In the 14-hole and 13-hole physical 16-stocks, lift to the signed-cap convex hull. A candidate minimal nonface triple is a three-clique of hull edges which is not a triangular face; the prior minimal-nonface theorem then excludes it from every signed cap. Its single unlockers are exactly the labels v for which this triple plus v is a strict four-point signed cap. Enumerate all four-contact spheres of physical points and their inside/exterior label sets, selecting contact subsets to obtain every true signed cap triple or quadruple. Independently reconstruct the actual facet and edge inventory by 4D affine determinant signs. The 14-hole stock has 278 signed-cap quadruples and 68 minimal missing triangles, with unlocker histogram 32 zero,35 one,1 two. The 13-hole 207-triple stock has 279 signed-cap quadruples and 68 minimal missing triangles, with histogram 32 zero,34 one,2 two. Every count is exact; max two is the sharp q=d−k+1 bound for n≥7.

For the two saturated missing triangles in the latter physical stock, consider all endpoint/radial-center choices, five positive weights of the two-element E, and four small rational t choices where the proposed w stays inside the unit ball. A finite numerical discovery search of 220 eligible paths and 29569 shallow-root midpoint candidate evaluations found a new actual 13-hole stock with more ordinary true triples (209). This is only discovery, no complete exact optimum of even these paths is asserted.

The selected exact path data are:
    original 13-hole physical stock in input.json,
    T=[4,12,15], E=[5,13],
    moving a=index12, projection b=index15, remaining T' label4,
    E weights (1,1), t=1/500, s=709/1000.
Its actual rational physical coordinate triple and common integer scale (933-bit) are recorded; the complete 16 integer-scaled coordinates are in results.json. The nearby rounded integer coordinate of label12 is [-89782415,-2488397032,-58813633] in common units 10^-10. Both the exact path endpoint and this integer-rounded stock independently have **13 ordinary safe fives, 88 true pairs, 209 true triples**, every 1820 tetra orientation and 21840 off-contact power nonzero. This is a tie improvement in the secondary trace count, not a further reduction below 13 safe fives. A follow-up 130 pair-saturation paths (18147 numerical candidates,24 invalid near-degenerate) found no improvement, a finite numerical negative only.

## 3. The exact reverse facet mutation

For the concrete path above, the wall s=1 is an actual isolated sphere through fixed labels [4,5,13,15], along with the moving label12. Among all 1365 possible old four-contact spheres this is the unique zero at the moving point; all 455 old three-plane orientation signs are nonzero. The projection pole N is not in aff(a,b,x): all four exact 3×3 minors for the three affine difference vectors in R⁴ are nonzero. Thus the actual physical path is finite and its targeted wall isolated.

Independent physical sphere catalogues and exterior-core barycentric sign checks at exact rational samples are:
| s | ordinary pairs | ordinary triples | safe five count | positive side of the saturated core |
|---|---:|---:|---:|---|
|0|88|207|13|{4,12,15}|
|709/1000|88|209|13|{4,12,15}|
|999999/1000000|88|206|22|{4,12,15}|
|1000001/1000000|87|207|20|{5,13}|

Every one of these samples independently passes all 55 exterior point/core barycentric coefficient checks, and all 1820+21840 physical GP determinant/power comparisons. Across the near-wall endpoints the only ordinary low-order mask changes are **loss of pair8224={5,13}, gain of triple36880={4,12,15}**. Nothing else changes in pair/triple catalogue. This is the actual reverse of the previously demonstrated saturated nonedge-to-triangle flip; here the local wall alone removes two safe fives (22→20), whereas the best sampled global path point earlier was 13. No universal monotonicity or global improvement claim is warranted.

## 4. Replay and limits

Run node replay.js input.json. It constructs exact rational spherical coordinates, checks actual signed four-cap unlocker labels, recomputes the full exact physical catalogues at the specified rational samples and rounded endpoint, verifies singleton supporting wall and pole exclusion, and checks every barycentric sign and exact pair/triple mutation. The large integer coordinates are generated from exact inputs, not approximations. Discovery provenance is supplied separately; the integer proof is decisive.

The general spherical complementary saturation theorem is independent of the bounded numeric search. The actual 13-hole physical stock is still not a no-safe-five witness; H(16,3) remains in {11,12}.

