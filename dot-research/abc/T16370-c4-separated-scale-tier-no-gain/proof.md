# Arbitrarily many completely separated scale tiers cannot improve the moderate iid pressure

## Main statement

Fix the singleton interval-guard model, integer d≥3 and 0<C<C_*=2^(1−d), A=C k^(d−1). Recall the exact moderate-spread iid capacity
  M=M_d(C)=max_{ν on [0,1/2]} E K_C(Q_1,...,Q_d),
  K_C(q)=min(∏q_i, C(1−min q_i)).
The unrestricted common iid curve is known exactly for d2 and at both endpoints in every arity; its interior in higher arity remains open.

Here we prove that any finite or arbitrarily increasing number of **completely separated scale tiers** still has asymptotic normalized capacity ≤M. This includes laws whose minimum-gap spread is arbitrarily large and violates moderation substantially; it is not merely the already proved moderate class.

More precisely, at each k choose a deterministic ordered tier assignment of the motif law (a partition into ordered labels with probabilities p_i, conditional density-budget laws arbitrary). Choose R_k→∞, R_k=o(k), with A/R_k→∞, e.g. R_k=√k. Require for d iid draws that, with probability 1−o(1), every cross-tier pair from lower tier i and higher tier j satisfies Aδ_i <R_k δ_j, while every same-tier pair satisfies Aδ_i ≥R_k δ_j in both directions. These are guaranteed, for example, by disjoint deterministic bands of minimum-gap scales satisfying all these inequalities literally. The tier count may depend on k. A countable tier partition is also allowed by taking finite truncations of its probability mass (errors in bounded objective at most d times discarded mass). We do not require independent tier-specific laws other than iid draws of the same overall law.

Under this separated-tier assumption the superior asymptotic normalized expected packing is at most M; the moderate one-tier construction already attains it. **Unrestricted scale relations with overlapping compatibility bands are not covered**: e.g. log scales 0,.6,1.2 with threshold 1 have same-neighbor relations not forming a partition.

## 1. General one-tiny promotion bound

This section does not need the tier assumption. Let δ_j denote the minimum gap of motif j, δ_D=max δ_j, and define the intrinsic volume-deficit statistic
  b_j=1−diam_j/(Aδ_j k),    q_j=min(b_j,1/2)∈[0,1/2].
For the realized tuple call an axis tiny if Aδ_j<R_k δ_D. Eventually at least one axis is nontiny since A>R_k. Put ε_k=R_k^(-1/2)→0. Let P be an optimal physical disjoint pack and p=P/k^d.

As proved in the endpoint theorem, a tuple with h≥2 tiny axes has p≤k^-2+d R_k/k=o(1), because fixing all non-tiny axes of total fixed width ≥δ_D bounds each remaining slice by 1+h R_k k windows. A tuple with no tiny axes has p≤K_C(q)+o(1) uniformly, by discarding nonnarrow guard uses, capping the remaining per-axis counts at k/2 using fixed slices and the unrestricted product bound, and the ordinary total-width cap.

Suppose exactly one tiny axis j is present. Discard every chosen window using a nonnarrow guard in a nontiny axis i, where nonnarrow means its gap ≥ε_k Aδ_i. Such a full width is ≥ε_k R_k δ_D. Since total selected width is at most d A k δ_D, only o(k^d) selected windows are discarded uniformly. In each nontiny axis the count N_i of remaining eligible narrow guards is bounded by k b_i/(1−ε_k), from the normalized volume deficit. We may now relax the tiny axis to all its original guards; no narrow condition on that axis is asserted.

Fix a particular eligible guard in every nontiny axis with eligible count N_i≤k/2. Project away these fixed intervals. The remaining axes include the tiny axis and every nontiny axis with N_i>k/2; relax them all to unrestricted singleton guards. Their projected sums must be disjoint. If there are at least two remaining axes, the previous universal product bound gives (k/2)^(remaining arity) possible choices. If only one remains (the tiny axis), then there is a positive fixed width from the other axes, which rules out adjacent choices and gives ≤k/2. Thus summing over fixed choices proves
  p≤(1/2)∏_(i≠j) q_i +o(1).                       (1)
