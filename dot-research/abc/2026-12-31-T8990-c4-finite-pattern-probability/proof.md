# Fixed-arity iid semialgebraic pattern occurrence admits a semialgebraic power surrogate

## Result and scope

Let X⊂[0,1]^d be a fixed compact semialgebraic support of positive Lebesgue volume, with iid law μ of density bounded above and below by fixed positive constants on X. Let R_(n,y)⊂X^r be any semialgebraic family of ordered r-point patterns with r fixed, real parameter n≥2 and arbitrary additional real parameters y. For each integer n, draw r independent color classes of n iid μ-points each. Let p_R(n,y) be the probability that some tuple choosing one index from each color lies in R_(n,y).

There is a single semialgebraic function s_R(n,y)∈[0,1] and an integer K depending only on the fixed format such that for every M>0,

    c (1+log n)^(-K) s_R(n,y) ≤ p_R(n,y)
         ≤ C_M (1+log n)^K s_R(n,y) + C_M n^(-M).

All constants are uniform over y and n≥2; the semialgebraic function can be chosen independently of M. It has bounded format when the input format is bounded. The same conclusion, with different fixed constants, applies if one instead draws n uncolored iid points and asks for an ordered pattern on r **distinct sample indices**. The proof includes arbitrary tiny or zero fibers; no lower bound on the unconditional pattern mass is assumed.

In particular along a fixed semialgebraic one-variable parameter path y=y(n), if the surrogate is eventually positive then p_R has a rational logarithmic power exponent, with denominator bounded by the format (including the path). If s_R is eventually zero, p_R is zero; the zero assertion follows by induction in the proof. This theorem is about fixed-size pattern occurrence, not arbitrary global set-cover or connectivity events.

The key is a finite descending-cardinality degree trimming. There is no growing number of pruning rounds or hidden long-range decision algorithm.

## 1. Uniform volume surrogate used as a subroutine

For a semialgebraic family A_z⊂[0,1]^m there exists a semialgebraic U(z)∈[0,1] with

    U≤vol(A_z)≤C_m U [log(e^m/U)]^(m−1),

using 0 on the right when U=0. The constant depends only on the dimension; the format is bounded from the input format. Brief proof: for m=1 use the exact length of the finitely many interval fibers, a semialgebraic function by cell decomposition. Inductively let f_z(u) be the last-coordinate fiber length and let W(z,t) be the (m−1)-dimensional surrogate of {u:f_z(u)≥t}. Set U(z)=sup_(0<t≤1)tW(z,t), semialgebraic by the first-order least-upper-bound formula and quantifier elimination. Layer cake gives U≤vol(A_z); when U>0, integrate t≤U trivially and t>U using W(z,t)≤U/t and monotonicity of x[log(e^(m−1)/x)]^(m−2). The result is the stated log power. When U=0 all positive level sets have measure zero, so the fiber has zero volume. All operations have bounded fixed formula format and effective quantifier elimination; arbitrary real coefficient values are allowed.

Products μ^m have comparable densities to Lebesgue on X^m with constants depending only on the fixed m and μ. Thus the same surrogate has cU≤μ^m(A_z)≤C U log(e^D/U)^(D−1), where D=dm is its ambient Euclidean dimension. We use this after restricting fibers to X^m. In particular, for fixed integer a≥1:

- U≥n^(-a) implies μ^m(A_z)≥c n^(-a).
- U<n^(-a) implies μ^m(A_z)≤C (1+log n)^(D−1) n^(-a), by monotonicity of x log(e^D/x)^(D−1) on [0,1].
- For any desired M>0,
  min(1,n^a μ^m(A_z)) ≤ C_M (1+log n)^(D−1) min(1,n^a U)+O(n^(-M)).
  Indeed split at U=n^(-L) with integer L>a+M+2; below it the product is O(n^(a−L)(1+log n)^(D−1)). The lower bound min(1,n^a μ^m)≥c' min(1,n^a U) always holds.

All estimates are uniform in z, including a conditional fixed tuple of points. The third estimate's constants may depend on M but the surrogate U does not.

## 2. Conditional overlap second-moment lemma

Suppose A⊂X^l is any measurable relation, and l independent color classes each contain n iid points. Let a=μ^l(A), let Z count its realized ordered colored tuples, and for J⊂[l] let

    a_J(x_J) = ∫ 1_A(x_J,x_(J^c)) dμ^(l−|J|)(x_(J^c)).

