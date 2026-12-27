# Actual Fourier relation Tanner graph: verified weighted spectral expansion and target-safe bit-flip decoding
2026-12-27 | B4 | Pure mathematics | Conditional additive/expander-code acquisition

This complements weighted disjoint pair self-correction on the actual affine Walsh spectrum. Instead of many disjoint pair witnesses for one parity direction, use a verified expander-code style relation graph on the actual desired Fourier labels. All parity checks are true linear relations of actual frequencies. The weighted target error budget is the exact one from the physical defect spectrum. We do not assume any generic Tanner expansion or small error budget.

Mother: b2_native_actual_affine_Walsh_near_extremal_weighted_pair_self_correction_spectral_folding_error_budget_forced_parity_branch_QP_20261227-proof.md. The bit-flip principle is classical expander-code decoding; the actual Fourier-error budget, weighted spectral verification and chart-safe inference are the application here.

## 1. Actual relation graph and measured error radius

On a verified GF2 affine chart write the actual counted integer defect
\[
 D(t)=\mu+\sum_{u\in A_0}a_u\chi_u(t),\quad
 \chi_u(t)=(-1)^{u\cdot t},\quad
 w_u=|a_u|,\quad b_u=-\operatorname{sign}a_u,\quad
 L=\sum w_u,
\]
with A_0 the distinct nonzero actual Walsh support after combination/cancellation. For requested threshold r any actual target t* with D(t*)<=r has wrong desired-label weight at most
\[
 E=(r-\mu+L)/2
\]
in the sense \(\sum_{u:\chi_u(t^*)\ne b_u}w_u\le E\). This exact identity was previously proved. If E<0 the chart threshold is impossible already.

Choose an actual nonempty subset B of frequencies (possibly all of A_0), of size s. Its symbol coordinates are the desired signs b_u. Acquire a finite list of genuine ADDITIVE RELATION checks on distinct members of B, each with xor of its participating frequency vectors exactly zero. For example enumerate all unordered actual triples {u,v,u+v} lying in B (u,v distinct nonzero, checked by exact GF2 arithmetic). Any true character labels \(c_u=\chi_u(t^*)\) satisfy \(\prod_{u\in R_j}c_u=+1\) on every such relation. This is a necessary code check, regardless of whether these checks generate all linear relations. Longer fixed-arity relations can be used if individually verified; for definiteness use uniform arity three below.

Let \(w_{\min}=\min_{u\in B}w_u>0\). Every threshold target differs from the initialized desired-label vector on at most
\[
 e_0=\left\lfloor E/w_{\min}\right\rfloor
\]
coordinates in B. This is a valid upper bound, not an estimate from random label noise. Weighted error may be concentrated adversarially on these frequencies.

Assign nonnegative rational weights alpha_j to the actual checks, with each symbol's weighted incidence degree exactly one:
\[
 \sum_{j:u\in R_j}\alpha_j=1\qquad(u\in B).
\]
Such weights can be sought by ordinary rational LP; no guarantee of feasibility. One may restrict B or choose a subset of relation checks if needed. A zero-weight check is irrelevant. Every check remains an actual true relation.

Let b_j denote the length-s incidence vector of check j, and form the rational symmetric PSD matrix
\[
 M=\sum_j\alpha_j b_jb_j^\top .
\]
Then diag M is one and M 1=3·1. (For uniform arity a use a instead of three throughout.) The following is the actual spectral certificate: find rational lambda with 0<=lambda<=3 and verify
\[
 M\preceq \lambda I+(3-\lambda)J/s,
\]
where J is the all-ones matrix. This is an exact rational PSD test, e.g. symmetric congruence elimination/inertia as in the earlier verified theorem. One may optimize weights/approximate lambda heuristically but the displayed rational matrix inequality must be checked before use. No unverified approximate eigensolver output is treated as a proof.

