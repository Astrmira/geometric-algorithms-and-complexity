# Correct quadratic-order unrestricted weak-piercing loss near every two-metric arithmetic resonance

This strengthens the arbitrary-stock strict nonresonance gap. Two actual equal-area metrics Q_1,Q_2, normalized to determinant one, have contrast k=exp(d(Q_1,Q_2)/2), and resonance spectrum R from the Eisenstein norm theorem. Let Δ(k)=min_{λ∈R}|log(k/λ)| and ρ_0=2/(3sqrt3). The previously proved true Bravais bounds imply upper density ≤ρ_0 P_+(e^Δ)=ρ_0[1+O(Δ²)]. The earlier arbitrary-stock strict-gap proof used the radius-squared margin P_-(e^{2Δ})−1, of quadratic order in Δ, so its defect threshold was unnecessarily of fourth order. Comparing the underlying affine shape matrices instead recovers the correct lower **quadratic order** for arbitrary locally finite stocks near every fixed resonance.

**Theorem.** For each fixed resonance λ≥1 there exist positive constants c_λ and C_λ and a neighborhood (one-sided at λ=1) such that
`c_λ |log(k/λ)|² ≤ ρ_arbitrary(k)/ρ_0−1 ≤ C_λ |log(k/λ)|²`
for all k in that neighborhood. At λ the gap is zero by the exact common-lattice resonance construction. The constants are not claimed sharp; in particular no assertion that the arbitrary-stock quadratic coefficient is the Bravais coefficient 3/4 is made. This theorem includes arbitrary, nonperiodic locally finite supplies; it is not only a lattice estimate. The common physical area factor rescales the density exactly as in the earlier packets.

## 1. A sharper arithmetic margin in affine singular values

Normalize Q_1 to I so the relative metric transform M=Q_2^{1/2} has determinant one and singular values k,1/k. The fixed reference equilateral triangle of side sqrt3 and area A_0=3sqrt3/4 has edge-basis matrix
 B=[[sqrt3,sqrt3/2],[0,3/2]].
In particular σ_min(B)=sqrt(3/2)>1, so ||B^{-1}||<1.

Every primitive triangle of the ideal triangular lattice of this scale is obtained from the reference by a lattice automorphism F of determinant one, after vertex ordering and translation. Its largest singular value λ′ belongs to R by the norm classification. In the second metric its linear shape map is G=M F (the relative direction of M is arbitrary after local rigid alignment). By submultiplicativity of condition number as before,
 cond(G)≥max(k²/λ′²,λ′²/k²)≥e^{2Δ(k)}.
Since det G=1, its largest singular value is the square root of condition number. Thus
`||G||≥e^{Δ(k)}.`
This is a strictly positive **linear singular-value margin** e^Δ−1 above unit singular values when k is nonresonant. It is uniformly valid over every primitive triangle and over every local orientation of the first ideal lattice.

## 2. Quantitative first-patch radius and improved good-triangle threshold

Use the exact same single-physical-coordinate dual Delaunay tessellations and arithmetic patch construction as in the preceding nonresonant arbitrary-stock proof. To recall the constants explicitly: set
 R_*=2k+3,quad D=ceil(6(R_*+4)),quad C_D=2D²+11D+9,quad G_D=1+3(2^D−1).
For nonresonant k choose
`u=min{1/100, 1/(200k C_D), (e^Δ−1)/[2(14+4k C_D)]},quad ε=u²,quad E=C_D u.`
Declare a triangle in either true metric tessellation good if its physical area≥(1−ε)A_0, and bad otherwise. All triangles have area≤A_0 (determinant one, circumscribed circle radius≤1 in their own metric). Physical diameters are ≤2 in the first tessellation, ≤2k in the pulled-back second tessellation.

The previously proved quantitative good-patch lemma uses only the Euclidean good triangles in the first tessellation. Any root with its entire dual radius-D ball good develops to the finite ideal triangular lattice patch with vertex-matching error at most E=(2D²+11D+9)sqrt ε. In detail, good-triangle internal angles are within 2u of π/3, sides within 5u of sqrt3, root vertex errors≤9u after rigid alignment, and successive ideal edge comparisons give the depth-D error sum; exact path consistency comes from disjoint triangle interiors and separation of ideal centroids. The ideal patch contains B(O,R_*); the actual patch contains the disk of radius R_*−E about the ideal root circumcenter O, with every actual site in this patch one of its actual triangulation vertices, as proved in that lemma. The first two choices in u ensure E≤1/(200k)<1/10 and all hypotheses of the previously verified patch argument.

Any triangle of the second physical tessellation that meets the root has all vertices within 2k+1+E of O; this is strictly inside the first patch. Each has a corresponding ideal lattice vertex within E. Suppose this second triangle is good. As in the earlier proof, its physical area differs from its ideal label triangle's area by at most 4kE+2E²<A_0/4, since its actual physical edge lengths are≤2k and each ideal edge differs from its actual counterpart by≤2E. Its actual area lies in [(1−ε)A_0,A_0]; the ideal area is an integer multiple of A_0, hence exactly A_0. Thus the ideal triangle is genuinely primitive (no need to assume distinct ideal labels a priori; this positive area excludes collapse). Order the vertices consistently; the signed orientation agrees because the area discrepancy is smaller than the actual nonzero area. No Delaunay assumption on this ideal triangle is made.

