# Universal quadratic worst-palette coefficient across circle, affine oval conics, and unbounded conic branches

**Theorem.** For an n-point stock P, a metric palette is a set of positive-definite quadratic forms such that each unordered pair of sites admits, for at least one common-form member Q of the palette, an ellipse xᵀQx+bᵀx+c=0 with both selected sites on its boundary and every other stock site strictly outside. Centers and radii vary freely between pairs. Let E_c(n), E_p(n), E_h(n) be the maximum minimum palette sizes over n distinct sites respectively on a circle, a parabola, and one branch of a hyperbola. For n→∞,
[
\lim E_c(n)/n²=\lim E_p(n)/n²=\lim E_h(n)/n²=C.
]
The same C works for every fixed invertible affine image of any of these conics. The positive computable finite-block variational constant C is precisely that in our preceding finite-block theorem; 11/162≤C≤1/6. There is no claim of a closed-form value. For the circle, one may impose any fixed nonround condition number κ>1 on *every* palette member in Euclidean circle coordinates without changing the pair-optimum. Under an affine conic image the corresponding statement uses congruence-transformed metrics rather than the original Euclidean condition number.

Thus the worst quadratic asymptotic coefficient cannot distinguish compact ellipse from parabola or one hyperbola branch, despite topology and best-case palette costs differing. This is a deterministic worst-case theorem, not an IID or full-trace result; it does not concern both hyperbola branches.

## 1. Exact circular pair windows (self-contained reduction)

Write the sites in increasing cyclic angular coordinates x_i in R/Z, angles θ_i=2πx_i. Locally unwrap the predecessors and successors of i and j. Define half-gap windows
V_i=((x_{i−1}+x_i)/2,(x_i+x_{i+1})/2)
and the circle arc J_ij=V_i+V_j mod 1 for nonadjacent i,j.

The nonround metric direction is ψ mod 2π given by the traceless pair (Q11−Q22,2Q12) on the positive ray (cos ψ,sin ψ). A strict supporting ellipse for nonadjacent i,j exists if and only if ψ/(2π) belongs to J_ij. The metric magnitude of anisotropy, provided positive and SPD, is irrelevant.

To see necessity, restrict the quadratic ellipse equation to the circle. It is a real trigonometric polynomial f of degree at most 2. It vanishes at the two selected sites and is positive at every other site. Each selected site's open predecessor–successor angular interval contains at least one zero in addition to the selected zero, counting multiplicity: the endpoint values are positive and a single simple root changes sign. The two intervals are disjoint (possibly touching at an outsider). Hence there are exactly four roots counted with multiplicity, two in each interval. This uses the degree bound from multiplying f by exp(2iθ). Choose the seam at one of the outsider points between the two selected intervals so the roots can all be represented in a period and each pair has adjacent lifts. Up to a positive factor,
f(θ)=∏_{r in {θ_i,α,θ_j,β}} sin((θ−r)/2).
The factor is positive at outsiders since the two sign-negative pockets each lie strictly between adjacent outsiders. Its top harmonic is +const·cos(2θ−(θ_i+α+θ_j+β)/2), with const>0, showing the arc condition. A round Q gives no degree-two harmonic, so cannot support a nonadjacent pair.

Conversely, an interior point of J_ij gives α,β within the respective open neighbor intervals by the Minkowski sum definition (modulo 2π). Form the displayed product; it vanishes at the requested sites and is strictly positive at all outsiders, including when α=θ_i or β=θ_j. Its highest harmonic agrees with that of the desired Q after positive rescaling. The remaining harmonic and constant can be supplied by suitable b,c in xᵀQx+bᵀx+c. The SPD quadratic has strictly negative value at the midpoint of its distinct two zeros, so its zero set is a genuine ellipse, not a degenerate conic. For any adjacent pair the stock lies strictly on one side of their chord. Adding a sufficiently large multiple of that supporting linear chord form (positive on outsiders) to a fixed-Q quadratic already zero at the two sites gives strict pair support for any Q. These statements also prove the prior circle reduction in T9335 independently for the present scope.

For n≥4, each nonadjacent arc has length at most 1/2 (its two original neighbor intervals have disjoint interiors). Denote by ν(P) maximum pairwise-disjoint open-arc packing. Because any angle belongs to at most one arc of such a family, ν≤E(P). Conversely choose any cut angle as a hit and remove the arcs containing it. Remaining open arcs can be unwrapped to real open intervals, including arcs ending or starting at the cut, with disjointness unchanged. Their transversal equals their packing, by earliest-ending greedy and selecting a point just left of each selected endpoint sufficiently close to hit the finite collection assigned there. Thus E(P)≤ν(P)+1. Adjacent requests need no extra cost once there is one metric; when nonadjacent requests do not exist one metric suffices.

