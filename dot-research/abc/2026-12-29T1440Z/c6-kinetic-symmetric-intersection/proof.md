# A planar obstruction for pair exposures at both signs of the quadratic kinetic parameter

For a single quadratic lower-edge bank
\[
 R_b(T)=b^2-T A_b+T^2 B_b,\qquad b_1<\cdots<b_m,
\]
let \(G_+\) be the graph of label pairs that occur as a strict lower edge for at least one positive parameter, and \(G_-\) the corresponding graph for at least one negative parameter. Although a single side may have a complete union graph (c6-permuted-kinetic-stars), their intersection has a sharp structural restriction.

**Theorem.** \(G_+\cap G_-\) is noncrossing in the horizontal label order; in particular it is outerplanar and three-colorable.

Proof. For three ordered labels a<b<c, let
\[
 g_{abc}(T)=R_b(T)-\frac{(c-b)R_a(T)+(b-a)R_c(T)}{c-a}
\]
be the chord residual. At T=0 this is strictly negative by strict convexity of b². If the edge ac occurs strictly at some positive and some negative parameters, this residual is positive at those two opposite-sign parameters. Because it is a degree-at-most-two polynomial, it must then have strictly positive quadratic coefficient and one distinct positive and one distinct negative root: the intermediate negative value at zero forces a root on either side and exhausts the degree. In particular there is a single positive root rho_abc, and on T>0 its sign is negative before rho and positive after.

Suppose a<b<c<d and both ac and bd belong to \(G_+\cap G_-\). The two residuals g_abc and g_bcd both have these one-positive-root threshold properties, at rho_1 and rho_2. At a positive parameter T1 where ac is a strict lower edge, both b,d are strictly above the line through a,c. In particular g_abc(T1)>0. Also the line through b,d is strictly above the line through a,c at the intermediate horizontal coordinate c, because the endpoint gaps are strict and linear interpolation keeps their positive sign. Therefore g_bcd(T1)<0. The two threshold properties give rho_1<T1<rho_2. At a positive parameter T2 where bd is a strict lower edge, the reverse reasoning with a,c above the line through b,d gives g_bcd(T2)>0 and g_abc(T2)<0, hence rho_2<T2<rho_1. Contradiction.

Thus no two edges in the intersection cross as chords between vertices in the given label order on a circle. Such a graph is outerplanar. A proper three-coloring exists, so its largest independent color class has at least m/3 labels. The theorem is exact for arbitrary real coefficients and any distinct ordered labels; it does not require generic trajectories or bounded time range. It uses strict exposure (not weak collinearity contacts).

## Consequence for relative-circular same-edge constructions

In c6-relative-circular-kinetic, reciprocal parameters are s_ij= cot((t_j-t_i)/2) and s_ji=-s_ij. If every leaf uses an identical bank with the same labels, and the designated tetrahedra are restricted to the **same pair e** being a lower edge at both endpoints, then for nonzero s_ij every such pair belongs to G_+ intersect G_-. At s_ij=0 both banks are b², with only consecutive-label pairs as lower edges; these pairs already occur strictly in neighborhoods of 0 on both sides by continuity, and hence lie in the same intersection. Therefore a single independent color class of this outerplanar graph, selected in every leaf, avoids every designated same-edge reciprocal tetrahedron, with fraction at least 1/3. In particular the hoped-for construction of random-like Cayley distance-color graphs G_e for **every** pair e cannot be accomplished by one shared symmetric bank in this simple way: its possible same-edge colors have a planar union graph.

The conclusion does **not** apply to reciprocal tetrahedra using different pairs at the two leaves, different independently chosen banks, or additional undeclared facets. A complete negative result for the relative-circular architecture would require controlling these genuinely harder cases. This is a precise bound on one tempting common-bank same-edge method.

## Independent controls

The checker generates separate rational banks, evaluates exact lower edges on varied positive and negative parameter grids, forms both observed union graphs, and verifies planar noncrossing of their intersection. It also checks a stronger local algebra property whenever two opposite-sign exposures are observed for an edge: every intermediate triple has strictly positive quadratic coefficient and negative constant. The finite checker is an independent control of the sign argument, not the proof of noncrossing for unobserved parameters.
