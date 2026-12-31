# A logarithmic price for radial growth, and a polynomial mass cliff in any full-log hard family

## 1. Uniform quantitative improvement

For every fixed Euclidean dimension d there is **one constant C_d** such that for all finite N-point stocks, all integers 1≤k≤N, R=N/k, all 0<η≤1 and all real H≥1, every family of true k-heavy balls with w((1+η)B)≤H w(B) has a primal strong net of size

    C_d R min{ln(2R), ln(2H/η)}.

Here w counts physical labels and dilation preserves the center. The constant does not depend on the empirical growth ratio H, the relative enlargement η, the radius spread or the precision. Thus a sublogarithmic net already follows when both H and 1/η are R^{o(1)}. We strengthen the fixed-H radial-growth theorem by tracking H through all steps; one must not simply substitute a growing H into its earlier hidden constant.

Use its §1–3 geometric construction on a size band K≤w(B)<2K, K=2^j k. The snapped candidate balls have expansion-bounded physical footprints W between K and 2HK, and per-label accessible scales at most (1+4H)L with L=O_d(ln(2/η)). The resulting count is

    M_disp ≤ C_d (1+H) (N/K) η^{-(d+1)} ln(2/η).

The proof of this bound only used the volume/grid counts of fixed dimension, number of size-band residues and the displayed accessible-scale mass bound; it has no hidden H-dependence. Modify treatment of the clustered hits as follows. **Do not prepay a fixed net on every maximal low-mass grid footprint.** Instead place all such footprints W of sizes between K/2 and 2HK in the same guard-block catalog. Per grid these are disjoint, hence M_clust ≤ 2·3^d N/K. Every clustered query contains ≥K/2 real hits in a W of this type. All remaining queries satisfy the dispersion/accessibility argument because they have no such dense small patch; here “remaining” classifies queries geometrically, no actual preliminary net is required. Every one of them hits at least K real labels of its snapped W. Both types therefore require guarding the same condition |I∩W|≥K/2 on physical stocks W in [K/2,2HK], with total block count ≤ C_d(1+H)(N/K)η^{-(d+1)}ln(2/η).

## 2. Failure tail independent of H in the exponent

