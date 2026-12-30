# Deterministic full-radius linear profile for quasi-uniform volumetric samples with small boundary layer

A precision-free C1/C3 obstruction on a natural broad class of samples, including arbitrary correlated grid jitter. In contrast with the fixed-radius independent smaller-cell result in main `10-jitter.tex`, this result concerns *all* physical ball radii, arbitrary deterministic positions satisfying simple fill and occupancy bounds, and mildly general domains. It gives the sharp order and one nested prefix sequence simultaneously. It is not a theorem for arbitrary free three-dimensional samples or singular thin supports.

## 1. Assumptions

Fix a compact full-dimensional support domain \(K\subset\mathbb R^d\), contained in a fixed bounded box, and assume its two-sided Euclidean boundary neighborhood volumes satisfy
\[
\operatorname{vol}\{x:\operatorname{dist}(x,\partial K)\le t\}\le C_K t^\alpha\qquad(0<t\le t_0)
\tag{1}
\]
for some \(\alpha>0\). This holds in particular for any fixed convex body with interior, with \(\alpha=1\); also for Lipschitz domains and more general boundaries of upper Minkowski dimension \(<d\). We need only (1), not curvature or smoothness.

Let the N-label stock \(P\subset K\) satisfy two ordinary geometric sampling guarantees at scale h:
* every point of K is at distance at most h from some label of P (fill);
* every axis-parallel cube of side h contains at most \(C_0 Nh^d\) labels (upper occupancy).

All repetitions, if allowed, are counted as labels; selecting a representative means selecting an actual label. For quasi-uniform samples \(Nh^d=O(1)\), the second condition is the usual uniformly bounded small-cell population. No lower cell occupancy is required beyond the fill assumption. We shall consider integer thresholds
\[
r\ge C_1 Nh^d,\qquad R=N/r ,
\tag{2}
\]
with C_1 sufficiently large in the fixed constants.

## 2. Upper: every deep-interior hit can be covered by a single coarse global net

Put \(L=(r/N)^{1/d}=R^{-1/d}\). By (2), \(h\le L/C_1^{1/d}\). An arbitrary ball of radius \(\rho\) can intersect only \(O_d(1+\rho/h)^d\) small fixed h-cubes. The upper occupancy therefore implies that every r-heavy ball satisfies \(\rho\ge c_0 L\), for fixed \(c_0>0\) and large enough C_1. No bound on its center location or its maximum radius is used.

Let \(s=c_2 L\) with \(c_2\) sufficiently small, so \(0<s\le \rho/2\) for every heavy ball. Choose a maximal \(s/4\)-separated subset Q of actual stock labels. It has \(O_K(L^{-d})=O(R)\) labels by Euclidean packing in the fixed bounded support box, and every stock label is within s/4 of one of them. Choose C_1 so \(h\le s/4\). Hence every point of K is within \(h+s/4\le s/2\) of a chosen actual label.

If a heavy ball B has a hit p with \(\operatorname{dist}(p,\partial K)\ge L\), we can find \(q\) within distance s of p with the smaller ordinary open ball \(B(q,s)\subset B\cap K\). If p is at least s from B's center, move it distance s toward that center; otherwise use the center itself. In both cases \(\|q-p\|\le s\), inclusion in the original open ball follows by the triangle inequality, and inclusion in K holds because \(p\) is interior with depth at least L and \(2s<L\). This does not require K to be convex. Since \(q\in K\), one of the actual Q labels is within s/2 of q, necessarily a hit of B. Thus Q hits every heavy ball having even one hit label outside the depth-L boundary layer.

The same argument applies to any fixed-VC-dimension class of κ-fat convex open queries (with an inball of radius a centered at c, contained in \(B(c,\kappa a)\), fixed κ). Heavy implies \(\kappa a\gtrsim L\). Contract a hit p toward the incenter by fraction \(s/a\); convexity then gives an inscribed ball of radius s whose center is within κs of p. Choose c_2 small in κ. This extension does not assert a VC bound for all arbitrary convex sets; the finite VC dimension is an explicit needed condition for the next step.

## 3. Boundary shell costs only a lower-order fraction of the full logarithm

The remaining unhit r-heavy queries have *all* hit labels in the boundary stock
\[
P_\partial=\{p\in P:\operatorname{dist}(p,\partial K)<L\}.
\]
Let its population be \(N_\partial\). Any h-cube containing one of these labels lies in the \((L+\sqrt d\,h)\)-neighborhood of \(\partial K\). Count the **disjoint fixed grid cubes** of side h with this property by their actual volume. Their number is at most \(C_K h^{-d}(L+\sqrt d\,h)^\alpha\) from (1), for L small; when L is bounded below, the asserted order follows with larger constants from the trivial stock bound. Multiply by the upper occupancy:
\[
\tag{3}
N_\partial\le C N L^\alpha=C N R^{-\alpha/d}.
\]
If \(N_\partial<r\), no further labels are needed. Otherwise the ordinary strong VC-net theorem on the actual subset \(P_\partial\), at absolute threshold r, gives a net of size
\[
O\left(\frac{N_\partial}{r}\big(1+\ln(2+N_\partial/r)\big)\right)
=O(R^{1-\alpha/d}(1+\ln(2+R)))=O_{\alpha,d}(R).
\]
It is a subset of original labels, not non-stock piercing points; it hits all remaining true ball traces. Combining with Q gives
\[
\tag{4}
\tau_r(P)\le C R
\]
for the whole class of unrestricted-radius open balls. Closed balls are the same argument (the selected inner ball is strict). For fat query classes use their fixed finite VC dimension in this boundary repair.

