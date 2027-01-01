# Critical multiball projection retraction and sharp reach preservation

Status: proved ordinary Euclidean geometry; independent root audit pending. This concerns arbitrary closed positive-reach sets, not just curves or manifolds. It is not a solution of unrestricted C5 H(16,3).

## Theorem

Let A be a nonempty closed subset of R^D with reach at least tau > 0. Let (B_i) be any nonempty family (possibly infinite) of closed Euclidean balls B(c_i,R_i), with 0 <= R_i <= tau, and suppose K=A∩∩_i B_i is nonempty.

1. For every z in conv(K) with dist(z,A)<tau, the unique ambient nearest projection pi_A(z) belongs to K.
2. K has reach at least tau, including at critical radii R_i=tau.
3. If the family contains at least two distinct balls, pi_A restricts to a continuous retraction conv(K)→K. More generally this holds whenever at least one radius is strictly below tau, or the sole distinct ball is critical but its center has distance less than tau from A, or the convex hull of K excludes that center. In all these cases K is an absolute retract for metric spaces, in particular contractible.
4. For two distinct centers at distance D>0, necessarily D<=2 tau, and every z in conv(K) satisfies dist(z,A)<=tau−D/2. The retraction on conv(K) is (2 tau/D)-Lipschitz. Both bounds are sharp for every 0<D<2 tau already for a round circle. If some radius is at most r<tau, the alternative uniform margin is dist(z,A)<=tau−sqrt(tau^2−r^2), and the Lipschitz bound is tau/sqrt(tau^2−r^2). The margin for this alternative is also sharp on a circle.
5. If two critical balls have centers at distance exactly tau from A and their centers are distinct, their intersection with A contains at most one point.

For a single distinct critical ball with dist(center,A)=tau, the earlier cone classification applies: its section is the intersection of the ambient sphere with a closed convex cone, hence a topological closed ball or a full great sphere (including a singleton or S^0 where appropriate). Consequently every nonempty multiball intersection is either an absolute retract or a full great sphere arising from a single distinct critical ball. This last classification does not claim the ambient projection is unique at the center of a spherical section.

## Proof

We use the standard proximal-normal reach inequality. If y=pi_A(z), delta=|z−y|∈(0,tau), and u=(z−y)/delta, then for each p∈A,

  <u,p−y> <= |p−y|^2/(2 tau).                       (1)

Indeed, the projection extends along this proximal-normal ray: y remains the nearest point to y+t u for every 0<t<tau. This is Federer's positive-reach projection property, Theorem 4.8(12); compare the explicitly quoted guard in the proof of Lemma 1 of Boissonnat–Lieutier–Wintraecken (2019), cited below. Comparing squared distances from y+t u to y and p and letting t increase to tau proves (1). No assertion of uniqueness at exactly tau is needed.

Write z=Σ_j w_j p_j, where p_j∈K, w_j>=0, Σ_j w_j=1. Define the nonnegative weighted variance V=Σ_j w_j |p_j−z|^2. For each ball the exact variance identity gives

  V = Σ_j w_j |p_j−c_i|^2 − |z−c_i|^2
    <= R_i^2−|z−c_i|^2.                            (2)

Putting delta=dist(z,A), all the distances |p_j−z| are at least delta, so delta^2<=V<=R_i^2<=tau^2. In particular if delta=tau, equality holds throughout (2) for every ball: every R_i=tau and every c_i=z. This also resolves repetitions, equal centers with distinct radii, infinitely many balls, and zero-radius balls without any limiting argument.

Suppose delta<tau. If delta=0, z itself belongs to K because every ball is convex. Otherwise use (1) with y=pi_A(z), u=(z−y)/delta and sum over the w_j:

  2 tau delta <= Σ_j w_j |p_j−y|^2 = V+delta^2.

Thus V>=2 tau delta−delta^2, and, equivalently,

  (tau−delta)^2 >= tau^2−V.                         (3)

For every i, using delta<=R_i<=tau,

  |z−c_i|^2 <= R_i^2−V
             <= R_i^2−2 tau delta+delta^2
             <= (R_i−delta)^2.

The triangle inequality now gives |y−c_i|<=delta+|z−c_i|<=R_i. This proves the weighted simultaneous projection inclusion (1 of the theorem). In particular the proof is not an iteration of separate ball retractions.

For reach, suppose x has two distinct nearest points p,q in K at distance a<tau. Nonemptiness and compactness of K guarantee a nearest point everywhere. Set m=(p+q)/2 and h=|p−q|/2∈(0,a]. Then dist(m,A)<=h<tau and y=pi_A(m)∈K by the preceding result. Here V=h^2; (3) implies |m−y|<=tau−sqrt(tau^2−h^2), also valid at delta=0. The parallelogram identity gives |x−m|=sqrt(a^2−h^2), hence

  |x−y| <= sqrt(a^2−h^2)+tau−sqrt(tau^2−h^2) < a.

The strict inequality holds because t−sqrt(t^2−h^2) is strictly decreasing on [h,infinity) for h>0 and a<tau. This contradicts nearestness. Thus reach(K)>=tau. Notice why the proof does not require pi_A at distance exactly tau even for an entire spherical section.

