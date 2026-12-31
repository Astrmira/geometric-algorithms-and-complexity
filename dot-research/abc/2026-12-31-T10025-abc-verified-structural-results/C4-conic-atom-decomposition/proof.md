# Leading-order reduction of actual oval palettes to their conic atom components

## Results

Let Γ be a fixed C² positively curved oval, μ comparable to arclength, and E(P_n) the full actual free-SPD strict pair palette for iid n-point stock. Let C_i enumerate the nondegenerate conics of positive μ mass on Γ, as classified by the affine conormal / chord first-rank identity. Define E_C(P) to be the ordinary minimum physical palette on the retained stock P∩C, testing only outsiders in that retained stock (take cost zero for fewer than two points). Define K_C(P) to be the cost of serving the same within-C pairs against ALL outsiders of P. Then for any fixed positive-mass conic C,

    0≤K_C(P_n)−E_C(P_n),    ||K_C(P_n)−E_C(P_n)||_u=o(n^(6/5))
        for every fixed u>0.                            (1)

Moreover the palette needed for all actual pairs whose two points do NOT lie on one common positive-mass conic is o(n^(6/5)) in every fixed positive moment norm. All pairs within atoms outside a sufficiently large finite subfamily can also be covered at arbitrarily small asymptotic normalized moment cost. Consequently if there is exactly ONE positive-mass conic C,

    ||E(P_n)−E_C(P_n)||_u=o(n^(6/5))                     (2)

for every fixed u>0, with nonnegative difference. For finitely many atoms the full cost is asymptotically between the largest retained-atom cost and the sum of their retained-atom costs (negligible positive excess over the sum). With countably many atoms the upper sum may be truncated to finitely many with arbitrarily small normalized excess in each fixed moment norm. This is an actual physical reduction, not a claim that all within-atom requests always have identical feasible shape sets in full and retained stock.

We also establish the exact scalar interval-window characterization for nonadjacent, guarded interior retained pairs on parabola/hyperbola atoms, analogous to the previous circular doubled-axis windows. This reduces each single-atom leading cost to a one-dimensional random interval transversal problem (ellipse uses circular sum windows, parabola uses t sums on line, hyperbola uses log t sums on line). A general multi-atom leading coefficient or its joint shape-sharing interaction is not claimed.

## 1. Retained conic windows and rank-one realizability

Apply a fixed invertible affine change of plane to send the chosen conic to its canonical shape. SPD pair palettes and the exact equal-boundary criterion are preserved by congruence Q and adjustment of affine terms. A positive arclength conic intersection has the same tangent and inward curvature side as that conic at almost every intersection point: in Euclidean arclength the defining quadratic's value and first two derivatives vanish there, and positive curvature identifies its normal sign. This is the second-contact density argument already used in the conic-atom proof.

For a hyperbola atom we may use just ONE branch. In canonical coordinates (t,1/t), if the curve contains a tangent/curvature matching intersection with t>0, the actual inward support side is above the tangent line y=2/t−x/t². Every point on the negative branch has x<0,y<0 with y strictly below that line, so the entire actual convex oval excludes that other branch. If instead the positive mass lies on the negative branch, make a fixed simultaneous sign reversal of axes. In particular both branches cannot have positive mass on one strictly positively curved oval; in fact the opposite branch has no intersection once such a density point exists. We use t>0, whose compact Γ intersection stays bounded and bounded away from zero.

By a guarded interior retained pair we mean two distinct selected retained points, each with a nearest retained neighbor before and after in its local conic parameter order, and with their two open guard intervals disjoint. For the line order this is precisely nonadjacent interior endpoints (the intervals may have a common outsider boundary but not intersect in their interiors). For circle use the analogous nonadjacent order. We will only need such pairs; an adjacent pair or one containing a line-endpoint adds at most O(|P|) separate requests for an entire retained conic stock.

