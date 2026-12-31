# Global leading-order random oval palette saving without a positive-area curvature-rank defect

## Result

In the same physical unrestricted-SPD strict pair-palette model E(P) of c4_positive_curvature_oval_power_final/proof.md, let Γ be a fixed C³ positively curved oval and let the iid law μ have arclength density bounded above and below by positive constants. Define on ordered, distinct arclength pairs

    D(p,q) = det(L(p,q), L_p(p,q), L_q(p,q))

using the chord coefficient matrix L of the base theorem. Suppose its zero set has two-dimensional arclength-product measure zero. Then, for the complete n-point sample and ALL unordered pair requests against every actual outsider,

    E[E(P_n)] = o(n^(6/5)),
    E[E(P_n)^u] = o(n^(6u/5))  for every fixed u>0,
    E(P_n)/n^(6/5) → 0 in probability.

In particular this holds for every fixed real-analytic positively curved **nonelliptic** oval. Combined with the earlier Θ(n^(6/5)) for ellipses and for any C³ oval with an open elliptic subarc, this proves a genuine leading-order distinction for analytic ovals. The universal exponent is still 6/5 by the previous lower Ω(n^(6/5) log log n/log n); the sharp logarithmic correction is still unresolved. No claim of a uniform little-o rate over all curves, or bound for a varying-with-n oval, is made.

This theorem is a finite-truncation extension of the actual local macrofamily log-saving upper c4_generic_macro_log_saving_final/proof.md. We give all scale, degeneracy, nonuniform guard, and fixed-size iid controls explicitly. In particular the local theorem is not applied at degenerate pairs and the global assertion is not based on an independence approximation of overlapping guard windows.

## 1. The two geometric ingredients

The first ingredient is the prior guaranteed rank-one direction interval. For any actual selected pair, let L_chord be its Euclidean chord length and g₁,...,g₄ the true nearest arclength gaps at its two endpoints (both directions). Then

    R(pair)=min(L_chord, g₁+g₂+g₃+g₄)

has a guaranteed open rank-one direction interval of length at least c R(pair) in the projective direction circle. The interval can be asymmetric, but every direction in it is physically feasible by strict quadratic boundary separation. A common rank-one shape assigned to finitely many such actual pairs can be perturbed to a single SPD shape (strict finite margins, pair-specific affine coefficients), by the base theorem §3. Thus all requests with R≥r are served by O(1+1/r) actual shapes, using one global direction grid of mesh below c r. Every pair can also be served individually. All constants here depend on the fixed oval only.

The second ingredient is a slightly flexible version of the new local macro theorem. At ANY separated ordered pair where D≠0, choose tiny fixed anchor arcs I₀,J₀ containing it and slightly larger helper/stock arcs I,J. The local proof of the *upper* uses only the first rank D≠0, not the two second derivative rank determinants (the latter served only its local lower). For a fixed bank of equal full cells of length b h on each arc (arbitrary fixed b>0, either grid may have an arbitrary deterministic shift depending on n), put M=ceil(n^(6/5)), h=1/M. The guarding rule may use any three disjoint fixed-fraction subintervals of the cell, with a central median subcell of sufficiently small width κh, one left and one right subcell giving true gaps at least c_g h, and no other point in the full cell. Widths, positions and b are fixed constants; require the left/right subcells separated from the central one by ≥c_g h. Then every pair of actual active medians with cell centers in I₀,J₀ can be covered at expected palette cost

    O_(fixed box,rule,b)(M (log log M)^2/log M) = o(M).      (1)

Here and below all actual outsiders anywhere on Γ remain tested. To verify this flexibility directly, the local few modifications are: center-grid spacing bh instead of h, so the uniform degree bounds for threshold wh and common-edge counts have the same O(1) and O(1+1/δ_t), respectively, with constants depending on b. The monotone helper root sweep hits the εh windows about centers in a positive fraction of time, since in any fixed positive-length swept interval there are Θ(1/(bh)) complete cells and each window length Θ(h). Its integral still gives Θ(Mh) edges-times-measure over the strip. All cell subinterval masses are between constant multiples of h by the density hypothesis, so activity probabilities Θ((nh)^3)=Θ(M^-1/2) and the iid multinomial ratio (4) in the local theorem remain unchanged in orders. The same λ lower cutoff, factorial moment estimates and greedy rounding give (1). Uniformity in deterministic grid shift follows from these length/count estimates and the positive margins in the compact local rectangle. To fit the physical sufficient strip, choose the min guard separation c_g first, then sufficiently small incidence threshold wh and still smaller κh for center perturbation. The arc parameters can be chosen with the anchor arcs strictly interior to I,J and any closed smaller anchors strictly inside the allowed I₀,J₀.

## 2. Coarse and fine scale truncation (expected cost)

Fix A>2 independent of n for now. Coarse requests R≥Ah are covered by the first geometric ingredient in O(1+M/A) shapes deterministically.

