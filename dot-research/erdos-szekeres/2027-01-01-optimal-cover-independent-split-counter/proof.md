# A globally optimal two-path cover whose independent best splits miss the dyadic increment

Ordinary geometric Erdős–Szekeres path dual. This is a counterexample to a tempting proof of the low-q increment, even if the starting q-path partition is a globally optimal full cover. It is **not** a counterexample to the general F(2q)−F(q)≥n−q conjecture. We also record the exact alternating-chain formula for independent two-way splitting.

## 1. Exact independent split formula

Let J=(p_0,...,p_(k−1)) be any increasing selected path in a fixed stock, with full-stock ranks. Put r_i=u_i+v_i and w_ij=1+u_j−U_ij+v_i−C_ij. Then L(J)=Σ r_i−Σ_(consecutive)w_ij. A partition of the same k labels into two nonempty paths corresponds to a forward bipartite matching of size k−2 on these labels. The original single path corresponds to the unique size k−1 matching M_0 pairing position h (left copy) to h+1 (right copy), for h=0,...,k−2. Its extreme unmatched copies (last left, first right) are isolated in the entire forward matching graph, so remain unmatched in any matching.

In the symmetric difference of M_0 with any matching M of size k−2, there can be no alternating cycles. Starting from a right vertex newly unmatched under M, traversing its old edge back to left position h, a new edge in the difference must go to a right position j>h+1 (j=h+1 would be the old edge, not in the difference). Its old predecessor left position is j−1>h. Thus following the alternating direction strictly increases left positions. Every symmetric-difference component path must have newly unmatched endpoint(s), because the two originally unmatched extreme copies can never be newly matched. There is exactly one additional unmatched left and one additional unmatched right copy, hence exactly one alternating path. Its removed old edges are indexed by a strictly increasing sequence h_0<...<h_l in [0,k−2], and its added edges are p_(h_s)→p_(h_(s+1)+1) for s=0,...,l−1. Conversely any such sequence gives a legal matching: removed right and left copies are unique; added edges advance in index; exactly the two end copies remain newly unmatched. No cycle is possible. Therefore the best two-path full-cover split gain is

    λ(J) = max_(h_0<...<h_l)
        [Σ_s w_(p_hs,p_(hs+1)) − Σ_(s<l) w_(p_hs,p_(h_(s+1)+1))].

Here the first sum uses the immediate successor of each removed edge's left position, the second uses the immediate successor of the **next removed edge**. To avoid indexing ambiguity, writing old connector c_h=w_(p_h,p_(h+1)), the gain is
    Σ_(s=0..l)c_(h_s) − Σ_(s=0..l−1) w_(p_(h_s),p_(h_(s+1)+1)).
Equivalently D_h=c_h+max(0,max_(g<h)(D_g−w_(p_g,p_(h+1)))), and λ=max_h D_h. For k=1 put λ=0. This is an exact O(k²) alternating-path formula for splitting **the same selected labels, all covered**, not a formula for arbitrary changes of old path membership. The optional split may also omit labels; we directly exhaust all such choices in the control below.

## 2. Genuine eight-point counterexample

Use points with x=0,...,7 and y values

    [213697,357103,345857,111865,645418,204081,42807,809451].

All 56 triple determinants are nonzero. Consider the old paths

    J1 = [1,2,4,6],
    J2 = [0,3,5,7].

They cover the entire stock. Each has score seven, giving total14. Exact whole-stock optional and all-cover values for q=1,...,8 are

    F(q)=C(q)=[7,14,18,21,23,24,25,26].

Thus the specified partition is a genuinely globally optimal 2-path cover, not just an arbitrary partition of the stock.

Now permit each old path to split into at most two new paths, independently, using only its original selected labels (including permission to omit any labels). Exhausting all 3^4=81 assignments of each of the four labels to either new path or neither gives:

| Old labels | L | Best independent two-path score | Gain | One maximizing split |
|---|---:|---:|---:|---|
|1,2,4,6|7|10|3|[2,4,6] and [1]|
|0,3,5,7|7|9|2|[3,5,7] and [0]|

The optional best scores equal the all-covered best scores here. The alternating-chain formula independently gives gains 3 and 2. Hence every independently split collection from this fixed globally optimal old cover has score at most 19, gain at most5, whereas n−q=6. It cannot certify the dyadic target increment. The whole-stock actual F(4)=21 yields gain7; that global reallocation is strictly better than any independent split. An explicit globally optimal four-path cover is

    [0,3], [1,6], [2,5], [4,7]

with scores 5,6,5,5. The last two paths transfer points across the two old path groups.

Among all 127 unordered nonempty two-path partitions, exactly eight attain old score14. Their best independent optional split gains are distributed as follows:

    gain5: two old optima;
    gain6: four old optima;
    gain7: two old optima.

The two failing old optima are J1,J2 above and the odd/even partition [0,2,4,6],[1,3,5,7]. Thus even the globally optimal parity partition is unsafe for the independent best-split proof. Other old optima do admit adequate independent splits, so this is not a refutation of an existential choice of old optimum.

## 3. Independent exact replay

The native JS control computes every endpoint U,C independently by exact BigInt previous-edge triple DP and slope-order scan, checks equality, and checks all triples for general position. It then enumerates all set partitions of the entire 8-point stock (Bell(8)=4140) for the full-cover maxima, independently computes all optional path-packing maxima using exact subset partition DP, and emits the cross-group globally optimal four-path witness. It exhausts all 127 two-path old partitions and, for every old optimum, every optional independent split, and checks all full independent gains with the alternating-chain formula. The endpoint ranks, old/new witnesses, and exact histogram are saved in native output. No external library or floating-point orientation is involved.

This is a sharply scoped methodological obstruction: one cannot recover the general low-q increment by asserting that arbitrary globally optimal q-path collections always acquire enough total gain from independent best splitting within their selected label groups. The unrestricted optimum, which allows transfers between old groups, remains a viable subject of proof.
