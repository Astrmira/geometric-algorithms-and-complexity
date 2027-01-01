# Sharp cardinality preserved by one-way extension with a directed monochromatic chain

**Status: proved for an actual geometric structural extension of a stock already admitting the full capacity downset packing.** The outside/inside module interaction may be genuinely one-way, not a binary/ternary uniform interaction. The conclusion is the sharp inflated cardinality bound for the combined stock. It does **not** assert that the combined stock inherits a full capacity downset, and therefore does not by itself give unrestricted repeated composition or the full triangular-hull problem.

## 1. Precise structural and packing hypotheses

Let P=L⊔R be a partition into two nonempty one-way modules of an arbitrary pair-generic tropical stock, in the sense of the preceding saturated-crop theorem: every outside root is seen in a uniform maximum-coordinate class by every root of a module. Assume that the direction from L to R is the constant class i (for every x∈L,y∈R). At least one of the two directions is constant by the disjoint-module theorem, but here the chosen module L must be the one with this outgoing direction constant. Let {i,j,k}={0,1,2}. Assume L is a total directed class-i chain (all its pairs have class i in one direction). Equivalently, its pure omitted-i width is one, so no pair has omitted class i. This is not an arbitrary subset of L.

Assume R has a positive-integer capacity downset D_R with |D_R|=|R| and the previously studied full packing constraints: for every p∈D_R,
    p_r ≤ w_r(R),       p_s+p_t ≤ G_R({r}),
    p_0+p_1+p_2 ≤ G_R(∅).
Here {r,s,t} is the role set. All binary/ternary two-way lex template stocks were previously proved to admit such an actual downset. The present conditional hypothesis can also be checked whenever the finite capacity-region volume is at least |R|, because the intersection of these integer inequalities is itself a downset and admits an order ideal of every smaller cardinality.

As before all genuine pair-generic tropical stocks have physical rational GP realizations with three hull anchors and all interior roots having exactly three copoints. Conversely every such actual stock has this tropical representation. Thus the theorem concerns ordinary physical geometry, not only a discrete surrogate.

Write g=G_P(∅) and W=w_i(R). By monotonicity g≥G_R(∅). We prove
    |P| ≤ binom(g,3).
This is the cardinality of inner roots; the three actual hull anchors are not included.

## 2. The outer simplex deficit

Let m_L=G_L({i}), the two-role capacity on the total class-i chain. The exact two-role reverse-rank injection gives |L|≤binom(m_L,2). Every selected root of L is blocked in role i across R; conversely every pure role-i copy in R is compatible with every root of L, because reciprocal class cannot equal i. Hence an optimal clique of L with external i and a pure role-i clique of R lift together to P. Thus
    g ≥ m_L + W.
Define h=g−W, so m_L≤h and |L|≤binom(h,2).

Because both subsets are nonempty, R has W≥1 and L has m_L≥2. The packing D_R lies in the positive integer simplex
    F_g={p∈Z_{≥1}³: Σ p_r≤g}
and contains no point with p_i>W. This latter part of the simplex has exactly binom(h,3) points: subtract W from the positive i coordinate. They are all unused by D_R. If h≥5, then binom(h,3)≥binom(h,2)≥|L|, so the desired inequality follows immediately.

This counting is valid even if the unused points outside p_i≤W do not satisfy P's own pure width bound. It proves a cardinality inequality in the entire g-simplex, not a full capacity packing of the combined stock.

## 3. Exact small-gap cases using one-way threshold portals

The reciprocal direction from R towards L splits L into two groups L_j,L_k, according to the common class at all roots of R of each given x∈L. This common class is well-defined since R is one-way, and cannot equal i. Let m_j=G_(L_j)({i}), m_k=G_(L_k)({i}), setting zero for an empty group. For each nonempty group both mini-stock roles j,k are available initially, so m_r≥2. Every such group is itself a directed class-i total chain, hence |L_r|≤binom(m_r,2).

The uniform cross classes on each individual group imply the exact inequalities
    g ≥ m_j+G_R({j})  if L_j nonempty,
    g ≥ m_k+G_R({k})  if L_k nonempty.
