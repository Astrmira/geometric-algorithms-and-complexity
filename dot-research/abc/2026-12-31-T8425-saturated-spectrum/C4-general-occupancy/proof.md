# Universal saturated geometric occupancy spectrum for Frostman circle measures

**Theorem.** Let \(\mu\) be any probability measure on the circle, with a uniform positive-exponent mass bound
\(\mu(I)\le C|I|^\sigma\) on angular intervals for some \(\sigma>0\). No self-similarity, dimension limit, symbolic independence, quasi-Bernoulli assumption, or pressure existence is required. Sample \(n\) iid points \(P_n\) from \(\mu\). Let \(E(P_n)\) be their least real SPD ellipse shape count to strictly select every unordered pair.

Use any fixed integer base \(b\ge2\). At level k let \(B=b^k\) cyclic angular bins of equal width \(B^{-1}\), masses \(m_i=\mu(I_i)\), and set
\[
 a_i(n,k)=\min\{1,(nm_i)^3\},\qquad
 F_k(n)=\sum_{s\bmod B}
          \min\!\left\{1,\sum_{\substack{i<j\\i+j\equiv s\bmod B}}
                         a_i(n,k)a_j(n,k)\right\},
 \quad S_\mu(n)=n+\sup_{k\ge0}F_k(n).
 \tag{1}
\]
Here \(i<j\) counts distinct-bin unordered pairs with fixed index labels \(0,\ldots,B-1\), and \(F_0=0\) for a single bin. This is the **saturated geometric occupancy spectrum**; the min in each cell represents finite-sample saturation, not a formal unsaturated moment pressure.

There are constants with
\[
 c S_\mu(n)\le \mathbb E E(P_n)\le C'\log(2+n)\,S_\mu(n).
 \tag{2}
\]
For every \(\epsilon>0\),
\[
 \Pr\{n^{-\epsilon}S_\mu(n)\le E(P_n)\le
                   n^\epsilon S_\mu(n)\}\to1.  \tag{3}
\]
Thus both liminf and limsup of the mean logarithmic exponent equal those of \(S_\mu(n)\), and the random logarithmic exponent differs from its deterministic spectrum value by \(o(1)\) in probability. It need not be assumed to have a limit. This gives a universal multiscale geometric characterization at the exponent scale for arbitrary positive-Frostman measures, including oscillating multifractals and finite mixtures of unrelated symbolic laws.

A concrete strict counterexample to unsaturated-pressure sufficiency, even within Frostman measures whose unsaturated pressure limit exists, is proved in companion pressure-counterexample.md. The present theorem does not claim a comparable universal formula for every nonatomic measure without any mass upper bound.

## 1. Deterministic geometry and hierarchy (including overlapping blocks)

The established exact circular pair criterion (c4_cyclic_palette_sumset_final/proof.md) gives for each nonadjacent pair \(i,j\) the permissible doubled shape axis \(2\phi\in V_i+V_j\) modulo one turn, where \(V_i\) is the open angular Voronoi cell. It is independent of the fixed chosen nonround aspect, and adjacent pairs can be selected at any aspect/direction. Nonatomic stock points are distinct almost surely.

There is also a uniform linear lower \(E(P_n)\ge c n\) for distinct circular stocks. For a fixed shape, making an affine transform to Euclidean disks turns strictly selectable edges into noncrossing straight-line edges: if two selected chords cross, their two strict disk-power affine differences at the intersection give contradictory signs (interpolate along one chord and then the other, using equality of the common quadratic form). Thus one shape selects at most \(O(n)\) edges, by planarity (or the \(n-3\) diagonals in a convex polygon), whereas all \(\binom n2\) pairs must be selected. Small n can be absorbed into constants.

For the upper, apply the three-bin neighborhood hierarchy (the exact geometric argument also appears in c4_quasi_bernoulli_pressure_final/carry-pressure.md). A neighborhood is the union of a central cyclic bin and its two neighboring bins, with duplicates removed if \(B=1,2\). Its mass \(M_i\) is at most \(\sum_{r=-1}^1 m_{i+r}\), even when indices coincide. Activity means at least three observations.

For each distinct observation take the least level k where its centered neighborhood contains \(\le2\) points. This level is finite; if \(n\ge3\) it is positive, and the neighborhood cannot be the entire circle at that level. At least one immediately adjacent cyclic sample neighbor lies outside the neighborhood, so its angular gap is at least one full adjacent bin width \(b^{-k}\) (this remains valid across wrap). Thus its open Voronoi cell contains a one-sided interval of length at least \(b^{-k}/2\) stemming from the point. For a nonadjacent pair use the coarser of its two sparse levels k. At level k−1 both centered neighborhoods are active, and the pair sum lies in the corresponding **central-bin sum interval**, of length two bin widths. A constant-sized doubled-angle grid of spacing less than \(b^{-k}/4\), on that sum interval enlarged by \(b^{-k}/2\) on each end, intersects every resulting allowable one-sided interval. Use angular directions modulo one turn; vertex order or wrap does not alter this count. Every adjacent pair is free. Thus for any finite distinct stock the required palette is bounded by a constant depending on b times one plus the sum, over levels, of distinct cyclic central-bin sums represented by two active neighborhoods. Finitely many levels have activity for a finite distinct stock.

