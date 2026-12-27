# Deterministic acquisition of the rank-two wedge span by exact Fourier rank counting

## 1. Actual coefficient-space setting and dual pairing

Use the prior actual symmetric affine dominance bank after verifying its full local response inclusion tables. Let L be the full actual allowed coefficient direction space, with its verified independent binary parameter chart, and let V be the image of L under its INTERNAL symmetric zero-diagonal matrix direction map. Write V⊆Alt_d(F2), where d is the number of actual functional labels, and Alt_d consists of symmetric zero-diagonal d-by-d matrices. Let c be the codimension of V in Alt_d (ambient dimension m=binom(d,2)). Compute C=V^⊥, an actual linear annihilator of dimension c, under the upper-triangular coordinate pairing

    <B,M> = sum_{i<j} B_ij M_ij.

This pairing is nondegenerate; identify dual forms with alternating matrices. For binary vectors u,v let u∧v=u v^T+v u^T, and note <B,u∧v>=u^T B v. Every nonzero rank-two alternating matrix is such a wedge (earlier elementary two-column decomposition); all wedges have rank at most two. The desired exact span is

    W = span{u∧v : u∧v∈V}.

It may be strictly smaller than V, as in the exact codimension-three algebraic counterexample. We now acquire W deterministically, not just by earlier high-probability wedge sampling. No guarantee that c is small on generic actual physical charts is made.

## 2. Exact full Fourier count

For any alternating dual form D, count all ORDERED pairs (u,v)∈F2^d×F2^d satisfying B(u∧v)=0 for all B∈C and D(u∧v)=1. Denote this nonnegative integer by N_D. The product of zero-character indicators for a basis of C and the one-character indicator for D expands to

    N_D = 2^(−c−1) [
          sum_{B∈C} sum_{u,v} (−1)^(u^T B v)
        − sum_{B∈C} sum_{u,v} (−1)^(u^T (D+B) v) ].

The normalization is exact: membership in V contributes the orthogonality average over the c-dimensional dual C; prescribing D=1 contributes (1−character(D))/2. This expansion is valid also if D∈C (then the two sums agree and N_D=0). Each term is an ordinary real sign evaluated from a binary exponent.

For a fixed binary d×d matrix M,

    sum_{u,v} (−1)^(u^T M v) = 2^(2d−rank M).

Indeed for any fixed u, the sum over v is 2^d iff M^T u=0 and zero otherwise, by exact cancellation of a nontrivial binary linear character. There are 2^(d−rank M) such u. Hence the count is exactly

    N_D = 2^(−c−1) [
          sum_{B∈C} 2^(2d−rank B)
        − sum_{B∈C} 2^(2d−rank(D+B)) ].

Equivalently divide out 2^(2d) to get the earlier rank-enumerator probability. All terms are exact powers of two, with integer numerator divisible by the denominator. D belongs to W^⊥ iff N_D=0: vanishing means no admissible wedge has D-value one, exactly the annihilation of every generator. This tests membership in the annihilator of the desired rank-two span by 2^c polynomial-size Gaussian rank evaluations. Negative count would indicate a computational error, not a possible exact result.

## 3. Exact conditional counts under fixed bits and deterministic witness

To construct a witnessing admissible wedge outside a current span, the same Fourier sum can be evaluated on any product subcube with arbitrarily prescribed coordinates of u and v. In particular this includes every prefix of one fixed coordinate order on their combined 2d bits. Restrict a single matrix term u^T M v to those prescribed values. In the free u and v variables it is exactly

    u_f^T M_f v_f + a^T u_f + b^T v_f + gamma,

where M_f consists of the original free-u row indices and free-v column indices; a,b,gamma are computed by substitution of the actual fixed bits. The two free sets may differ and can be empty. We do NOT assume M_f symmetric or square after restriction.

Sum the sign over v_f first. For fixed u_f, the result vanishes unless M_f^T u_f=b over F2; if equal, it is 2^|v_f| times (−1)^(a^T u_f+gamma). Solve this affine linear equation on u_f exactly. If inconsistent the total is zero. If consistent with particular u_0 and homogeneous direction space H, the sum of (−1)^(a^T u_f+gamma) over its solutions is zero when a is not orthogonal to H, since translation by an odd-character direction cancels pairs. Otherwise it is exactly (−1)^(a^T u_0+gamma) 2^dim H. Multiply by 2^|v_f|. This formula handles all empty-free-set cases, including a single fully prescribed pair.