Here the difference between min(N_i/k,1/2) and q_i costs only O_d(ε_k). The factor 1/2 for the tiny axis is essential; a bound merely counting all its k guards would lose it.

Every full window width is at least Σ_(i≠j)δ_i=Δ≥δ_D. The sum of the nontiny diameters is A k Σ_(i≠j)δ_i(1−b_i), while the tiny diameter ≤R_k k δ_D. Dividing the total-width bound by k^d Δ gives
  p≤C(1−min_(i≠j)b_i)+R_k/k^(d−1)
    ≤C(1−min_(i≠j)q_i)+o(1).                    (2)
This uses R_k=o(k) and d≥2; if δ_tiny is extremely small the cap remains uniform. The pruned windows have already been accounted for in (1), but (2) holds for the full pack.

Combining (1),(2), the correct upper on an exactly-one-tiny tuple is
  p≤K_C(q_1,...,q_(j−1),1/2,q_(j+1),...,q_d)+o(1).    (3)
We refer to this as *promotion in the comparison kernel*, not a change in actual sites or the actual tiny motif's intrinsic statistic. It deliberately forgets the tiny motif's volume deficit and permits the most favorable available half-count, hence is an upper rather than a construction. Together, the three cases form an elementary general scale-aware upper:
  no tiny: original K; exactly one tiny: promoted K; ≥2 tiny: zero;
with uniform o(1). An arbitrary scale relation may not be simplified into complete tiers, so this alone does not imply the unrestricted equality.

## 2. Algebraic two-group capacity lemma

The following lemma is the critical probabilistic inequality. Let d≥3, ν_H and ν_L be any two probability laws on [0,1/2]. Write
  M_H=E K_C(Q_H^d),    M_L=E K_C(Q_L^d),
  T_H=E K_C(1/2,Q_H^(d−1)).
For every p∈[0,1] with q=1−p,
  q^d M_H + p^d M_L + d p q^(d−1) T_H ≤ M.       (4)
The expression corresponds to all-upper, all-lower, and exactly one lower promoted respectively, with all other cross events discarded. It is valid for any lower law, even if it is itself replaced by an abstract number ≤M.

Proof. Clearly M_H,M_L≤M. Also T_H≤C since every K_C≤C, and M≥x^d=C(1−x)≥C/2 by the homogeneous lower/root ansatz with x≤1/2. Hence T_H≤2M.

If T_H≤M, then (4) follows because q^d+p^d+d p q^(d−1) is at most one (they are disjoint binomial probabilities). Otherwise T_H>M.

If p≥1/2 then p≥q. The binomial identity for the missing mixed probability gives
  1−p^d−q^d = Σ_(j=1)^(d−1) binom(d,j) p^j q^(d−j)
             ≥ d p q^(d−1)+d p^(d−1) q
             ≥ 2d p q^(d−1),
since j=1 and j=d−1 are distinct for d≥3. Thus (4) follows from T_H≤2M. This argument does not generalize via the same steps to d2 (where the two terms would be the same), which has its independent exact theorem.

If p≤1/2, consider the genuine moderate comparison law
  ν' = q ν_H + p δ_(1/2).
Its exact expected K_C is at most M. Expanding by the number of 1/2 marks drawn, the zero and one replacement terms are exactly q^d M_H and d p q^(d−1) T_H. The term with two replacements is
  binom(d,2) p² q^(d−2) T_2,
  T_2=E K_C(1/2,1/2,Q_H^(d−2)).