## 2. Finite-block variational constant

For an increasing real k-stock U=(u_1,…,u_k), k≥3, define A_i(U)=(u_{i−1}+u_i,u_i+u_{i+1}) for i=2,…,k−1. For U,V let b(U,V) be the maximum disjoint packing among the (k−2)² real open intervals A_i(U)+A_j(V). Define
C_k=sup_μ [E_{U,V independent~μ} b(U,V)/(2k²)],
where μ ranges over finitely supported probability laws on increasing k-stocks. The prior theorem proved that the parabolic and positive hyperbolic-branch worst coefficients both converge to C, with
(1−2/k)² C≤C_k≤C,
and showed effective finite-rational approximability. See dependency manifest c4_noncompact_conic_worst_palette_finite_block_variational_v2_final SHA 77540f331ba2178b1becbb5416538491d214c399dc26e9c0f73908b60faca5e0. Explicit two nine-site motifs already prove C≥11/162. Real open intervals have the same strict-endpoint hitting and packing optimum; this is exactly the model from the previous theorem.

## 3. Circle upper bound

Fix k≥3. Partition the cyclic stock into consecutive cores of size k−2, except a remainder of fewer than k−2 discarded sites. For each full core adjoin its immediate predecessor and successor from the original full stock as guards, forming a padded k-stock of angular lifts U_a. Guards can overlap across cores, and the last core may wrap; the local lifts are unambiguous up to full turns. A maximum disjoint physical arc family has at most O(nk) packed requests from within a core or containing a remainder site. All other requests have endpoint cores a≠b.

For each fixed unordered pair of cores, choose those unwrapped local lifts. The true J_ij are exactly modulo-one projections of 1/2·(A_i(U_a)+A_j(U_b)); their real preimages on this choice of lifts must be pairwise disjoint, since any real overlap projects to overlap. This remains true when arcs straddle the chosen circular seam or touch at open endpoints. The number of packed requests in that core pair is therefore at most b(U_a,U_b).

If there are M full cores, use the empirical uniform law over their padded stocks. Since b≥0 and symmetric,
Σ_{a<b} b(U_a,U_b) ≤ M² k² C_k.
Consequently ν/(n²)≤(k/(k−2))² C_k+O(k/n), uniformly over all n-stocks. Add at most one for the transversal. First take limsup in n, then k→∞, using C_k≤C. This gives limsup E_c(n)/n²≤C.

## 4. Circle lower bound

Fix any finite motif law μ on increasing k-stocks. For M blocks choose counts approximating μ, and translate their motifs by centers D·2^a, a=1,…,M, with D larger than four times the combined motif widths, after independent translations normalizing their left endpoints to zero. Distinct unordered block center sums are separated by at least D, so their real packed-window collections, whose shifts are 2D(2^a+2^b), are mutually disjoint. Within each distinct pair of blocks select an optimal b packing. Embed the resulting ordered real stock into an arbitrarily small circular arc using a positive common scale of its **angular parameter**. All core interior endpoints retain exactly their two local guards. The physical arc windows just proved are scaled half-sums of the real windows with no wrap, hence all selected windows remain pairwise disjoint. Further remainder sites may be inserted outside this short arc to reach arbitrary n with M=⌊n/k⌋; these do not change the interior guards.

The disjoint count divided by n² tends to E b(U,V)/(2k²), because the diagonal block terms contribute O(Mk²) and motif frequencies tend to μ. Take supremum over μ then k→∞, using (1−2/k)² C≤C_k. Hence liminf≥C. Combined with §3 and the two prior noncompact equalities this proves the theorem.

The affine-image statement follows by invertible pullback/pushforward of SPD forms and ellipse equations, preserving full-stock strict membership and palette size.

## 5. Exact rational physical control

The lower proof uses real angular coordinates, which is sufficient. The independent finite control uses rational unit-circle points via stereographic parameters r=εt: ((1−r²)/(1+r²),2r/(1+r²)). The two motifs and Sidon centers are from the preceding theorem. For each selected request, endpoint rays for twice its doubled-axis angle are products of four rational complex sites. They all lie in the first quadrant, allowing exact argument comparison by determinants without numerical trigonometry. The checker verifies strict nonempty windows and nonoverlap of every consecutive packed pair, including structural touching endpoints. It chooses a rational metric ray strictly in each window by dyadic bisection, gives an SPD realization and verifies strict physical support directly against every outsider using rational affine bound inequalities. Four stocks of sizes 18,36,54,90 yield 13,70,171,505 disjoint physical request windows and 55,920 full-stock outsider controls. The finite checker is illustrative; the universal theorem rests on §§1–4.

No claim of external novelty or external open-question closure is made.