## 3. Contradiction by the actual affine shape error (linear, not radius-squared)

In the second metric's **ordinary circle coordinates**, the actual good second triangle has circumradius≤1 by its own Delaunay covering condition and area≥(1−ε)A_0. Therefore its two edge vectors from the chosen vertex can be aligned to the reference B by a rigid rotation U with column discrepancies at most 5u and 9u, using the same side/angle estimates that start the first-patch development. Let C be its actual transformed edge matrix. Then
 ||C−U B||≤14u
by the sum-of-column-norms bound, and hence
 ||C B^{-1}−U||≤14u.
This uses the true actual triangle's edge matrix, without replacing it by a notional metric triangle.

The ideal primitive physical edge matrix differs from the actual physical edge matrix by at most 2E per column. In the second metric transform, its corresponding edge matrix C_id differs from C by at most 2kE per column, hence operator discrepancy ≤4kE. It follows that the ideal transformed shape map G_id=C_id B^{-1} satisfies
`||G_id−U||≤14u+4kE=(14+4k C_D)u.`
Since U is an actual orthogonal rotation, this gives
 ||G_id||≤1+(14+4k C_D)u ≤1+(e^Δ−1)/2 < e^Δ.
But Section 1's exact primitive arithmetic margin gives ||G_id||≥e^Δ. Contradiction. In contrast to the former product-of-edge-lengths radius comparison, the contradiction now uses **linear** deviation of the largest singular value, so ε may be chosen of order Δ² rather than Δ⁴.

Therefore every second-metric triangle touching a wholly-good first-metric D-patch root is bad for this larger good threshold too.

## 4. Same finite-window charge and uniform order near each fixed resonance

Take both physical pulled-back tessellations in one fixed Q_1-normalized plane, one compact convex window Ω, its actual N site count, and Ω_in=Ω⊖B(C), C=max{2(D+1),2k}. Let B_1,B_2 be bad face counts among those triangles of each tessellation all of whose vertices lie in Ω. Each such collection has at most 2N faces and covers Ω_in, so
 ε A_0 B_i≤2 A_0 N−|Ω_in|=L.
Every inner point either lies on a first-metric triangle within dual distance D of a bad first triangle (at most G_D B_1 such root choices), or lies on a wholly-good patch root, in which case its actual covering second-metric face is bad by Section 3. The diameter bounds ensure all these charged bad witnesses belong to the stated Ω-vertex collections. Consequently
 |Ω_in|≤A_0(G_D B_1+B_2)≤(G_D+1)L/ε,
and the exact finite-window bound is
`2 A_0 N≥|Ω⊖B(C)|(1+ε/(G_D+1)).`
Both area measurements are in the identical physical Q_1 coordinates, determinant-one metric changes preserve area, and the only boundary loss is geometric area erosion.

For fixed resonance λ the spectrum is discrete, so sufficiently near λ one has Δ=|log(k/λ)|. The parameters k,D,C_D,G_D are bounded there by constants depending only on λ. For small enough Δ the chosen u is at least c Δ (indeed the linear singular-gap term eventually is the active minimum, and is uniformly proportional to Δ), so ε≥c′Δ². Hence the preceding finite-window bound yields normalized density excess≥(c′/(sup G_D+1))Δ² for arbitrary locally finite supplies. The exact real Bravais resonance-distance construction upper-bounds the same excess by P_+(e^Δ)−1=O(Δ²). This proves the two-sided order. At resonance itself the sine arithmetic automorphism construction hits both at baseline. The proof does not assert a sharper coefficient and the constants may shrink rapidly with λ.

## 5. Exact independent controls

The replay repeats the physical finite ideal-patch geometry for five declared nonresonant rational contrasts 3/2,2,3,4,10. It brackets their arithmetic relative shape separation conservatively using nearby integer norm values and rational square-root bounds. It checks the new **linear singular-gap** thresholds, not the former radius-squared margin. For 308 actual primitive lattice triangles and five true metric rotation directions per contrast it computes the transformed primitive Gram trace exactly in Q(sqrt3), for 7700 true physical metric tests: det one and trace≥s+s^{-1} certify largest singular value≥sqrt(s)>1. It also checks 200 actual rational perturbed primitive triangle metric circumradii using the new, substantially enlarged vertex errors. The ideal patch boundaries are again independently replayed up to radius-D=162 (39610 actual ideal faces).

Finally at successive true relative offsets 10^−2,10^−3,10^−4,10^−5 from the resonance sqrt3 (using a rational bracket for its value), the exact chosen ε divided by log-distance squared numerically approaches a strictly positive constant (~6.97·10^−11 for these conservative D constants). The numerical display is only a sanity check; the uniform-order conclusion is the explicit positive parameter proof in Section 4. Native controls are expected to run offline with ordinary Python.
