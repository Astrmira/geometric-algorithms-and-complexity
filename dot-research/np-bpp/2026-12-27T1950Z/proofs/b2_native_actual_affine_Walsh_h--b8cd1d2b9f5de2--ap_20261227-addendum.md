# Single popular Walsh difference: stronger high-energy binary-tree exact solver and paid one-chain fixed-gap construction
2026-12-27 | B4 | Pure mathematics | Improvement to the earlier high-additive-energy span proof

This addendum strictly improves the branching exponent in the earlier actual high-additive-energy Walsh span theorem. The whole popular span remains an interesting measured additive structural object, but it is not needed for support contraction: a SINGLE popular nonzero difference suffices. Consequently the fixed-energy-ratio conditional exact solver is polynomial, not merely quasipolynomial. A separate fixed-gap use follows only one branch and pays for its original parity constraints.

## 1. Actual Walsh spectrum and a single useful difference

On any verified nonempty affine truth chart over GF2, parameterized by t, write the integer counted defect of actual bounded-arity source rows as
\[
 D(t)=\sum_{u\in A}a_u(-1)^{u\cdot t}.
\]
Here A consists of the actual distinct nonzero-coefficient frequencies, with 0 adjoined even if its coefficient is zero; M=|A|. One computes this spectrum exactly by expanding each physical row defect (including its actual signed literal offsets), substituting the actual affine chart, and combining equal GF2 normals. Proper OR3/NAE3 row defects have at most eight frequencies per actual row and coefficients in (1/8)Z, and these bounds persist after any affine conditioning. The same argument applies to another verified physical constant-arity defect, with the corresponding finite denominator.

For each z compute
\[
 r(z)=|A\cap(A+z)|,\qquad {\cal E}(A)=\sum_zr(z)^2.
\]
There are at most M² ordered pairs to hash by their xor. We have r(0)=M and \(\sum_z r(z)=M^2\). Fix K>=1. At a node with measured high energy
\[
 {\cal E}(A)\ge M^3/K,\qquad M\ge 2K,
\]
the nonzero differences contribute
\[
 \sum_{z\ne0}r(z)^2\ge M^3/K-M^2\ge M^3/(2K).
\]
Since \(\sum_{z\ne0}r(z)=M^2-M\), there exists an actual nonzero difference z with
\[
 r(z)\ge\frac{M^3}{2K(M^2-M)}\ge M/(2K).
\]
We may simply take the deterministically tie-broken largest nonzero r(z), acquired by the actual pair scan. No zero-direction issue, no span lemma, and no guessed target sign are needed.

For z nonzero, its translation acts as a fixed-point-free involution. The r(z) actual elements with their mate present form exactly r(z)/2 disjoint unordered frequency pairs. On either nonempty affine slice \(z\cdot t=b\), a pair u,u+z becomes the same new linear character up to the known sign \((-1)^b\). Gaussian reparameterization identifies precisely pairs of old normals modulo span{z}. Each occupied pair merges to at most one character, including the zero orbit (which still contributes at most one adjoined zero even if it cancels). Thus on BOTH branches, after actual coefficient combination and removal of zero nonconstant coefficients,
\[
 M'\le M-r(z)/2\le(1-1/(4K))M .
\]
This bound does not assert L1 mass shrinkage, and is independent of signs. Crucially the restriction uses only one parity bit.

## 2. Conditional exact binary tree, strong complexity correction

At a node, use any available exact terminal: M<2K (enumerate the evaluations of an independent frequency basis, at most \(2^{2K}\)), constant defect, measured small rank, or measured small frequency-code excess. The latter means that the code of simultaneous frequency evaluations has codimension e in its q=M-1 coordinates; the minimum weighted number of wrong preferred labels can be obtained by syndrome DP in \(2^e\operatorname{poly}(N)\) with exact weight arithmetic and Gaussian preimage. All terminals optimize the actual defect over the current nonempty affine subspace.