This proves a stronger simultaneous obstruction than the fixed-radius jitter expectation: even adversarial coordinated displacements in complete fine cells cannot force a full log factor in this volumetric sample class. The proof does not require any random independence, rational coordinates, or particular grid-phase regularity.

## 4. Lower and nested ordering

For balls of all radii a matching lower holds even without the fill or boundary hypothesis, using upper occupancy and the bounded support box alone at (2). Let L as above. Partition the bounding box into ordinary disjoint cubes of a fixed large side \(A L\) (grid origin arbitrary). For \(R\) larger than a fixed multiple of \(A^d\), their number is at most \(C_K R/A^d\). With A sufficiently large, cubes containing fewer than r labels account for at most N/2 labels. Every cube has at most
\[
C N(A L+h)^d\le C' A^d r
\]
labels by covering it with h-cubes. Hence at least \(c R\) heavy cubes are needed to account for the remaining N/2 labels. Color the grid cubes by their coordinate indices modulo a fixed large integer depending only on d. Within each color, ordinary circumscribed open balls of radius \((\sqrt d/2+\epsilon) A L\) can be made pairwise disjoint (choose a modulus greater than twice this radius divided by \(AL\)), and each contains its whole cube including boundary labels. At least some color has \(c'R\) heavy disjoint balls, requiring distinct chosen labels. Bounded R is handled by any ball covering the stock. Thus
\[
\tag{5}
\tau_r(P)=\Theta(R)
\]
throughout the threshold range (2) for unrestricted-radius balls, with constants in the sampling/domain hypotheses. The lower is not claimed for a restricted radius repertoire or a query class lacking these ordinary balls.

To share a single nested purchase order, choose nets (4) at dyadic inverse fractions, rounding the smallest absolute thresholds upward to the permitted integer minimum when needed. For a general threshold r in (2) take a net at an absolute threshold between r/2 and r (or exactly the minimum permitted threshold at the final dyadic block). The union of all chosen nets of preceding, smaller inverse fractions including this one has size \(O(R)\) by geometric summation. Append only previously unselected labels in that order. Then every admissible r is covered by an initial segment of length \(O(N/r)\). This is a nested strong-label sequence, not a claim of identical minimum nets.

For quasi-uniform stocks with \(Nh^d=O(1)\), the omitted thresholds are bounded integers; buying all labels costs \(O(R)\) there. Hence (4)--(5) and the nested order apply for **all** integer thresholds. In particular a grid of m^d complete cells with one arbitrary point per cell, including fully correlated jitter within each cell, satisfies the hypotheses at \(h=\sqrt d/m\) and \(N h^d=O_d(1)\) on the unit cube. It can supply no positive fraction of the free full logarithm across a growing-R window, at any bit precision.

## 5. Independent bounded-density observations: arbitrary-free-radii consequence

As a corollary, suppose independent identically distributed observations have density bounded above and below by positive constants on a fixed compact convex body K with interior, and no mass outside it. With probability tending to one (indeed \(1-O(N^{-2})\) by choosing constants), both sampling guarantees hold at
\[
h=(C\ln N/N)^{1/d}.
\]
For upper occupancy, cover the bounded domain by the deterministic h-grid. Each cell count has mean at most \(C' N h^d\); Chernoff and a union bound over \(O(h^{-d})\) occupied-grid candidates give the uniform bound. Bounds for arbitrary translated h-cubes follow from their meeting at most \(2^d\) (or \(3^d\) with boundaries) grid cells.

For fill use a deterministic h/4 mesh of K of size \(O(h^{-d})\). Every mesh-centered ball of radius h/2 meets K in volume \(\gtrsim_K h^d\). To verify, fix an inball of K centered o with radius b>0. For any p∈K, scale this inball toward p by factor \(c_K h\); convexity places the scaled ball in K and within distance h/2 of p, with radius \(\gtrsim_K h\). The lower density gives each mesh-centered ball mass \(\gtrsim_K h^d\). Independence and the union bound show every one contains an observation, giving fill h.

On that single high-probability event, the deterministic argument supplies \(\Theta(N/r)\) strong nets for unrestricted radii **simultaneously for every integer \(r\ge C'\log N\)** and one shared nested prefix sequence. Thus all fixed polynomial thresholds [\(N^a,N^b\)] for a,b in (0,1) are covered. This conclusion concerns plain pointwise and simultaneous upper/lower geometry; it is not the sharper fixed-radius cap-exponent formula in the book, nor an assertion at r much smaller than log N. Correlated sample mechanisms satisfying the same fill/occupancy guarantees enjoy the same deterministic result.

## 6. Physical replay

The exact controls use arbitrary deterministically chosen points independently or adversarially jittered inside full fine-grid cells of a cube, ordinary actual queries with rational centers and squared radii across widely varying scales, and the constructed coarse net. They verify directly that heavy queries with a deep-interior hit have a true coarse selected label and that any query missed by that coarse selection has true hits in the thin boundary stock. Separate disjoint heavy-cell controls verify the lower count. The independent exact integer replay has 339,968 actual correlated-jitter labels in three full grids, 11,768,153 real integer ball-power comparisons, 165 actual heavy queries, all 95 deep-interior-heavy queries hit by the chosen coarse representatives, 3 genuinely missed coarse heavy queries all confined to the boundary shell, 9 boundary-population checks, and 49 actual disjoint heavy balls with 407 exact disjoint-pair checks. The analytic VC estimate supplies the residual boundary net size, not an empirical global bound inferred from those finite queries.
