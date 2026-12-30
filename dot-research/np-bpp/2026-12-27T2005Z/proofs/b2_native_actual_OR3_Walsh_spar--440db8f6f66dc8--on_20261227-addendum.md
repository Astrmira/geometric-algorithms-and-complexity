# Sparse parity-span equivalence for actual Walsh folding, and a coding covering-radius boundary
2026-12-27 | B4 | Pure mathematics | Connecting physical Fourier compression, sparse parity geometry and uniform correction

This addendum strengthens the earlier actual physical pivot obstruction. Dense independent parity constraints may change the dimension of a truth chart, but only the low-physical-weight subspace of their normal span can change the actual bounded-arity Walsh support and pair-overlap statistics. Any universal Hamming correction guarantee for such a sparse subspace has a corresponding linear covering-radius cost in its sparse rank. The previously proved minimax physical witness allowance also has an explicit sharp lower bound on full-cube exact5. These are mechanism boundaries, not hardness lower bounds.

## 1. Actual pin normal span and sparse subspan

Let D be the actual integer OR3 false-clause count in the original physical Boolean cube, signed literals allowed. All original nonzero Fourier coefficients are on normals of Hamming weight at most three. Include zero in the original support A even if its constant coefficient is zero.

Let W<=GF2^n be the span of an arbitrary bank of independent original parity pins, and let b:W→GF2 be the linear functional assigning their right-hand sides. The pinned truth chart is all x with \(w\cdot x=b(w)\) for w∈W; it is nonempty. For s=6,12 define the sparse subspace
\[
 W_s=\operatorname{span}_{\mathbb F_2}\{w\in W:|\operatorname{supp}w|\le s\}
\]
with the inherited pin functional b restricted to W_s. Let \(\ell=\dim W_{12}\). This is an actual physical coordinate condition, not a small weight in a projected semantic coordinate system.

There is a polynomial (albeit potentially expensive) mechanical acquisition of W_s for fixed s: enumerate all \(\sum_{i=0}^s\binom ni\) physical normals of weight at most s, test exact membership in W by Gaussian elimination, keep an independent basis, and compute each inherited right hand side by expressing it in the original pin basis. No assumption of a supplied sparse basis or random sparsity is needed. Faster acquisition is not claimed.

## 2. Coefficient compression is completely determined by W6

Two original normals u,v∈A map to the same restricted linear character normal on the W chart iff u+v∈W. Since their sum has physical weight <=6, this is equivalent to u+v∈W_6. In particular an original frequency maps to the constant iff u∈W, which is equivalent to u∈W_6.

For each occupied coset choose the SAME original representative u from A for the W and W_6 restrictions, using zero for the constant coset. Relative to the representative restricted character, the merged signed coefficient is exactly
\[
 a_{\mathrm{coset}}=\sum_{v\in A:\ v+u\in W}a_v\,(-1)^{b(v+u)}.
\]
Every v+u used here belongs to W_6, so the coefficient is identical for the W_6 chart with inherited b. This includes the actual constant coefficient with its sign, and all cancellations, not merely the support of the original set. When writing the restricted chart in chosen free affine coordinates a representative may also acquire an overall sign. Such a sign changes neither coefficient magnitude nor cancellation across its merged coset; the actual constant computed with representative zero is unchanged.

Consequently the two true restricted spectra have identical support cardinality (including the adjoined zero), identical multiset of nonconstant coefficient magnitudes, identical constant mu and absolute nonconstant sum L_1. Their actual weighted error budgets \(E=(r-\mu+L_1)/2\) agree when compared at the SAME allowance r. If the full bank is paid more allowance, its E can only be larger. This is not an assertion that the two restricted truth domains have the same dimension, or that their optimum defect is equal: further pins can restrict the simultaneous evaluation code even without merging frequencies.

## 3. Pair-difference statistics are completely determined by W12

Use the still identical post-cancellation coset stock from Section 2. The projection of W_12 cosets to W cosets is injective on that actual frequency stock (including zero). Choose a common original-frequency representative for each retained coset. A difference between two retained frequencies is represented by the XOR of their original representatives. Two such pair differences coincide in the W quotient iff
\[
 u+v+u'+v'\in W .
\]
The left-hand side has ORIGINAL physical weight at most 12. Therefore coincidence holds iff this vector belongs to W_12. A difference is zero iff the two frequency cosets are equal, which was already preserved. Thus the natural projection is also injective on the actual set of DIFFERENCE normals of the W_12 restricted spectrum, and maps its pair memberships exactly to those in the full W restricted spectrum. This statement includes pair differences involving the adjoined zero even if its coefficient is zero.