Use this signed integer evaluation for each matrix B and D+B in the same Fourier expression of §2, with the same denominator 2^(c+1). The result is the exact integer count of detecting pairs within the prescribed subcube. There is no stochastic approximation or conditioning on a hidden physical target. Each term requires polynomial exact affine binary linear algebra and integer powers of two. Bit lengths are polynomial (at most O(d+c) for sums of 2^(c+1) terms of magnitude at most 2^(2d)).

If the initial count N_D>0, fix the bits of u and v one at a time in any deterministic order. Evaluate the conditional count with next bit zero; if positive keep zero, otherwise keep one, whose count must be positive because the two disjoint subcube counts sum to the current positive count. After all bits are fixed, the unique actual pair has count one. Compute its true wedge M=u∧v, verify M∈V and <D,M>=1 explicitly. This is a deterministic exact witness construction in O(d 2^c poly(d)) arithmetic, with no cap yielding false absence.

## 4. Compute the complete W using dual basis tests

Maintain a span G⊆W generated by independent ORIGINAL admissible wedges already acquired; initially G={0}. Compute an exact basis of G^⊥ in the m-dimensional alternating matrix coordinate space. Test N_D for each actual basis vector D by §2.

- If every count is zero, every basis vector of G^⊥ annihilates every admissible wedge. Then by linearity G^⊥⊆W^⊥. The reverse inclusion follows from G⊆W. Equality of annihilators proves G=W by nondegeneracy. This is an exact completeness certificate, not merely a lower bound on sampled dimension.
- Otherwise take a basis vector D with positive count. Use §3 to acquire its detecting actual wedge M∈V. Since D vanishes on G and <D,M>=1, M∉G. Keep this ORIGINAL rank-two direction, rather than a combination which could have higher rank, and increase the dimension of G by one.

There are at most m successful increases and one final completeness iteration, each with at most m basis-form tests and one conditional witness construction. Thus the full acquisition runs in deterministic 2^{O(c)} poly(d) arithmetic (explicitly a single 2^c factor times polynomial dimension/bit complexity). Since the c dual vectors and all input encodings are actual, this is independently checkable; it covers d=0,1 with empty alternating space and no wedge needed. It is stronger than the previous randomized 4^c sampling guarantee and does not require the high-dual-rank sufficient condition W=V. The measured intrinsic complement b=dim V−dim W is now EXACT.

## 5. Return to the actual complete coefficient-direction bank

Lift every acquired independent wedge through the true original coefficient map L→V by exact linear solve. Include a basis for its kernel (zero internal matrix directions, including intercept/retained-input freedoms). These lifts are independent modulo the kernel and have actual internal matrix rank at most two. Complete them to a basis of the full original coefficient direction chart. Exactly b=dim V−dim W complement directions remain. Every original full coefficient constraint and actual local dominance verification remains valid under this genuine affine reparameterization.

Enumerate the 2^b complementary parameter choices and apply the earlier rank-two per-parameter extension rank theorem to each. That later rank MAXIMIZATION step is randomized (global optimality with high probability, every returned rank and actual binary function bank exactly valid); the W-span acquisition just proved is deterministic. If c,b=O(log N), both acquisition stages together with polynomial-size actual table construction give a conditional randomized polynomial bank-rank maximization and valid principal-rank response compression. The actual amount of useful dimension collapse and cost of final full scenario/word solve remain separate parameters. If b large or tables expensive, no general efficient solver follows.

No assertion W=V in general, favorable codimension on generic native inventories, arbitrary source reduction, physical fixed-gap lower or NP inclusion. The algebraic method also applies to standalone alternating matrix spaces without any actual physical meaning; physical dominance consequences require the prior complete local full-response tests. Credit ordinary binary character orthogonality, bilinear Walsh sums by Gaussian elimination, and exact annihilator duality. No raw stock rerun.