Assume for each nonempty proper J a uniform bound a_J≤B n^(-(l−|J|)), B≥1. Then

    E Z = n^l a,
    E Z² ≤ (E Z)² + (2^l−1) B E Z,
    Pr(Z>0) ≥ (E Z)/(E Z+(2^l−1)B) ≥ c_l B^(-1) min(1,E Z).

The last formula includes Z=0 (then use probability zero). The upper bound Pr(Z>0)≤min(1,E Z) is trivial.

Here is the overlap calculation. An ordered pair of index-tuples has a uniquely determined overlap set J consisting of positions in which the same color uses the same sample index. For J=∅, all variables used by the tuples are independent and there are ≤n^(2l) choices, so the contribution is at most n^(2l)a²=(EZ)². For 0<|J|<l, condition on the shared x_J. The remaining variables in the two tuples use distinct sample indices even within each other color, hence they are conditionally independent. The joint probability is ∫ a_J² dμ^|J|. There are at most n^(2l−|J|) index pairs with this exact overlap. Since ∫a_J=a and a_J≤B n^(-(l−|J|)),

    n^(2l−|J|) ∫a_J²
        ≤ n^(2l−|J|) (B n^(-(l−|J|))) a
        = B n^l a = B E Z.

For J=[l] the two tuples coincide, contribution exactly EZ. Summing the at most 2^l−1 nonempty overlap choices gives the stated second moment. Cauchy–Schwarz (Paley–Zygmund at threshold zero) yields the probability inequality. In particular, if EZ≥c>0 then success probability≥c'/B. No assumptions about projection degrees besides the stated pointwise bounds are used.

## 3. Finite descending-cardinality trimming

Prove the main theorem by induction on r. For r=1, p_R=1−(1−μ(R))^n is comparable by absolute constants to min(1,n μ(R)). Choose s_R=min(1,n U_R) and use §1. This also shows p_R=0 if s_R=0.

For r≥2, enumerate the nonempty proper subsets I of [r] in decreasing size order (ties arbitrary but fixed). Start with current relation A=R_(n,y). At step I take the semialgebraic volume surrogate W_I(n,y,x_I) for the fiber A_{x_I} in the remaining r−|I| coordinates. Define

    H_I(n,y) = {x_I∈X^|I|: W_I(n,y,x_I)≥n^(-(r−|I|))}.

Keep this H_I as a separate lower-arity pattern family; then replace A by

    A \ {x∈A:x_I∈H_I}.

The relation before removal and the relation afterward are both semialgebraic. There are exactly 2^r−2 steps, independent of n. Write A_final for the final remainder and a_final=μ^r(A_final).

After the step for any nonempty proper J, the current and all subsequent relations have the uniform conditional fiber bound

    μ^(r−|J|)(A_{x_J}) ≤ B n^(-(r−|J|)),
    B=C(1+log n)^(dr−1).

Indeed if x_J∈H_J its fiber is now empty and forever remains empty; otherwise W_J was less than its threshold, and §1 gives this bound for the old fiber, which can only shrink. One common B≥1 works for every step by enlarging C.

We now justify why every removed projection has an actual probability contribution to occurrence of the original relation. Fix a step I and let A_before be the relation just before removing H_I. On the event that the I color groups realize some tuple in H_I, choose the first such ordered tuple lexicographically by its **sample indices**. This selection is a measurable deterministic function only of these I color groups, which are independent of all complement groups. Conditional on these groups and the selected actual x_I, extension to A_before is an l=r−|I|-color occurrence event. Its expected number of extensions is

    n^l μ^l((A_before)_{x_I}) ≥ c>0