A. **Ellipse (circle after affine map).** The established exact circular pair-window characterization says its feasible doubled larger-eigenvalue axis lies in the open circular sum of the two angular Voronoi intervals. For any nonround SPD shape selecting the pair, subtract its smaller eigenvalue times I and adjust the constant term (the circle has |p|²=1). After positive scaling this gives the rank-one form of its larger-eigenvalue direction, with the same strict selection / boundary criterion on retained points. Round shapes cannot serve a nonadjacent guarded pair by the exact circle criterion (or the four-root harmonic argument). Thus every useful angular-index axis of a retained palette can be converted to a rank-one shape serving every guarded retained request it was assigned. When true retained guards have angular gaps O(h), the axis direction is within O(h) of the chord normal, because the doubled-axis anchor is the sum of the two point angles (half their sum is the chord normal direction modulo π for every proper pair). This remains true for nearly opposite but separated points; orientation can be reversed.

B. **Parabola (t,t²).** Restrict a quadratic with SPD shape Q to the parabola, using exact boundary values zero at selected p,q. It is a real quartic with leading coefficient Q₂₂>0 and cubic coefficient 2Q₁₂. Because either chosen zero is bracketed by strict positive values at its two retained guards, each guard interval contains at least two roots counted with multiplicity: an even-multiplicity chosen zero supplies two itself, otherwise sign change and positive guard endpoints force another root. The disjoint intervals therefore exhaust degree four. Writing their extra roots as r,s, the scalar shape index

    I(Q)=−Q₁₂/Q₂₂ = (t_p+r+t_q+s)/2

by Vieta. Thus I lies in the open sum V_p+V_q of the two one-dimensional Voronoi intervals V_p=( (t_prev+t_p)/2, (t_p+t_next)/2 ), and similarly for q.

Conversely any value I in that open sum can be written (t_p+r+t_q+s)/2 with r,s strictly inside their respective guard intervals. The quartic Q₂₂(t−t_p)(t−r)(t−t_q)(t−s) has strict positive values at every retained outsider (none lies inside either small interval, and each factor pair is positive outside its own interval). It has the fixed correct leading/cubic coefficients. Its remaining quadratic, linear, and constant coefficients can be matched by the affine linear/constant terms of f(x,y) on the parabola since these restrict to b_y t² + b_x t+c and the remaining Q₁₁ t² contribution is fixed. Therefore it is an actual equal-boundary selector, and subtracting a sufficiently small constant gives strict selection.

In fact this sufficiency works for any PSD form with Q₂₂>0 and same I. Choose one rank-one form

    Q_I = (−I,1)(−I,1)^T.

It works for EVERY retained guarded pair with this index I in its window, with pair-specific affine terms. The chord of t_p,t_q has slope t_p+t_q, so when true nearest parameter gaps are O(h), its normal direction is within O(h) of this rank-one axis (I differs from the sum by O(h)). Parameter compactness gives uniform constants.

C. **Hyperbola (t,1/t), t>0.** Use u=log t. Multiply the restricted equal-boundary quadratic by t²>0, obtaining degree four with leading Q₁₁>0 and constant Q₂₂>0. The same root argument on its two disjoint t guard intervals selects four positive roots including t_p,t_q and one r,s in each guard interval. Vieta product gives

    I(Q)=(1/2) log(Q₂₂/Q₁₁)
        =(u_p+log r+u_q+log s)/2.

Hence I lies in the open sum of the ordinary one-dimensional Voronoi intervals in u. Conversely for any I in that sum choose r,s via their logarithms in their guard intervals. The quartic Q₁₁(t−t_p)(t−r)(t−t_q)(t−s) has fixed right leading/constant coefficients, and positive values at all retained outsiders. The remaining t³,t²,t coefficients are exactly adjustable by b_x, c+2Q₁₂, b_y in t² f(t,1/t). Thus actual strict selection follows just as above, even for PSD with Q₁₁,Q₂₂>0 and same I. Take rank-one Q_I=(1,exp I)(1,exp I)^T. In these charts the chord of t_p,t_q has normal (1,t_p t_q), so guard gaps O(h) in u give rank-one axis angle O(h) from it. Again bounds are uniform since positive t in retained compact intersection is bounded away from zero and infinity.

Thus in every conic type any retained SPD palette serving guarded pairs can be converted, one shared shape at a time, to a set of rank-one forms with the same cardinality serving all such retained assigned requests; for narrow guard windows their axes are near the corresponding chord normals. This is stronger than a necessary Vieta obstruction: it is exact sufficiency in the retained stock for the guarded parabolic/hyperbolic index windows. Rank-one forms themselves will not be the final palettes against full stock: the strict common-SPD perturbation is performed below.

