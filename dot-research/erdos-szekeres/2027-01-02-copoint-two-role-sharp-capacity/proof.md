# Exact two-role projection capacity, sharp weighted extension, and a forward-rank compression counterexample

**Status: proved a sharp parameter-dependent bound for every genuine triangular-hull all-three-copoint stock.** This does not improve the previously established unconditional leading cubic coefficient 1/3, but solves an exact two-parameter extremal slice. The packet also falsifies a natural adaptive two-order compression conjecture by a true nine-root example.

## 1. Two-role graph and reverse-end rank encoding

Use the normalized pair-generic tropical coordinates (a,b,0), c=a−b, and the exact inflated capacity table G(E) defined for external forbidden roles E. All actual planar GP stocks with triangular true hull and exactly three copoints at each inner root have this coordinate model and conversely all finite pair-generic tropical stocks admit actual rational GP realizations by the earlier exponential-barycentric bridge.

Fix pivot role 0 and let m=G({0}), the clique capacity restricted to roles 1 and 2, and k=G({1,2}), the pure role-0 width. For each root x define:
- d(x) the maximum length of an omitted-2 chain beginning at x in increasing a order (it has decreasing b);
- i(x) the maximum length of an omitted-1 chain beginning at x in increasing a order (it has increasing b and c).
These are reverse-a ending ranks, not the same forward-a ranks used by the earlier three-dimensional rank compression.

The entire chosen role-2 beginning chain has b≤b_x, and the entire role-1 beginning chain has b≥b_x. By the exact cross-role compatibility comparison this gives one clique of d(x)+i(x) copies, with both copies at the common root allowed. Thus
    d(x)+i(x)≤m.
For any pair of roots whose omitted class is 2, the earlier-in-a root has strictly larger d rank than the later one, by prepending to a chain. For pair omitted class 1 the corresponding i rank is strictly larger. Thus any pair with identical code (d,i) must have omitted class 0. Every fiber of the pair-code is therefore a true role-0 chain (a strictly increasing, c strictly decreasing), and contains at most k roots. There are exactly binom(m,2) positive integer pairs with sum at most m. Consequently
    N_inner ≤ k binom(m,2) = w_0 binom(G({0}),2).
Permuting roles gives the same true bound for each pivot. In particular the minimum over all three pivots is available using the exact capacity table. This elementary injection is independent of hierarchical assumptions and is not the claim that all three pair-bound packing statements hold in a single compressed grid.

One may also view the two-role induced graph as a comparability graph. For roles 2 and 1 orient cross-edges from role2 to role1 (exactly nondecreasing b); orient all within-role edges by increasing b, hence decreasing a in role2 and increasing c in role1. A directed path can switch roles at most once; within-role comparisons are transitive, and a path through a cross-edge gives an endpoint cross-edge by the same b ordering. This proves transitivity of the orientation, including two copies at the same root (resolve their b equality by role2 before role1). Thus this two-role graph has ordinary chromatic number equal to its clique number by chain-rank coloring of the resulting poset. The full three-role graph does not inherit this argument; its different role-pair coordinate orderings are incompatible.

## 2. Exact attainment for every two parameters

For any integer m≥2 start with q=m−1 consecutive blocks ordered by increasing b. Give block j exactly j roots, for j=1,...,q. Within each block a decreases as b increases; between blocks every a coordinate in an earlier block is smaller than all later a coordinates. Make inter-block a differences sufficiently large so c=a−b also increases across blocks. One explicit integer bank sets a=10000j+10(j−r) and gives successive b values 0,1,... for r=0,...,j−1, provided the gap constant is increased with m when necessary; equivalently choose a=10m²j+2(j−r), which dominates total b spread for all m. All a,b,c are distinct. Every pair within a block is omitted role 2, and every pair between blocks is omitted role 1. There are no omitted-0 pairs, so pure role-0 width is one.

At a threshold B for role2≤B≤role1, the role-2 chain can lie in only one block, and the role-1 chain takes at most one root from each block. If B is in block j's b-range, the respective maximum lengths are at most j and q−j+1=m−j. Between adjacent blocks the maxima total at most q=m−1; outside all blocks the same bound holds. Hence m is an upper bound for the two-role clique size. Taking all j roots of block j for role2, then the last-in-b of that block and one root from every later block for role1 attains j+(m−j)=m (the shared last root's two copies are allowed). This gives exact G({0})=m. The total roots are 1+2+...+(m−1)=binom(m,2), attaining the exact two-role bound. The full inflated capacity is g=m+1: at most one pure role-0 copy can be added, and the general strict decrement G(∅)≥G({0})+1 proved earlier ensures equality.