For small R≤h/A, either chord length≤h/A or all four gaps≤h/A. Chord comparability gives the following elementary close-pair bound: for any t>0 (small),

    expected number of pairs with shorter arclength separation≤t
       ≤ C n² t,

because μ has bounded arclength density and there are n(n−1)/2 pairs. Chord length≤h/A also implies such separation≤C h/A by the base geometry. Include all pairs with shorter arclength separation≤C' h/A, with C'>2 and large enough for that chord comparison, at expected cost O(n² h/A)=o(M) for fixed A. For the remaining fine pairs with all gaps≤h/A, the neighborhoods of the two endpoints of shorter arclength radius h/A are disjoint, and each true left/right neighbor is a distinct outsider. For each ordered sample-index pair, condition on its two positions. Existence of the four specified outsiders is bounded by sum over at most (n−2)_4 choices of four distinct indices, assigning each to its clockwise or counterclockwise arc interval of length h/A at the corresponding endpoint. By independence conditional on the endpoints and density upper bound, this probability is ≤C n⁴ (h/A)^4. Thus the expected number of remaining fine pairs, and hence their single-shape-per-pair cost, is O(n⁶ h⁴/A⁴)=O(M/A⁴). No Poissonization or overlapping witness independence is used. Combined coarse/fine expected cost divided by M is at most C/A+C/A⁴+o(1).

## 3. Critical pairs: precise exceptions and disjoint witnesses

All other pairs have h/A<R<Ah. Let b=4A+4, a fixed cell-length constant for later use. Cover individually all pairs with shorter arclength separation≤2b h, with expected cost O_A(n² h)=o(M). This threshold also makes chord length>Ah if we increase b by a fixed oval-dependent multiple using chord comparability (throughout, take b≥4A+4 and ≥2A times the converse chord-to-arclength comparison constant). For all remaining critical pairs the four true gaps are at most Ah, since R=min(chord,sum gaps) and the chord is >Ah. Both arclength neighborhoods of radius b h are disjoint, including cyclic wrap, and each nearest neighbor is a distinct other point. We record three additional discard classes, each covered individually:

A. **Bad geometric pair region.** Let B be any deterministic measurable ordered-pair subset of arclength-product measure ≤η. Condition on each ordered endpoint pair as above; demand that its coordinate pair lies in B and four distinct witness outsiders in intervals of length Ah exist. Integrate using the endpoint density bound. Expected number of such separated critical pairs is at most

    C_A η n⁶ h⁴ = O_A(η M).                                (2)

B. **Tiny individual gap.** Fix 0<ε<A/2. If at least one gap is ≤ε h while all four are ≤Ah, one of the four designated witness intervals has length εh rather than Ah. Union over the four choices. Expected number of such critical pairs is at most

    C_A ε n⁶ h⁴ = O_A(ε M).                                (3)