These follow from the general one-way partition composition theorem or directly lift the two independently optimal cliques under the specified external roles. Also the earlier strict decrement gives G_R({j})≥W+1 and G_R({k})≥W+1 (forbid the respective other role too, leaving only role i). Thus every nonempty group's m_r≤h−1. Since at least one group is nonempty, h=2 is impossible.

When h=3 every nonempty group has two-role capacity exactly2, so each contains at most one root, and |L|≤2. The outer region p_i>W has binom(3,3)=1 unused point. If a second point is needed, choose any nonempty group, say L_j. Then G_R({j})≤g−2. The point of F_g with p_i=1,p_j=1,p_k=g−2 satisfies p_i+p_k=g−1>G_R({j}), so does not belong to D_R. (For nonempty L_k swap j,k.) This is an unused point with p_i=1≤W and is therefore disjoint from the one already counted in the outer region. Here g≥4 ensures positive coordinates. There are enough unused points.

When h=4 the outer region supplies binom(4,3)=4 unused points and |L|≤binom(4,2)=6. If |L|≤4 nothing remains. Otherwise one nonempty group has capacity at least3, since two groups each of capacity≤2 could contain at most two roots. Say this is L_j, so G_R({j})≤g−3. The two distinct simplex points
    (p_i,p_j,p_k)=(1,1,g−2), (1,1,g−3)
both violate the R pair bound p_i+p_k≤G_R({j}), and both have p_i=1≤W. They are therefore two additional distinct unused points, disjoint from the entire outer region. If the larger group is L_k, interchange j,k. All coordinates are positive since g≥5, and sums are g and g−1. They fill even the worst shortage of two. This completes every possible h.

Hence the one-way extension of a full-packing stock by such a directed monochromatic chain satisfies |P|≤binom(g,3) in all cases.

## 4. General one-direction extension criterion

A useful broader but conditional variant does not require L to be a total class-i chain, nor need both modules for the large-gap argument. It suffices that every class from L towards R equals i, that R admits the above full packing, and that
    w_i(L) binom(G_L({i}),2) ≤ binom(g−w_i(R),3).
The left side bounds |L| by the exact general two-role projection theorem. The right side is the same number of unused outer simplex slots. This gives the asserted cardinality immediately. It is especially effective for a small pure-role-i width on L and large slack. No claim of this parameter inequality for arbitrary modules is made.

## 5. Controls and a caution about stronger induction

Run node check.js. The 640 actual integer-coordinate structured controls combine an arbitrary two-color permutation chain L with a genuine two-level homogeneous lex R using the constant class-i direction and a reciprocal value cut. They compare all exact capacities and check the simplex cardinality inequality, covering slack h=3 through14. Eight additional explicit stocks with h=3,4 and W=1,2,4,8 have more roots in L than the outer region can hold alone; the checker verifies the reciprocal grouping assumptions, exact capacity vectors, and the requisite missing pair-bound simplex slots in p_i≤W. The two types of slots are counted disjointly. For h=2 the analytic contradiction is decisive; no positive example is expected.

It remains open whether every such extension preserves the stronger packing into the combined stock's own w/G_i/g capacity region, which would permit recursive composition with this theorem. In particular one cannot assume that adding even one compatible outside chain root increases the volume of that region by one: a separate exact example has R=(3519,7275),(6627,6901),(1413,5348),(6941,6382), L a single root (-100000,5348.5), and identical full capacity tables before and after insertion, [5,4,4,3,3,2,1,0]. Scale all coordinates by two to obtain an integer stock. L sees every R root in class0. The singleton L is a one-way module, but R is not a one-way module relative to L (the reciprocal class varies). There are unused slots in the old capacity region. Thus this is not a counterexample to full packing or to the two-module extension theorem; it only rules out a generalized argument requiring capacity-region volume surplus for every insertion with only a constant outgoing direction.

The new theorem is a conditional *closed cardinality* extension, not a general decomposition theorem or a proof of the entire Erdős–Szekeres conjecture.
