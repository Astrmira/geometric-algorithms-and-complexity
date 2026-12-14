# C1: local avalanche and diffuse ages for ordered planar disks

This strengthens the history obstruction in the lacunary-sheet reduction by controlling *the hits themselves*, not all incremental Voronoi conflicts. It works on arbitrary labelled planar points (including duplicates), with any fixed order 1,…,N. A query is an open disk D restricted to labels i≤u. Use k as the target number of hits, r=N/k, and take r→∞. All bounds in this note are deterministic existence results.

## 1. A single small net leaves only accelerating traces

Fix any ξ>0 and any prescribed family G of subsets of labels with total cardinality at most N(1+ln r)^A for fixed A. Include the full list. There exists one selection S of ≤ξ r ln r labels such that the following holds simultaneously. Suppose a disk D has at most k hits through u and **none of its hits through u is selected**. For any group G in the family and integers 1≤a≤b≤N let

    m = # hits of D in G with u−b < i ≤ u,
    f = # hits of D in G with u < i ≤ u+a.

Out-of-bounds positions contribute zero. Then for C depending only on A,ξ,

    (m/k) ln r ≤ C [ ln(2+ln r) + ln(b/a) + 2 ln(1+f/k) ].               (1)

All choices, including the cut u, use the **same** selection. In particular the selection need not hit every k-trace. But if the minimum cost of hitting all k-traces is ≥c r ln r and ξ<c, the residual family still needs at least (c−ξ)r ln r labels. One may truncate each such trace at its k-th hit without weakening this lower bound. Taking G equal to the full list and b=N in (1) already implies an immediate polynomial jump in the future population. More generally:

* **Local avalanche.** For fixed α>0, if m≥αk, there are at least k r^{δα} further hits in that same G within the next floor(b/r^{δα}) labels, for sufficiently large r and δ=1/(8C), increasing C to ≥1 if needed. Indeed first take a=1, f≤1 to get b≥r^{α/(2C)}. The stated a is now positive and ln(b/a)≤δα ln r+ln 2. Supposing f<k r^{δα} contradicts (1).
* **Diffuse ages.** For any missed first-k trace ending at t, use ages t−i+1. The fraction of hits of ages in (h,H], 1≤h<H≤N, is at most

      O_{A,ξ}((ln(2+ln r)+ln(H/h))/ln r).

  Apply (1) at u=t−h with b=H, a=h, f≤k, treating t≤h as empty. Ages ≤k have fraction O(ln(2+ln r)/ln r) by using u=t, b=a=k, f≤k. Thus any subsequential weak limit of the empirical log-age laws max(0,ln(age/k))/ln r on [0,1] has bounded density. Indeed every open interval has limiting mass at most a constant times its length by the interval estimates, also at the endpoints using the short-age estimate. A single burst or finitely many narrow logarithmic bands cannot carry positive fractions.
* **Spatial localization.** One may take all dyadic rank rectangles in the two planar coordinates, stopping each balanced rank tree when a node has ≤k labels. Ties may use fixed label order. The sum of group sizes is O(N(1+ln r)^2). Thus each such rectangle with a positive past fraction must pay for its own future population. Even disjoint spatial groups may be imposed together, not just a posteriori one at a time.

These properties constrain the still-hard family, not every attainable disk. Via D_k≤T_k≤1+D_{k−4} of the lacunary-height theorem, full logarithms for those sheets require this disk phenomenon at shifted thresholds. They do not constitute a bound for all 3D samples.

## 2. A static small-difference packing

In a fixed list of M labels let disk traces have size ≤K≤M and pairwise symmetric difference ≥s, 0<s≤K. Their number P is at most

    C₀ (M/s)(K/s)^2 [1+ln(2+M/s)]³.                                  (2)

For P≥2 sample with replacement ceil(C₁(M/s) ln(2P)) labels. With positive probability all traces remain distinct (pair collision ≤exp(−C₁ ln(2P))) and their sample counts are ≤C₂(K/s)ln(2P) by the binomial upper tail. Lift disks to three-dimensional halfspaces. The shallow counting bound in note 44, equation (3) with dimension three, gives O(sample size × (1+maximum count)²) distinct traces. This yields P≤C₃(M/s)(K/s)^2 ln³(2P). Since K≤M, first absorb ln³(2P)≤C₄√P to get P≤C₅(M/s)^6, then substitute back. The cases P≤1 are immediate.

## 3. Repair by the earliest part of each representative

Take dyadic time scales a',b' based at k, i.e. k·2^i through the first value ≥N, 0≤i, a'≤b'. For a,b round a down to the largest scale ≤a for a≥k (use k for a<k), round b up. Then b'/a'≤4b/a. We use this latter convention throughout. For each group G and each right endpoint v a positive multiple of a' up through the first such multiple ≥N, form the list

    I = G ∩ {v−a'−b' < i ≤ v}.

Choosing v first ≥u (u≥1) covers the counted past interval, with at most f+k hits after u. The total list length over all G,v at these scales is at most C N (1+ln r)^A b'/a' by counting appearances of each index.

Let α be a negative-or-zero power of two down to the first such value ≤1/ln r, and B a nonnegative power of two up to the first ≥r. We seek to hit any trace as above with m≥αk, f≤Bk. On I the disk has ≤K=min(|I|,(2+B)k) hits because the whole prefix has ≤k. For every list with |I|≥αk form a maximal packing of these **static** disk traces (allow all sizes ≤K) at difference s=αk/8. Formula (2) bounds the total representatives, for these four parameters, by

    C₆ r (1+ln r)^{A+6} (b'/a') (2+B)^2,

using 1/α≤2 ln r. A disk of interest agrees with some representative up to <s differences on I. That representative has ≥7αk/8 hits through u. Hence its first ceil(αk/2) labels belong to the prefix, and at least three quarters of that initial list belong to the original disk. This use of the **earliest** labels prevents repair sites from arriving too late. Ignore representatives shorter than the initial list.

Take floor(ξ r ln r/2) independent uniform draws globally. In a fixed initial list the mean count is ≥c₁ ξ α ln r. Conditional on the count the draws there are uniform. A fixed constant number of such draws forms a net for disks at relative threshold 3/4 with probability ≥1/2 by the VC net theorem. Independent blocks and the binomial lower tail therefore give failure probability ≤C₇ exp(−c₂ ξ α ln r), for absolute constants. On failure add a deterministic constant-size local net. Apply this only to parameter tuples with

    c₂ ξ α ln r ≥ (A+14) ln(2+ln r) + ln(b'/a') + 2 ln(2+B).

Summing the expected repair costs over O((1+ln r)^4) tuples gives o(r), so one selection fits the budget. On an unhit disk prefix, m/k<1/ln r already satisfies (1); otherwise choose α≤m/k<2α and B the smallest permitted upper dyadic bound for max(1,f/k). This tuple must fail the displayed inequality. Substitution, with b'/a'≤4b/a, proves (1).