by the defining high surrogate threshold. For each nonempty proper J'⊂[r]\I, the subset J=I∪J' was processed earlier because |J|>|I|. Its fiber bound therefore still holds in A_before, so the conditioned relation satisfies precisely the bounds of §2: each partial fiber has measure≤B n^{-(l−|J'|)}. If l=1 no proper subsets are needed. Thus conditional extension probability≥c'/B uniformly for every possible chosen high tuple, even if it was selected in a very biased way. Integrating over the I groups gives

    p_R ≥ (c'/B) p_(H_I).

The witnesses in the other colors have not been used to choose the high tuple, which is essential for the conditional iid calculation. This argument does not rely on different high I events being independent.

For the final remainder every nonempty proper subset's conditional fiber is bounded, so applying §2 to A_final gives

    p_R ≥ c_r B^(-1) min(1,n^r a_final).

Conversely, any realized tuple of R either survives all the removals or was deleted at one of the finitely many steps I, in which case its I projection realizes H_I. The union bound therefore gives

    p_R ≤ min(1,n^r a_final) + Σ_I p_(H_I).

These two comparisons prove that up to common logarithmic factors the original occurrence event is controlled by only the final tuple count and finitely many smaller-arity occurrence probabilities. The striking point is that removing all larger projection degrees first makes high lower-arity tuples extendible with nonnegligible conditional probability; simply using high degrees of the *original* relation, without this order, would be wrong.

## 4. Semialgebraic surrogate and uniform additive errors

For each H_I invoke the induction theorem at arity |I| to obtain its fixed semialgebraic s_(H_I). Set

    s_R(n,y) = max( min(1,n^r U_final(n,y)), max_I s_(H_I)(n,y) ),

with U_final the volume surrogate for A_final in X^r. This is semialgebraic, valued in [0,1], with a fixed finite formula tree whose depth is at most r. Its format bound follows by fixed repeated quantifier elimination in dimension depending only on the input format, and is independent of n,y. The density μ does not enter the semialgebraic definitions (only comparability constants).

The lower bounds of §3, the §1 lower count estimate, and inductive probability lower bounds give c (1+log n)^(-K) s_R≤p_R for sufficiently large fixed integer K depending on the fixed format. The upper comparisons give the reverse estimate with C_M (1+log n)^K s_R+O(n^(-M)): in the final count estimate choose the small-volume threshold L>r+M+2 as in §1, so multiplication by n^r preserves the required tiny error. Invoke the inductive upper estimate for each H_I with this same desired M. The number of summands is fixed (not n^r), so the finite additive errors remain O(n^(-M)). This also explains why no n-dependent recursive branching can accumulate unbounded error. If all terms in s_R equal zero, U_final=0 and all s_(H_I)=0; the remainder has zero product measure and the smaller-arity events have probability zero by induction, hence p_R=0 exactly.

The positive univariate semialgebraic growth statement follows by standard one-variable real algebraic/Puiseux leading order with rational exponent and bounded-format denominator. Given such a path choose M larger than the magnitude of the resulting power order; the additive error is negligible and the multiplicative logs do not change the exponent. This exponent may be negative or zero (probabilities are ≤1).

## 5. Distinct-index uncolored stocks

Write p_col(n,R) for the probability with r groups of n samples each, p_unc(n,R) for n total uncolored iid samples and r distinct positions. The relation R can itself depend on n; in the comparisons below hold that same R fixed, regardless of comparing other group sizes.

For n≥2r, set m=floor(n/r). Deterministically split the uncolored iid sample into r disjoint groups of m, possibly ignoring leftover points. A colored witness is an ordered distinct-index witness, so p_unc(n,R)≥p_col(m,R). Partition each n-sized color group into ≤2r+1 blocks of at most m points (pad any last block with independent samples if necessary). Any realized r-tuple lies in some combination of r blocks. The union bound gives

    p_col(n,R) ≤ (2r+1)^r p_col(m,R).

For the reverse comparison independently label each of the n uncolored points uniformly by one of r colors. Conditional on the existence of an uncolored tuple, choose the first by distinct index order; its probability of getting exactly the prescribed colors is r^(−r), independent of stock. Thus the random-colored uncolored tuple event has probability ≥r^(−r)p_unc(n,R). Given color counts, the groups consist of independent iid μ draws and each count≤n; padding to n per color can only increase the event. Hence p_unc(n,R)≤r^r p_col(n,R).

These constant-factor inequalities prove the theorem for uncolored distinct realizations. Small n<2r may be excluded from asymptotic use; no assertion that an r-distinct tuple exists when n<r is needed. If a desired event admits coincident witness roles, split into the finitely many partitions of roles, identifying roles within each block and then requiring distinct sample indices across the blocks. Each relation so obtained is semialgebraic of fixed arity≤r. The union event probability lies between the maximum of their probabilities and their sum, so taking the maximum of their surrogates handles all such cases.

## 6. Scope and conceptual implications

The proof yields a genuine finite-dimensional positive result for local existential semialgebraic events with any fixed number of sample roles, including sparse events far below ordinary first-moment scales. It uses degree-trimming plus conditional second moments rather than assuming independent potential tuples, which can fail dramatically when many tuples share one very rare witness.

The volume surrogate is elementary on top of Tarski–Seidenberg and semialgebraic cell decomposition; refined log-analytic volume integration is classical (Lion–Rolin 1998, https://www.numdam.org/item/AIF_1998__48_3_755_0/). We make no priority claim for the underlying probability techniques in isolation. This package does not assert a global bounded-degree representation of all outsider absence events or arbitrary cover optimization. The intended next use is cumulative small-window occupancy for physically stock-dependent min-of-witness widths, where direct lower packing removes the absence condition rather than approximating it.
