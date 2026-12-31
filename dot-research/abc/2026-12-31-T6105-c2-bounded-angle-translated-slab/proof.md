# A precision-free translated-height-bin theorem at bounded normal-angle ratio

This gives an independent all-moving-ten-equation linear first-mean result for every query subfamily whose physical normal has a bounded ratio of slab-normal to slab-tangent components, relative to a single actual affine row of the moving ten-dimensional system. It makes no restrictions on the spatial position of the sample, jet type, or coordinate precision. The proof works already on an arbitrary four-dimensional affine slab, with no sphere or algebraic assumptions. Almost-pure-normal queries with arbitrarily large ratios are not all covered. An additional all-angle local pair-count lemma describes pairs whose projected distances are small relative to their witnessing tangent-margin scale.

## 1. General separated slab theorem

Let \(P\) be an arbitrary stock of \(n\) actual labeled points \((x_i,h_i)\), \(x_i\in\mathbb R^3,\ h_i\in\mathbb R\). Consider separated tests
\[
         a\cdot x_i+b h_i-t,\qquad
         |a_j|, |b|\le1,\quad
         |\text{score}_i|\ge\gamma>0 .
\tag{1}
\]
Suppose every query under consideration has the same ratio bound
\[
             |b|\le K\max_{1\le j\le3}|a_j|
\tag{2}
\]
for some \(K\ge0\). Equivalently, any fixed bound on \(|b|/\|a\|\) gives (2) with a dimension-dependent change of constant. The whole-stock and empty constant cases cause no difficulty. Pure-height tests with \(a=0,b\ne0\), if wanted, can be separately hit whenever nonempty by selecting one maximum-height label for \(b>0\) and one minimum-height label for \(b<0\); they are not included in the finite-ratio statement.

If \(|h_i|\le E\gamma\), \(E\ge1\), on the entire stock, then for any absolute threshold \(k>0\) with \(R=n/k\ge1\) we claim the strong-net upper
\[
               \tau_k=O\!\left(R\ln(2+E+K)\right).
\tag{3}
\]
Under a first-mean budget we prove the stronger absolute-budget statement
\[
        \boxed{\ \tau_k\le C\,\ln(2+K)\,
                         \frac{n+\sum_i|h_i|/\gamma}{k}.\ }
\tag{4}
\]
The constants here are absolute, also independent of the ratio K in the displayed dependence. In particular fixed K and mean height \(O(\gamma)\) give a linear endpoint. No assumptions are made about height spacing, tangent coordinates, label overlap, or precision.

## 2. Translated bins preserve the actual signs of every eligible two-trace

Partition real height into the half-open intervals of width \(w=\gamma/8\) with left endpoints \(jw,\ j\in\mathbb Z\), and retain the occupied bins. Write \(h_i^0\) for the left endpoint of a label's bin. Rounding its height to \(h_i^0\) changes any score by less than \(w\), so it preserves every original strict sign at least \(7\gamma/8\) away from zero. The number \(g\) of occupied bins is at most \(16E+2\). This is a height binning only; no tangent coordinates are altered at this stage.

For a witness of a distinct two-label trace whose labels lie in two different bins with left heights \(h^{(1)},h^{(2)}\), restrict the stock to the actual union of those bins. Let \(j\) maximize \(|a_j|\). If all tangent coefficients vanish then (2) makes \(b=0\); such a constant query need not be treated as a pair unless the stock has exactly two labels, which is harmless. Otherwise set
\[
                  u=\frac{b(h^{(2)}-h^{(1)})}{a_j}.
\tag{5}
\]
Its absolute value is at most \(K(2E\gamma+w)\) by (2), including when the normal itself is extremely small. Round this scalar down to the nearest multiple \(u'\) of \(w\) (either closest direction of rounding works). Since \(|a_j|\le1\), the resulting score error is at most \(w\). Use the following **fixed family of actual three-dimensional projections** for every ordered bin pair: leave first-bin tangent points unchanged, and translate all second-bin tangent points by \(u' e_j\). The catalog consists of the three coordinate axes and all multiples of \(w\) of absolute value at most \(K(2E\gamma+w)+w\). There are \(O(1+K E)\) possible projections, not depending on sample sizes or query directions.

