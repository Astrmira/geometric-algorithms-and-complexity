# Measured signed degree-r dense objective approximation on an actual odd chart

2026-12-28 C7. A bounded-degree extension of the earlier signed quadratic derivative-sampling LP. The usual dense-CSP sampling/linearization idea (Arora–Karger–Karpinski) is standard; the contribution here is a self-contained measured sparse tensor variance criterion, prefix-residual LP and actual physical objective/trim integration. This is not a claim of a new classical dense-CSP theorem, of generic smooth coefficients, of a favorable actual basis, or of a generic B2 solver.

## 1. Actual odd chart and physical weight separation

Let a proper square cubic native stock have N actual row/material IDs, N divisible by 3. D(x) counts actual even-parity rows; for a legal word W(x)=sum of its actual material bits ≤N/3, D=0 iff every actual row has exactly one selected material. Suppose a verified actual affine odd chart has parameters b∈GF(2)^d and readouts x_i=a_i+ell_i·b. The chart contains every exact target (or is a branch that contains one if one exists, when all branches are considered), and every chart word is odd on every original actual row. These are necessary premises, not an inferred low-support acquisition.

Group identical actual normals ell, with actual offset counts n0,n1. Their physical weight contribution is min(n0,n1) plus a nonnegative residual term of weight |n0−n1| times the evaluation bit or its complement. Opposite-offset pairs cancel only in this objective; their material IDs and actual original rows remain. Zero normals contribute fixed constants.

For a given chosen basis and retained support cap r, drop ONLY nonnegative residual objective terms on normals of support >r, with measured total weight H_net. Retain every constant contribution. For every actual chart parameter,

    W_low(b) ≤ W(b) ≤ W_low(b)+H_net.                               (1)

No physical row or coordinate discarded from the actual chart/opportunity to verify.

Set z_j=1−2b_j. For a retained nonzero normal J⊆[d] of support h≤r, its residual term is w_J(1±prod_{j∈J} z_j)/2. Combining constants gives exactly a signed multilinear polynomial

    W_low(b)=C + sum_{h=1}^r sum_{J⊆[d], |J|=h} c_J prod_{j∈J}(1−2b_j),       (2)

where each c_J is a signed half-integer actual residual weight and distinct J are aggregated first. This avoids the 3^r coefficient inflation of expanding every character into ordinary bits. More generally the theorem below works for any explicitly supplied signed rational multilinear objective in variables phi_j(y)=y_j or 1−2y_j, on 0≤y_j≤1. In both cases phi_j is affine and |phi_j|≤1. Independent rounding of y to actual binary bits has E phi_j=phi_j(y), so expectation equals the multilinear objective on the fractional point.

A coordinate appearing in no degree≥2 nonzero retained monomial can independently minimize its unary contribution (free coordinates arbitrary), adjust C, and remove it from the active approximation variables; its influence on high support terms remains covered by (1). Reindex the remaining active coordinates [n]. No higher-order monomial ⇒ exact unary solver. Otherwise 2≤n≤d. Use no random guessing on inactive coordinates.

## 2. Increasing-prefix recursion, suffix estimates and exact error certificate

Group monomials by degree h. Within each h choose the sorted increasing representation j1<...<jh of each monomial. Build its actual prefix trie: each node I=(j1,...,jd) is a prefix of at least one nonzero term, including empty root in each degree and leaves (full monomials). The size is ≤1+h times the number of nonzero degree-h monomials. Zero branches need not be stored. For a node define its suffix polynomial

    f_I(y)=sum_{J extending I, |J|=h} c_J prod_{j∈J\I} phi_j(y).
    f_I(y)=sum_{Ij child} phi_j(y) f_{Ij}(y)       (nonleaf),
    f_J(y)=c_J                                   (leaf).

Take f_empty for each degree and sum with C. Degree-one terms can be kept exactly as unaries (no estimated nonleaf prefix). Precompute all leaves' exact hat f_J=c_J. We only need estimates hat f_I of f_I(y*) for NONEMPTY, NONLEAF prefixes, at one unknown optimum binary y* of W_low.

