# Radial lifts of moving halfplane windows: sharp double log for the entire ball family

Choose any finite ordered list of planar sites a_i=(u_i,v_i), i=1,…,N. Repetitions, ties, collinearities and arbitrary planar spread are allowed. Write d_i=(1,u_i,v_i), D_i=||d_i||² and D=max D_i. For every sufficiently large B (depending on the list), take

    P_i = B^i d_i  in R³.

All intersections of an index interval with a planar affine halfplane on the a_i are **exact open ball traces** on this one sample. Conversely **every** ball trace is a union of O(1) such moving halfplane windows, with an absolute piece count, even for centers and radii depending arbitrarily on B. Consequently at every threshold 1≤k≤N the strong net size for all balls is

    O((N/k) loglog(4N/k)).                                       (1)

Logs here can be taken base 2. In the worst case at a single density ε=k/N→0 this double logarithm is sharp, by primal rectangle nets. No matched common-sample lower bound over a band is asserted. The theorem rules out C1's single logarithm even at one middle threshold on this particular family; it requires separation relative to the rays, not just an unconditional lower bound on B.

## 1. Exact positive lift

There are finitely many halfplane traces. For each choose an affine form H with positive values ≥1 inside and strictly negative values outside, by finite strictification and scaling. Regard the coefficients as a vector h, so H_i=h·d_i. For [l,r], set λ=B^{r+1/2}, C=λ B^{l−1/2}. Center λh/2 and squared radius ||λh/2||²−C test

    B^i D_i + C/B^i < λ H_i.

After division by λ, the left side is ≤(D+1)/√B inside and ≥√B outside. A common square integer B with √B>D+1 and larger than all absolute H_i therefore works. A nonempty requested trace guarantees positive squared radius, and the empty trace can be realized separately. Rational sites permit rational coefficients, centers and squared radii; strict slack allows rational radii.