## 2. Local full-stock extrema coincide with true guards for near-normal rank-one selectors

Work in the same fixed canonical affine coordinate plane, where the ACTUAL whole curve is still C² positively curved (not necessarily the conic). Fix a positive chord/arclength separation threshold δ and suppose selected p,q have both TRUE nearest actual neighbors on each endpoint side at arclength distances ≤C_A h (here A,δ fixed and h→0). For any rank-one direction within O_A(h) of the chord normal, scale its form in chord coordinates to Q_t=(t,1)(t,1)^T with |t|≤C_A' h. We assert the full-stock exact equal-boundary D_t criterion has:

    max all upper outsider D_t = max D_t of the two nearest upper endpoint guards,
    min all lower outsider D_t = min D_t of the two nearest lower endpoint guards,

for h sufficiently small uniformly on these separated chord pairs. In particular, if those four guards are retained conic points, any exact rank-one boundary selector already working on the retained stock also works against ALL actual outsiders.

Proof: recall

    D_t(x,y)=−y−2t x−t² R(x,y),
    R(x,y)=(x²−L_chord²/4)/y.

Assign any outsider on a chord arc to the closer endpoint along that arc as in the base theorem. In a short fixed arclength chart s≥0 from assigned endpoint e on that side, y'(0) has the sign of y and magnitude bounded below by c_δ via the uniform tangent-normal bound. By C² and fixed separation, this sign and lower bound persist on a sufficiently small uniform chart [0,s₀]. Also R extends C¹ with derivative bounded by C_δ there: its numerator N(s)=x(s)²−L_chord²/4 vanishes at s=0, and y(0)=0, so write the ratio as [N(s)/s]/[y(s)/s]; each quotient extends C¹ with uniformly bounded derivative by N(s)/s=∫₀¹ N'(vs)dv and y analogously (second derivatives bounded), and denominator bounded away from zero by y' sign. The derivative of D_t along that arc is therefore

    −y'(s)−2t x'(s)−t² R'(s),

which, for small h, has the sign of −y'(s) strictly. Thus on upper-side near-endpoint points D_t decreases strictly with arclength s, and on lower-side points it increases strictly. Among near points assigned to e the most restrictive point on either side is its closest actual guard.

For farther points assigned to e, s≥s₀, the established uniform endpoint comparison for rank-one shapes with |t|≤cL_chord yields D_t≤B_e−cL_chord s on the upper side and D_t≥B_e+cL_chord s on the lower side. Here B_e is its same-side-independent baseline. Since L_chord≥c_δ, these points differ from B_e by a fixed positive margin. At the true nearest guards at distance O_A(h), D_t differs from B_e by O_(A,δ)(h) by the same expansion. Therefore far points cannot be more restrictive than the corresponding nearest guards for all sufficiently small h. Both endpoints' immediate guards are indeed assigned to their own near-endpoint charts, by the small gaps and fixed separation. Taking maxima/minima over the two assignments proves the assertion. The proof used only geometry of the actual whole curve and strict finite inequalities, not equality of tangents between atom and curve.

For a retained rank-one selector, the D criterion on the retained stock gives strict separation of its four guard values. When these are exactly the true guards, the above equality of extrema yields the same strict separation on the full stock. Choose actual affine terms with both selected points on boundary by the exact lemma, then subtract a small constant to make chosen points strictly inside. Finally, for a common rank-one form used for finitely many actual full-stock requests, add ε I with ε>0 sufficiently small to all of them: the pair-specific affine/constant terms and all strict finite inequalities survive by continuity, using the minimum of their positive permissible ε. This yields ONE actual SPD shape serving the assigned requests. It is therefore valid to use the retained rank-one index bank for all good critical within-atom requests without increasing its cardinality.

## 3. With high relative mass, critical conic-atom pairs have their true guards ON the atom