Overlapping neighborhoods are harmless in the expectation. Each centered three-bin neighborhood overlaps at most five centers on a sufficiently large cyclic grid (for \(B=1,2,3,4,5\) simply all \(B\le5\) centers). Hence the number of represented center-sums from overlapping active-neighborhood pairs, including the same neighborhood twice, is at most five times the active-neighborhood count. Each sample observation belongs to at most three distinct neighborhoods, including the tiny-grid duplicate-removal convention, so that active count is at most n. Disjoint neighborhoods use disjoint mass bins and observation labels.

## 2. Fixed-size upper and smoothing comparison

For one neighborhood let
\(A_i=\min(1,(nM_i)^3)\).
Its activity probability is at most \(C A_i\) by the distinct-three-index union bound. For two disjoint neighborhoods, the joint probability is at most \(C A_i A_j\): the individual bounds and the joint six-distinct-index bound give the minimum of \(1,C(nM_i)^3,C(nM_j)^3,C(nM_i)^3(nM_j)^3\), which is at most a fixed constant times the product of the two saturated quantities. No independence of multinomial occupancies is assumed for this upper.

By \((x+y+z)^3\le9(x^3+y^3+z^3)\) and \(\min(1,\sum z_r)\le\sum\min(1,z_r)\) for nonnegative values,
\[
 A_i\le9\sum_{r=-1}^1 a_{i+r}.
\]
If the two neighborhoods are disjoint, any two shifted bin indices \(i+r,j+t\) from them are **distinct**. For a fixed cyclic sum s, union bound its disjoint-neighborhood representations and apply the preceding comparison. Their sum is at most a fixed constant times the sum over nine shifts \((r,t)\) of the distinct ordered-bin product sum at residue \(s+r+t\). Ordered pairs cost only a factor two relative to (1). Saturating this bound at one and summing over all s, again using \(\min(1,\sum z_r)\le\sum\min(1,z_r)\), yields \(O(F_k(n))\) expected represented sums from disjoint neighborhoods. This argument remains correct when shifts repeat for \(B=1,2\): multiplicities are bounded by nine, and there are no disjoint-neighborhood pairs in those cases. Together with the deterministic \(O(n)\) bound for overlaps, each level contributes at most \(C (n+F_k(n))\) in expectation.

The Frostman bound matters in truncating many scales. We have \(\max_i m_i\le C b^{-k\sigma}\), \(\sum_i m_i=1\), and
\[
 \sum_i M_i^3\le27\sum_i m_i^3\le C'b^{-2k\sigma}.
\]
The first inequality follows from cubic expansion bound and at most three shifts per bin, even in small cyclic grids. Thus at fine levels, expected active-neighborhood count is at most \(C n^3 b^{-2k\sigma}\), and expected represented sums from disjoint active pairs at most \(C n^6 b^{-4k\sigma}\) by the six-index union bound and summing all candidate pairs. Overlapping pairs cost only a constant times the first term, as above. These tails summed from a sufficiently large constant times \(\log n\) are negligible. The hierarchy proves the expectation upper in (2) directly for iid fixed n. Equivalently a Poisson mean \(2n\) upper couples to fixed n with exponentially small failure and changes all \(a_i\) by at most the fixed factor \(2^3\); we did not need that extra step.

## 3. Independent Bernoulli occupancies and physical lower

Fix any level k. Poissonize at mean \(n/2\) by taking a Poisson count independent of an infinite iid sequence. Distinct bin occupancies are independent Poisson with means \(nm_i/2\). Declare a bin active if it has at least three actual observations. Its probability \(p_i\) satisfies
\[
 c a_i(n,k)\le p_i\le C a_i(n,k)
\]
uniformly. For \(\lambda=nm_i/2\le1\), exact-three probability yields lower constant times \(\lambda^3\) and a falling-factorial moment gives upper; for \(\lambda\ge1\), monotonicity supplies fixed positive lower and one upper. The factor 1/2 in intensity only changes the saturated weights by at most \(2^3\).

For any cyclic sum index s, the unordered distinct-bin pairs \(i+j=s\) form a matching: the complement j is uniquely determined from i modulo B, excluding i=j. Thus their active-edge events are independent for that fixed sum. If W counts the number of occupied cyclic sums with at least one such active edge,
\[
 \mathbb E W=\sum_s\left(1-\prod_{\{i,j\}:i+j=s,\,i\ne j}(1-p_i p_j)\right)
          =\Theta(F_k(n)).
 \tag{4}
\]
For an empty matching the summand is zero; otherwise \(1-\prod(1-q)\) lies between \(1-e^{-\sum q}\) and \(\min(1,\sum q)\), giving the equivalence. Formula (4) is valid for \(B=1\) (zero) and \(B=2\) (at most one match).

