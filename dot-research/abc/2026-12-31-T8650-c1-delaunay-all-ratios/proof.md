# C1: Near-linear iid Delaunay growth controls *all* large-ratio prefix thresholds, and gives a generic smooth nonanalytic surface class

This supplements the earlier expected-density and prefix-birth theorems, whose near-linear exponent conclusion covered polynomial \(R=N/k\) windows. A separate block-selection argument covers *arbitrarily slow* unbounded \(R\). It also connects a classical generic smooth surface Delaunay bound to actual strong ball nets without relying on unverified dependence on the sampling multiplicity or a flawed conference proof.

## 1. General slow-window transfer from iid expectations

Let \(\mu\) be any fixed law and \(P_N\) its actual iid label prefixes for a fixed finite-VC range family (we need ordinary balls). Suppose that for every \(N,k\), \(R=N/k\),
\[
 {\bf E}\tau_k(P_N)\le C R g(R)
\]
with \(g(R)=1+\ln\ln(4+R)\), or more generally suppose
\[
 \lim_{L\to\infty}\sup_{N,k:\ N/k\ge L}
 \frac{{\bf E}\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0. \tag{1}
\]
The following block argument gives, respectively, a measure-support net size \(O(Rg(R))\) or \(o(R\ln R)\), and almost surely the same order for all sufficiently large-prefix thresholds satisfying \(R\le N^{1/5}\) (for the little-o case the assertion is the uniform limit along \(R\to\infty\)). It requires no stochastic independence of net sizes at different prefixes.

For every dyadic ratio \(q=2^j\), take a block size \(n_q\asymp q^3\), large enough that the integer \(s_q=\lfloor n_q/(8q)\rfloor\ge1\) and its ratio \(n_q/s_q\asymp q\). For large \(q\) one may take \(n_q=q^3\) exactly; enlarge the fixed multiplier as needed for smaller \(q\). Standard absolute-deviation VC uniform convergence gives probability at least \(3/4\) that every range of \(\mu\)-mass at least \(1/(4q)\) has frequency at least \(1/(8q)\) in this iid block: the failure bound is \({\rm poly}(n_q)\exp(-c n_q/q^2)\le{\rm poly}(q)e^{-c' q}\). By Markov, with probability at least \(3/4\) its absolute-threshold-\(s_q\) strong net costs at most four times its expectation (or an appropriate positive ceiling). Hence with probability at least \(1/2\) the block contains a finite set of actual labels hitting **every range of true mass at least \(1/(4q)\)**, of size
\[
 A_q=O(q g(q))\quad\text{in the first case},\qquad
 A_q=o(q\ln(2+q))\quad\text{under (1)}. \tag{2}
\]
This is an existence argument with ordinary actual-label strong nets, not a change into weak nets. A block's labels lie in the full support almost surely, so already yields the asserted deterministic measure-net upper bound by taking any successful sample. For a general \(R\), choose \(q\le R<2q\); a measure \(R\)-heavy range has mass \(\ge1/R\ge1/(2q)>1/(4q)\).

For each dyadic \(q\) look at the first \(L_j=4j+4\) disjoint blocks of size \(n_q\) from the same iid infinite sequence, independently distributed for that fixed \(q\). The probability that none succeeds is \(\le 2^{-L_j}\), summable in \(j\). Thus almost surely for all sufficiently large dyadic \(q\), a successful \(q\)-block lies within the first \(L_j n_q=O(q^3\ln q)\le q^4\) labels. No independence across different dyadic \(q\) is needed. For each of the finitely many smaller dyadic \(q\) that may fail this initial bound, repeated independent blocks eventually give a success almost surely; take countable intersection if desired. The deterministic size bound (2) still applies to these successful blocks.

Also by absolute-deviation VC uniform convergence on the original entire prefix, almost surely for every sufficiently large \(N\),
\[
 \sup_F |\widehat\mu_N(F)-\mu(F)|\le 1/(4N^{1/5}).
\]
Indeed the failure probability is at most \({\rm poly}(N)\exp(-c N^{3/5})\), summable. For any \(R=N/k\le N^{1/5}\) choose \(q\le R<2q\). A sample-heavy range has empirical mass at least \(1/R>1/(2q)\) and hence true mass at least \(1/(4q)\). For sufficiently large \(q\), \(N\ge q^5\ge L_j n_q\) ensures our chosen successful block lies already inside this very prefix, so its net (2) works for the original stock. For bounded \(q\) the finitely many eventual-success blocks also lie inside all sufficiently large prefixes. This proves the slow-window assertion. The net can differ across thresholds; no common purchase-order guarantee is intended.

This step is useful precisely for slowly growing \(R\) where a term \(\ln\ln N\) in a previous bound cannot itself be divided by \(\ln R\) to get the desired limit.

## 2. Combine with iid true Delaunay graph density and birth-pressure

Return to ordinary Euclidean 3D balls, and assume the fixed law is atomless and in Euclidean general position almost surely (each finite iid stock, with probability one, has no four coplanar or five cospherical sites). Write \(D_m={\bf E}e(DT_m)\) for the expected ordinary Delaunay graph edges on \(m\) iid actual points, using the ordinary small-cardinality convention.

The previous expected-Delaunay theorem applied to a fixed finite stock gives
\[
 \tau_k(P_N)\le C R[1+\ln(2+D_k(P_N)/R)],
\]
where \(D_k(P_N)\) is the conditional expected graph edge count of a genuine independent Bernoulli sample with inclusion probability \(1/k\). Averaging over the iid stock and using Jensen gives the same estimate with \({\bf E}D_k(P_N)/R\) inside the log. The unconditional sample size is \(M\sim{\rm Bin}(N,1/k)\) of mean \(R\), and its point law given \(M\) is iid, so \({\bf E}D_k(P_N)={\bf E}D_M\).

If \(D_m=O(m[1+\ln(2+m)]^\alpha)\) for any fixed \(\alpha\ge0\), the elementary binomial tail split \(M\le2R,\ M>2R\) gives \({\bf E}D_M=O(R[1+\ln(2+R)]^\alpha)\). Above \(2R\) the binomial Chernoff tail is exponential in \(M\), enough to bound all the fixed polynomial/log moments. Thus expected \(\tau_k=O(R[1+\ln\ln(4+R)])\), uniformly \(N,k\); if \(\alpha=0\) this expectation is \(O(R)\). If instead \(D_m=O_\xi(m^{1+\xi})\) for every \(\xi>0\), the same argument gives \({\bf E}D_M\le C_\xi R^{1+\xi}\), hence the uniform little-o expectation (1), on sending \(\xi\downarrow0\), with absolute coefficient of \(\xi\ln R\) in the density estimate. Apply Section 1.

For the complementary \(R>N^{1/5}\), the actual prefix-coupled birth-pressure theorem already proved in c1_iid_delaunay_all_prefix_upper and near_linear_exponent_and_converse.md gives, for the polylog case, almost surely \(\tau_k=O(R[1+\ln\ln(4+N)])\) simultaneously on every eventual prefix and all thresholds. Since \(R>N^{1/5}\), this is \(O(R[1+\ln\ln(4+R)])\). In the near-linear exponent case that same theorem gives the uniform vanishing full-log coefficient on \(N^{1/5}\le R\le N\). Its proof uses the exact old-edge no-birth property upon insertion, exchangeable actual sample birth counts, and Markov/BC on dyadic prefix couplings; we are not assuming independent adjacent prefixes.

Combining the two windows proves:
* If \(D_m=O(m[1+\ln(2+m)]^\alpha)\), there is a deterministic constant depending on law and \(\alpha\) such that almost surely for every sufficiently large prefix, **all** \(k\), \(\tau_k(P_N)=O(R[1+\ln\ln(4+R)])\). The deterministic measure version also holds. If \(\alpha=0\), the expected and measure bounds and the slow-window almost-sure bound are actually linear; no all-prefix linear claim is made at the remaining critical-threshold window solely from this argument.
* If \(D_m=m^{1+o(1)}\) in the upper-bound sense (all positive exponents), the full-log coefficient in (1) of c1_countably_analytic_rectifiable_corollary vanishes for this law, uniformly all large \(R\) and all prefix thresholds, and in measure nets. This strictly removes the polynomial-window restriction of the previous near-linear theorem.

This is a sufficient condition, **not** a necessity for low net overhead: the true complete Delaunay graph of moment-curve stocks has linear strong nets, as already proved.

## 3. A classical *generic smooth* nonanalytic law class satisfies it

Let \(\Sigma\) be a fixed compact embedded oriented \(C^5\) surface without boundary satisfying the genericity conditions of Attali, Boissonnat and Lieutier, *Complexity of the Delaunay triangulation of points on surfaces: the smooth case*, SoCG 2003, DOI 10.1145/777792.777823, specifically their Sections 5.1 and 6.1 as used in Theorem 22. Full primary paper: https://dattali.github.io/Publications/2003-cdtpssc-socg.pdf. We use only its proven fixed-multiplicity statement: for sufficiently small \(\eta\), an \((\eta,\kappa_0)\)-sample of this fixed surface has Delaunay complexity \(O(n\ln(2+n))\) for each fixed \(\kappa_0\). Their sampling definition uses geodesic disks: every surface-centered disk of radius \(\eta\) contains at least one and at most \(\kappa_0\) sites. We do not assume that the hidden constant is uniform for growing \(\kappa\), and do not use the older Erickson conference manuscript (its author noted a proof gap).

Let the fixed iid law have density bounded above and below by positive constants relative to surface area on **all** of \(\Sigma\), and impose the general-position-almost-sure assumption above explicitly (e.g. every affine plane and sphere has area-zero intersection with \(\Sigma\)). This need not be a real analytic surface or density.

For sample size \(n\), set \(\eta=\sqrt{C\ln n/n}\) with sufficiently large fixed \(C\). Small geodesic disks on a fixed compact regular surface have area comparable uniformly to \(\eta^2\) for sufficiently small radii (finite smooth atlas/bounded metric). Take a deterministic geodesic \(\eta/4\)-net of the surface of size \(O(\eta^{-2})\) by maximal separation and area packing. Chernoff and union on its \(\eta/4\)-disks and enlarged \(2\eta\)-disks show, except with probability \(O(n^{-4})\) after enlarging constants, that the original sample is an \(\eta\)-cover of the surface, and every geodesic ball of radius \(\eta\) centered anywhere on it contains at most \(C'\ln n\) sample points. The upper/lower density bounds give the needed binomial means comparable to \(\ln n\). This statement needs full support in this part; it does not hold for arbitrary holes.

On this event choose a genuine maximal \(\eta\)-separated subset \(S_0\) of the **original** sample. It covers the sample within \(\eta\), so covers \(\Sigma\) within \(2\eta\). Color the remaining sample labels by the graph whose edges connect two distinct sites of geodesic distance \(\le\eta\). Its maximum degree is \(O(\ln n)\) by the occupancy condition, so greedy uses \(L=O(\ln n)\) colors. Each color class is itself \(\eta\)-separated. By area packing each \(\eta\)-separated set contains \(O(\eta^{-2})\) sites in total and \(O(1)\) sites in every geodesic disk of radius \(2\eta\). Consequently for any two color classes \(P_i,P_j\) (allow one repeated), the actual subset
\[
 Q_{ij}=S_0\cup P_i\cup P_j
\]
is a \((2\eta,\kappa_0)\)-sample with \(\kappa_0\) fixed independent of \(n\), and \(|Q_{ij}|=O(\eta^{-2})=O(n/\ln n)\). If the remaining stock is empty just use \(S_0\). The cited theorem bounds each subset's true Delaunay edge count by \(O((n/\ln n)\ln n)=O(n)\). All original Delaunay edges survive when deleting other sites that are not their endpoints, because the same strictly empty common sphere is still valid. Every original edge has its endpoints together in at least one of these actual subsets, including when one or both are scaffold labels. Therefore
\[
 e(DT(P_n))\le\sum_{i\le j} e(DT(Q_{ij}))=O(n\ln^2 n).
\]
The bad sample event contributes at most \(O(n^2)n^{-4}\) to expectation. Thus \(D_n=O(n\ln^2 n)\) in this entire fixed generic smooth class, by a simple **color-pair subsampling transfer** that avoids any ambiguity about dependence on \(\kappa\) in the old geometric bound. Applying Section 2 gives simultaneous almost-sure all-threshold strong nets of order \(O(R[1+\ln\ln(4+R)])\) and measure nets of that order too. This is a nonanalytic surface result complementary to the earlier analytic arbitrary-density theorem.

**Relation to the open smooth conjecture.** Erickson's *Uniform Samples of Generic Surfaces Have Nice Delaunay Triangulations*, §5, explicitly conjectures near-linear polylogarithmic high-probability Delaunay complexity for uniform random points on any fixed collection of surface patches with nonzero total area (not necessarily generic or smooth); see https://jeffe.cs.illinois.edu/pubs/pdf/smooth.pdf. A sufficiently quantitative version in *expectation*, in general position, would by Section 2 prove the fixed-law full-log gap for those surface-area-uniform laws. A high-probability bound with unspecified failure decay alone does not imply the needed near-linear expected exponent (quadratic worst-case tails must be controlled). A positive full-log fixed-law counterexample in general position would conversely force truly superlinear expected Delaunay complexity in an appropriate sense. But a failure of near-linear Delaunay complexity need not produce a large strong net; neither this corollary nor the prior analytic proof decides arbitrary \(C^2\) rectifiable laws. Singular positive-mass flat-contact parts and highly irregular density holes are not covered by this full-surface generic-density argument.

The slow-window transfer and color-pair proof are exact combinatorial/probabilistic arguments. Their elementary cohort coverage and edge-survival prerequisites were independently controlled in the prior density/birth packets; the additional finite control here verifies exact subset endpoint coverage by scaffold/color pairs including degenerate color counts, and exact dyadic block/ratio arithmetic for the slow-window selection. It does not verify the old smooth-surface geometric theorem, which is explicitly a primary-source input.
