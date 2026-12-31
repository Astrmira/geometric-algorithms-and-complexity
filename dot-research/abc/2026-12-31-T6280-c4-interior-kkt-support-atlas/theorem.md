# C4 eight-site interior minima: a finite positive-multiplier contact-support atlas

**Theorem.** Consider a nondegenerate local minimum of the two-coaxial-metric eight-point contrast infimum, with distinct sites, no collinear triples, the strict rank-one determinant sign pattern of a physical complete K8 stock, and finite positive extreme coefficients L<H. Its positive KKT multiplier support belongs to one of the 71 explicitly enumerated subsets of the extreme wall candidates in the seven physical orientation classes. In the fixed axis/color convention the surviving support counts by class are 8,2,7,23,13,7,11, rather than the 1695 arbitrary nonempty low/high subsets. At least five contacts must have positive multipliers; classes 1,2,3 require at least six.

This is a necessary support theorem for nondegenerate interior minima. A contact may be active with zero multiplier, so this is not a list of all active walls. It does not prove that the surviving types are attainable, that there are only 71 stationary points, or that a global infimum occurs in this interior regime. Collision and rank-one sign-degeneration strata remain separate. The independently certified class-4 local optimum with all eight extreme contacts is retained, as expected.

## 1. Normal equilibrium is necessary

Use the rank-one determinant convention and seven-class atlas of the prior C4 proofs, including the rank-five/wall-order packet. Each fixed physical orientation and axis-color choice determines strict signs of D_X(Q),D_Y(Q), where D_X=det[X,Y,X²,1] and D_Y=det[X,Y,Y²,1]. The positive wall is τ_Q=-D_X/D_Y. The wall span H/L, for its maximal and minimal positive roots respectively, is the squared physical contrast infimum of this stock: coefficients just below and above all positive walls preserve the rank-one determinant signs of the two strict endpoint pair families. The direct equal-power-center argument in the class-4 local optimum packet proves this assertion by identifying its center-interval comparisons with four-site lift determinant signs. In a neighborhood with the same strict signs, the physical infimum is therefore the wall optimization in variables L,H.

Use g_i=-sgn(D_Y)(D_X+L D_Y) for low contacts and g_i=sgn(D_Y)(D_X+H D_Y) for high contacts. The required closed inequalities are g_i≥0. At contacts these gradients are positive multiples of the gradients of τ_i-L or H-τ_i. Work with unnormalized site coordinates and minimize F_R=H-RL for R=H_*/L_* fixed at the candidate, equivalent locally to minimizing H/L because L>0.

At a local minimum, the first-order strict linear alternative gives nonnegative multipliers, including objective multiplier α, not all zero, with α∇F=Σλ_i∇g_i: otherwise a direction strictly increasing all active constraints and decreasing F would improve at first order. The direction δL=-1, δH=+1 strictly increases all active constraints, so α cannot vanish. Normalize α=1. The L,H equations force a positive multiplier on each side. Because the objective does not depend on site coordinates, at each site the forces from positive-multiplier contacts must sum to zero.

An active quartet on metric ρ lies on an ellipse E(X,Y)=X²+ρY²+aX+bY+c=0. At a contact site p in its zero-based row index j, the derivative of D_ρ=D_X+ρD_Y is exactly (-1)^j A(Q\p)∇E(p), with A the signed doubled triangle area in retained row order. This follows by subtracting the affine expression from the quadratic column, leaving a column zero on all contact rows, so only its derivative contributes. All these area cofactors and outward normals are nonzero. The sign in the force balance is therefore
\[
\sigma_{Q,p}=
\begin{cases}
-\operatorname{sgn}(D_Y(Q))(-1)^j\operatorname{sgn} A(Q\setminus p),&\text{low},\\
+\operatorname{sgn}(D_Y(Q))(-1)^j\operatorname{sgn} A(Q\setminus p),&\text{high}.
\end{cases}
\]
At each site, a positive combination of the signed outward normals must be zero.

