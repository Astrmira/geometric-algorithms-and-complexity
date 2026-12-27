# Weighted pair self-correction and exact spectral folding on actual affine source defect charts
2026-12-27 | B4 | Pure mathematics | Conditional nonlocal parity acquisition

This is a new use of additive character relations on the actual Walsh defect spectrum. It is different from assuming small total affine rank, bounded additive doubling, or enumerating arbitrary frequency words. Exact weighted two-frequency representations can force target-safe parity values through an elementary robust majority argument. Conditioning on any such parity has an exact additive folding identity for a measured weighted error-budget potential; sufficiently balanced pair cancellation yields a conditional branching solver. No generic near-extremal spectrum or favorable branching ratio is assumed.

Mother: b2_native_actual_W_only_affine_parity_chart_sparse_Walsh_defect_sumset_doubling_threshold_moment_CE_sampling_certificate_20261227-proof.md and the verified graph W-only affine source chart. The following applies to any verified feasible actual GF2 affine chart with an actual arity-bounded physical integer defect spectrum.

## 1. Exact weighted Fourier parity-disagreement identity

Let t range over the free bits of a verified GF2 affine chart. Suppose its actual counted integer defect is D(t), nonnegative, bounded by m, and a sum of unit indicators of constant-arity physical OR-false or NAE-false events. In the W-only specialization the unique selected hard parities must first be consistent; the flexible NAE count is an honest upper bound on actual OR defect, or one may use the actual OR defect directly. No target chart coverage is assumed.

Compute the true Walsh expansion
\[
 D(t)=\mu+\sum_{u\in A_0} a_u\,\chi_u(t),\qquad
 \chi_u(t)=(-1)^{u\cdot t},
\]
where \(A_0\) contains only distinct NONZERO actual frequencies with nonzero combined coefficient. The true constant is mu. Let \(w_u=|a_u|>0\), \(b_u=-\operatorname{sign}(a_u)\in\{-1,+1\}\), and \(L=\sum_{u\in A_0}w_u\). Think of b_u as the desired parity label of this actual Fourier coordinate (not as a known target label).

Then exactly
\[
 D(t)=\mu-L+2\mathrm{err}(t),\qquad
 \mathrm{err}(t)=\sum_{u\in A_0:\chi_u(t)\ne b_u}w_u .
\]
This follows because a Fourier term is -w_u when its desired label is met and +w_u otherwise. For an integer threshold r, set
\[
 E=(r-\mu+L)/2 .
\]
Every true threshold target D(t)<=r has actual weighted wrong-label mass <=E, and conversely this weighted parity-error bound is precisely equivalent to that defect threshold on the current chart. If E<0, no target exists on this chart. If A_0 is empty, D is constant and can be decided immediately. If E>=0 is smaller than the minimum nonzero coefficient weight, every threshold target must align ALL desired parity labels. The whole resulting parity system is then solved exactly by Gaussian elimination; its inconsistency certifies no threshold target on the verified chart, and a feasible solution gives actual D=mu-L<=r. This is also the termination rule at E=0.

For actual unweighted arity<=3 physical OR or NAE indicators, each row has its exact Fourier expansion of denominator at most eight (four for NAE) on ANY pinned affine chart, because its literal truth coordinates are affine bits. Thus every nonzero aggregate Fourier coefficient has absolute weight at least 1/8. The Fourier L1 norm including constant of each indicator is at most one: true row false indicator is a product of at most three parity-zero indicators; multiply their coefficient lists and use triangle inequality, with exact cancellation afterward. The same is true for NAE's two parity-difference product. Hence L<=m and mu is in [0,m]. For threshold 0<=r<=m, E<=m. These bounds hold after every true linear pin; there is no denominator blow-up from a high-dimensional affine basis. More generally a measured rational minimum weight and initial finite E give corresponding logarithmic-depth parameters.

## 2. Actual disjoint pair self-correction, valid for every target

