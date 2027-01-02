# Exact counterexample to the strengthened B-laced existence conjecture

This refutes the prospective strengthened base and existence hypothesis in sector-laced-cap-induction-bridge.md. The pair conflict and conditional lifting lemmas themselves remain true. The example does not contradict the desired sharp convex theorem: it deliberately has a convex (K+1)-gon.

For every integer b>=2 and K>=b+2 there is an actual rational GP stock satisfying ordinary cup length<=2, rotated cup length<=b, C-only cup length<=1, and ordinary cap size maximum exactly K, with

    n=F_b(K)+b-1,

but with **exactly one B-laced K-cap**, hence no interweaved B-laced pair. In particular this happens at the zero-slack base K=b+2 and even in the absence of any actual non-wide height-b label.

## 1. Explicit rational layered stock

For i=1,...,b put m_i=K-i+1. Choose increasing concave centers

    center_i = (i, 4b i-i^2),

and epsilon=1/(1000 (b+1)^2 (K+1)). For each integer t=0,...,m_i-1 insert a point of block i at

    x_(i,t)=i+epsilon t,
    y_(i,t)=4b i-i^2-epsilon t-epsilon^2 t^2.

The blocks are strictly ordered in both x and y: different-block edges are B, while within each block all edges are C. Indeed the center gaps in x and y are at least one (the latter >=2b-1), and perturbations in x are <epsilon K and y are <2epsilon K.

Within a block the points form a strict Ccap, since the local slope between parameters t<t' is -1-epsilon(t+t'), strictly decreasing along any ordered triple.

Across three distinct blocks the actual triple is cap. The center determinant for i<j<k is

    -(j-i)(k-i)(k-j)<0.

For completeness, each coordinate perturbation has magnitude <=epsilon K in x and <=2epsilon K in y. Center difference components have magnitude <=b in x and <=4b^2 in y. The perturbation error in a triangle determinant is bounded by
    
    16 b^2 epsilon K + 8 b epsilon K + 16 epsilon^2 K^2 <1

with the chosen epsilon, strictly below the nonzero integer center determinant magnitude. Thus every three-block determinant keeps its strict cap sign. If exactly two vertices share a block, their within-block edge is C and the other edge B, so the sign is strict (C-B cup or B-C cap in increasing x order). This proves actual strict GP of every triple, not merely a proposed abstract orientation table. Both projections are distinct.

## 2. Sector budgets and exact ordinary cap size

Every ordinary B-only chain uses at most one vertex per block, and every B-B triangle across distinct blocks is cap. Hence the exact Bcap maximum is b-1, attained by picking one vertex in every block. There is no Bcup2. Every C-only chain lies inside one block, hence is a cap (no Ccup2).

Any cup of two edges must be C-B; it cannot extend by a third cup turn because an additional B edge would give a three-block B-B cap turn, while a C edge after B is likewise cap. Thus ordinary cup length<=2. The rotated cup maximum is at most b by the actual decomposition into a reversed Bcap of at most b-1 edges followed by at most one C edge. It is attained, for instance at a first-block point having a later point in its own block and the full Bcap via all later blocks.

An ordinary cap that reaches block i can use at most one vertex from any earlier block: two in an earlier block would create a C-to-B cup when leaving that block. It can use at most m_i vertices in its final block. Therefore its size is at most

    (i-1)+m_i=K.

This bound is attained for every i by taking one arbitrary vertex in each block 1,...,i-1, followed by the entire Ccap of block i. The joining signs and distinct-block cap turns make this an actual cap. Every K-cap must have exactly this form, because both the earlier-block count and final-block size bounds must be tight.

The total number of actual labels is

    sum_i m_i = b K - b(b-1)/2
              = [1+b K-b(b+1)/2]+b-1
              = F_b(K)+b-1.

## 3. Exactly one B-laced cap and a genuine convex K+1

Every K-cap begins in block 1. A block-1 point has no earlier B predecessor: earlier points are in the same Ccap, decreasing y. Therefore its actual incoming Bcap length is zero.

The endpoint of a K-cap ending in block i is the last point of that block (the entire final block is required). Its actual Bheight is b-i: any Bcap uses at most one point from each later block, and the distinct-block cap property attains that count.

Consequently the B-lace inequality r_B(s)+h(q)>=b-1 can hold only when i=1. In that case the K-cap consists of the entire first block, which is a unique actual ordered cap. Thus there is exactly one B-laced K-cap in the stock and no interweaved B-laced pair. Also no actual label has pure Bheight b, so the no-high-fullheight condition is satisfied without exception.

For an explicit convex (K+1)-gon, take the first block's first point as the source of the K-cap formed by that point followed by the entire second block (size 1+(K-1)=K). The first block's second point is a strict lower vertex sharing these endpoints: its first edge from the source is C and its edge to the final second-block endpoint B, forming a cup. Adding it gives K+1 convex vertices. Conversely no convex subset has more than K+1 vertices because an ordinary lower cup has at most one internal vertex and every upper cap size is at most K. Thus the exact convex maximum is K+1, as expected.

## Scope and consequence

This disproves the proposed strong existence statement "capmax<=K and size>F_b(K) in the sector implies two interweaved B-laced K-caps", even at zero slack and for every b. It is not a counterexample to the original sharp convex result. The complete conflict lemmas proved earlier, the conditional slack-lifting step, and the separate sharp geometric subfamilies remain valid, but the false strengthened base cannot be used to close them by induction. A new induction would need a genuinely broader witness family that covers these real layered K+1-gons, rather than only B-laced pairs.