Given any proposed estimates, define the affine top objective

    F(y)=C + sum_{degree roots empty} sum_{j child of empty} phi_j(y) hat f_j,

and for each nonempty nonleaf prefix I the affine residual

    R_I(y)=hat f_I−sum_{Ij child} phi_j(y) hat f_{Ij}.

Every prefix occurs with its own degree h; a suffix index may be reused in different terms but there is exactly one parent for each nonempty node of its degree trie. By recursive expansion all leaf residuals vanish and

    W_low(y)−F(y) = − sum_{h} sum_{I nonempty nonleaf in trie h}
                                  (prod_{j∈I} phi_j(y)) R_I(y).

In particular for EVERY fractional y∈[0,1]^n,

    |W_low(y)−F(y)| ≤ sum_I |R_I(y)|.                              (3)

This is the exact prefix telescoping, not an approximate derivative of the nonlinear objective or a claim of LP integrality.

Solve exact rational LP

    minimize F(y)+sum_I e_I
    0≤y_j≤1, e_I≥0, e_I≥R_I(y), e_I≥−R_I(y).

A finite upper bound on each e_I can be added, e.g. 1+|hat f_I|+sum_children |hat f_{Ij}|; it permits every optimal residual value and makes the polytope compact. LP size polynomial in explicit trie/estimate data and rational bit sizes. For fixed optimum y*, put eI* = |hat f_I−f_I(y*)| (zero at every leaf), and E=sum over nonempty nonleaf prefixes eI*. The estimate at top children differs from the true linearized expression at y* by at most sum of their eI*. Every residual at y* is bounded by eI* plus sum child eIj*, since |phi_j|≤1. Each depth-one nonleaf error occurs once in F and once in its own residual; every deeper nonleaf error once in parent's residual and once in its own. Thus the objective of the LP at y* with exact residual slacks is ≤W_low(y*)+2E. Bound (3) says LP value is ≥true multilinear objective at its fractional solution. Consequently a good family of estimates with E≤ηN/2 gives a fractional y with

    W_low(y)≤min_binary W_low+ηN.                                  (4)

Derandomize independent rounding by exact conditional expectation: evaluate the actual remaining multilinear expectation with fixed bits and fractional means; it is the probability-weighted average of the expectations after the next bit 0 and 1. Choose one no greater, finish all bits. Every evaluation is explicit monomial list arithmetic; because distinct variables within each term, expected products factor. This returns an actual binary vector whose W_low is no larger than the fractional value. All estimates, even guesses inconsistent with any actual binary optimum, are safe as algorithms producing verified binary candidates. Take the best true W_low across enumerated guesses.

## 3. Deterministic sample families and tensor variance

Pad active coordinates to q=2^ceil(log2 n)<2n (or q=n if n power of two), dummy coordinates have zero coefficient tensor entries. Index by GF(q). Construct field by standard testing of monic binary irreducibles of degree log2 q; brute enumeration is polynomial in q (polynomial gcd/power tests). Choose integer 1≤s≤q and s distinct field positions t_1,...,t_s. For each absolute monomial position l=1,...,r use an INDEPENDENT affine sample sequence

    X_{l,u}=alpha_l t_u+beta_l,   u=1,...,s,

where uniform alpha_l,beta_l include alpha_l=0. Within each batch, individual draws uniform and any two different sample positions independent; different batches independent. Enumerate every q^(2r) choice of affine pairs and all 2^(rs) guesses of the actual binary values at sampled coordinates, including dummy values (can take dummy zero for a true compatible guess). A repeated sampled physical coordinate may be guessed inconsistently; harmless, and actual optimum guesses occur in this enumeration.

For a proof, fix unknown optimum y* and its true sampled labels. Define empirical multiplier vector for each batch l:

    w_{l,j}=(q/s) times # occurrences of j in that batch,
    Z_l=w_l−1.