Otherwise check the exact high-energy condition. If met, recursively solve the two parity slices above and take their actual minimum. If not met, mark UNKNOWN (or use another verified backend). Exact NO needs all branches resolved.

The depth of actual high-energy nodes is
\[
 k\le 1+\lceil4K\ln(M_0+1)\rceil,
\]
because each such edge contracts M by at least 1/(4K), and M is always at least 1. With M0=O(N) for constant-arity physical rows, the entire binary tree has at most \(2^{k+1}\) nodes. Thus if every unresolved nonterminal node actually satisfies the high-energy condition or one of the measured exact terminal caps, the solver costs
\[
 N^{O(K)}\operatorname{poly}(N)
\]
times the terminal factors (e.g., \(2^{O(K)}\) for small M or \(2^{O(\log N)}\) for the small-rank/codimension polynomial terminals). For absolute fixed K this is a deterministic POLYNOMIAL conditional exact solver, and for K=O(log N) and logarithmic-squared exact terminal caps it is strict deterministic quasipolynomial. This improves the earlier simultaneous popular-span branching bound exp(O(K² log²N)); the larger span is unnecessary for this algorithm.

The quantifier remains essential: high energy is checked on each unresolved actual restricted spectrum, not just the root. A large root additive cluster may disappear and leave a low-energy residual.

## 3. Paying for parity choices on the original truth cube

For near optimization a stronger kind of resource is available, unrelated to additive structure. Suppose D counts actual signed physical source clause failures, each physical truth bit occurring in at most c counted rows. The original domain is the full Boolean truth cube. If H x=b is any consistent bank of k independent parity pins on original truth bits, then ANY original truth word x* can be moved into this affine slice by flipping at most k actual truth bits. Indeed select k linearly independent columns of H (an invertible k by k submatrix), solve the discrepancy b-Hx* there, and flip the resulting subset of its actual coordinate bits. At most ck distinct physical rows can change their truth value, because only rows incident to at least one flipped bit can change. Consequently
\[
 \min_{Hx=b}D(x)\le \min_x D(x)+ck .
\]
This does not require the selected branch to contain an original exact target or the pivot correction word to be known.

Every independent nonzero current-chart parity acquired in Section 1 lifts to a linear form on the original truth cube, independent modulo all prior original pins; choose an actual affine extension of the current parameter linear form and substitute the correct offset. The pin count therefore remains exactly the cumulative independent rank k on the original variables. It is not counted as the number of affected Walsh labels. The cumulative correction lemma applies once to the final bank, independent of adaptively chosen branch signs; it does not assume that an unknown target was successively preserved.

## 4. Paid ONE-CHAIN fixed-gap algorithm

Fix a source threshold r0 (usually zero) and an acceptance threshold R>r0, and a fixed energy ratio cap K. Starting at the full physical truth cube, perform the same high-energy steps but retain just ONE arbitrarily chosen sign branch per acquired nonzero z, for example its zero evaluation branch. There is never an empty branch because the current parity is nonzero on the current free parameters. Any measured sign choice may be used; the proof does not depend on its selection.

At every current slice with total independent original pin rank k, a hidden original word D<=r0 guarantees a true word in the slice with
\[
 D\le r_0+ck .
\]
If an exact terminal is reached, solve it completely, inspect the original actual rows of the returned truth word, and accept only if D<=R. If the true exact terminal optimum exceeds r0+ck, the original full-cube r0-target cannot have existed. If a low-energy nonterminal is encountered, return UNKNOWN unless another verified backend resolves it. If r0+ck>R, the paid bound is no longer sufficient for gap acceptance; a verified good output is still acceptable but otherwise return UNKNOWN.