The equality condition in (2) proves delta<tau everywhere on conv(K) under every retraction hypothesis. For the sole critical ball with center-to-A distance below tau, delta=tau would force z equal to that center, an impossibility. The case of an excluded center is identical. Conv(K) is compact convex in finite dimension (Carathéodory), and pi_A is continuous on the open distance-tube dist(.,A)<tau (indeed by the inequality below). Its restriction fixes K and maps into K. For the asserted absolute retract property, take any continuous f from a closed subset F of an arbitrary metric space X into K. Coordinate functions of f are bounded, so the Tietze extension theorem gives a continuous extension g:X→R^D. Compose g with the Euclidean nearest projection onto the compact convex set conv(K) and then with pi_A|conv(K). This extends f into K, proving that K is an absolute extensor for metric spaces, hence an absolute retract. Equivalently, the contraction of conv(K) followed by this retraction gives an explicit contraction of K. No property of finite closed covers or nerve theorem is used.

For the quantitative assertion, if two centers are at distance D>0, at least one of their distances to each z is >=D/2. Relation (2) therefore gives V<=tau^2−D^2/4. The strict projection case applies (balls are distinct), so (3) yields delta<=tau−D/2. If D=2 tau, the intersection is a singleton (and the same inequality gives delta=0). If some radius is at most r<tau, (2) gives V<=r^2, proving the alternative margin. A common center with different radii is covered by the smaller radius bound.

For completeness, on the distance-tube of residual at most s<tau, write y=pi_A(z), y'=pi_A(z'), v=z−y, v'=z'−y'. The guards (1), multiplied by |v| and |v'| (and trivial for zero residual), imply

  <z−z',y−y'> >= (1−s/tau)|y−y'|^2.

By Cauchy–Schwarz this proves |y−y'|<=tau/(tau−s) |z−z'|. Substituting the two margins proves both Lipschitz assertions.

Sharpness for 0<D<2 tau: take A to be the circle of radius tau centered at 0 in R^2. Let m=(D/2,0); intersect A with the two radius-tau balls centered at 0 and 2m. The two endpoints p,q=(D/2, ±sqrt(tau^2−D^2/4)) belong to K, and their midpoint m satisfies dist(m,A)=tau−D/2. Along the chord [p,q] the derivative of the radial nearest projection at its midpoint in the chord direction has norm tau/|m|=2 tau/D, proving exact sharpness of the global Lipschitz bound. The endpoint case D=2 tau has a singleton section and is not asserted to attain the Lipschitz factor. For the alternative radius r∈(0,tau), choose the same circle and a single ball of radius r centered m=(sqrt(tau^2−r^2),0). The chord endpoints (m_x,±r) belong to K, so evaluating at the midpoint gives both the asserted residual margin and the radial differential norm tau/sqrt(tau^2−r^2). At r=0 the residual bound is attained and the section is a singleton; no positive Lipschitz sharpness is asserted.

Finally consider two distinct critical balls with centers c_1,c_2 both at distance tau from A. Suppose p,q are distinct points in K and set z=(p+q)/2, with V=|p−q|^2/4>0. Then delta<tau by (2), and y=pi_A(z)∈K. Since both balls are contact-only, |y−c_i|=tau. If delta=0, (2) gives |y−c_i|^2<=tau^2−V<tau^2, impossible. If delta>0, equality must hold throughout |y−c_i|<=delta+|z−c_i|<=tau. Thus c_i=y+tau u with u=(z−y)/delta, for BOTH i, contradicting distinctness. This proves 5. For the topological classification use the earlier ordinary single critical contact cone theorem, T15455 (critical cone classification). Distinct-ball intersections use the above independent retraction, and a ball is metrically an AR because it is homeomorphic to a convex disk. Hence the exact dichotomy.

## Literature boundary

- H. Federer, "Curvature measures", Trans. Amer. Math. Soc. 93 (1959), 418–491, Theorem 4.8(12), proximal projection extension along a normal ray.
- J.-D. Boissonnat, A. Lieutier, M. Wintraecken, "The reach, metric distortion, geodesic convexity and the variation of tangent spaces", J. Applied and Computational Topology (2019), Lemma 1 and its proof (the explicit Federer guard and midpoint sagitta inequality), https://research-explorer.ista.ac.at/download/6671/6741/2019_JournAppliedComputTopol_Boissonnat.pdf.
- D. Attali, A. Lieutier, "Geometry-driven collapses for converting a Čech complex into a triangulation of a nicely triangulable shape", Discrete Comput. Geom. (2015), https://dattali.github.io/Publications/2014-dcg-cech.pdf, notably Section 3 Lemmas 5, 6, 8 and Section 4 Lemma 10: related equal-radius strictly subreach compact-ball section results and section-internal projection contraction. The result here gives a common ambient projection for arbitrary radii <=tau, critical-inclusive reach preservation and a sharp uniform margin for distinct centers. This is a scope comparison, not a claim of priority without exhaustive literature review.

No nerve theorem for arbitrary closed covers is claimed in this packet. No computational complexity or cryptographic application is involved.