To convert occupied sums to physical demands, for each choose an active distinct-bin pair. In each bin take an observation with its two immediate cyclic sample neighbors in that bin (e.g. its second point among at least three), so its open Voronoi cell lies inside its bin. The two chosen points are nonadjacent. By the exact pair criterion every selecting shape has its doubled-axis direction inside the cyclic sum of their bins, of width \(2/B\). For distinct occupied sum indices these intervals start at spacing \(1/B\) modulo one turn, so a direction belongs to at most three (even allowing endpoints; if \(B\le2\), the number is at most B). Thus in the Poisson stock, deterministically \(E\ge W/3\).

The Poisson size \(N\) satisfies \(\Pr(N>n)\le e^{-c n}\). Couple to the first n of the same iid sequence. Adding observations cannot decrease pair-palette cost (restrict a larger-stock selecting ellipse to its original pair). On the event \(N\le n\) we therefore have \(E(P_n)\ge W/3\). Moreover \(W\le N^2\), so \(\mathbb E[N^2{\bf 1}_{N>n}]\) is exponentially small (ordinary Poisson exponential moment). From (4),
\(\mathbb E E(P_n)\ge c F_k(n)-o(1)\).
Together with the linear bound this yields \(c S_\mu(n)\) up to an enlarged constant for small n. Taking the supremum over k is legitimate since k is chosen deterministically from \(\mu,n\) (the tail activity decays under Frostman, or simply approximate the supremum within factor two).

## 4. A uniform Bernoulli deletion inequality gives the high-probability lower

Continue with the independent bin activity indicators \(X_i\), their actual count \(M=\sum_i X_i\), and mean \(A=\sum_i p_i\le n/6\) because each active bin accounts for at least three Poisson observations of expected total n/2. For a realized activity configuration let \(D_i=W-W^{(-i)}\) be the number of occupied sums lost when bin i is forcibly made inactive. Obviously \(D_i=0\) if \(X_i=0\), and \(D_i\le M\).

For every occupied sum, deletion can destroy it only if the deleted vertex is contained in **all** its representing active edges. Such an intersection has cardinal at most two (indeed the edges form a matching, so it is nonempty only for a unique representing edge). Counting each lost sum by its essential vertices gives the deterministic bound
\[
 \sum_i D_i\le2W.
\]
For independent Bernoulli indicators write \(\Delta_i=W(X_i=1)-W(X_i=0)\), a nonnegative function of the other indicators. Efron–Stein under replacing \(X_i\) by an independent copy gives
\[
 \operatorname{Var}W\le\sum_i p_i(1-p_i)\mathbb E\Delta_i^2
 \le\sum_i\mathbb E D_i^2
 \le2\mathbb E(M W).
 \tag{5}
\]
This uses independent Bernoulli occupancies in the Poisson stock, not independent individual-triple indicators in the iid fixed-size stock.

We bound the last product without assuming independence of M,W. For each i, conditional on other indicators, \(\Delta_i\) is at most the active count excluding i (each newly possible pair uses one other active bin). By the elementary Bernoulli covariance identity,
\[
 \operatorname{Cov}(M,W)
 =\sum_i p_i(1-p_i)\mathbb E\Delta_i
 \le A^2.
\]
Therefore (5) is at most \(2(A\,\mathbb E W+A^2)\). In every nonempty active set, fix one active bin: its sums with the other \(M-1\) distinct bins have different residues, so \(W\ge M-1\) always, including M=0 trivially. Thus \(A\le\mathbb E W+1\), and
\[
 \operatorname{Var}W\le C n(F_k(n)+1)
\]
by (4). In particular if \(F_k(n)/n\) grows to infinity, Chebyshev yields \(W\ge c F_k(n)\) with probability tending to one, and its transfer to \(E(P_n)\) uses only the high-probability \(N\le n\) coupling above.

For arbitrary fixed \(\epsilon>0\), if \(S_\mu(n)\le n^{1+\epsilon/2}\) then the deterministic linear bound implies \(E(P_n)\ge n^{-\epsilon}S_\mu(n)\) eventually. Otherwise choose a deterministic k with \(F_k(n)\ge c S_\mu(n)>c n^{1+\epsilon/2}\); this exists by (1) and the supremum definition. The variance bound and Poisson coupling imply the lower with probability tending to one along this case as well. The expectation upper (2) and Markov give \(\Pr(E(P_n)>n^\epsilon S_\mu(n))\le C\log n/n^\epsilon\to0\). This proves (3).

## Interpretation

The exact geometry is the open Voronoi sum condition, but the universal random complexity is a **saturated sum-occupancy spectrum across scales**, not necessarily a single unsaturated correlation moment. The lower variance follows from each occupied sum having at most two essential bin vertices; it bypasses assuming random representations are uniformly distributed or independently occupied across different sums. The only use of the positive mass-decay exponent is to restrict the upper hierarchy to O(log n) geometric levels in expectation. For measures with very slowly decaying maximal bin mass this argument does not control the cost of long chains of active parent cells. A universal chain-compressed geometric characterization in that generality remains conjectural.