We claim T_2≥T_H/2. Couple the same high iid variables and replace one additional chosen q∈[0,1/2] by 1/2. The product in K can only increase. The cap C(1−min q) can decrease, but both its old/new values lie in [C/2,C], so the new cap is at least half the old. Therefore the new minimum is at least half the old pointwise, proving the claim by expectation. In the expansion this gives
  binom(d,2) p² q^(d−2) T_2
    ≥ [d(d−1)/4] p² q^(d−2) T_H
    ≥ p^d M_L,
using q≥p, d(d−1)/4≥1 for d≥3, and T_H>M≥M_L. The remaining higher replacement terms are nonnegative. Hence the moderate law's expectation ≥the left side of (4), while that expectation is ≤M by definition. This completes the lemma.

The crucial point is that an iid law cannot obtain extra optimal capacity merely by promoting isolated scale outsiders: the two-or-more-promoted combinations excluded by the physical scale split already create enough missing probability or alternative moderate-law capacity to pay for the single promotions.

## 3. Induction over any number of completely separated tiers

Return to the separated-tier hypothesis. Discard the o(1) exceptional tuple event where some same-tier/cross-tier inequality fails; its actual normalized pack is at most 2^-d, so the error is o(1). On every other tuple:
- If all labels are in one tier, there is no tiny axis. The comparison cost is original K on that conditional iid tier law.
- If d−1 labels are in the same highest tier and one label lies in any lower tier, exactly that lower label is tiny. The comparison cost is K with it promoted to 1/2, independent of its former q.
- If at least two labels lie below the highest tier, both are tiny; the physical normalized capacity is o(1).

Let p_i be the tier weights (ordered increasingly), ν_i the conditional law of q in tier i, and s_i=Σ_(j<i)p_j. Put
  M_i=E_{ν_i} K_C(Q^d), T_i=E_{ν_i} K_C(1/2,Q^(d−1)).
Independence and the above classification give the uniform total upper
  E p ≤ Σ_i [p_i^d M_i + d s_i p_i^(d−1) T_i]+o(1).       (5)
Here we use unconditional tier weights and conditional q laws; the small discarded bad event is not used to recondition the iid samples. If a tier has probability zero its term vanishes. For finite tier count, the sum in (5) is bounded by M by induction.

Indeed let F_j be the partial sum up to tier j, s=Σ_(i<j)p_i, a=p_j. Suppose F_(j−1)≤M s^d. Then
  F_j≤M s^d+ a^d M_j+d s a^(d−1) T_j.
If s+a>0, divide by (s+a)^d and apply the two-group lemma with p=s/(s+a), q=a/(s+a), ν_H=ν_j and lower abstract value M (or an actual maximizer of M, which exists). We obtain F_j≤M(s+a)^d. The first tier is trivial since M_1≤M. Thus the full sum is ≤M. The same algebra applies at every k irrespective of tier count, so a diverging finite count entails no accumulating approximation error: the initial o(1) in (5) was uniform on the underlying geometric tuple, not an error per tier. For countably many ordered tiers, truncate to any finite subset of total weight 1−η; the omitted tuple probability is at most dη, and the finite weighted bound applies to the retained sublaw, so pass η↓0. The conclusion is the desired superior bound ≤M.

This theorem excludes an arbitrary sequence of completely separated relative-scale tiers as an improvement mechanism over the already exact moderate-spread physical curve. It does not cover overlapping scale compatibility graphs which cannot be partitioned into such tiers; nor is it a claim that every law can be transformed into separated tiers without loss. The promotion upper of §1 is a possible starting point for that harder issue.

## 4. Exact native controls

The independent standard-library checker evaluates the actual kernel on rational density vectors and verifies the extra replacement inequality, the two-group algebraic certificate with rational mixtures, and the tier recursion on explicit finite rational tier laws. It also constructs real physical stocks with selected tiny, nontiny relative scales, enumerates their actual full sums, and verifies the capped product and tiny-negligible width bound underlying (3). These finite controls check the literal inequalities; the general proofs above are analytic.