C. **Extra close outsider.** If either endpoint has at least 3 other sample points within shorter arclength distance b h, the other endpoint still has at least 2 outsiders within Ah. The radius-bh neighborhoods are disjoint by our earlier exclusion; none includes the other selected endpoint. Thus there exist five distinct outsider indices (three in one radius-bh interval and two in the other's), each in an interval of length ≤2bh. The endpoint expectation is bounded by

    C_A n⁷ h⁵ = O_A(n) = o(M).                             (4)

This estimate is valid even if the local neighborhood has more than five occupants, by the union bound over ordered distinct witness choices. The exponents use h=1/ceil(n^(6/5)); in particular n⁶ h⁴=Θ(M) and n⁷ h⁵=Θ(n).

Every non-discarded critical pair now has both endpoints with exactly two other sample points in their radius-bh neighborhoods, one on each side at distances in [εh,Ah]. They are all genuine outsiders. This regular-guard condition suffices for exact-three cell activity, not just a count surrogate.

## 4. Finite generic anchor cover

The rank D is continuous on separated pairs. Its nonzero locus has full arclength-product measure by hypothesis (the diagonal has measure zero). For any fixed η>0, choose a compact subset K of that locus with complement of measure≤η in the ordered pair torus, by ordinary inner regularity of Lebesgue measure. Alternatively restrict to pairs whose shorter separation and |D| are at least a small positive threshold, with threshold decreasing to zero. At each point of K the first-rank local upper ingredient applies. Cover K by finitely many small open anchor rectangles whose closures sit strictly inside corresponding allowed anchor rectangles I₀×J₀ (and then I×J). This construction is deterministic and independent of n, and all arc distances/margins may depend on η and the fixed curve. Let B be the complement of K in the ordered pair torus; (2) bounds every critical pair there. We may choose either ordering of an unordered request; covering all ordered pairs in K only overcounts. All remaining critical requests fall in at least one of the finitely many smaller anchor boxes with positive margins.

## 5. Finite shifted cell grids realize every remaining actual guard triple

Fix one local box and its larger separated arcs I,J. Let cell length bh (with b chosen above), and κ>0 so small that κ<ε/8, κ<1/8 and the median perturbation condition of (1) is satisfied for a guard lower bound εh/2. In each of I,J choose a finite collection of uniform shifted full-cell grids with spacing bh, such that every arclength position in the smaller anchor arc has distance ≤κh/2 from some grid center for all sufficiently large n. This is elementary: take K₀ equally spaced shifts in [0,bh) with K₀≥b/κ+1, all offsets deterministic; their combined infinite grid positions have max gap≤κh. Restrict to full cells within I,J. The positive margins ensure every selected near-center full cell and its center within the allowed larger anchor rectangle, once h small. The two shifts can be chosen independently for the two endpoints; there are only K₀² fixed choices of shift pair.

For a full cell with center z, use the central subcell (z−κh,z+κh). Take left guard subcell to contain the offset interval [−(A+κ)h,−(ε−κ)h], and right guard its reflected interval, with a harmless fixed tiny expansion if desired. For example these exact intervals can be closed (the endpoints are null for μ), or widened to offsets [−(A+2κ)h,−(ε−2κ)h]. They lie inside the cell by b≥4A+4, and are disjoint from the median subcell with gap ≥εh/2 by κ<ε/8. They have positive lengths independent multiples of h, and give all intermediately possible actual gap positions.

For a regular endpoint p, choose the shift on which p lies within κh/2 of the cell center. Its sole left and right neighbors at distances [εh,Ah] then lie in the designated left/right subcells, respectively. The full cell is contained in the radius-bh neighborhood of p (distance of center≤κh/2 and halfwidth bh/2), so it contains no other sample points by regularity. Hence that cell is truly active under the exact-three rule, with p its actual median. The same holds for q on a possibly different deterministic shift in the other arc. Thus the critical pair is among the active-cell requests of one of the finitely many local macrofamily/shift choices. No additional random choice of grids is needed.

Apply (1) to each such combination, with those left/right/central subintervals as fixed guarding rule. It gives o(M) expected physical palette cost for each combination, all outsiders tested, so the union of all their palettes has o(M) expected cost. This covers every regular critical demand. Potential double-coverage across boxes or shifted grids causes no problem because we only upper bound by the sum of their palette sizes. The combinatorial powers in (1) may have constants large as A grows, η,ε shrink, or boxes refine; we fix these quantities before taking n→∞.

## 6. Conclude the leading-order theorem

For fixed A,η,ε combine the actual palettes from the disjoint or overlapping cover classes above. We obtain

    limsup_(n→∞) E[E(P_n)]/M
        ≤ C/A + C/A⁴ + C_A(η+ε).

The close-endpoint and extra-outsider terms tend to zero, and the finite local family costs tend to zero, for these fixed parameters. Take η,ε→0 at fixed A, then A→∞. The limsup is zero. This order of limits is essential: no uniformity in curve degeneracy or regular-guard parameters is implicitly assumed.

Markov gives probability little-o. For any fixed u>0 the previous all-moment upper theorem gives sup_n E[(E(P_n)/M)^v]<∞ for every fixed v>0. For u≤1 Jensen gives the u-th moment little-o directly from L¹ convergence. For u>1 choose v>u and use the elementary interpolation inequality (Hölder applied to X^u=X^a·(X^v)^(1−a), u=a+(1−a)v with a=(v−u)/(v−1)>0):

    E X^u ≤ (E X)^a (E X^v)^(1−a) → 0,   X=E(P_n)/M.

This proves all claims.

For an analytic regular oval, arclength parametrization is real analytic locally (nonzero analytic speed and analytic inverse of arclength), and L, its derivatives, D are analytic on the connected ordered-pair torus minus the diagonal (equivalent to circle×open interval via p and the clockwise distance to q). A nonellipse has D nonzero somewhere by base §6a. The zero set of a non-identically-zero analytic function on this connected two-dimensional manifold has area zero. For completeness locally at any point some finite derivative is nonzero, by analyticity and connected continuation; a directional derivative of that finite order is then nonzero in a neighborhood for a suitable fixed direction (nonzero homogeneous polynomial). Along lines in that direction the zero set has at most finitely many intersections in a sufficiently small convex rectangle, by Rolle's theorem, since that derivative never vanishes there. Fubini and countable chart covering give measure zero. Thus the rank hypothesis holds.

The resulting analytic classification is genuinely about all actual strict pair requests in one fixed random stock. The prior universal lower for nonellipses implies high-probability Ω(M log log M/log M), so the new global little-o does not lower the power exponent. It shows a real leading-order advantage of the second physical SPD parameter. An exact log-factor upper for the global analytic family remains open; the finite truncation proof deliberately does not imply one.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (rank-one physical coverage, rank lemma, geometry and uniform all-moment upper); c4_generic_macro_log_saving_final/proof.md (local actual fixed-size iid log-saving upper); c4_nonellipse_oval_loglog_lower_final/proof.md (existing global lower); c4_physical_interior_strips_and_conic_patch_final/proof.md (conic patch comparison).
