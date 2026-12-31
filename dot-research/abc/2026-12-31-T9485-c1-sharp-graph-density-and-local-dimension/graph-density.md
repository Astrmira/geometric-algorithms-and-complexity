# Sharp leading coefficient from true Delaunay-density budgets

This strengthens the previous actual Bernoulli-Delaunay-to-net estimate (packet 50) at the leading logarithmic coefficient. It uses the real sphere-parameter arrangement and exact-k traces, followed by a relative subsample when the original threshold is large. It also gives a sharp fixed-law and simultaneous iid-prefix inverse in terms of the growth exponent of genuine expected Delaunay edges. It is not a converse that dense Delaunay graphs imply expensive nets.

## 1. Finite theorem

Let P be a finite distinct GP stock of N sites in ordinary Euclidean R³ (no four coplanar/no five cospherical). For \(1\le k\le N,\ R=N/k\), let
\[
 D_k(P)=\mathbb E e(S)
\]
be the expected **genuine Euclidean Delaunay edge count** of the independent Bernoulli \(1/k\) subset S of this realized stock. Count genuine all pairs for subsets of size at most three. Put \(D_p(P)\) for the same expectation at general Bernoulli p if helpful.

For every fixed \(0<\eta<1/10\) there is a constant \(C_\eta\) such that for all such P and all \(R\ge2\),
\[
 \tau_k(P)\le
 (1+C_0\eta)R
 \left[
   \ln(2+D_k(P)/R)+C_\eta\ln\ln(4+R)+C_\eta
 \right].
 \tag{1}
\]
C₀ is absolute, independent of η. In particular for every sequence with R→∞ there is the exact leading inequality
\[
 \limsup\frac{\tau_k(P)}{R\ln R}
 \le
 \limsup\frac{\ln(2+D_k(P)/R)}{\ln R}.
 \tag{2}
\]
One also takes the prior universal leading upper one for ordinary spatial balls when appropriate. The earlier density estimate 50 had a dimension-dependent multiplicative constant at this place; (1) removes that constant from the leading log coefficient. No general lower converse is asserted (e.g. moment-curve stocks have very dense Delaunay graphs but small ball nets).

## 2. Counting actual exact-k traces by true sampled tetrahedra

Assume N≥4 and k≥2 (k=1 gives the immediate \(\tau\le R\)). For a finite open-ball trace choose a ball with every included site strictly inside and every excluded site strictly outside: shrink a witnessing radius slightly to remove excluded equalities while preserving the finite inside margins. For every ball with at least k sites, a sufficiently small generic change of center and radius after this strictification preserves its original trace, makes all distances distinct, and then a further radius shrink produces a realized exactly k subtrace. Thus hitting all exact-k traces suffices.

Write a true sphere power as
\[
 f_{c,t}(x)=|x|^2-2c\cdot x+t,\qquad
 t=|c|^2-r^2 .
\]
The affine arrangement in parameter space \((c,t)\in\mathbb R^4\) consists of the N hyperplanes \(f_{c,t}(x_i)=0\). Each strict trace with k hits corresponds to one nonempty full-dimensional open sign cell, described by strict linear inequalities. Its closure is precisely the weak version of those inequalities, since a convex combination with any strict feasible point approximates every weak feasible point. This polyhedron is pointed: any line in its recession cone would have direction annihilated by all N affine coefficient rows \((-2x_i,1)\), whose span is all of \(\mathbb R^4\) because GP gives affine independence of four sites. Thus its closure has a vertex by the elementary theorem for nonempty pointed polyhedra. Equivalently a full-dimensional affine arrangement with spanning normals has no such nonempty sign cell without a vertex.

At a vertex at least four independent site rows are active. In GP these are exactly four sites: their actual sphere has positive squared radius (four distinct points lie at that common distance), and no fifth site is cospherical. Its center and radius are the unique actual circumsphere of the four sites. At most k original sites lie strictly inside it, because the cell's excluded signs are weakly nonnegative at the vertex. Thus each exact-k trace cell is incident to a true sphere-through-four arrangement vertex with at most k strict conflicts. At most 16 strict cells can be incident to one such vertex, since the four zero signs may each be chosen and every other nonzero sign is fixed. This argument includes unbounded sign cells and arbitrarily large actual radii; no artificial far-boundary truncation is needed.

