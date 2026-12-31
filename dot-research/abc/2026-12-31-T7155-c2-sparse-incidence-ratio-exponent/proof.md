# C2: sharpen precision-free sparse-incidence counts to the ratio R=N/k

This is a direct sampling corollary of the independently audited precision-free incidence theorems, using the relative approximation lemma of c1_c2_arbitrary_threshold_precision_free_inverse_concentration. It removes the original extra power of the full stock size from those final statements. It is particularly meaningful when the heavy threshold is large and R=N/k grows much more slowly than N.

## 1. Statements

For every fixed epsilon>0 there are k_0,C_epsilon>0 such that on any N distinct arbitrary real sites in R^3, for any indexed family of actual ordinary-ball traces each of size at least k>=k_0, with actual physical-label pair codegree at most lambda>=1,
\[
                          M\le C_\epsilon\lambda (N/k)^{1+\epsilon}.
\tag{1}
\]
No condition on precision, radius, stock spread or query repertoire is imposed. The constants are independent of lambda and k,N.

Similarly, for every fixed epsilon>0 there exist zeta>0,k_0,C_epsilon>0 such that if each actual row has at least k>=k_0 hits and every two distinct indexed rows have at most zeta k common physical labels, then
\[
                          M\le C_\epsilon (N/k)^{1+\epsilon}.
\tag{2}
\]
This bound has no point-pair codegree premise.

In particular as k and R=N/k both tend to infinity, bounded or arbitrary lambda (factored out) gives M<=lambda R^{1+o(1)} under the codegree hypothesis. Under actual relative row-overlap fraction tending to zero the same conclusion without lambda is M<=R^{1+o(1)}. For each desired epsilon the latter uses its own fixed small zeta(epsilon); this pairwise-overlap quantifier remains necessary in the proof. In particular this is not a way to eliminate the known high-overlap obstacle to a full logarithmic-threshold strong-net theorem.

## 2. Common relative stock sample

Put R=N/k>=1. Work with the original incidence theorems at exponent epsilon/2, and let k_* be their required minimum actual row size. In the relative-overlap case let zeta_*<1 be their pair-relative constant, decreasing it if necessary. Fix the relative sampling error eta<=1/4, also eta<=zeta_*/4 for the second case. Use the range class of all actual original balls and (for the relative case) intersections of two such balls. On any t-label substock their trace pattern count is polynomial in t, uniformly with constant exponent, by the ordinary-ball affine lift. The relative sampling lemma of the arbitrary-threshold inverse-concentration proof therefore gives a fixed D large enough that we can take a distinct-label stock subset S of size
\[
                      m=\min\{N,\lceil D R\ln(2R)\rceil\}
\tag{3}
\]
satisfying
\[
 \left|\frac{|A\cap S|}m-\frac{|A|}N\right|
           \le\eta\max\left(\frac{|A|}N,\frac1R\right)
\tag{4}
\]
simultaneously on those actual ranges. If m=N this is exact. The nontrivial uniformity down to R=1 follows from the lemma's probability bound
\[
           4C(1+2m)^v \exp[-\eta^2 m/(64 R)].
\]
For m=ceil(D R ln(2R)) and any R>=1, the exponent D ln(2R) dominates v ln(1+2m) for sufficiently large fixed D. Thus this bound is less than one without requiring R->infinity; enlarging D also makes D ln 2 as large as desired. The paired two-sample Chebyshev step in that proof needs m/R>=8/eta^2, achieved the same way.

Since every original row has size >=k, its sampled actual trace contains at least (1-eta)m/R labels, by (4). When m<N set k' = floor((1-eta)m/R), enlarging D so k'>=k_* and k'>=m/(2R). When m=N take k'=k and assume the original threshold k>=k_* (choose k_0>=k_*). Thus in all cases sampled rows have at least k' actual labels and m/k'<=2R, with k'>=k_*. The sampled trace I intersect S is exactly the actual same physical ball query restricted to S, not a new approximate ball or independent mark subset. Distinct-label identities are preserved.

## 3. The two hypotheses transfer exactly

For the physical pair-codegree family, any fixed distinct-label pair in S occurred in no more than lambda original indexed rows. Its codegree in the indexed sampled bank therefore cannot increase, even when several original rows produce identical sampled traces. The original precision-free low-codegree theorem explicitly counts indexed rows, so such coincidences cause no difficulty.

For the relative family take original zeta<=zeta_*/4. Each actual intersection of a pair of rows has original fraction <=zeta/R. By (4), when m<N it has at most
\[
                 (\zeta+\eta)m/R\le(\zeta_*/2)m/R
                                                 \le\zeta_* k'
\tag{5}
\]
sampled labels. If m=N use the original overlap premise directly. The sampled rows therefore satisfy the exact relative premise of the earlier theorem at k'. In particular if two distinct original rows had identical sampled traces, their intersection would have at least k'>zeta_* k' labels, impossible. No distinct-row loss is hidden by deduplication. All sampling uses actual two-ball intersection traces.

## 4. Apply the earlier precision-free theorem at the smaller stock scale

The corresponding original theorem at exponent epsilon/2 gives on S
\[
           M\le C_{\epsilon/2}\lambda (m/k')m^{\epsilon/2}
\]
for the codegree case and the same without lambda for the relative case. Since m/k'<=2R and m<=D R ln(2R)+1,
\[
            m^{\epsilon/2}
                 \le C(D,\epsilon) R^\epsilon
\]
uniformly R>=1, absorbing the logarithm into the spare positive exponent. This proves (1) and (2).

For the o(1) statements take any sequence R->infinity,k->infinity and, in the relative case, overlap fraction ->0. For every fixed epsilon>0 the constants k_0,zeta,C_epsilon above eventually apply, so the logarithm of the displayed fixed factor is o(ln R). This verifies the stated exponent form. This deduction does not assert a uniform fixed relative-overlap threshold independent of epsilon, and does not transfer to unrestricted high-overlap strong-net extremizers. It uses the same actual 3D incidence theorems and finite relative-sampling proof already independently replayed; no new physical realization is inferred.


The exact finite companion evaluates 168 actual balls on 364 distinct 3D grid sites, then a proper sample of 182 sites; all 16,067 sampled cohit pairs inherit their original indexed codegree bounds, with maxima 88 before and 80 after. A separate strict actual line-ball bank has 12 rows and all 66 pair comparisons, maximum physical overlap ten before and five after a balanced sample, each sampled trace size 40. Two distinct actual original traces of size 21 and 22 become identical 11-label sample traces; their 55 sample pairs retain indexed codegree two, explicitly validating the low-codegree counting convention. These controls supplement the earlier relative-sampling replay and do not constitute finite proof of the incidence exponent.