This includes all ranges of two independent priority thresholds on a moving time interval: with integer ranks a,b take planar coordinates (4^a,4^b), then H=3−4^{a−s}−4^{b−t} for integer cuts s,t. More generally the planar normals need not lie in one quadrant, and the converse below concerns all directions. For the matching single-scale lower bound, sort the point set of [Pach–Tardos, Theorem 4](https://arxiv.org/pdf/1012.1240#page=4) by first coordinate and place the rank j of its second coordinate at (j,j²). Any interval of j is a strict affine halfplane trace there, using (j−l+1/2)(r+1/2−j)>0. Thus all primal rectangle tests transfer and force Ω(ε⁻¹ loglog(1/ε)) for ε small and N sufficiently large depending on ε. This is **not** their dual-rectangle single logarithm.

## 2. Uniform all-ball converse

Fix T>2 so large that for every independent sublist of d_i and every d_j in its span the sum of absolute expansion coefficients is <T. This finite parameter can be computed with exact linear algebra; no conditioning assumption is hidden. For any affine H, sort the positive magnitudes |H_i| descending. Start with the largest, collect all remaining values ≥that largest divided by T, then repeat on the remainder. At most **three** bands result. Indeed the representative row at each step is independent of all *later* representatives: otherwise an independent subset of later ones spans it with coefficient sum <T, contradicting the drop. Within each band the ratio is ≤T.

For any center c and radius ρ use h=2c, C=||c||²−ρ² and g_i=B^i D_i+C/B^i. Membership is H_i>g_i. Enlarge B also to exceed 4(D+1)T. We cut the index order into a bounded number of consecutive pieces on each of which this test is exactly one halfplane.

* For C≥0, split where B^i crosses √C. On either side g_i is positive and within factors [1,D+1] of max(B^i,C/B^i). The latter changes by a factor B each step in one direction. Thus on each piece |g_i| is monotone with successive magnitudes separated by a factor >T.
* For C<0 put Q=−C. Use the ranges B^{2i}≤Q/(2D) and B^{2i}≥2Q. In the first g_i<0 has magnitude in [Q/(2B^i),Q/B^i]; in the second g_i>0 lies in [B^i/2,DB^i]. Again there is strict monotone separation by >T. The omitted region fits at most one index because its squared-scale ratio is 4D<B². An isolated index is trivial.

In each monotone piece, at most one index per magnitude band has |g_i| in the closed interval between the band's smallest and largest values. Isolate those indices as singletons and also split wherever the monotone sequence jumps across a band without touching it. The remaining runs have fixed sign and fixed position relative to all bands. Any one g_j on a run can replace all its thresholds: no H_i lies strictly between them or at either, even when some H_i=0. The remaining test is the affine halfplane H>g_j restricted to this run. In particular ≤21 pieces suffice (per monotone piece at most three isolated indices and at most four complementary runs, plus one transition singleton overall). This also handles boundary equalities by singletons whenever necessary. The same argument works with any positive radial series whose consecutive ratios exceed 4(D+1)T; only the converse is needed for that extension.

## 3. Moving-window nets

Here is the upper bound for arbitrary planar sites. Perturb to general position preserving every original halfplane trace, possible by the finite strict margins of §1. It suffices to handle windows containing ≥k hits. An ordered balanced binary split tree on indices stops at blocks of size <k, for k≥2. Every heavy query splits at the lowest common ancestor of its first and last interval indices into a suffix of the left child and a prefix of the right. One such part has at least k/2 hits. Thus consider both child orders directed outward from the split. The total length of all these lists is O(NL), L=log₂(4N/k), and there are O(N/k) lists, since every final block has size at least floor(k/2).

Take **one** Bernoulli sample at p=min(1,A ln L/k), A an absolute sufficiently large constant. The cases k=1 and p=1 are immediate. In each list insert the sampled sites in the given order. Before two sampled insertions, use one record with conflicts all original sites before the second sampled insertion (or the entire list if none). Specify the identities of the first up to two sampled insertions, requiring their presence and absence of the other earlier sites, including the remaining list if fewer than two. For probability accounting exclude the first sampled site from conflicts in this initial record: it is never a hit of a missed query once present.

Thereafter track each directed convex hull edge, interior to the left, over its lifetime of snapshots. For a pair of sites alone use both directions. There are at most twice the sample size such histories: inserting an exterior site creates at most two new directed edges. The conflicts of a directed edge are all original sites strictly on its right inserted through its last live snapshot. A possible history requires exactly presence of both endpoints and the killing insertion if any, and absence of conflicts. Indeed birth is the later endpoint's insertion since a previous right-side point would block forever; death is the first sampled right-side insertion. These tests also suffice.

A sample-empty halfplane on a prefix with ≥2 samples has hits contained in the union of at most two current exterior halfplanes: maximize its linear functional over the hull and use a maximizing vertex. Its normal is a nonnegative combination of the two incident outer normals; a strict improvement must improve at least one. With just two sites, every other site is off their line and one of the two directed edges sees it. Hence a missed heavy part gives at least k/4 actual hits in a single conflict set.

Each possible record has probability p^j(1−p)^m with j≤3 supporting sites and m conflicts, bounded by 8 exp(−pm/2) times its probability at p/2. Add in every record with m≥k/4 a net on its conflict list for prefix × halfplane tests of threshold k/4. The finite VC ε-net theorem gives O((m/k) ln(8m/k)) labels: on s points the number of traces is at most (s+1) times the polynomial planar halfplane trace count. For an initial record only unselected labels can be hits of a missed test, as required. The local selected labels are actual hits in the original prefix whenever they hit the restricted test.

For m/k≥1/4 and A≥32, the product of this local price and exp(−pm/2) is O(L^{−2}), by absorbing the polynomial and logarithm into half the exponent. Expected record count at p/2 over all lists is O(N/k+pNL). Thus total expected local cost is O(pN), as is the initial sample. This proves (1) for moving windows. Applying it at ceil(k/21) to the converse of §2 proves (1) for the entire ball family, with no dyadic averaging.

Run python3 -B check.py for finite rational incidence, converse, and directed hull lifetime checks.