Let M=ceil(n^(6/5)), h=1/M. Fix A>2 and a small separation δ>0 independently of n. Split actual within-C pair requests by the same global R(pair)=min(chord length, sum of four actual nearest gaps). Coarse R≥Ah are served by deterministic common O(M/A) rank-one mesh; fine R≤h/A can be individually covered at expected cost O(n² h/A+M/A⁴) by the four distinct witness bound. These are valid in the canonical affine transform (still positive curved) and test the entire actual stock.

Among the central pairs h/A<R<Ah, discard all very close endpoints (arclength separation≤C_A h) at expected cost O_A(n² h)=o(M), choosing the threshold large enough for their radius-Ah endpoint neighborhoods to be disjoint for the remaining pairs and chord>Ah. Then all actual four gaps ≤Ah. Discard additionally those with separation<δ, bounded by O_A(δ M) using endpoint product area O(δ) and the four distinct outsider witness count n^4 h^4 conditional on endpoints. Remaining chords are uniformly separated.

Suppose both endpoints lie ON C but at least one of their four true nearest actual guards is OFF C. For one specified gap this requires one witness outsider in the complement of C within an arclength radius Ah of its selected endpoint p, and three other distinct witnesses in the corresponding O_A(h) arc intervals at p or q. By disjoint endpoint neighborhoods, they are distinct other samples. Conditional on p,q, the union bound on ordered four distinct indices gives probability at most

    C_A n⁴ h³ μ((Γ\C)∩B_arc(p,Ah)),

or the analogous expression at q, summing over the four choices. Since μ restricted to the atom is a measurable subset of the comparable arclength law,

    μ((Γ\C)∩B_arc(p,Ah))/h →0

for μ-almost every p∈Γ∩C by the Lebesgue density theorem; always bounded by C_A. Integrate the conditional estimate over both selected endpoints in C and multiply by n(n−1), then use dominated convergence. The expected number of central separated C pairs with any actual guard off the conic is o_A(n⁶ h⁴)=o_A(M). This is true for arbitrary positive-measure conic intersections, even a nowhere-dense fat set. It does not assume all neighborhoods of an atom point lie inside C, or that random guard events are independent beyond the four distinct witness samples.

For each remaining good central pair, all four actual nearest guards are retained points, hence are exactly its nearest retained guards, with gaps≤Ah, and the endpoints are separated. In the canonical conic charts actual-to-conic parameter distances are comparable on compact retained windows. They meet the guarded nonadjacent conditions of §1 for all sufficiently large n: uniform separated endpoints and tiny guards ensure distinct nonoverlapping guard intervals. Convert an optimal retained-stock SPD palette to the corresponding rank-one index shapes from §1 on its assigned good pairs; each axis is O_A(h) from that pair's chord normal. By §2 each such shape serves these same pairs against the entire stock. The common positive perturbation yields at most E_C(P_n) SPD shapes covering all good central within-C requests.

Cover the discarded requests separately as above. We obtain

    limsup_n E[K_C(P_n)−E_C(P_n)]/M
        ≤ C/A + C/A⁴ + C_A δ.

Take δ→0 at fixed A, then A→∞. The difference is nonnegative because restricting outsiders cannot make pair requests harder. Thus it is o(M) in expectation. The difference is bounded above by the full actual E(P_n), which has uniform O(M) all-positive-moment norms by the universal theorem (C² version justified in the previous regularity bridge). Higher-moment little-o follows by Hölder interpolation between L¹→0 for the normalized difference and bounded higher moments; u<1 follows by Jensen. This proves (1).

## 4. Cross-atom pairs and tail atoms cost negligible leading amount

The affine conormal atom theorem implies the set of pairs that do NOT share a common positive-mass conic has first-rank nonzero almost everywhere on that measurable relation. The proof of the global almost-everywhere-rank little-o upper (c4_global_analytic_little_o_final, with its C² regularity audit) applies to covering just these pairs: in its finite generic-anchor cover choose a compact subset of this target relation together with D≠0, whose complement WITHIN the target relation has arbitrarily small product measure. In the four-witness geometric-bad estimate restrict the two endpoint coordinates to that complement. The local actual upper covers all target pairs in the resulting boxes (it may also cover other pairs, harmless). Coarse/fine truncations and tiny/excess guard handling are otherwise identical. Thus K_cross(P_n)/M→0 in expectation; K_cross≤E(P_n) makes every fixed normalized moment little-o as above. No quantitative analytic assumption here.