Choose a rational epsilon with 0<epsilon<1/4 and an integer radius 1<=s_0<=s such that the actual test
\[
 \lambda+(3-\lambda)s_0/s\le\frac{1}{1-\epsilon}
\]
holds, and require the measured error bound \(e_0<(1-2\epsilon)s_0\). These are explicit conditional acquisition requirements. If any fails, this decoder is not justified; the answer is UNKNOWN by this method. For a polynomial iteration bound below take epsilon bounded away from 1/4 by a fixed constant, or retain its stated arithmetic/runtime factor.

## 2. Exact weighted small-set expansion from the spectral test

For any symbol subset S of size k<=s_0, let Γ(S) be the checks meeting it, and W(Γ)=sum of their actual alpha weights. Uniform symbol incidence gives
\[
 \sum_{j\in\Gamma(S)}\alpha_j |R_j\cap S|=k.
\]
Cauchy--Schwarz therefore yields
\[
 k^2\le W(\Gamma(S)) \sum_j\alpha_j |R_j\cap S|^2
     = W(\Gamma(S))\,{\bf1}_S^\top M {\bf1}_S.
\]
The verified matrix inequality gives \({\bf1}_S^\top M{\bf1}_S\le\lambda k+(3-\lambda)k^2/s\). For k>0, combine:
\[
 W(\Gamma(S))\ge
 \frac{k}{\lambda+(3-\lambda)k/s}
 \ge(1-\epsilon)k.
\]
Thus actual weighted unique-neighbor expansion holds for EVERY symbol subset in the stated radius; no exponential subset enumeration is needed.

Let U(S) be the weight of checks meeting S in exactly one symbol. All other neighbor checks meet it at least twice, so
\[
 k=\sum_j\alpha_j|R_j\cap S|
 \ge U(S)+2[W(\Gamma(S))-U(S)]
 =2W(\Gamma(S))-U(S).
\]
It follows that \(U(S)\ge(1-2\epsilon)k\). This uniqueness bound uses check incidence multiplicity/weights exactly; no approximate independence of checks is assumed.

## 3. Deterministic weighted bit-flip decoder and target-safe proof

Start with the actual desired label vector b on the chosen subset B. Call a check violated when the product of its current labels is -1. Let V be the sum of alpha weights of violated checks. For any symbol u, measure its violated incident-check weight v_u. Repeatedly, whenever some symbol has \(v_u\ge1-2\epsilon\), flip its sign. Choose a fixed index-order such symbol, or the maximum. Since every check contains a symbol at most once, flipping toggles precisely all its incident checks. The weighted change is
\[
 V_{\rm new}-V_{\rm old}=1-2v_u
 \le -(1-4\epsilon)<0.
\]
Thus the process terminates after at most \(V_{\rm init}/(1-4\epsilon)\le s/[3(1-4\epsilon)]\) flips (the total check weight is s/3). This bound is independent of potentially tiny rational alpha denominators. In particular use a fixed epsilon<1/4, or state the dependence on its gap explicitly. At each step all weights/violations are exact rational quantities.

Assume there exists an actual chart threshold target t*. Let c_u=chi_u(t*) on B, and S be the set where the CURRENT decoded labels differ from c. Initially |S|<=e_0. Any violated check must contain at least one symbol in S, since all target relation products are +1; hence \(V_{\rm init}\le |S_{\rm init}|\le e_0\) by uniform incident degree. Every check containing exactly one member of S is violated (one sign flip changes its true parity). Therefore whenever \(0<|S|\le s_0\), the unique-neighbor bound of Section 2 implies
\[
 V\ge(1-2\epsilon)|S|.
\]
Moreover the sum, across symbols in S, of their violated incident-check weights is at least the weight U(S) of unique checks. Some erroneous symbol therefore has violated incident weight >=1-2epsilon, so a legal decoder move exists as long as S is nonempty in the radius. The algorithm itself need not know which symbols are erroneous and may sometimes select a correct symbol.

