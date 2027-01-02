# Full two-sided box bound with one all-loop role

## Theorem and scope

Let S be a finite stock with three pair-consistent total orders (each distinct pair agrees in exactly one cyclic adjacent coordinate pair, and the remaining coordinate has the opposite order). Let J(S) count overlap triples of genuine unit critical arcs whose lower corner is dominated by at least one root and whose upper corner dominates at least one root, possibly different roots. If the critical arc bank of any one role consists entirely of loops, then J(S)≥|S|. In actual additive geometry this proves the original V≥|S| for that subfamily. The theorem is purely ordinal, and makes no claim for arbitrary nonloop banks.

Use the proved critical arc rank expansion and two-sided cumulative monotonicity. Rotate roles so role 0 has only loops. Write stages a,c,d. Define F=F_0 by x <_F y when a_x<a_y and c_x>c_y. Its antichains are precisely ordinary role-0 chains (total strict a,c increase in the same direction). Let M be the maximal F roots.

## 1. Loop labels and the exact chain cover

The loop critical arcs are exactly the roots in M. To see this, use the mixed rank difference with input threshold a_x and output threshold c_x. All other roots in the rectangle a≥a_x,c≤c_x are F-successors of x. No increasing ordinary chain in this rectangle can contain x together with another such root, since x has the smallest input and largest output in the rectangle. If there is another root, removing x leaves height unchanged, hence adding the input root x cannot give a positive unit jump at output c_x. If no other root, the rectangle has rank 1 and both immediately smaller rectangles (input raised or output lowered) are empty; the mixed difference is exactly one. Thus x has a loop iff x is maximal F. This does not claim nonloop endpoints are maximal. Since all arcs in role 0 are loops here, L0(R)=|M∩R| for every rectangle R of the specified threshold type. The maximal set M is itself an ordinary chain.

For any nonempty ordinary chain A⊂S, consider its F-upset U=↑_F A, and the rectangular span R={x:a_x≥min_{a∈A}a_a,c_x≤max_{a∈A}c_a}, so U⊂R. A root z∈(M∩R)\U cannot F-dominate any member of A (by not lying in U). Nor can any member of A F-dominate z (by maximality of z). It is not equal to a member of A. Therefore z is ordinary comparable to every member of A. All such z are also mutually ordinary comparable because M is an F-antichain. Hence A∪((M∩R)\U) is a genuine ordinary chain entirely inside R. The exact rank count gives
    |A| + |(M∩R)\U| ≤ L0(R) = |M∩R|,
or equivalently |M∩U|≥|A|.

Make a bipartite graph with left labels S\M, right labels S, and edge x→y whenever x<_F y. For any nonempty left subset X, let A be its F-minimal elements. A is an ordinary chain, and the union of the strict-successor sets of X is exactly U\A where U=↑_F A. Indeed every X root is above some member of A, and every element of U outside A is above some member strictly; minimality prevents a member of A from being a strict successor of X. Then
    |N(X)|=|U|−|A|≥|U|−|M∩U|=|U\M|≥|X|.
Hall gives a matching covering S\M. Regard the matched pairs as directed F edges; each nonmaximal root has exactly one outgoing edge, maximal roots have none, and all roots have indegree at most one. Because strict F is acyclic, the matching edges partition S into disjoint F-chains R_z terminating at the distinct roots z∈M, with isolated maxima allowed. Every x∈R_z satisfies a_x≤a_z, c_x≥c_z.

## 2. Each loop bucket pays its entire chain

Fix the actual role-0 loop e0=(a_z,c_z). For roles 1 and 2 temporarily use the genuine critical arc banks of the substock R_z, keeping the source and target witnesses in that substock. Consider a pair e1=(C,D), e2=(E,A) with D≤E. Write p as the input root of e1, x as its output root, y as the input root of e2 and w as its output root. Ordinary endpoint monotonicity gives d_p≤d_x=D≤E=d_y≤d_w. Since all four roots are in R_z, A=a_w≤a_z and C=c_p≥c_z. Thus the overlap box lower corner (A,c_z,D) is dominated by w=(a_w,c_w,d_w) and the upper corner (a_z,C,E) dominates p=(a_p,c_p,d_p). Every such pair therefore corresponds to a distinct counted box in this fixed loop bucket, and conversely every counted box in this temporary bank must have D≤E. This proves the exact local count as the number of compatible pairs.

Sort the chain R_z by increasing a (so c decreases). Define p_x as the maximum length of a decreasing d subsequence starting at x in this order, and q_x as the maximum length of an increasing d subsequence starting at x. For any x before y in this order, if d_x>d_y then p_x≥p_y+1, otherwise q_x≥q_y+1. Thus the (p_x,q_x) codes are pairwise distinct. Reversing the decreasing subsequence yields an ordinary role-1 chain with all output d≤d_x, while the increasing subsequence is a role-2 chain with all input d≥d_x. Their other coordinates are untruncated within R_z. Hence (p_x,q_x) lies in the union of integer rectangles of degrees (L1(min c,d), L2(d,max a)) as the common threshold d varies.

The number of positive integer cells in that pair body equals the number of pairs of critical role-1 and role-2 arcs with D≤E. Indeed sort role-1 arc outputs increasingly and role-2 arc inputs decreasingly. A pair of ordinal indices (i,j) belongs to the body iff there exists a threshold at least the i-th output and at most the j-th input, exactly D_i≤E_j. Therefore the compatible pair count is at least |R_z|.

Finally replace the two temporary substock arc banks by the full stock banks, holding the role-0 loop fixed and applying cumulative rank monotonicity, then enlarge witness sets to all S. This can only increase the count. Different loops z are different role-0 coordinates of a box, so their bucket counts add without duplication. Consequently J(S)≥Σ_z|R_z|=n.

## Replay

Run node check.js. The independent checker compares loop labels to exact F-maximal roots, finds the strict-successor matching, reconstructs its terminal chains, verifies distinct rank codes and compatible-pair counts, checks each promised local box including its actual endpoint witnesses, and replaces both banks by the original stock. Both actual integer stocks and pair-consistent abstract order stocks are included. The exact theorem does not depend on these bounded controls. Cyclic rotation gives the same conclusion for any one all-loop role; the later all-three-nonloop case is not covered here.