The chain has at most the k bound in Section 2, since each high-energy step consumes one independent parity. For bounded c and K=O(log N) the cumulative correction cost is O(c K log N)=O(log²N), hence negligible against any fixed positive linear source gap when the number of actual counted rows is proportional to N. The algorithm performs polynomial work per high-energy step, plus ONE measured exact terminal optimization. In particular a fixed-gap reduction image with constant c, this measured one-chain progress on all YES instances, and a polynomial exact terminal would give a conditional deterministic polynomial distinguisher. Unknown progress on a NO instance can simply be rejected in the associated promise decision if all YES instances are provably covered by the condition. The theorem does NOT prove that coverage condition.

There is no independent branch-guessing probability: the correction lemma is deterministic. The gain relative to the all-branch exact solver is an algorithmic structural condition checked only down one chain, not down all branches.

## 5. Initial preconditioned affine charts require their own physical correction chart

The full-cube proof must not be silently applied to a restrictive W-only or other affine chart. If the starting verified chart is \(x=x_0+L t\), the threshold target must already lie in that chart (or a separately proved physical gap-preserving projection into it is required). A flip of one free coordinate t_j changes the actual truth word by its physical tangent column L_j, which can move many original coordinates. Let b_j be the number of distinct original counted physical rows touched by support(L_j), measured from the original row incidence. For a cumulative independent k-row pin matrix H in the ORIGINAL free parameters t, choose an independent k-column basis of H using actual columns and these nonnegative weights. This gives correction bound \(C_k=\sum_{j\text{ in basis}} b_j\), or the smaller directly verified union of their physical row footprints. Any discrepancy is solved by the chosen k by k independent columns; the physical changed rows are a subset of that union. Hence the exact terminal comparison becomes r0+C_k. A minimum-sum basis can be found by the standard linear matroid greedy algorithm. It need not have small actual footprint.

For an even more general supplied tangent generator list whose GF2 span is the whole verified truth chart tangent, use its actual evaluations by the cumulative pins, with physical row footprints of the supplied masks. The same discrepancy solution applies. A solution in the chart remains in the chart after correction by these directions. The current rank and cumulative pin rows always refer to the original free parameters or equivalent verified tangent representation, not a changed array of aliases.

This makes the one-chain result safe on a preconditioned chart but does not give a general low-paid-cost theorem for such charts. In particular a W-only hard parity chart that excludes all original SAT targets cannot invoke the near comparator; and if counting NAE rather than actual OR, its threshold target must be appropriate to NAE. One may count the original actual bounded-arity OR defects restricted to a verified chart without assuming OR and NAE optima coincide.

## 6. Independent synthetic frequency-support diagnostics, scope

The root independently tested the earlier simultaneous-span energy identities on direct sums of declining additive subspaces. A synthetic frequency set with subspace dimensions 5,4,3,2,1 had M=58, energy-ratio cap 5, measured doubling 18.28, ambient frequency rank 15, and popular-span rank 12; its quotient support went to 5 then 1. A second with dimensions 7,6,5,4,3 had M=244, cap 6, measured doubling 78.29, frequency rank 25, and popular-span rank 18; quotient support went to 23 then 1. The exact pair/coset inequalities passed. These are useful algebra checks, not actual source spectra, not evidence that generic hard spectra persistently have high additive energy, and not a fixed-gap source experiment. No new stock or retuning is used.

This addendum corrects the complexity bound of the previous high-energy proof without invalidating its span result. The stronger single-difference theorem is entirely self-contained. The actual fixed-gap use requires only the one acquired chain, its measured cumulative correction cost and a genuine exact terminal, but none is asserted universal. No NP inclusion follows without proving a sufficient progress condition on all required source YES instances.

Independent root single-fold synthetic follow-up: the same support-only stocks attained the exact quotient cardinality M−r(z)/2 at every fold. M=58 reached 1 in 15 folds with maximum observed energy cap 7; M=244 reached 1 in 25 folds with maximum cap 12. The nonzero direction bound r(z)≥M/(2K) whenever M≥2K was independently confirmed. These are support-only tests, not true physical coefficient cancellation or evidence of the all-branch condition.