By pairwise independence within batch,

    E w_l=1,
    Cov(Z_l)=(q I_q−J_q)/s,

where J_q is the all-ones matrix. E.g. for one uniformly chosen categorical vector q e_X, covariance is q I−J; averages of s pairwise independent copies scale by 1/s. In particular this is PSD with operator norm ≤q/s. Z_l are independent across batches. Signed labels do not alter this covariance, since the fixed y* factors are included in the deterministic coefficient tensor below.

For prefix I length d in homogeneous degree h, put k=h−d. Its ordered suffix coefficient tensor C_I indexed by q^k coordinate tuples is c_J at the UNIQUE increasing extension J, zero otherwise (including repeats, a coordinate violating order, or dummy). Let

    A_I(j_{d+1},...,j_h)
      = C_I(tuple) prod_{l=d+1}^h phi_{j_l}(y*).

Then f_I(y*)=sum_all A_I. Estimate from sampled labels by the tensor empirical sum

    hat f_I= sum_tuple A_I(tuple) prod_{l=d+1}^h w_{l,j_l}.          (5)

This is computable from guesses: use their empirical label multipliers in each batch instead of the true phi values. Equivalently sum over s^k choices of sample positions, coefficient times product of guessed phi labels times (q/s)^k. No need materialize the tensor: with explicit monomial list evaluate each ordered suffix using the per-batch label-weighted count at each coordinate, accumulate along its prefixes. For correct guess, (5) is unbiased. The following uniform bound is independent of y*.

For every nonempty subset U⊆{d+1,...,h}, define the nonnegative tensor

    B_{I,U}(j_U)=sum_{j_{U^c}} |C_I(j_{d+1},...,j_h)|,
    L_{I,U}=sum_{j_U} B_{I,U}(j_U)^2.

Here U^c is complement within the suffix positions. Define measured variance bound

    V_I(s)= sum_{empty≠U⊆suffix} (q/s)^|U| L_{I,U}.               (6)

Proof: expand prod w_l=prod(1+Z_l) in (5). The error is the sum over nonempty U of contraction of the tensor A_I marginalized over U^c against prod_{l∈U} Z_{l,j_l}. Two different U-terms have zero cross expectation because one independent centered batch appears in exactly one term. For any U, its squared expectation is the quadratic form of the marginalized A_I under the tensor product of the covariances Cov(Z_l), whose operator norm ≤(q/s)^|U|. The absolute marginalized A_I is bounded entrywise by B_{I,U}, since |phi|≤1. Hence E error²≤V_I(s). This uses only independent batches and within-batch pairwise independence, not higher-order independence, positivity of signs, or a typical optimum.

Thus by Cauchy–Schwarz per node and linearity across nodes,

    E[sum_I |hat f_I−f_I(y*)|] ≤ A(s) := sum_I sqrt(V_I(s)).        (7)

No independence between different prefix estimates is required. All L_{I,U} are measured rational numbers from the actual coefficient list; for each monomial and its prefixes/subsets, accumulate absolute c by key (h,I,U,j_U), then sum squares. Complexity O(poly(r) 2^r × number of input monomials), not dense tensor materialization. The bound is conservative if signed cancellations reduce variance or if the actual suffix law is simpler.

If A(s)≤ηN/2, at least one enumerated batch tuple with the correct optimal bits has total error E≤ηN/2, so §2 proves deterministic additive ηN. For mechanical certification, use rational upper bounds on each nonnegative square root by bisection or exact integer arithmetic, with sum precision finer than any prescribed rational margin. Only accept if the resulting rational sum ≤ηN/2; conservative failure is UNKNOWN for this criterion, not native NO. Can instead choose s from a sufficient explicit inequality as below. A(s) is nonincreasing in s. If no useful s≤q, use exact enumeration 2^n (or report criterion cap failure); no efficient generic fallback claimed.

