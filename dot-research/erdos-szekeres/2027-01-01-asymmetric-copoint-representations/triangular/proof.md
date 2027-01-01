# Ground-ordered asymmetric copoint rank: a six-point obstruction

This is an independent structural strengthening of the counterexample in the accompanying odd-majority exterior theorem. No Erdős–Szekeres closure is claimed.

## 1. The asymmetric candidate and its conditional upper bound
Fix any total order of ground points x. For each copoint c at x assign two nonzero vectors v_c,u_c in R^d, with u_c=T_x v_c where T_x is a real linear transformation having positive-definite quadratic form v^T T_x v on the span of the local copoint vectors. A symmetric positive-definite T_x is one special case. Require u_c·v_e=0 only when c is at x, e is at y, x<y, and c,e are adjacent copoints. There is no condition on u_e·v_c. Call such a representation ground-triangular.

The odd cyclic majority lemma applied to the local v list picks an odd-dimensional W_x within its span. Form nonzero wedges p_x of a basis and q_x of its image under T_x. Different degrees pair to zero in Λ^odd R^d. Within equal degree, for x<y, the majority subspaces in the two mutual-containment blocks have dimensions a,b>k/2, and all their one-way pairings vanish. Thus <q_x,p_y>=0. The same-point pairing <q_x,p_x> is its restricted Gram determinant, nonzero: any kernel coefficient vector would give a nonzero w∈W_x with w^T T_x w=0, impossible. The N×N matrix (<q_x,p_y>) is triangular with nonzero diagonal, so rank N. Its factorization through Λ^odd R^d gives N≤2^(d−1). This relaxes the symmetric candidate (so its minimum dimension is no larger), but the next exact counterexample shows ground-triangular dimension cannot always be K either.

## 2. Direct-sum accounting lemma
For a set of distinct ground labels x, select arbitrary nonempty groups of local copoints at each x, and suppose between every two groups all directed upper cross-pairings of their spans are zero. Let r_x be the dimension of the span of their v columns. Choose r_x basis vectors among the group columns and their corresponding u rows. Then the square matrix of all chosen row–column pairings, ordered in ground blocks, is block triangular with invertible diagonal blocks by the local positive-definiteness hypothesis. It has rank Σ_x r_x, and factors through R^d. Hence Σ_x r_x≤d. This argument also applies when the cross zeros follow after aggregating adjacent copoints with proportional vectors rather than requiring literal full bipartite adjacency.

## 3. Six actual integer points, no d=4 ground ordering works
Use points 0..5 at (60,48),(82,61),(64,45),(95,87),(15,5),(97,33). Their exact copoint list (attached label, membership bitmask) is:
  [(0,54),(0,46),(0,24),(1,53),(1,29),(1,40),(2,43),(2,27),(2,48),(3,55),(4,47),(5,31)].
The three hull labels 3,4,5 have one copoint each, indices 9,10,11, each containing every other point. The maximum convex-set/clique size is exactly 4, as independently checked in the odd-majority bank.

Define three groups I_0={0,1}, I_1={3,4}, I_2={6,7} of COPoint indices, respectively attached to ground points 0,1,2. Every two distinct groups are complete bipartite in the actual copoint graph. Each group meets, by at least one of its two copoints, the adjacency of each of the three hull copoints: the union of its two membership sets includes all three hull labels. (The hull copoint automatically contains its attached ground label.)

Suppose a ground-triangular representation of dimension d≤4 exists, with **any** total order of the six ground labels. Each group I_x has rank r_x∈{1,2}. The direct-sum accounting lemma over the three groups gives r_0+r_1+r_2≤4, so at least two groups have rank 1.

For any rank-1 group, both nonzero v vectors are parallel and both u vectors are parallel because the local linear T_x is injective on their span. Nonzero own pairings follow from positive definiteness. Between two rank-1 groups, the required one-way upper zero holds by complete adjacency. Between a rank-1 group and ANY hull copoint, pick one of the two group copoints witnessing adjacency. The required upper one-way zero then holds also for every vector in the collapsed group span, whether the rank-1 group is earlier or later than the hull label, using the proportionality on BOTH the u and v sides. Hull–hull pairs are all adjacent. Consequently the two collapsed groups and three hull singletons satisfy the direct-sum accounting lemma for FIVE distinct rank-1 groups. It forces d≥5, contradiction.

The known explicit 5-coloring of the actual 12-copoint graph supplies dimension 5, taking u=v (identity local maps). Thus even after dropping HALF the orthogonality equations in *every possible ground ordering* and permitting a different local positive metric at each point, this stock has minimum possible dimension 5 rather than its convex maximum 4. This obstruction is exact and does not depend on numerical low-rank search. It rules out these edge-level zero conditions, not more general degree-dependent majority-space pairings or the original conjecture.

## 4. Replay
Run `node check.js`. It independently reconstructs all maximal copoints from the integer points, verifies the real clique number, tests all group adjacencies and all hull/group union witnesses, and checks every one of 720 ground orders for the rank-accounting alternatives (the universal proof above is much simpler than this finite check). It also checks the feasible dimension-5 basis coloring.