**Contact ellipses are really empty.** An extreme positive wall corresponds to crossing diagonals owned by opposite metrics. At its appropriate endpoint, take strict empty equal-power ellipses through the owned pair at coefficients approaching the wall from the correct side. The two opposite outsiders on the crossing diagonal bound the center parameter from opposite sides; at the wall those bounds agree at the unique finite circumellipse center. Thus the centers converge and all outsider powers in the limiting ellipse remain nonnegative. The previous forced rank-five lift sign theorem excludes a fifth site on an axis-aligned conic. Each contact ellipse therefore has exactly its four boundary sites and no other sites inside or on it. Different contacts give distinct ellipses (same-endpoint equality would give five or more boundary sites; different normalized metric coefficients cannot give the identical ellipse).

## 2. Exact geometric exclusions

Write d_p for the number of positive-multiplier contacts containing p.

1. **No degree one.** If d_p=1 its unique nonzero force cannot balance. Degree zero is allowed.
2. **Two same-metric contacts sharing another site.** At degree two their signed normals must be collinear. Distinct same-metric ellipses are circles after common linear normalization. Two such circles sharing two distinct points intersect transversely there; balance is impossible.
3. **Two degree-two common sites.** Two distinct empty contact ellipses cannot be tangent at two distinct common sites. For the same metric this follows from circles. For different metrics, normalize the equations to
\[
E_L=X^2+LY^2+aX+bY+c,\qquad
E_H=X^2+HY^2+a'X+b'Y+c'.
\]
If a'−a≠0, the difference equation expresses X as a quadratic in Y. Substituting in E_L yields a quartic with positive leading coefficient. At a common tangency the derivative along this difference parabola vanishes (its gradient is nonzero and parallel to ∇E_L), so the corresponding root is double. Two distinct tangencies give two distinct double roots and make the quartic nonnegative everywhere. Therefore the difference curve cannot enter the interior of either ellipse. The interiors overlap, since the open chord between the common points lies inside both strictly convex ellipses. The difference E_H−E_L has the same constant sign in both connected interiors, forcing one ellipse to contain the other. The smaller's other two boundary sites are then interior to the larger (the two tangencies exhaust the common points), contradicting emptiness.

If a'=a, the difference is quadratic in Y only. A double root makes its sign constant and forces nesting. For two simple roots, tangency at a common point entails ∂E_L/∂X=∂E_H/∂X=0: the gradients are parallel with equal X components and their difference is nonzero vertical. Two distinct tangencies must therefore be the common top and bottom extreme points of both ellipses. Their center and vertical radius agree, their horizontal radii differ, and the ellipses are nested. Again the smaller's other boundary sites violate emptiness.
4. **Signed normal pairs.** At degree two, equal force signs require opposite outward normals. The supporting line separates the interiors of the strictly convex ellipses, permitting no other shared site. Thus equal-sign degree-two contacts sharing another label are impossible even across different metrics. Opposite force signs require outward normals pointing in the same direction. For same-metric circles this is an internal tangency with nesting (or identity), incompatible with distinct empty four-contact boundaries even if they share no other site.
5. **All-degree signed tangent-cone exclusion.** For each contact Q at p let K_{Q,p} be the closed positive span of the three rays q−p, q∈Q\{p}. This pointed cone has aperture <π. Strict convexity gives ∇E(p)·v<0 for every nonzero v in K_{Q,p}. A common nonzero vector in all signed cones σ_{Q,p}K_{Q,p} would give every force a strictly negative projection, impossible for equilibrium. This uses only the orientation signs. A nonempty intersection of the corresponding proper closed circular arcs contains a boundary ray of one of them. The two cone-extreme rays and the signed determinant membership checks can therefore be exactly enumerated from the chirotope.
6. **Three-common-point tangency forces an axis reflection.** If two different-metric contacts share p,q,r and are tangent at a degree-two site p, their gradients there are parallel. Put u=q−p, v=r−p. Expanding their quadratic equations at p gives ∇E_L(p)·u=−u^TQ_Lu and ∇E_H(p)·u=−u^TQ_Hu, and likewise for v. The two proportionality factors must agree:
\[
\frac{u_X^2+H u_Y^2}{u_X^2+L u_Y^2}=
\frac{v_X^2+H v_Y^2}{v_X^2+L v_Y^2}.
\]
Since H≠L, u_X²v_Y²=u_Y²v_X². Noncollinearity excludes u_Xv_Y−u_Yv_X=0, hence u_Xv_Y+u_Yv_X=0. Neither vector has a zero principal coordinate. Thus their directions are reflected across a principal axis and products u_Xu_Y,v_Xv_Y have opposite signs. Use the exact necessary rank-one axis-order candidate enumeration from main A0919 to check this sign condition for all such tangencies. Other projection ties cause no loss: the strict rank-one determinants and involved nonzero coordinate signs permit an arbitrarily small change in coordinate directions realizing a strict order refinement while preserving these necessary signs. The reflection equality itself need not survive that perturbation; only its open sign consequence is used. Axis order reversal preserves the product-of-four-signs test.