On the translated pair stock the affine halfspace score is
\(a\cdot x_i'+b h^{(1)}-t\). It equals the rounded-height score on the first bin, and differs from it by at most \(w\) on the second. Total deviation from each true original score is at most \(2w=\gamma/4\), so all true signs of that witness on its original pair-bin restriction are preserved. In particular its two labels are precisely a two-trace on the translated stock. If both labels lie in the same bin, the untranslated base score alone suffices.

For three-dimensional affine halfspaces on \(m\) labels the number of distinct two-traces is \(O(m)\). To include degeneracies or coincident projected labels, perturb the finite labeled stock and strictify a finite chosen witness bank preserving all actual trace signs. For a generic projected linear order whose first two labels form a pair trace, if both are hull vertices they have a hull edge (the second vertex can improve along an edge, and only the first is higher). Otherwise the nonvertex second label lies in the hull of at most four fixed hull vertices, and one of these must be the first. Summing the linear number of hull edges and at most four choices per nonvertex gives \(O(m)\). Repeated labels or coincident translated points thus do not increase the two-trace bound.

For one bin pair of populations \(n_i,n_j\), the catalog just proved gives at most \(O((1+KE)(n_i+n_j))\) possible distinct original pairs with those endpoints. Summing over the \(g\) possible bins (including same-bin traces) pays
\[
          e_2\le C n\,g(1+KE)
                 \le C' n(1+E)^2(1+K).
\tag{6}
\]
This is hereditary for every original label restriction, with the same original margin and fixed parameters E,K. All projections used in the count are only for a single bin-pair stock; there is no assertion of one projection preserving all traces on all bins.

The counting-pairs implication in main `11-paired.tex`, and independently archived T3515 §§4–5, now applies directly. For fixed l, any graph of pairs co-hit in a trace of size at most l has hereditary \(O_l(n(1+E)^2(1+K))\) edges on any restriction, by independently retaining labels with probability \(1/l\) and using (6) when the chosen witnesses' other retained hits are deleted. Degeneracy counts its fixed-size cliques, giving shallow trace complexity linear in sample size times a fixed polynomial in \(2+E+K\). The unchanged actual affine halfspace range system has fixed VC dimension. Maximal separated packings in dyadic size bands, uniform sampling in blocks of \(O(R)\) draws, and constant-size repairs of failed representatives give (3). See the precise already proved argument in those two sources; this step uses only the hereditary two-trace count and fixed VC dimension, not any special original curved geometry.

For (4), split by \(|h_i|\) into bands with cutoffs \(2^j\gamma\), populations \(n_j\). Give the layers absolute thresholds \(k_j=c k 2^{-j/2}\) with the constant chosen so these positive shares sum to one in the infinite list (or less than one). Skip any layer with \(n_j<k_j\); a threshold \(k_j<1\) may be paid by selecting the whole layer. Both use true integer hit counts, without rounding or equality gaps. Apply (3) with \(E_j=2^j\) and the same K on each other layer:
\[
  \sum_j O\!\left(\frac{n_j2^{j/2}}{k}\ln(2+2^j+K)\right)
    \le C\frac{\ln(2+K)}k
                  \sum_j n_j2^j
    \le C'\ln(2+K)\frac{n+\sum|h_i|/\gamma}{k}.
\]
Here \((1+j)2^{-j/2}\) is uniformly bounded. The union hits every true heavy trace by the sum of absolute thresholds.

## 3. A local pair-distance theorem with no angle-ratio bound

There is a further useful precision-free bound for a subset of the two-traces at **arbitrary** tangent-normal ratios. Keep the height bins of width \(w\) and assume a pointwise height cutoff E. Fix any two distinct bins and distinct-bin pair witnesses satisfying, for the two actual base endpoints \(p,q\),
\[
                    \|a\|\|p-q\|\le D_0 E\gamma
\tag{7}
\]
for a fixed \(D_0>0\), with \(a\ne0\). The number of such distinct two-traces among those bins is \(O((1+D_0 E)^3(n_i+n_j))\), even when (2) fails.

Indeed, for an endpoint p in its own bin, let \(\sigma_p\) be the distance from its projected base point to the nearest distinct original label in that same bin, or \(\infty\) for a singleton bin. The chosen witness contains only p of that bin. After height rounding, p beats every other label of its bin in the base score by at least \(7\gamma/4>\gamma\). Thus \(\|a\|\sigma_p\ge\gamma\), and likewise for q. If two same-bin labels have identical projected positions, such a witness cannot use either as its single hit in that bin; the argument already enforces positive finite \(\sigma\) at every eligible endpoint. Equation (7) gives
\[
              \|p-q\|\le D_0E\min(\sigma_p,\sigma_q).
\tag{8}
\]
Orient each eligible pair toward the endpoint with smaller nearest-label distance, resolving ties deterministically. For a fixed finite-distance endpoint p so oriented to it, every possible counterpart q has \(\sigma_q\ge\sigma_p\), is within distance \(D_0E\sigma_p\) of p, and all such q in the other bin have pairwise distances at least \(\sigma_p\). Disjoint balls of radius \(\sigma_p/2\) in a containing ball of radius \((D_0E+1/2)\sigma_p\) give at most \(O((1+D_0E)^3)\) possible q. Infinite distance on both sides is possible only for two singleton bins, giving one edge. This proves the count by summing the oriented endpoints. It is hereditary on actual restrictions (nearest-label distances may increase, but all inequalities are re-derived on that restriction).

This controls pairs satisfying (7) without a lower bound on the tangent normal. Combining it with bounded-angle translations can separate part of the all-angle difficulty. It does **not** assert that every physical pair meets (7): two far endpoints can have a very small directional difference when their displacement is nearly orthogonal to the witness normal, and the remaining support geometry is not resolved by this distance bound.

## 4. Application to a genuine moving ten-equation system

The affine restrictions of \(S^3\) form a five-dimensional subspace of its fourteen-dimensional quadratic restriction space. The ten-dimensional given orthonormal equation span therefore has a nonzero intersection with that affine subspace. Choose a unit coefficient affine row \(F(x)=c+n\cdot x\) in it. For each actual label, \(|F(x_i)|\le\sqrt{10}\,\delta_i\), where \(\delta_i\) is the maximum of the original ten residuals. This follows just by Cauchy–Schwarz on the ten orthonormal coefficients, and applies even as the system moves.

If some label has sufficiently small \(\delta_i\) (a fixed absolute constant depending only on the chosen coefficient norm), the spatial normal of this unit affine row has uniformly positive length. Otherwise a norm-equivalent unit coefficient vector could have both tiny spatial normal and tiny constant term: at such a label the latter is at most \(\sqrt{10}\,\delta_i+\|n\|\), contradicting unit normalization. Normalize and rotate this actual affine row to \(x_{\rm normal}=d\), and put \(h_i=x_{i,\rm normal}-d\); its other three actual orthogonal coordinates are the \(x_i\) of (1). Then
\[
                         |h_i|\le C\delta_i .
\tag{9}
\]
For the global mean assumption \(\sum\delta_i/n\le K_0\gamma\) with fixed \(K_0\), the case of no sufficiently small-residual label implies \(\gamma\) bounded below in terms of \(K_0\) and the fixed constants. In that case all separated sphere traces have a constant-size net: partition the bounded sphere stock into finitely many ambient boxes of diameter less than \(\gamma\), and select a representative per occupied box, so no unit-normal hit can be separated from its representative by the margin. This already gives the required \(O_{K_0}(R)\).

Otherwise (9) gives the mean-height budget, preserving all true unit-normal affine query labels and margin. If the original query normal's slab-normal coefficient \(b\) and its three tangent components \(a\) satisfy (2) relative to **this same actual affine row**, (4) proves the linear first-mean endpoint for all such queries together. Equivalently any fixed cone of normals bounded away from the pure slab-normal axis is covered. Constants depend only on \(K_0,K\) and the fixed coefficient norm; no dependence on the varying system or its limiting jet. This permits genuinely transverse directions even on collapsing affine planes. However if \(|b|/\|a\|\) is unbounded as margins, radius or systems move, (4) includes its stated logarithmic ratio payment. The entire q=1 endpoint cannot be inferred from this theorem.

## 5. Exact replay

The independent replay uses four arbitrary rational four-dimensional slab stocks and four actual rational \(S^3\) stocks coming from the true normalized rank-one collapsing four-spaces of the earlier K3 projective packet. It checks 96 arbitrary slab labels and 88 true sphere labels, all physical signed powers, true original two-trace witnesses with a common strict margin per bank, and the specific scalar projection catalog including signed height bin rounding and both signs of translation. The actual sphere data verify \(|h_i|^2\le(d^2+1/2)\delta_i^2\) by exact Gram distance to the genuine physical four-space, not by postulating h as independent noise. Query ratios in the actual banks range from bounded to very large finite ones (above \(10^7\) in the smallest radius), and normals satisfy unit norm bound. All translated two-bin signs equal their exact actual counterparts.

Across the banks the replay checks 1,439 strict two-trace witnesses, 33,416 actual scores, 6,469 translated actual-label signs, and 1,312 cross-bin witnesses with all three translation axes used. It checks the exact within-bin nearest-neighbor scale inequality for 832 qualifying witnesses of (7), including actual physical sphere cases. These are independent finite checks of the translation and scale mechanisms; the hereditary pair upper bound and whole theorem are analytic.