Let V be the number of these four-site spheres with at most k strictly interior original labels. Under independent Bernoulli p=1/k, each such actual tetrahedron appears in the genuine sampled Delaunay triangulation whenever all four boundary sites are sampled and all strict conflicts are absent. By GP no additional boundary site exists; this event suffices even when only those four sites are sampled. Its probability is at least
\[
 p^4(1-p)^k\ge (4k^4)^{-1}\qquad(k\ge2).
\]
For any GP 3D Delaunay triangulation its tetrahedron count is at most its edge count: combining Euler on the convex-hull triangulated ball with the interior/boundary triangular-face incidence gives \(T=E-V_{sites}+1-F_{boundary}/2\le E\). Smaller samples have no tetrahedra. Therefore \(V\le4 k^4 D_k(P)\). The number of distinct exact-k ball traces is at most
\[
 M\le16V\le64k^4D_k(P).
 \tag{3}
\]
This is a count of actual sign cells adjacent to actual sphere vertices, not a count of arbitrary lifted subsets unrelated to balls.

Sample m labels independently uniformly from P (repetitions allowed then take their union). Each fixed exact-k trace is missed with probability \((1-k/N)^m\le e^{-m/R}\). Add one actual original point of every missed trace. The expected net size is at most \(m+M e^{-m/R}\). Choose \(m=\lceil R\ln(\max(1,M/R))\rceil\), with m=0 if M≤R. This gives the sharp logarithmic estimate
\[
 \tau_k(P)\le R[1+\ln(2+64 k^4D_k(P)/R)]+1 .
 \tag{4}
\]
It already proves (2) when \(\ln k=o(\ln R)\), in particular at the critical \(k=\Theta(\ln N)\) thresholds. The factor k^4 is harmless there. We next remove its leading cost for arbitrary larger k.

## 3. Relative substock and comparison of the two actual Delaunay expectations