It follows that every ordered overlap count r(z), aggregated over all pairs in that direction, is preserved up to a relabeling of the directions. In particular the actual additive energy \(\sum_z r(z)^2\), its ratio to M³, the number of directions and their ordered overlap multiset are identical. The total weighted unordered pair overlap \(W_z=\sum\min(|a_u|,|a_{u+z}|)\) excluding its zero orbit is also identical, since the actual coefficient magnitudes and pair membership are preserved. The isolated zero-orbit weight |a_z| is preserved whenever the direction itself is an active nonzero coefficient normal; this is exactly the case that its pair-difference label equals a retained normal (difference with zero), which is preserved by the same injection. Otherwise a_z=0 on both.

For completeness the relative preferred-sign classes of the pairs can differ at most by swapping the two signs of all pairs in a given direction. In a free affine coordinate parameterization of the W_12 chart, adding the remaining W pins entails an affine restriction \(t=t_0+L t'\). Each retained character gets the phase \((-1)^{u\cdot t_0}\), and the character normal projection is injective on both frequencies and their active difference labels as shown. For two frequencies whose difference normal in this chart is z, the product of their phase factors is exactly \((-1)^{z\cdot t_0}\), the same for every pair of that direction. Thus their preferred-label relation changes by this same sign, including the choice of sign coordinate on the associated parity. The isolated a_z gets the same phase. Consequently the set of the two actual cancellation gains for that direction is unchanged, up to branch-sign relabeling. No comparison of which sign contains a true target is inferred.

The whole spectral compression, high-energy threshold and stronger-sign weighted cancellation statistic of the full bank are therefore already present after the sparse subbank W_12. Dense extra normals outside this subbank cannot create additional support or pair-difference collisions. They may still be useful for another terminal based on rank, syndrome excess, other semantically meaningful constraints or actual source structure; the theorem addresses only these measured Fourier statistics and equal-allowance error budget.

## 4. Apply the physical pivot obstruction using sparse rank rather than total rank

Suppose the original physical source is bounded-occurrence d. Apply the earlier actual pivot-clean-spectrum argument to W_12, choosing its \(\ell\) actual physical pivot columns instead of k pivots of the entire W. That restriction leaves all original frequencies avoiding its pivot set clean and unchanged, and has at most 4d\(\ell\) touched original frequency coefficients of total absolute mass at most d\(\ell\)/2. By Sections 2–3, the resulting support, energy and weighted overlap statistics apply unchanged to the full W bank. Therefore, if M,E refer to the original spectrum at threshold r, for the actual full W pinned chart at any allowance r'≥r we have
\[
 \begin{split}
 M'&\ge M-8d\ell,\\
 E'&\ge E-d\ell/2,\\
 r_{A'}(z)&\le8d(\ell+1)\quad(z\ne0),\\
 |a'_z|+W'_z&\le d(\ell+1)/2,\\
 \mathcal E(A')&\le(1+8d(\ell+1))(M')^2 .
 \end{split}
\]
This is stronger than a bound by total pin rank: a large number of additional dense parity normals, which do not increase the span of original weight-at-most-twelve elements in W, cannot help these statistics at all. The low frequency-rank terminal is deliberately excluded from this equivalence, because total pin rank may matter there even if no actual frequencies collide.

For a linear proper exact5 source, M≥4m+1 and E≥3m/16 at a nonnegative original allowance. Therefore high-energy contraction with K=O(polylog n) or relative weighted overlap with eta=Omega(1/polylog n) requires \(\ell=\Omega(m/\operatorname{polylog} n)\) (the algebra is the same as the previous pivot theorem, with \(\ell\) replacing k). In particular genuinely sparse original pin rank is necessary for these particular nonlocal Fourier contraction mechanisms on such a source. The source may have no such measured progression even after acquired sparse rank increases; this is not a sufficiency result.

## 5. Coding covering-radius lower for uniform correction of all syndromes

Consider ANY claim that every discrepancy of the full original parity bank can be corrected by flipping at most R_b original physical truth bits, independent of the unknown comparator and assigned parity values. This is a uniform Hamming covering-radius guarantee for the full original parity syndrome map.

Choose a basis of W_12 consisting of \(\ell\) actual original normals of weight <=12; it exists by the definition of the span (select independent generators). The union J_s of their physical supports has size <=12\(\ell\). These normals give an \(\ell\)-row independent binary linear map supported on J_s. Every \(\ell\)-syndrome extends to a full W syndrome, since the W_12 basis is independent and can be extended by a basis of W. Thus the claimed uniform full correction guarantee would imply that every one of the \(2^\ell\) distinct sparse-subbank syndromes is realizable by a flip mask of size <=R_b; bits outside J_s can be discarded without changing its syndrome. It follows by elementary counting that
\[
 \sum_{i=0}^{R_b}\binom{12\ell}{i}\ge2^\ell .
\]
We interpret nonexistent binomial terms as zero if R_b exceeds the support bound. For \(\ell>0\), this necessitates \(R_b>\ell/10\). Indeed if \(0<R_b\le\ell/10\), the standard direct bound
\[
 \sum_{i=0}^{R_b}\binom{12\ell}{i}
 \le (e\,12\ell/R_b)^{R_b}
 \le (120e)^{\ell/10}<2^\ell
\]
gives a contradiction; the first inequality follows by bounding the generating polynomial (1+t)^{12\ell} at t=R_b/(12\ell), and the second from monotonicity of \(r\ln(e12\ell/r)\) in this range. R_b=0 plainly cannot cover all nonzero syndromes. This is a pure finite counting argument; no sphere-packing converse or asymptotic coding theorem is needed.

For an actual degree-five proper source, every set of R changed physical bits touches at least \(5R/3\) distinct physical rows (each row has at most three of those incidence positions). Thus a uniform row-touch footprint guarantee covering every discrepancy likewise cannot be sublinear in \(\ell\). But a physical row touched by a flip may remain satisfied; even many flips can keep every original row true. The Hamming/row-touch boundary does NOT lower-bound actual defect increase, the unknown real target's particular syndrome, or the power of a target-directed correction. It is a limitation of uniform arbitrary-comparator correction coupled with this particular sparse Fourier compression.

## 6. Exact lower bound for the fractional witness minimax allowance and an entire-chain consequence

For ANY proper exact5 unit source on the original full cube, the actual signed fractional witness polytope of the previous minimax correction LP admits
\[
 q_v=1/2,\qquad a_{rv}=1/3
\]
on every actual literal incidence. Each row receives total witness mass one; each allocation respects its signed upper bound 1/2. Every variable has total assigned witness mass \(d_v(a)=5/3\), independent of signs. Any actual column-matroid marginal point for a rank-k pin bank has \(\sum_vp_v=k\). Therefore the earlier minimax LP value has the explicit lower
\[
 \Gamma_k=\min_p\max_{\mathcal W}\sum_v p_vd_v(a)
 \ge 5k/3 .
\]
The previously proved verified-uniform-density condition supplied the opposite upper bound 5k/3; in that case the minimax correction LP value is EXACTLY 5k/3. No uniform-density condition is needed for its lower bound. This is a lower bound on that MEASURED COMPARATOR ALLOWANCE, not on the minimum possible true correction damage.

This has a particularly useful whole-chain scope on linear proper exact5 source stocks. Suppose r0=0 and a desired fixed-gap actual acceptance allowance \(R\le\varepsilon m\), and use the integer paid allowance \(C_k=\lfloor\Gamma_k\rfloor\). A chain that keeps the proved allowance within R necessarily has
\[
 k < (3/5)(\varepsilon m+1)
\]
at every stage. The original pivot obstruction with total k (not just sparse rank) gives \(E'\ge3m/16-(5/2)k\), hence E' remains at least \((3/16-3\varepsilon/2)m-O(1)\), linear for every fixed \(\varepsilon<1/8\). Even if favorable weighted folding steps are observed, this particular charged chain cannot reach the small-error terminal within that allowance. Moreover for sufficiently small fixed gap, e.g. \(\varepsilon<1/21\), the original pivot proof's elementary other spectral terminal quantities also remain linear: \(M'\ge4m+1-40k\), actual frequency rank at least \(n-21k\) since the odd-degree original singleton coefficients are nonzero, and frequency-code excess at least \(4m-n-39k\). Here n=3m/5. Thus no chain of cumulative original parity pins using this minimax paid correction certificate can reach ANY of those listed small spectral terminals while certifying such a small R, even if a per-step relative overlap test happens to pass. Another exact structural terminal or a genuine high-rank TARGET-SAFE initial semantic compression may escape this mechanism.

No contradiction with true source satisfiability is implied. The correction allowance is intentionally worst-comparator upper-bounding, and a particular original parity branch may contain an exact source target with zero paid loss. The theorem only rules out concluding generic small fixed-gap progress from this paid certificate and the elementary Fourier terminals on the full linear exact5 cube.

## 7. Research boundary

This ties the nonlocal Walsh statistics to original sparse parity geometry, and the latter to the combinatorial covering radius of a syndrome map. It provides an exact reason why large dense-normal preconditioning alone does not create high additive energy or cheap relative-overlap folding on a linear bounded-occurrence source. A viable new route needs genuinely target-safe high-rank semantic constraints, target-directed defect correction rather than uniform arbitrary-syndrome correction, or another exact terminal. No source solver lower bound, actual defect radius lower bound, NP inclusion, or hidden assumption about original source girth from native highgirth compilation is asserted. No new stock or retuned experiment is used.