For any candidate frequency z!=0, possibly not currently in A_0, list all unordered pairs
\[
 \mathcal P_z=\{\{u,v\}\subset A_0:u+v=z\}.
\]
For fixed z these are automatically pairwise disjoint in their frequency elements: v=u+z is a fixed-point-free involution. Both members are nonzero because A_0 excludes zero. Weight each pair by \(\omega_{uv}=\min(w_u,w_v)\). Define its predicted parity product \(b_u b_v\), and the actual two masses
\[
 C_s(z)=\sum_{\{u,v\}\in\mathcal P_z,\ b_u b_v=s}\omega_{uv},
 \qquad s\in\{+1,-1\},\qquad W_z=C_+(z)+C_-(z).
\]
These sums are computed exactly from the actual combined Fourier support, in polynomial time for all z in its pair sumset (enumerate unordered pairs once, hash by xor z). There is no random independence assumption and no requirement that the frequencies have small ordinary coordinate support.

For ANY actual threshold target t*, write s*=chi_z(t*). If a pair's prediction differs from s*, at least one of its members has a wrong desired label at t*, because true characters multiply to chi_{u+v}. Its pair weight is at most the weight of that erroneous member. Because all pairs for this fixed z are disjoint, summing over the wrong pair predictions cannot charge any erroneous frequency more than once. Therefore
\[
 C_{-s^*}(z)\le\mathrm{err}(t^*)\le E.
\]
This is the exact robust decoding guarantee (weighted analogue of elementary pair self-correction). If W_z>2E, at least one side exceeds E; a target, if one exists, must take the other prediction sign, equivalently the strict weighted majority label of the pairs. If both sides exceed E, no threshold target exists on this chart. If one side equals E, strict forcing uses the other side only when it is >E; ties without a strict bound do not justify a pin. Crucially every target D<=r obeys the same forced value, not merely the particular optimum used in analysis.

Decode any such candidate frequencies and add their parity equations. If the equations contradict, no threshold target in the original verified chart is possible. If consistent, restrict the chart to these verified target-safe pins. For a nonzero decoded z this is an actual affine codimension-one equation unless already implied by prior pins; under reparameterization it reduces the free dimension. One may solve the whole decoded set at once, or iteratively pin one and recompute the actual Fourier coefficients. At most the initial affine dimension many independent forced pins can be acquired along a path. No claim that the measured strict representation majority condition occurs generically.