For arbitrary integer k≥1 replace each macro root by a true omitted-0 chain of length k, e.g. local normalized coordinates (s,2s,0), s=0,...,k−1. Scale macro vectors by a sufficiently large positive integer, then add these local vectors. The strict macro pair classes persist uniformly across different children, while within one child every pair is omitted0, so its pure role0 width is k and each of roles1/2 has width one. In the entire new graph no pure role0 chain may use two different children, since no macro pair is omitted0. Thus the global width w_0=k exactly.

Similarly a clique of roles1/2 projects to a macro clique of those roles, with at most one copy per role per child, and every such macro clique lifts: within a child one can choose both roles1/2 at the same root, or take their compatible endpoints. Hence G({0})=m exactly. The number of actual inner roots is k binom(m,2), attaining the general bound. Moreover the full capacity is g=k+m. For the upper bound, combine the bound k on the role0 portion and m on the two-role portion. For the lower, a macro clique of size m+1 consists of one role0 and m copies in other roles. Lift its role0 to all k chain copies in the corresponding child, and each selected other role to one appropriate endpoint there: earlier local roots forbid role1 towards later, later roots forbid role2 towards earlier, so choose role2 at the earliest and role1 at the latest root. These endpoints together with every role0 copy form a child clique of k+2 (for k=1 all are the same root). Across different children the macro classes are uniform. This lifts the macro clique to k+m copies. Thus the two-parameter bound is genuinely sharp for all possible integer k≥1,m≥2, with physical rational GP stocks. The external hull anchors are not counted in N_inner.

The all-three-role leading sharp bound remains open. Saturating this two-parameter result at fixed g=k+m gives only the coefficient 2/27, less than the established 1/6 lower family for unrestricted binary/ternary templates.

## 3. Counterexample to the canonical forward-rank adaptive compression

Earlier controls suggested that among the two compression orders (0,1,2) and (0,2,1), starting from all-three longest omitted-role chains ending in increasing a, at least one always gives a downset inside the simplex Σp≤g. This stronger claim is false even with no actual omitted0 pairs.

Take nine roots with a_i=100i, i=0,...,8, and successive b values
    2, 0, 5, 4, 1, 8, 3, 7, 6.
These integer tropical coordinates are pair-generic, c=a−b strictly increases with a, and all pair relations are actual by the earlier bridge. The exact inflated table, in external bitmask order 0,...,7, is
    G=[6,5,4,3,5,4,1,0].
The three forward ending ranks in increasing a are respectively
    (1,1,1), (1,1,2), (1,2,1), (1,2,2), (1,2,3),
    (1,3,1), (1,3,3), (1,4,2), (1,4,3).
Compressing in order 0,1,2 produces the full 1×3×3 rectangle and hence contains (1,3,3) of sum7>g=6. Compressing in order 0,2,1 produces a first two-layer rectangle of widths 4 and 2, plus (1,1,3), hence contains (1,4,2) of sum7>g. Both adaptive orders therefore fail the proposed simplex packing, even though there are only nine roots and the desired cardinality bound itself easily holds. This does not contradict any previously proved two-pair inequalities: those only require the pairs with pivot coordinate 0, not the missing pair or total. It also does not contradict the new reverse-end two-role rank encoding, whose rank orientation is different.

The example emerged from an exact permutation search; the displayed nine-root witness and its two compressions are enough to disprove the statement without relying on a complete minimality claim. No assertion that nine is the smallest possible counterexample in every general tropical stock is made.

## 4. Exact standalone controls

Run node check.js and compare control.json. The checker computes the negative bank's full capacity table by an independent root-subset enumeration and reproduces both bad compressed grids. It checks all positive-code pairs and injectivity for the sharp block constructions m=2,...,45 (15,180 roots and code checks summed over the banks), and exact threshold capacity through m=15. The weighted physical substitution tests m=2,...,9, k=1,...,4, checking all 42,780 directed inter/intra-child pair-class comparisons and the exact global width, external capacity, full capacity, and cardinality at all 32 parameters. The analytic proofs above establish all-parameter statements, not empirical extrapolation.