The Hamming radius is rigorous despite that possibility of incorrect flips. Each step changes |S| by exactly one. If it first reached s_0, then by the radius expansion bound at that step,
\[
 V\ge(1-2\epsilon)s_0>e_0\ge V_{\rm init},
\]
contradicting strictly nonincreasing syndrome weight. Hence |S|<s_0 at every step. At terminal state no legal flip exists, so by the existence of a legal move for nonempty S in this radius, S must be empty. The output labels are EXACTLY the target character labels on B.

This proves the decoder output is target-safe for EVERY chart threshold target (if any), even though the check list might generate only a subset of all linear relations on the frequencies. In fact all such targets have the same labels on B under these verified radius conditions. The conclusion did not assume random errors; it holds under the measured adversarial error-count upper bound.

## 4. Actual affine backfill and sound failure scope

Take the deterministically decoded labels and impose their actual parity equations \(\chi_u(t)=c_u\) for u in B on the original affine chart parameter t. If inconsistent, there is no D<=r target on this chart under the verified hypotheses: existence of such target would have forced the exact decoded labels by Section 3, yielding consistency. If the decoded vector still violates some necessary verified relation check, the same conclusion follows (indeed a target label vector satisfies all checks).

If consistent, restrict the actual affine chart by these target-safe equations. If span B contains the entire actual Walsh support A_0, all its character evaluations are determined; recover a preimage by Gaussian elimination, evaluate actual D and compare to r. Under the hypotheses this is an exact threshold decision on the verified chart: if D>r no target could have existed, because its decoded labels would have given the same whole spectrum values. If D<=r the returned word is a true threshold witness. If span B covers only part, no generic completion is claimed; these are exact necessary pins, and one may recompute the actual spectrum, target-safe error budget and relation certificate, or use the preceding residual-mass CE. Any original source chart restrictions (e.g. W-hard parity / flexible NAE choice) remain in force.

Complexity is polynomial in the actual check list size, symbol count, rational bit lengths, and \(1/(1-4\epsilon)\), with exact rational PSD/LP checks as stated. All triple relations are polynomially enumerable by testing pairs in B against a hash of actual frequencies. If using longer checks, retain fixed bounded arity to keep enumeration polynomial, or acquire a verified supplied actual relation list. No exponential subset expansion verification is hidden: the rational PSD test and scalar radius inequality suffice.

## 5. Exact additive subspace check, and true scope

As a clean analytic check of the spectral criterion, take B equal to all nonzero vectors of a binary subspace of size s+1. Use every distinct zero-sum triple as a relation. Each symbol lies in Delta=(s-1)/2 triples, every two distinct symbols occur together in exactly one triple, and uniform weight alpha=1/Delta gives true normalized symbol degree one. The actual matrix has diagonal one and off-diagonal 1/Delta. Its largest eigenvalue is 3 and its restricted eigenvalue on the orthogonal complement of 1 is \(1-1/\Delta<1\) (assuming s>=3). For epsilon=1/8 and s0=floor(s/25), if s0>=1 the spectral radius inequality follows:
\[
 \lambda+(3-\lambda)s_0/s\le1+3/25<8/7.
\]
Thus the weighted bit-flip theorem certifies correction of a small constant relative coordinate error radius on this true relation graph. This is an elementary validation of the conditions, not a difficult source example: such a full additive subspace already has small rank logarithmic in support size and the earlier small-doubling/span solver can directly enumerate it. The value of the new condition is that one can test actual sparse relation systems via a weighted graph expansion certificate without requiring every demanded normal to have the huge per-symbol disjoint pair overlap of the earlier pair decoder. We have no proof that this certificate holds on generic high-rank recovered spectra, nor a strict hard source carrier where it outperforms all prior methods.

Indeed a regular family of parity checks may have weak small-set expansion, many true-code dimensions and small minimum distance; neither uniform incidence weighting nor the necessary target error-radius inequality is automatic. In particular a large positive E/L from a generic ternary/Nae row spectrum may exceed the decoder radius. Standard expander-code theory is being used only in the actual measured verified case proved above. No extrapolation to all source instances or the original universal fixed-gap target is made.

Pure mathematics; no new empirical stock or tuned instance.