A useful near interpretation even if the decoded span does not cover ALL frequencies: let W be the span of such target-safe normals in the current parameter space, and condition on their known common evaluation (a consistent affine coset). Every frequency in W is now constant with its true target value; every frequency outside W still averages zero under the uniform conditional affine parameter law. Thus if an actual threshold target exists,
\[
 \mathbb E[D\mid\text{decoded pins}]
 =\mu+\sum_{u\in A_0\cap W}a_u\chi_u(t^*)
 =D(t^*)-\sum_{u\notin W}a_u\chi_u(t^*)
 \le r+L_{\rm out},
\]
where \(L_{\rm out}=\sum_{u\in A_0\setminus W}|a_u|\) is actually measured. Exact Walsh conditional expectation on the resulting chart produces an actual word no worse than this conditional mean. If W spans all A_0, the objective is constant on the conditioned coset and every backfill realizes the target defect (any actual threshold target's value). If the actual conditional mean itself is already acceptable, one may return the directly verified word without any hidden target assumption. If the measured L_out is small relative to the permitted gap, this is a genuine near-certificate route despite high remaining affine dimension. It says nothing about charts with no threshold target or about original SAT if the chart omits it.

## 3. Exact spectral folding identity under a parity pin

A stronger algebraic identity tracks the error-budget potential through an arbitrary parity pin, even one not first certified by a pair majority. Fix z!=0 and condition \(\chi_z(t)=s\in\{-1,+1\}\). Reparameterize the consistent affine codimension-one slice by ordinary GF2 elimination and compute its actual Fourier coefficients. Frequencies of the old chart fall into pairs (orbits) \(\{u,u+z\}\), because their restrictions differ by the fixed factor s. The nonzero new frequency for a nonconstant orbit is the corresponding quotient linear form; an affine representative contributes only a common sign to both terms.

The zero orbit is \(\{0,z\}\). Its new constant is
\[
 \mu'=\mu+s a_z,
\]
where \(a_z=0\) if z is absent from A_0. In particular the |a_z| weight must be removed from the old L1 spectrum when it becomes constant; it is not a nonconstant pair in Section 2.

For any other orbit use a missing Fourier coefficient as zero. Its two coefficients merge, up to the common affine sign, into \(a_u+s a_{u+z}\). If both coefficients exist, the old total absolute mass decreases by
\[
 |a_u|+|a_{u+z}|-|a_u+s a_{u+z}|
 =\begin{cases}
 2\min(|a_u|,|a_{u+z}|),&b_u b_{u+z}=-s,\\
 0,&b_u b_{u+z}=s.
 \end{cases}
\]
Indeed b_u b_v has the sign of a_u a_v. Cancellation occurs precisely when those actual signed coefficients oppose after multiplication by s. If one member is absent there is no cancellation. Distinct quotient nonzero forms are exactly these orbits, so no extra unmodeled merging occurs in this one-dimensional normal quotient. Therefore
\[
 L'=L-|a_z|-2C_{-s}(z).
\]
Combining the updated constant and updated L gives the exact threshold error-budget potential identity
\[
 \boxed{\quad E'=\frac{r-\mu'+L'}2
 =E-\frac{|a_z|+s a_z}{2}-C_{-s}(z).\quad}
\]
All quantities are the actual physical Walsh coefficient values, including any exact cancellations. The first decrement is zero if z is absent or its own desired label is respected, and |a_z| if its own label is violated. The second decrement is the measured contradictory pair mass in that branch. Both are nonnegative. This identity holds for ANY branch s, not only target-compatible ones. It is an exact algebraic statement about conditioning the function, independent of target existence.

Every branch with E'<0 is impossible for an actual D<=r word in that slice, by the parity-disagreement identity. Thus if one branch has E'<0 the other is a forced parity on all targets; if both are negative there is no target in the current chart. This includes and may strengthen the pair-majority test of Section 2 because it also counts the singleton coefficient at z. On target-preserving branches the error-budget potential never increases. No branch with E'>=0 is automatically feasible; it is only a necessary condition.

Note the signs: desired b_u=-sign(a_u), so pair product b_u b_v=sign(a_u a_v). The mass C_{-s}, not C_s, cancels after the pin. The absent-a_z case and the zero orbit are essential for the exact update; omitting them would produce a false potential.

## 4. Conditional measured folding branching in strict QP time

Here is a complete scoped threshold algorithm. Work with the actual Fourier spectrum of the current affine chart and a fixed threshold r. At each search node:
1. If E<0, certify this node impossible. If D is constant, decide it exactly. If E>=0 is below the minimum actual nonzero coefficient weight (in particular below 1/8 for the unweighted physical arity-three chart), solve the desired-label parity equations as in Section 1 and verify the actual defect. This exactly resolves the node because any threshold target has zero error.
2. Enumerate candidate normals z in A_0 and its nonzero pair sumset, compute the actual C_+,C_- and the two exact E' values. Apply any target-safe forced pin for which one branch has E'<0; if both are negative certify impossible. The pair-majority pins of Section 2 are a special case. One may combine verified forced equations by GF2 elimination.
3. If no forced pin found, seek a candidate z satisfying the actual measured BALANCED CANCELLATION condition
\[
 \min(C_+(z),C_-(z))\ge\eta E
\]
for a chosen 0<eta<=1. If found, branch on both signs chi_z, each actual affine slice nonempty because z!=0 in the current free space. In either branch the exact folding identity gives \(E'\le(1-\eta)E\). Evaluate/recompute the real spectrum on each child.
4. If none of the previous resolution/forcing/branch conditions is available, report UNKNOWN at that node (or run another separately authorized solver). The failure is not an original NO certificate.

Every forced pin lowers the remaining free dimension and preserves every possible threshold target. Thus at most initial affine rank many forced pins along any path. Every measured branching node has a multiplicative decrease of E in BOTH children. E starts <=m for the actual unweighted defect. At terminal threshold below 1/8 the all-label check resolves the node. Consequently the number of branching levels along a path is at most
\[
 O\bigl(\eta^{-1}\log(m+1)\bigr)
\]
(using (1-eta)^t<=e^{-eta t} for eta<1; eta=1 kills E after one branch). The held-back equality at coefficient weight exactly 1/8 is handled by taking one more level or the strict below-1/8 rule. The spectrum has at most eight raw character terms per counted physical row at every chart pin, so exact support, pair weights and Gaussian reparameterization are polynomial work per node. Rational coefficients keep denominator <=8 as proved, so no extra numerical precision growth. The total full branching work, including forced chains, is
\[
 2^{O(\eta^{-1}\log(m+1))}\operatorname{poly}(N).
\]
In particular if the required actual resolution/branch conditions hold at all unresolved reachable search nodes for eta>=c/log N, this is strict deterministic quasipolynomial \(N^{O(\log N)}\); for fixed eta it is polynomial. The conditional theorem is complete: if every branch is resolved impossible with no UNKNOWN, there is no actual D<=r word in this starting chart; if a target is found, return its actual affine backfill with original physical row verification. If any branch is UNKNOWN and no target found, report UNKNOWN. No need for an unproved global existence of a good z; failure is an explicit observed condition.

For non-unit rational row weights or an abstract Fourier function one can replace 1/8 by a verified common nonzero coefficient granularity and m by a verified E upper bound, with the corresponding logarithm. The actual arity-three physical counts here already give the stated clean constants.

## 5. Why these are substantive additive certificates and what is missing

The weighted pair-vote criterion is a genuine local-to-global extension theorem for the ACTUAL spectral parity labels. Even if the affine chart dimension is large and the desired all-label parity system is inconsistent, sufficiently rich disjoint pair representations relative to the allowed error budget can decode common correct target parities. The balanced-collision branch exploits a different case: contradictory pair predictions do not identify a unique correct parity but any true conditioning cancels a measured amount of the actual remaining error budget. The folding identity follows exact coefficient cancellation, not presumed random labels or inferred target agreement. Small-doubling span enumeration from the separate supplement is a different exact acquisition option; this theorem can apply with high-rank or high-doubling spectra when its measured pair conditions hold.

The method is particularly interpretable on the actual W-derived affine parity/NAE chart, but it requires that verified hard chart to be consistent and, for a successful completeness claim, contain a true threshold target. An actual OR-defect chart threshold acceptance is real; if using flexible NAE counts, they upper-bound source OR defect. A proved chart-NO is only a statement about that chosen actual restricted affine source and not an unrestricted physical source or B2 fixed-gap NO.

There is no generic proof that E is near zero, the measured pair weights are rich, forced pins cover the frequency span, or balanced cancellation ratio eta>=c/log N persists on every unresolved actual target-containing node. Sparse nearly Sidon supports can have almost no multiple pair predictions; other spectra can make the above conditions fail. This theorem provides exact structural tests and safe progress, not a universal solver. No NP inclusion asserted.

Pure mathematics; no new experimental stock in this main proof.

Parent independent fixed-control verification: on the existing analytic n6 ten-row actual source's full exact defect spectrum, all 63 nonzero frequencies z and both signs (126 actual affine slices) were checked by direct conditional truth-table Fourier recomputation. Every updated mu, L, E matched the folding identity exactly. In denominator 64 the initial mu numerator is 80, L numerator208, and 2E numerator128 for threshold r=0. The same fixed stock supplied zero forced labels and zero negative branches, an honest no-progress control for this algebraic solver. No tuning or alternate stock search. The separate high-rank analytic force-control addendum validates the strict pair-decoding side, with its easy baseline explicitly stated.