## 4. Explicit measured runtime and dense sufficient condition

With certified s≤q, enumerate q^(2r) sample families and 2^(rs) guesses, each polynomial-size rational LP and exact rounding. Explicit estimates have rational bit length bounded by polynomial in input coefficient bits, r log q, log s, and trie size: denominator introduces at most s^r times coefficient common denominator. All LP coefficients rational of those sizes; ordinary exact rational LP and conditional evaluations have polynomial bit complexity in the explicit instance sizes. Thus measured runtime, including computing (6), is

    2^{O(r log q + r s)} poly(input length, n, r, rational bit length).

This is polynomial for fixed r,s (even when the full GF2 chart nullity is large), quasipolynomial when r(log q+s)=log^{O(1)} N and the explicit coefficient list/input is polynomial size. For fixed r and s=O(log N), polynomial. If s>q is required by a bound, 2^n≤2^s is a trivial exact fallback consistent with such an exponent, not an independent tractability guarantee.

For a simple sufficient density calibration, suppose |c_J|≤C_h independently for every degree h monomial (zero absent entries satisfy this too). For a prefix of depth d≥1, k=h−d, a U with u=|U| has at most n^u nonzero tensor cells, each absolute marginal ≤C_h n^{k−u}. Hence

    L_{I,U}≤C_h² n^{2k−u},
    sqrt(V_I(s))≤C_h n^k sqrt((1+2/s)^k−1),

since q≤2n. There are ≤n^d prefixes of depth d. Put

    L_r = sum_{h=2}^r (h−1) C_h n^h.

Then A(s)≤L_r sqrt((1+2/s)^(r−1)−1). For s≥2(r−1), this is at most L_r sqrt(6(r−1)/s), using (1+x)^k≤exp(kx), exp(v)−1≤e v≤3v for 0≤v≤1. If L_r≤κN and r≥2, choose

    s≥max(1, 2(r−1), 24(r−1) κ²/η²)

rounded upward, or exact fallback if s>q. Then 2A(s)≤ηN. Fixed degree and fixed κ,η give constant sample count. This is measured dense-smooth coefficient scaling relative to the actual physical N, not a statement that arbitrary sparse charts have L_r≤κN. The tensor criterion (6)–(7) can be much sharper for nonuniform inputs. The preceding quadratic row-Frobenius method remains useful and may have better constants; this theorem's advantage is arbitrary bounded arity without pairwise conversion.

## 5. Actual legal gap and scope

Recovered parameter is always an actual chart word, hence all original rows odd before trim. From (1), (4),

    W(output)≤min_chart W + H_net + ηN.                            (8)

On an exact YES surviving this chart, min_chart W=N/3 because every original row of any chart word has odd count 1 or 3, so 3W=N+2Q3≥N, and exact target attains equality. Delete exactly W−N/3 selected actual material IDs arbitrarily; this is a nonnegative integer, since N divisible3 and W≥N/3. Before deletion D=0 (all rows odd). Each deletion toggles the parity of at most three original actual rows. Therefore final actual legal output satisfies

    D_legal≤3(W−N/3)≤3(H_net+ηN)                                 (9)

on true YES. This is the parity-defect D used by the native problem, not an absolute residual sum. All row counts and legal weight physically verified. More generally (8) is an additive odd-weight approximation relative to the same actual chart.

For fixed epsilon>0, if certified high-support residual mass H_net and chosen accuracy η give 3(H_net/N+η)<epsilon, and measured sampling parameter has the claimed complexity, this gives a deterministic YES-versus-legal-D≥epsilon N fixedgap solver on that measured class (or union of target-preserving branches, with the corresponding aggregate runtime). If the result is legal D<epsilon N, excludes gap NO; if result does not meet threshold under these guarantees, exact YES impossible, so promise NO. Outside the promise a positive small D is only a near word. No generic favorable basis, low residual mass, tensor density, or low cap r. No new raw stock; algebraic derivation and actual verification requirements only.
