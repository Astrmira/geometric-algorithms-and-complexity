# Uniform one-step cost recurrence fails on eleven actual points

**Scope:** ordinary geometric Erdős–Szekeres weighted path-dual. The proposed recurrence fails; none of the stocks below violates the weighted stretch inequality. There is no inference about an unrestricted extremal convex polygon bound.

For an ordered general-position planar stock use the path scores L, endpoint ranks U,C,u,v and D(t) of main's experiments/erdos_szekeres_20261231/path_dual.md. Write D_s=D_P(s,...,s). The weighted path-dual target for uniform costs is n≤2^s(D_s+1). A simple recurrence which would have implied it by iteration from D_0=n−1 is

    D_(s−1)+1 ≤ 2(D_s+1),    s≥1.                       (R)

Here D_0=n−1 follows because the two fixed-endpoint longest chains have disjoint internal vertices (they lie on opposite sides of the chord), so H_ij≤j−i+1. Thus for any nonempty J, u_first≤first index (zero based), v_last≤n−1−last index, and each H_ij−1≤j−i, giving L(J)≤n−1. Equality follows on the sequence of all points, where H_(i,i+1)=2. In fact only the weaker general convex-hull bound H_ij≤j−i+1 is needed: the cup lies weakly below its chord and the cap above, with GP excluding shared internal vertices. 

## 1. Shifted clone identity

The preceding packet "ES dual uniform integer-cost reduction" proves the following for nonnegative integer t_i, T=max t_i: replace each point p_i by a thin physical cluster B_i of 2^(T−t_i) points with uniform local rank sum d_i=T−t_i. All intercluster slopes are negative, all intracluster slopes positive, and triple orientations across three distinct clusters match the original stock. The exact path decomposition is

    L_clone(J)=L_orig(projection(J))+sum_i L_(B_i)(J_i).

The projection lists selected center indices once, and J_i is the selected subpath within cluster i. This is valid for empty and singleton sequences as well. In the balanced local bank, all u+v=d_i and H_(r,s)≤u_s+v_r for r<s, so any nonempty local J_i with k points has

    L_(B_i)(J_i) ≤ d_i k - (k-1).

Every singleton achieves d_i. For uniform cost T, the best local nonempty score is exactly −t_i. 

**New observation.** If T≥1, use the *same stock* at uniform cost T−1. The local nonempty score is

    L_(B_i)(J_i) - (T−1)k
        ≤ (d_i−T+1)k - (k−1)
        = 1 - t_i k ≤ 1-t_i,

with equality at any singleton (and t_i=0 is allowed). Hence, defining D for signed integer costs as the same finite maximum over sequences,

    D_clone(T−1)=D_orig(t−1)                         (1)

where the decrement on the right is *unclipped*. Empty paths score zero on both sides. For any projected path, its score is bounded by the original shifted score; choosing one clone from each center attains it. Negative costs occur only on the auxiliary original side if t_i=0; physical uniform costs remain nonnegative. If a clipped-decrement heterogeneous recurrence fails, the unclipped one also fails because decreasing costs cannot decrease D. Thus every counterexample of either kind with T≥1 transfers to a genuine uniform-cost counterexample.

## 2. Three transferred counterexamples

The first original 9-point example is from the parallel A1 team's exact heterogeneous recurrence counterexample. The next two were found independently. The table lists the original stock, nonnegative costs, cloned size, and exact D values:

1. P=[(0,-59),(1,78),(2,49),(3,-88),(4,54),(5,82),(6,11),(7,-57),(8,1)], t=[2,4,5,2,3,3,1,2,1]. T=5, clone n=67; D_5=2, D_4=6.
2. P=[(0,239553),(1,799097),(2,954867),(3,434131),(4,319959),(5,16237)], t=[1,3,1,3,1,0]. T=3, clone n=22; D_3=2, D_2=6. This example specifically exercises zero original cost and signed shifted cost. The clipped original decrement gives D=5, so clipping is not permitted in identity (1).
3. P=[(0,0),(1,4),(2,3),(3,0),(4,2),(5,1),(6,2)], t=[1,2,1,2,1,2,1]. T=2, clone n=11; D_2=2, D_1=6. All original costs positive.

In all three, D_(T−1)+1=7>6=2(D_T+1). The native replay constructs each integer clone from scratch, checks all triples, exact rank decomposition and exact original/clone D independently by dynamic programming. It emits explicit coordinates and maximal paths. All weighted mass inequalities at these two levels hold: n≤2^T·3 and n≤2^(T−1)·7.

## 3. Compact eleven-point example with independent exhaustive certificate

For example 3, replace each even center (zero based, t=1) by its two-point positive-slope microcluster and each odd center by one point. Following the shear and scale construction, the following small-coordinate actual stock works:

    (0,0), (1,1), (28,-28), (56,-196), (57,-195),
    (84,-420), (112,-504), (113,-503), (140,-672),
    (168,-784), (169,-783).

Its horizontal order is the order listed. All 165 integer triple determinants are nonzero. The replay checks exact U and C for every ordered endpoint pair in two different ways: (i) slope-ordered dynamic scan; (ii) fixed starting index, increasing terminal index, direct previous-edge triple-orientation chain recurrence. It then evaluates every one of the 2^11 sequences independently from the direct ranks under costs s=0,...,4. Exact results:

| Uniform s | D_s | Number of maximizing sequences | One maximizer (zero-based indices) | L |
|---:|---:|---:|---|---:|
| 0 |10|648|0,3,6,9|10|
| 1 |6|16|0,3,6,9|10|
| 2 |2|94|0|4|
| 3 |1|8|0|4|
| 4 |0|9|empty|0|

The counts include the empty sequence whenever D_s=0. The entire endpoint matrices are emitted for independent checking. Thus (R) is falsified already by a small genuinely planar GP stock; it is not a pathology of huge recursively stretched coordinates or negative uniform costs. At s=1, the target is 11≤14; at s=2, 11≤12. In fact all five displayed weighted inequalities hold. The exact counterexample separates a sufficient inductive recurrence from the original uniform inequality and leaves the latter fully open in general.

## 4. Interpretation

The uniform integer-cost reduction remains valid. What fails is a naive local-in-cost doubling induction: D_s can shrink too quickly in one step relative to D_(s−1), while n still lies below both target bounds. A successful strategy must therefore be sensitive to more information than the single scalar D_s at the preceding level (or only require a recurrence for specially extremal violating stocks). The path-dual target and the stronger coefficientwise stretch conjecture are unchanged.

The replay uses only exact integers, requires no external libraries, and covers three physical clone stocks plus an independent small-coordinate stock. A1 is explicitly credited for case 1; cases 2,3 and the shifted identity are complementary.