Enumerate positive conic atoms C₁,C₂,... (their actual intersections are pairwise μ-null by the quadric atom proof; thus with probability one no stock point is on two distinct positive atoms). Let K_tail,J be the cost against full outsiders of all pairs lying on some C_i with i>J. For these target pairs the endpoint product region has measure

    b_J=Σ_(i>J) m_(C_i)^2 →0.

For fixed A, use coarse/fine truncations as before. Central close-endpoint requests cost o_A(M); the remaining all have four small adjacent gaps with distinct witness outsiders. Conditional on endpoints in this tail relation the same witness count gives expected O_A(b_J M) such pairs. Cover them individually. Therefore

    limsup_n E K_tail,J /M ≤ C/A + C/A⁴ + C_A b_J.

Given any ε>0 choose A sufficiently large, then J sufficiently large. This makes the limsup tail cost ≤ε. By K_tail,J≤E(P_n) and interpolation with bounded higher moments, the normalized L^u limsup can be made arbitrarily small for each fixed u>0 (choose mean ε smaller as needed). The order of limits is intentional; no uniform shape constants across countably many conics assumed.

For any finite J,

    max_(i≤J) E_(C_i)(P_n) ≤ E(P_n)
      ≤ Σ_(i≤J) K_(C_i)(P_n)+K_cross(P_n)+K_tail,J(P_n).

Use (1), cross little-o and tail estimate. If there is exactly one atom, no tail and the two inequalities give (2). If finitely many atoms, the positive excess over the sum of their retained costs is o(M) in all moment norms. If infinitely many atoms, the normalized positive excess over sufficiently large finite retained sum can be made arbitrarily small in limsup L^u. Lower bound by maximum remains. This is a rigorous leading-order reduction without assuming different conic-specific direction palettes are disjoint.

## 5. Exact reduced 1D models and remaining multi-atom issue

For a parabola or one-branch hyperbola retained stock, define the real-line Voronoi intervals in t or u=log t as in §1; the cost of hitting all their open sum windows for nonadjacent interior selected pairs is EXACTLY the minimum cost of serving that restricted guarded set: necessity extracts one index from each SPD shape, sufficiency assigns an SPD with that index to every served window (or first rank-one then common SPD perturbation). At most O(|P∩C|) remaining adjacent/line-endpoint pairs can be added individually, so this index transversal differs from E_C by only O(n), negligible at n^(6/5). Ellipse already has its circular exact window characterization including adjacent pairs. The retained sample has binomial count with mean m_C n and conditional iid parameter law given conic membership; that law has bounded density in its compact conic coordinate charts (possibly zero on large subsets). Therefore the single-atom case reduces the full leading coefficient to the corresponding one-dimensional additive-window renewal/occupancy problem of this fixed retained law, if a limit is available there.

With multiple conics, a single SPD matrix has a scalar index for each conic (in their respective affine frames), and these indices may couple through its two-dimensional shape coordinates. Consequently we have not proved the leading sum, maximum or any other specific combination of atom coefficients. The remaining natural problem is the interaction of finitely many conic window-bank processes under the actual common shape feasibility; outsider constraints outside each atom may change which interior shapes can serve several atoms simultaneously, even though they do not change each atom's separate leading cost by (1).

Dependencies: c4_positive_curvature_oval_power_final/proof.md (exact pair criterion, chord endpoint bound, rank-one coverage and universal moment upper); c4_palette_circle_rotation_final/proof.md or its cited exact circular window law in c4_uniform_circle_all_moments_final/proof.md; c4_global_analytic_little_o_final/proof.md (target-subset adaptation of global cover); c4_conic_atom_dichotomy_final/proof.md (four-root necessity); c4_c2_relative_affine_graphon_final/proof.md or c4_symplectic_graphon_quadric_atomicity_final/proof.md (positive conic atom identity). New results here are full-stock rank-one extension by guard extrema, exact guarded conic-line interval sufficiency, hyperbola single-branch exclusion, and the leading decomposition/equivalence.