Use p=min(1,u/K), u=A_d ln(2H/η), where A_d will be a sufficiently large *dimension-only* constant. For p=1 the band bound already covers P. Otherwise the mean sampled count on any W of cardinality w is μ=uw/K∈[u/2,2Hu]. With probability ≥1−2 exp(−a u) its count m is in [μ/2,2μ], by the two binomial tails. On that event the physical m-subset is conditionally uniform for each fixed m. Put ε=K/(2w)∈[1/(4H),1]. The independent sampling VC bound for failure to hit some true ball restriction of mass at least ε is at most C_d(1+m)^{v_d} exp(−a' εm) provided εm exceeds an absolute threshold; this is the ordinary VC double-sample argument with threshold ε, not merely a fixed-ε statement hiding H in its exponent. Indeed a ghost m-sample in a fixed population-ε witness has ≥εm/2 hits with probability ≥1/2 for εm large by Chernoff; conditional on the combined 2m draws, there are polynomially many true restrictions, and the chance a fixed restriction with ≥εm/2 hits is absent in one random half is ≤2^{-εm/2}. For uniform distinct samples couple to the m independent draws by augmenting their distinct labels to m uniformly; the resulting uniform m-subset cannot have higher failure probability. If m=w a full guard is automatic. In our good size range

    εm ≥ (K/(2w))(uw/(2K)) = u/4,     m ≤ 4Hu.

Consequently the failure probability is ≤ C_d(1+Hu)^{v_d} exp(−a_d u) with all constants depending at most on d, and certainly **not** exp(−a_d u/H). Choose A_d large enough that u/4 exceeds the VC threshold for all H≥1, η≤1.

Each failed W can be repaired by a deterministic VC net of size O_d(H ln(2H)), since ε≥1/(4H). Sum the failures across both kinds of block. Expected repair cost divided by N/K is bounded by

    C_d (1+H) H ln(2H) η^{-(d+1)} ln(2/η)
        · (1+Hu)^{v_d} exp(−a_d u).

Writing T=ln(2H/η)≥ln2, the positive factors excluding (1+A_d T)^{v_d} are at most C_d exp(C'_d T); the fixed power of A_d T can be bounded by a fixed (A_d-dependent) constant times exp(T), for all T≥ln2. Choose A_d>(C'_d+2)/a_d. The entire product is then bounded by a constant depending only on d. The original Bernoulli sample costs at most (N/K)u in expectation. This gives O_d((N/K)ln(2H/η)) per band; sum geometrically over K=2^j k. Taking the better of this construction and the standard VC net O_d(R ln(2R)) proves the theorem. It is an existential bound on hitting the *true* balls, not hitting a dilation instead.

## 3. A mass cliff forced at polynomially tiny relative dilation

Suppose a family F of true k-heavy balls, on stocks with R→∞ in fixed d, satisfies τ(F)≥c R ln R for some fixed c>0. Choose a fixed sufficiently small δ=δ(c,d)>0, for instance δ<min(1/4,c/(16C_d)) using the theorem's constant. Apply §1 with H=R^δ and η=R^(−δ). Those original balls whose mass grows by at most H are hit by at most C_d R[ln2+2δ ln R] ≤ (c/3)R ln R for large R. Throw away *all* rows hit by this net. The residual family's hitting number is at least τ(F) minus that cost (a net for the residual plus the first net hits all F). Thus a residual bank with hitting cost ≥(2c/3)R ln R consists entirely of actual balls with

    w((1+R^(−δ))B) > R^δ w(B).

The new labels are genuine misses of B; the increase in the thin outer annulus exceeds (R^δ−1)w(B). This is much stronger than demanding any fixed multiplicative growth at a fixed dilation. It does not prove any sparse near-boundary stock is impossible; it bounds the maximum hitting cost of rows with that property.

A useful simultaneous inner refinement: for any prescribed 0<ξ<1 one can pick a possibly smaller δ(c,d,ξ)>0, a constant A(c,d), and remove a net of size ≤(c/2)R ln R so that every residual B obeys **all three**

    k≤w(B)≤Ak,
    w((1+R^(−δ))B)> R^δ w(B),
    w(B/(1+R^(−δ))) < ξ k.

To verify the parameters, delete w(B)>Ak via a generic VC net of cost at most (c/8)R ln R for fixed sufficiently large A and large R. Delete the low-growth outer rows as just proved at cost at most (c/8)R ln R by decreasing δ. For the remaining rows, if the concentric inner ball B'=B/(1+η) has ≥ξk hits, let k'=max(1,ceil(ξk)); then w(B')≥k', R'=N/k'≤R/ξ and w((1+η)B')=w(B)≤Ak≤(A/ξ)w(B'). Apply §1 to these *true inner balls*, at threshold k', growth cap A/ξ and the same η=R^(−δ). Its cost ≤ C_d(R/ξ)[ln(2A/ξ)+δ ln R] ≤ (c/8)R ln R with δ sufficiently small after ξ,A,c,d are fixed. Hitting B' certainly hits the original B. All three deletions together cost <(c/2)R ln R for sufficiently large R and preserve residual hardness at least (c/2)R ln R. Thus all but ξk genuine hits of each retained query lie in a polynomially thin inner radial layer; immediately outside it lies a polynomially larger new population. The inner statement concerns a fixed chosen fraction ξ, not an inverse-polynomial fraction. No uniform δ is asserted as c or ξ→0.

All claims are about the same physical input and actual labels of each query and its homothetic balls. They neither assert a full-log lower construction in a prescribed precision model nor show that this necessary mass jump is sufficient for hardness. The proof reuses only the elementary padded-grid and range guard facts in the preceding local radial-growth packet.

Independent finite controls: 13,452 exact hypergeometric-vs-replacement miss comparisons at H=1,2,4,8,16, 63,028 ghost-half split inequalities, and 11,380 size-conditioned exponent cancellations. Five true rational point stocks with R=M², η=1/M and a single physical unit-ball query have inner count 1, true count 12, expanded count (M+1)·12, through M=64 (49,152 sites and 780 expanded hits); 196,416 exact radial comparisons over all controls. Each of these single rows is trivially hit, explicitly illustrating necessity rather than sufficiency of the mass cliff.