## 3. Exact finite atlas

The replay reconstructs the seven oriented representatives, convex crossing graph, rank-one signs, unique flip matching, rank-five wall relative order, and minimal/maximal candidate walls. It enumerates every nonempty subset on both sides and applies rules 1–6:

|class|initial|1|2|3|4|5|6|
|---:|---:|---:|---:|---:|---:|---:|---:|
|0|225|54|25|23|15|8|8|
|1|105|20|10|8|3|2|2|
|2|225|59|29|24|16|7|7|
|3|465|164|84|71|60|25|23|
|4|225|54|32|30|23|13|13|
|5|225|45|22|19|17|7|7|
|6|225|45|22|19|17|11|11|
|total|1695|441|224|194|151|73|71|

Each fully active support survives. Class 1 has just two possibilities: low {0124,0135,1567}, high {0367,1234,2456}; or that support with the low quartet 2467 added. The exact survivor list records the triple-tangency equations whenever applicable. This yields a small finite candidate family of polynomial stationarity problems, not a claim of stationary realizability for every survivor.

**Additional equilibrium identity.** Put M_Q=det[X,Y,XY,1]_Q, with s_Q=−sgn(D_Y) for low and +sgn(D_Y) for high. Independent infinitesimal shears X→X+εY and Y→Y+εX, holding L,H fixed, change the active determinant constraints by 2s_Q M_Q and 2ρ_Q s_Q M_Q respectively. Stationarity in site coordinates gives Σλ_Qs_QM_Q=0 and Σρ_Qλ_Qs_QM_Q=0. Since L,H are distinct, the sum separately vanishes in each endpoint support. Hence on each side the weighted mixed determinant contributions must have both signs or all be zero. This extra analytic constraint is not used for any additional finite elimination here.

## 4. Independent actual controls

The replay checks the prior true rational class-4 stock's literal triangle determinants and directly validates signed-cone comparisons while enumerating all 225 class-4 support subsets. It exhibits a genuine triple-shared tangency permitted by two different empty ellipse contacts: the unit circle and X²+2Y²+X−2=0 share (1,0),(0,1),(0,−1), tangent internally at (1,0). Their respective additional sites (3/5,4/5) and (−2,0) are each strictly exterior to the other conic. The common two chords at the tangent site have opposite slopes. This demonstrates that a single three-shared tangency must not be blanket-excluded. A separate exact nested control uses X²+Y²=1 and X²+4Y²=1, tangent at (±1,0), with the smaller conic's other boundary sites strictly interior to the larger. Finally exact central differentiation of the actual four-site determinant verifies all 16 coordinate normal/cofactor identities on the first two rational contact conics.

Run python3 replay.py using only the standard library. Native exact replay completed exit 0; survivors.json contains the 71 types. The lower side of the unrestricted global contrast interval is unchanged.
