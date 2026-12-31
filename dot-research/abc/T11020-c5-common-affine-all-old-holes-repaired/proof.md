# One common ordinary affine metric repairs all thirteen old holes (but creates 228 new holes)

Let P be the actual T2580 integral sixteen-point stock, which has 207 ordinary exact triples and thirteen safe five sets. In the companion packet abc-c5-best-sixteen-mobius-orbit-exact-triple-maximal every Möbius chart was shown to preserve all thirteen safe fives. In contrast the following literal, common, invertible integer linear map A repairs all thirteen simultaneously:

    A = ((227,171,53),(0,79,-22),(0,0,8)).

It is essential that this is one physical transformation for all sites and all balls. The determinant is 227*79*8>0. Use actual distinct integer sites A P_i in Euclidean R^3. Equivalently the original sites are examined with one positive-definite common ellipsoidal metric Q=A^T A.

## Geometry of shared metric feasibility

For a fixed affine general-position spatial stock P, every five old labels J have a nonzero affine circuit vector lambda_i=(-1)^i det(1,P_j) over j in J excluding i. Every coefficient is nonzero. Let P_J^+,P_J^- be its sign sides. For a common symmetric metric Q, put

    D_J(Q)=sum_{i in J} lambda_i (P_i^T Q P_i).

This is linear in the six entries of Q. A desired strict trace T of an ordinary ellipsoid with shape Q positive definite is a feasibility problem for offset gamma and affine coefficients ell with sign pattern of P_i^T Q P_i+ell·P_i+gamma. In particular, whenever T intersect J=P_J^+ (the positive cofactor side), strict feasibility requires D_J(Q)<0; for T intersect J=P_J^- it requires D_J(Q)>0. These are also sufficient when all such inequalities hold: by finite strict linear alternative, infeasibility yields a nonnegative dependence of the signed affine rows; an extreme positive dependence has minimal support at most five. Affine general position precludes smaller supports, so it is one of these signed five-point circuits, giving exactly one violated inequality. The nonempty trace supplies positive radius squared after completing the square. No extra condition on the affine part is required. Thus for fixed old spatial coordinates every particular trace defines one relatively open polyhedral cone of metrics intersected with the positive-definite cone. This is a geometry of common ellipsoid shapes, distinct from arbitrary independent ellipsoids per trace.

For orientation with a different sign convention, the inequalities reverse together; the formulas here use negative sphere power inside and the stated alternating cofactors. The all-trace verifier uses this exact orientation and independently enumerates four-contact spheres.

## Strict actual physical witness

An exploratory search used these common metric cones and rank-one positive-semidefinite outer inequalities v^T Q v>=0. Some early joint feasible LP candidates were indefinite and are not physical. The final common metric was positive definite; a modest perturbation and integer rounding produced the explicit A above. The discovery LP and numerical sweeps are not premises of the theorem.

The exact complete replay on the true transformed integer stock reconstructs all 1820 spatial determinants and 4368 squared-norm lift determinants (nonzero), and gives the same 2517 ball traces by two independent methods: signed affine circuit forbidden masks and arrangement vertices through four sites, with arbitrary strict boundary signs. There are 74 exact pairs, 173 exact triples, and 228 safe five labels. Crucially all thirteen original safe five labels are now non-safe; no original safe five survives. Their covering ten actual triples (as binary masks) are 3136, 5152, 8336, 8720, 16516, 17152, 24592, 33281, 33296, 34817. The control explicitly supplies a rational center and positive rational radius squared for every one of these ten ordinary physical balls on A P, and verifies all 160 strict signed powers.

The old-hole-to-triple map is in cert.json. It does not imply any improvement of the number of safe fives; the new 228 are worse than the original thirteen. Its precise value is to rule out using the original thirteen holes as a universal affine-metric invariant or as a fixed collection with at least one unrepairable hole under every common metric. Any future affine exclusion must track newly born holes. The full affine or projective orbit might still have thirteen as minimum, but the numerical sweeps (3000 common-metric lines plus 3000 positive-denominator projective sweeps) are not an exhaustive proof. Free H(16,3) remains open.
