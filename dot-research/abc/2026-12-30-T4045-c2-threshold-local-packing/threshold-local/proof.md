# Threshold-local noisy-curvature endpoint by clipped packing

This strengthens the previous sparse-bin theorem substantially: it is enough that the population of each short curvature bin is polynomial in the residual ratio **times the current heavy-trace threshold**, not that the absolute population is polynomial. The stock may contain arbitrarily many distinct near-duplicates in each bin. It still does not handle arbitrary heavy-bin concentration at the relevant threshold.

## 1. Model and theorem

Use the true keys and margins of the preceding `c2_sparse_bin_noisy_curvature_crossing_endpoint` result. On a residual layer let \(\epsilon=\rho/s^2\), \(U=2+\rho/\gamma\),
\[
q=b(t)+O(\epsilon),\quad |E|\le C\rho,\quad c\le b''\le C
\]
(after reversing q if necessary), with tests of the literal score \(At+Bq+C'z+DE-a\), \(|D|\le C_1\), all original absolute score margins at least \(\gamma\). The bins in t have a fixed sufficiently large multiple of \(\sqrt\epsilon\) as width, with the same boundary convention as before. Write \(n_i\) for their label populations, \(n=\sum_i n_i\).

For every integer heavy threshold \(1\le k\le n\), put
\[
P=\max(1,\max_i n_i/k).
\]
Then there is a strong net of size
\[
\tag{1}
O((n/k)\ln(2+UP)).
\]
All constants depend only on the fixed geometry, VC dimension, and error bounds. In particular the logarithm only involves bin population *relative to k*. It is not a precision bound.

The only geometric input needed below is the already proved deterministic shallow count: on any restriction of \(h\) labels with bin occupancy at most \(M\), the number of distinct traces of size at most any fixed \(L\) is
\[
\tag{2}
O_L(h(2+UM)^{c_L}).
\]
Indeed that theorem bounds the hereditary shallow-pair graph by \(O_L(h M U^3\ln(2U))\) using true noisy projected chord crossings, endpoint residual colours, separated-bin clique extraction and the Capoyleas--Pach bound. Earliest vertices in a smallest-degree deletion order count shallow trace cliques, as in main `11-paired.tex`. The empty trace adds at most one. We emphasize that (2) is applied to the eventual clipped sample, never incorrectly asserted on the original large-bin stock.

## 2. Weighted one-inclusion sampling lemma, proved here

Let \(\mathcal F\) be any finite family of distinct labeled subsets of an n-label universe of VC dimension at most d, where d≥1 is fixed. Assume every two distinct members have symmetric difference at least \(\kappa>0\). Put \(F=|\mathcal F|\). For a uniformly random size-\((m-1)\) subset S, \(1\le m\le n\),
\[
\tag{3}
\mathbf E|\mathcal F|_S\ge
F\left(1-\frac{2d(n-m+1)}{m\kappa}\right),
\]
where the left side counts distinct projected traces.

For completeness, the one-inclusion graph of a family of distinct subsets of an m-label ground set joins two traces if they differ on exactly one label. Its number of edges is at most d times its vertex count. One proof is induction on m and d. Delete one chosen coordinate, and write A for the union of the two projected face families, B for their intersection. Then the number of vertices is \(|A|+|B|\). In the chosen coordinate there are exactly \(|B|\) edges; in other coordinates their number is at most \(e(A)+e(B)\), since an edge counted twice was present in both face families. VC(A)≤d; VC(B)≤d−1, since if B shatters a d-set then both choices of the deleted coordinate are possible for every pattern. The induction gives \(d|A|+(d-1)|B|+|B|\), with the empty and d=0 cases immediate.

Give each vertex of the projected family weight equal to its number of preimages in \(\mathcal F\), and every graph edge the smaller of its two vertex weights. For integer levels j≥1, retain vertices of weight≥j. Applying the preceding edge bound at each level and summing shows that the total weighted edge count is at most dF.

Sample a size-m subset uniformly and then remove a uniformly random one of its labels. Equivalently first choose S uniformly of size m−1 and then choose a uniformly random outside label x. Conditional on S, each cluster of identical projections on S with preimage size f splits into f_0(x), f_1(x); its weighted edge along x is \(\min(f_0,f_1)\), allowing zero. All unordered member pairs in this cluster differ on at least \(\kappa\) outside labels. Hence
\[
\sum_{x\notin S} f_0(x)f_1(x)\ge\kappa\binom f2.
\]
Since \(\min(f_0,f_1)\ge f_0f_1/f\), its expected contribution is at least \(\kappa(f-1)/(2(n-m+1))\). Sum over clusters. The expected weighted edge count along the random removed coordinate is both at most \(dF/m\) by the total weighted bound, and at least
\[
\frac{\kappa}{2(n-m+1)}(F-\mathbf E|\mathcal F|_S).
\]
This proves (3), with repetitions and arbitrary labels handled by the cluster weights.

## 3. Clipping the random sample at its short-bin occupancy

Consider a band of candidate traces of size in \([K,2K)\), with \(K\ge k\), and a maximal family \(\mathcal F\) with pairwise intersections smaller than \(K/4\). Its symmetric differences exceed K. Set \(P_K=\max(1,\max_i n_i/K)\le P\).

Choose a fixed large integer a≥16d. If \(m=\lceil a n/K\rceil\) exceeds n, then \(K\le a+1\); by (2) on the original stock, whose occupancy is at most \((a+1)P_K\), we immediately have
\[
\tag{4}
F=O((n/K)(2+UP_K)^{c})
\]
for fixed c. Here the original band depth \(2K\le2(a+1)\) is bounded and \(n=O(n/K)\). Otherwise take the uniform size-\((m-1)\) sample S of §2. By (3) it has expected at least \((7/8)F\) distinct projections. For small universes in this case m≥2, and we may take \(n\ge2\).

Fix a large integer multiple \(M=\lceil C_a P_K\rceil\). From S delete **every label in any bin whose sample occupancy exceeds M**, producing S'. No condition is imposed on the number of deleted sample labels outside a tested trace.

For a fixed original band member A and a fixed label p∈A in bin i, conditional on p∈S the occupancy of its bin is one plus a hypergeometric variable of mean \((m-2)(n_i-1)/(n-1)\). It is at most \(1+2(a+1)P_K\), because \(m-1\le a n/K\), \(n/(n-1)\le2\), and \(n_i\le K P_K\). Markov gives
\[
\Pr(p\in S\setminus S')\le\frac{m-1}{n}\frac{1+2(a+1)P_K}{M}.
\]
Summing over \(|A|<2K\) yields
\[
\mathbf E|A\cap(S\setminus S')|
\le \frac{2a[1+2(a+1)P_K]}{M}\le 1/16
\]
by a sufficiently large fixed \(C_a\). Thus every band member has probability at most 1/16 of losing *any* sample hit, even if it concentrates all its hits in one of the originally large bins. Also \(\mathbf E|A\cap S|\le2a\), so the probability that it has more than a fixed \(L=\lceil32a\rceil\) sample hits is at most 1/16.

Discard members that lost any sample hit or had too many sample hits. The expected number of discarded members is at most \(F/8\). Every remaining member has the identical labeled projection on S and S', of size at most L. Hence the expected number of **distinct** shallow projections on S' is at least the expected number of distinct projections of all members on S minus the expected number of discarded members, at least \(3F/4\). In particular this uses no independence between members or between bin occupancies.

But S' has at most \(a n/K\) labels, and every bin has occupancy at most M. Apply (2) on S' to infer (4). This argument converts the absolute-occupancy shallow count to the threshold-local packing count.

## 4. Packing repair and sum over bands

Partition all qualifying traces of size at least k into the bands \([K,2K)\) with \(K=2^j k\le n\). For a fixed band, the maximal family \(\mathcal F\) above has (4). Every band trace B meets at least one representative A∈\(\mathcal F\) in at least \(K/4\) labels, or it could be added; a member itself also qualifies.

Take \(T=\lceil C(n/K)\ln(2+UP_K)\rceil\) independent uniform draws from the whole universe. For every A∈\(\mathcal F\), condition on the number X of draws landing in A. These are independent uniform draws on A; and \(\mathbf E X\ge C\ln(2+UP_K)\). A binomial lower-tail bound and the elementary VC random-net theorem on A show that with probability at least \(1-(2+UP_K)^{-c-2}\) they hit every trace in A of size at least \(|A|/8\). To recall the quantitative form at this fixed relative threshold: for s uniform draws in a VC-d family, double sampling and the Sauer bound give failure at most \(C_d (2s+1)^d e^{-c_0 s}\) for s above an absolute constant. Thus the exponent can be made as large as required by choosing C; no hidden dependence on R or A occurs.

For every failed representative A add an arbitrary fixed constant-size strong \((1/8)\)-net on its own labels (ordinary finite-VC theorem). This guarantees that every B in the band is hit via its intersection with a representative. By (4) the expected repairs have size \(O(n/K)\). Removing repeated labels, some realization costs \(O((n/K)\ln(2+UP_K))\). Sum across the dyadic bands, using \(P_K\le P\) and \(\sum_{j\ge0}2^{-j}\le2\), proving (1). The proof remains valid for any family of separated tests, not necessarily all halfspaces on the available coordinates.

## 5. Implication for the genuine moving C2 bare-first-moment problem

In the same real rank-two cubic/quartic anchor groups and small-deformation horn sectors as the preceding sparse-bin theorem, assign residual layers \(\rho_j=2^j\gamma\), thresholds \(b_j=\max(1,\lceil c k\,2^{-j/2}\rceil)\) by suitable absolute shares. More precisely a heavy hit of k labels forces one layer to have at least \(c k2^{-j/2}\), so its integer threshold is the ceiling, and layers with threshold greater than stock size need no marks. Boundedly many anchor sectors can divide these shares equally, using their actual masses.

If mean physical residual is \(O(\gamma)\), each sector layer has population \(n_j\le C n2^{-j}\). If its maximum occupancy per short bin is at most \(b_j(2+\rho_j/\gamma)^A\) for a fixed exponent A and fixed constant, (1) charges
\[
O((n_j/b_j)(1+j))\le O((n/k)2^{-j/2}(1+j)).
\]
This is summable, proving linear cost independent of physical precision and unrestricted query direction under this weaker occupancy hypothesis. If \(b_j=1\) and the proposed real threshold share is smaller than one, choosing every label has cost at most the same bound. The result strictly relaxes the absolute occupancy assumption; arbitrary many labels can concentrate near a t-key as long as their population stays bounded relative to the *heavy-test threshold*. Neither residual control nor high precision alone forces that threshold-local occupancy assumption.

There is also a useful exception variant for the physical rank-two cubic/quartic anchor groups. The actual graph coordinates in a t-bin satisfy physical diameter \(O(s\sqrt{\rho/s^2})=O(\sqrt\rho)\) by the bounded graph derivative and actual positional errors \(O(s\rho/s^2)\) when \(\rho/s^2\) is small. If \(\rho/s^2\) is bounded below, the whole anchor group already has this diameter. Thus each individual bin has a linear-in-\(n_i/b\) cost times \(\ln(2+\rho/\gamma)\) by the separated spherical patch diameter theorem in main `11-paired.tex`. A fixed bounded number of exceptional bins with arbitrarily large population can be separated off and handled by that theorem using a fixed threshold share per exception, and the rest by (1). The local horn sector similarly uses its bounded graph variation on bounded keys where the actual free U ordinate has diameter \(O(\sqrt{\rho/s^2})\); without this latter condition do not assert the bin diameter. An unbounded number of arbitrarily heavy bins cannot be handled by the fixed-share argument. The full moving ten-equation precision-free endpoint remains open.

## 6. Independent replay

The included exact integer/rational replay verifies weighted one-inclusion inequalities and the cluster splitting identity on finite interval/rectangle trace banks, exact hypergeometric bin-clipping probability and conditional expectation controls, and actual moving rank-two quartic sphere stocks with many distinct labels per short key bin. The replay checks 14 combinatorial trace banks, 16,759 weighted one-inclusion samples, 86,625 exact cluster-split identities, 109 packing expectations, 1,200 hypergeometric checks and 63 uniform clipping bounds. Two physical sphere banks have 88 distinct actual sites, 88 exact Gram residual checks, 176 graph and radial checks, 88 bin assignments, 25 true heavy pair-of-bin ball traces, and 1,150 original strict physical signs plus 1,150 independent exact Euclidean power comparisons. The original residual and query bounds apply to individual physical labels. The physical banks test the threshold-local relaxation, not a counterexample to the old condition for every polynomial exponent. Universal statements are analytical, not inferred from the finite replay.