Fix a small η>0. If \(k<C_\eta\ln(2R)\), (4) implies (1) with its required \(O_\eta(\ln\ln(4R))\) additive term. Otherwise take a first independent Bernoulli subset S of P at rate
\[
 p_1=m/N,\quad m=C_\eta R\ln(2R)\le N,\qquad
 k_0=\lfloor(1-\eta)m/R\rfloor .
\]
Take C_\eta sufficiently large. With probability at least 3/4 this first sample has size \((1\pm\eta/4)m\) and every original k-heavy trace contains at least k_0 of its labels. The claim uses the usual constant-relative VC sampling lower bound of order \(R\ln R\), valid without dependence on N. For completeness, conditional on a size \(m'\) in the indicated range the subset is uniform without replacement. Draw an independent uniform \(m'\)-subset as a ghost. If the first has a deficient trace of original mass ≥1/R (count below \((1-\eta/2)m'/R\), say), the ghost has at least \((1-\eta/4)m'/R\) in that trace with probability at least 1/2 by the hypergeometric Chernoff bound. Given the union and intersection of the two subsets, their symmetric difference is split uniformly into two equally sized parts. Common marked labels cancel in the discrepancy. The displayed count imbalance forces a fixed η-fraction imbalance among the marked labels in the symmetric difference, and at least \(c_\eta m'/R\) such marks. Hypergeometric tails give \(e^{-c'_\eta m'/R}\) for each pooled trace. The number of pooled membership patterns is at most a fixed polynomial in 2m' by the ordinary ball VC dimension. Thus for \(m'\asymp C_\eta R\ln R\) the double-sampling union bound is as small as desired with large enough C_\eta, including bounded R by again enlarging the constant. This argument is valid even if the two uniform subsets overlap; conditional on their union and intersection, every admissible split is equiprobable. Finally binomial sample-size concentration gives the stated first-subset event. Its lower count indeed exceeds k_0 by the slack from the size and relative fraction bounds. On this event \(\tau_k(P)\le\tau_{k_0}(S)\), since a selected net for the substock hits every original heavy range.

For any \(0<p\le p'\le1\), thin an independent p'-subset to rate p by retaining its labels independently with probability \(p/p'\). Every **actual** Delaunay edge in the larger subset whose endpoints survive is still an edge after deletion: its genuine empty witnessing sphere remains empty. Thus
\[
 D_p(P)\ge(p/p')^2D_{p'}(P).
 \tag{5}
\]
No monotonicity of the total edge count is asserted; only preservation of surviving endpoints of an already witnessed edge is used.

Now conditional on the first subset S, sample its labels again at rate \(1/k_0\). Averaging over S gives exactly a fresh independent Bernoulli subset of P with rate \(p'=p_1/k_0\). Because \(k_0\le m/R\) and \(m/R=C_\eta\ln(2R)\) is large, one has
\[
 1/k\le p'\le C_\eta'/k\le1
\]
(the last actual rate is automatically ≤1). From (5),
\[
 \mathbb E_S D_{k_0}(S)=D_{p'}(P)\le(C_\eta')^2 D_k(P).
\]
Markov's inequality makes \(D_{k_0}(S)\le C'_\eta D_k(P)\) with probability at least 3/4, after changing the constant. There is consequently an actual S simultaneously satisfying this, the relative heavy-trace retention and the size condition. Set \(R_0=|S|/k_0\), which is \((1+O(\eta))R\) by the indicated floors and the chosen constants. Apply (4) to that actual GP substock. Since \(k_0=O_\eta(\ln(2R))\), take its logarithm, compare \(R_0\) to R, and absorb constant/log-log terms to give precisely (1). This is a valid net on original labels and all graph bounds concerned actual Bernoulli subsets. Sending η down through fixed values after taking limsup proves (2) for every threshold sequence.

## 4. Fixed-law measure and simultaneous iid exponent bound

Let μ be a fixed compact law whose every finite iid stock is almost surely distinct and GP (e.g. the power-linear laws of 86–87). Write \(e_m=\mathbb E e(P_m)\) and define
\[
 \alpha=\limsup_{m\to\infty}\frac{\ln e_m}{\ln m}\in[1,2],
\]
since genuine Delaunay graphs of distinct GP sets are connected and have at most quadratically many edges. Then
\[
 h(\mu),\ h_{\rm iid}(\mu)\le\alpha-1,
 \tag{6}
\]
with the iid interpretation on a common probability-one event over all prefixes and integer thresholds of divergent R. Here h,h_iid are the leading spatial ball coefficients of 88–89. In particular a fixed law whose leading measure or positive-probability iid coefficient is h>0 must have expected genuine iid Delaunay growth excess exponent at least h. This sharpens the older constant-factor inverse, but still gives only one direction: an actual graph may be dense for quite different reasons without a hard net family.

For any fixed α'>α take \(e_m\le C_{\alpha'}m^{\alpha'}\), with the trivial bound to choose α' arbitrarily slightly above α. Draw a block of \(n(q)=\lceil C_\eta q\ln(2q)\rceil\) iid sites for real q≥2 and threshold \(k_0=\lfloor(1-2\eta)n(q)/q\rfloor\). With probability ≥3/4 all μ-balls of mass at least \((1-\eta)/q\) have ≥k_0 observed labels by the ordinary relative VC bound (same independent-ghost proof, now simpler with iid labels). Also the unconditional \(D_{k_0}\) expectation in that block is \(\mathbb E e_M\), with \(M\) binomial of mean \(n(q)/k_0\asymp_\eta q\). Elementary binomial moments give \(\mathbb E e_M\le C'_{\eta,\alpha'}q^{\alpha'}\) (group the binomial upper tails into doubling intervals, or use its bounded fixed moments). For n(q) large, \(k_0=O_\eta(\ln q)\). Markov and the relative event imply with probability ≥1/2 that both hold with \(D_{k_0}\le C''_{\eta,\alpha'}q^{\alpha'}\). By (4), the actual block then supplies a net for every mass ≥(1−η)/q ball of size at most
\[
 \frac{q}{1-2\eta}(1+o(1))
       [(\alpha'-1)\ln q+O_{\eta,\alpha'}(\ln\ln(4q)+1)] .
 \tag{7}
\]
This proves the measure assertion directly (or use relative threshold η→0 in q).

For iid at fast ratios, use the true prefix-history edge-birth coupling of 64. At dyadic prefix block length L=2^h, use one Bernoulli mask of rate 1/k₀ across all first 2L labels. No old-old edge can newly appear under insertion, so the distinct born edges are exactly the insertion-time edges of each new vertex. Exchangeability gives expected number of births at m sampled sites equal to \(2e_m/m\). Consequently the expected entire sampled history count for mean \(q=2L/k_0\) is \(O_{\alpha'}(q^{\alpha'})\) by summing the power bound and binomial moments. Its conditional expectation given the full original chronological data dominates \(D_{k_0}(P_N)\) simultaneously for every N∈[L,2L], k₀≤N, as shown in 64.

Choose a threshold mesh of ratio at most \(1+\eta\) up to harmless integer rounding, explicitly including every threshold below a fixed constant \(O(1/\eta)\). For instance sorted distinct rounded powers of \(1+\eta/4\), with these small exact thresholds added, have each k's largest predecessor k₀≤k satisfying k/k₀≤1+η. There are \(O_\eta(h+1)\) mesh indices up to 2L. Markov with factor \(h^4\), a union bound over this mesh for the entire prefix block, and Borel–Cantelli give almost surely eventually
\[
 D_{k_0}(P_N)\le C_{\eta,\alpha'}h^4(2L/k_0)^{\alpha'}
\]
simultaneously over all these prefixes and admissible mesh thresholds. For any k choose its predecessor k₀, so \(\tau_k\le \tau_{k_0}\) and \(R\le R_0=N/k_0\le(1+\eta)R\). On fast ratios \(R\ge N^\epsilon\), any fixed ε>0, the log of the factor \(h^4\) is \(o(\ln R)\). Apply (1) to P_N at k₀, giving leading coefficient at most \((1+C\eta)(\alpha'-1)\) on this subset of prefixes and thresholds. The mesh ratio tends to one, rather than losing a dyadic factor two in the leading coefficient.

For slowly divergent R, fix \(0<\epsilon<1/2\), and prepare the geometric mass-ratio grid \(q=2(1+\eta)^j\), j≥0. At each q partition the first \(B(q)n(q)\) actual observations into \(B(q)=\lceil C\ln q\rceil\) disjoint blocks of length n(q) above. Success of both sampling and graph properties leading to (7) has probability at least 1/2 independently for each such block. The chance no block succeeds is at most \(2^{-B(q)}\), summable over geometric q. No independence between different q is required for Borel–Cantelli. Thus almost surely for all sufficiently large q one actual block inside the first \(O_\eta(q(\ln q)^2)\) observations supplies the net (7). At any original prefix N and any slow ratio \(R<N^\epsilon\), choose q with \(R\le q\le(1+\eta)R\). That block lies within the prefix for large N. Moreover the almost-sure uniform ordinary-ball absolute empirical error of the full prefix is \(O(\sqrt{\ln N/N})=o(1/R)\) in this regime (ordinary VC bound with summable tails). Every actual k-heavy ball then has μ-mass at least \((1-\eta)/R\ge(1-\eta)/q\). The chosen block net is an actual-label subset of the original prefix and hits all its heavy balls. Its normalized cost is at most \((1+\eta)/(1-2\eta)(\alpha'-1)+o(1)\) by (7), uniformly for unbounded R. This applies even when R diverges arbitrarily slowly. Combining the fast and slow ratio proofs and taking η down and α' down to α along countably many choices proves (6) on one probability-one event.

## 5. Leading spread consequence in dimension three

For finite GP stocks let \(\Delta=\operatorname{diam}(P)/\min_{p\ne p'}|p-p'|\). Use the classical **prior** theorem of Jeff Erickson, Dense point sets have sparse Delaunay triangulations (or "...but not too nasty"), Discrete & Computational Geometry 33 (2005), arXiv:cs/0110030, Theorem 3.1 in the author PDF https://jeffe.cs.illinois.edu/pubs/pdf/screw.pdf : true 3D Delaunay triangulation complexity is \(O(\Delta^3)\). Every actual Bernoulli subset of P with at least two sites has spread at most Δ; hence \(D_k(P)\le C\Delta^3\). For arbitrary distinct finite stocks not in GP, choose strictly realizing witnesses for their finitely many relevant traces, perturb the points to GP preserving those signs and changing the spread by at most a factor 1+o(1), then project the selected perturbed labels back. This transfers the consequent upper to the original stock. The graph parameter D_k itself in (1) is kept for actual GP stocks; no unjustified comparison of triangulations across a degenerate perturbation is used.

For instance, at critical \(k=\Theta(\ln N)\), if \(\Delta\le N^{A+o(1)}\), then \(\ln R\sim\ln N\) and (2) gives
\[
 \limsup \frac{\tau_k(P)}{R\ln R}
 \le \min\{1,(3A-1)_+\}.
 \tag{8}
\]
More generally the bound (2) gives the leading coefficient at most \(\limsup\ln(2+C\Delta^3/R)/\ln R\). Main note 68, dated Dec 12, already proves the **order** normalized-spread bound \(O(R[1+\ln S])\) with \(S=\Delta/N^{1/3}\), and its known three-dimensional lower gap. Eq. (8) is a sharp-leading-coefficient refinement via true Delaunay counting, not a new order theorem or a resolution of that lower gap. The universal sharp cap one is the prior main 09-switch ball theorem. The additive log-log term can be larger than the older bound when S is bounded, so the two estimates should be used together rather than claim a pointwise improvement in all regimes.


## 6. Independent exact physical and sampling controls

The attached check.js generates four small actual integer GP stocks of sizes 6,7,8,9. It computes the true sphere vertex for every four-site subset by exact rational linear equations and considers every one of its 16 prescribed strict local sign quadrants. An invertible four-site power perturbation is solved exactly, and its rational size is bounded explicitly by all unrelated site signs so that no other sign changes. The checks verify that each resulting trace is an actual strictly signed ball whenever it is nonempty, and that its exact mask equals the corresponding incident vertex trace. As an independent supplement 512 directly chosen ordinary rational-center sphere traces per stock are checked against the obtained finite sign-cell bank.

Every actual subset's Delaunay tetrahedra and edges are then counted by the strict empty-sphere witnesses (all pairs for at most three labels). Exact Bernoulli weights over all 960 subsets verify the equality of the expected true tetrahedron count with the sum of the individual four-boundary-plus-no-interior occurrence probabilities, its bound by expected edges, and the exact-k trace count bound. There are 14,891 integer/rational assertions overall. These are physical arrangement and finite sampling controls; the relative VC subsampling argument, sharp coefficient limits and simultaneous iid-prefix proof remain mathematical proofs rather than finite experimental claims.
