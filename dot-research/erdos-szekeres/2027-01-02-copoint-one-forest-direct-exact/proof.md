# A single local-one opposing forest suffices for the entire unit direct-count inequality

## 1. Model and theorem

Let I_0,I_1,I_2 be three strict permutations of n>=1 roots with no pair strictly increasing in all three ranks. Indices cyclic modulo 3. Put a=I_0, c=I_1, d=I_2 for convenience. Role-r chains increase in both ranks I_r,I_(r+1). L_r(A,C) is the maximum chain length in the rectangle I_r>=A, I_(r+1)<=C. The unrestricted longest length is g_r. Assume unit root-role weights throughout.

A triple of nonempty chains is compatible if the last rank of each chain in its second coordinate is <= the first rank of the next chain in its first coordinate. One root may occur in multiple different roles. D is the set of positive integer degree triples realized by compatible chains, equivalently the positive downset union of the maximal triples at all three cuts. Let D_20 be the compatible role-2/role-0 pair-degree body, ordered as (role2,role0). Define q_1(x)=L_1(c_x,d_x).

**Theorem. If q_1(x)=1 at every root x, then n<=|D|.** By cyclic symmetry it suffices that any one role has local capacity one. There is no hypothesis about the other two local capacities. This includes and strictly generalizes the previous two-forest theorem. The proof needs only weak consistent strict permutations, hence applies in particular to actual additive triangular stocks under this hypothesis. Arbitrary weighted children or the full unrestricted case are not claimed.

A second result is an exact closed-form factorization of |D| in terms of one interval forest, given below.

## 2. Forest and leaf order

Define opposing order N by x<_N y iff c_x<c_y and d_x>d_y, with y an ancestor of x. Then the rectangle defining q_1(x) is x and its ancestors. A pair is role-1 comparable exactly when N-incomparable. Therefore q_1(x)=1 for every x says the ancestors form a chain, and N is a rooted forest: a nonmaximal root has a unique least strict ancestor, its parent, and the ancestor relation is iteration of parents. Any two subtrees are nested or disjoint.

The ancestor precedes descendants in d and follows them in c. The subtree of x is contiguous in ascending d order. To prove this, if z is descendant of x and d_x<d_w<d_z, then if c_w<c_x, w is descendant of x. Otherwise c_w>c_x>c_z, so w is an ancestor of z, incomparable with x because both c_w>c_x and d_w>d_x. This contradicts the ancestor chain of z. Thus ascending d is a preorder of the forest, children and trees ordered left to right by their disjoint intervals. Ascending c has the same left-to-right order between disjoint subtrees but reverses the ancestor-before-descendant relation: disjoint trees have all c and d increasing from left to right, else their nodes would be comparable. In particular the a ranks strictly decrease between disjoint subtrees from left to right, by exclusion of any simultaneous monotone pair.

List the forest leaves in this order as 1,...,m. Let [ell(x),r(x)] be the interval of leaf indices under x. Each root has at least one leaf; the interval is contiguous by the preorder subtree property. Two nodes are comparable in N iff their leaf intervals intersect: a common leaf implies both are its ancestors (or itself) and so comparable; comparable nodes share every leaf of the smaller subtree. For disjoint subtree intervals, their left-right positions agree with both c and d orders.

## 3. Exact role-1 rectangle width

For any nodes p,q, the set B(p,q)={x:c_x>=c_p,d_x<=d_q} is ancestor closed. Its width in N is the number of its induced leaves (maximal descendants within B): those leaves are an antichain, and any antichain has pairwise disjoint induced subtrees containing leaves. Since role-1 chains are exactly N antichains sorted by c/d, this is L_1(c_p,d_q).

If r(p)<ell(q), p is in a disjoint subtree left of q. The induced leaves of B(p,q) are precisely p, q, and all original leaves strictly between r(p) and ell(q). Here is a complete classification. Every ancestor (including itself) of either p or q is in B. A strict descendant of p has c<c_p and is excluded; a strict descendant of q has d>d_q and is excluded. Any other node has a subtree disjoint from both p and q (nested subtrees are exactly ancestor/descendant). Its subtree is wholly left, wholly right, or strictly between the two intervals. Only the middle subtrees meet both rank inequalities, and then all their descendants also lie in B. Ancestors of p or q cannot be induced leaves unless p or q. Every included middle node has all its original descendant leaves included, hence contributes only original leaves between the endpoint intervals. This proves the exact width ell(q)-r(p)+1.

If the subtrees overlap, the nodes are comparable. If p is ancestor of q (including equality), all strict descendants of p fail c>=c_p, and all nodes unrelated to p fail one of the inequalities by lying wholly earlier or later. Only p and its ancestors remain, a chain. If q is ancestor of p, the mirrored argument uses d<=d_q. If p is strictly right of disjoint q, then a node in B can only be a common ancestor: an ancestor of p but not q lies in a subtree wholly right of q, hence d>d_q; an ancestor of q but not p lies wholly left of p, hence c<c_p. Descendants or disjoint nodes likewise fail one of the rank inequalities. Thus the width is at most one, possibly zero. Altogether

  L_1(c_p,d_q) = ell(q)-r(p)+1 if r(p)<ell(q),
  L_1(c_p,d_q) <= 1 otherwise.                              (1)

## 4. Exact direct-count formula

Let A(p) be the unrestricted longest role-0 chain ending at p; let B(q) be the unrestricted longest role-2 chain starting at q. Every member of the former chain lies within the subtree of p: any pair comparable in role 0 is comparable in N (since it cannot be increasing in all three ranks), and the role-0 order increases c, hence goes from descendant to ancestor. Likewise the latter chain goes from ancestor to descendant, increasing d, and is within the subtree of q.

If r(p)<ell(q), role-0 and role-2 chains with these endpoints are automatically compatible in their shared a rank: all a values in the left subtree are strictly larger than all a values in the right subtree. Their compatible role-1 chain is exactly constrained by c>=c_p and d<=d_q, so the maximum degree j is (1). This is true for any chosen lengths i<=A(p), k<=B(q), by retaining the indicated endpoint when truncating the chains.

For each 1<=i<=g_0 and 1<=k<=g_2 define

  r_i = min{r(p): A(p)>=i},   ell_k = max{ell(q): B(q)>=k}.

Let H(i,k) be the maximum positive role-1 degree j at these outer two degrees, or zero if none. A nonempty compatible role-2/role-0 pair always extends to a role-1 singleton. Indeed let x be the first root of the role-2 chain and z the last root of role-0. Then a_z>=a_x. If c_z<=c_x, choose x as role-1 singleton. Otherwise z!=x, a_z>a_x and c_z>c_x imply d_z<d_x, and z serves as singleton. In either case cyclic strict rank compatibility holds. Thus H(i,k)>=1 iff (k,i) belongs to D_20.

If ell_k>r_i, choose the extremizing p,q. They have disjoint ordered subtrees; the preceding argument constructs the largest possible j=ell_k-r_i+1 by (1). If ell_k<=r_i, no separated endpoints can achieve positive excess over j=1. Hence, with the pair-body indicator,

  H(i,k) = 1_{(k,i) in D_20} + max(0,ell_k-r_i).            (2)

The second term has the exact leaf-cut factorization. For t=1,...,m-1 set

  A_t = max{A(p):r(p)<=t},   B_t = max{B(q):ell(q)>t}.

Both sets are nonempty (take a leaf on each side). We have #i with r_i<=t equal to A_t, and #k with ell_k>t equal to B_t. Each positive integer gap ell_k-r_i counts exactly the cuts t between them. Summing (2) proves

  |D| = |D_20| + sum_{t=1}^{m-1} A_t B_t.                  (3)

No assumption about distinct a-values inside comparable chains beyond strict rank permutations is used. If m=1, the sum is empty, as expected.

## 5. Direct duplicate charging: proof of the theorem

For every root x let S(x) be the longest role-0 chain starting at x, and E(x) the longest role-2 chain ending at x. Their common endpoint x ensures compatibility in shared rank a, so (E(x),S(x)) belongs to D_20. Along any comparable pair in N exactly one of roles 0 and 2 is comparable: both opposite ranks c,d disagree, and the third rank a agrees with exactly one. Its corresponding starting rank S or ending rank E changes strictly along that role chain. Consequently any two roots with the same pair label (S,E) are N-incomparable. Each label class is therefore an antichain with disjoint ordered leaf intervals.

For each label class list its roots left to right. Charge each adjacent pair x,y in that list (with x left of y) as one duplicate job at cut t=r(x). Its next root y is wholly to the right of t, since ell(y)>r(x). Each root x is charged at most once. The total number of jobs is exactly n minus the number of distinct labels.

Fix cut t. Define X={x:r(x)=t}. All X nodes are ancestors of leaf t (including that leaf), and hence one ancestor chain. Define C={z:ell(z)<=t<r(z)}; these are ancestors of both leaves t,t+1, so a chain or empty. Each z in C is an ancestor of every x in X: they share leaf t so are comparable, while z extends strictly beyond r(x)=t, ruling out z being a descendant of x. Define the entirely right set Y={y:ell(y)>t}. For any y in Y and x in X, their subtrees are disjoint and left to right; hence a_y<a_x.

Put M=min_{x in X} a_x and let b be the longest role-2 chain among nodes z in C with a_z<M, with b=0 if this subset is empty. For any y in Y consider a longest role-2 chain ending at y. Any member of this chain is an ancestor of y, because it increases d and the pair is N-comparable. Each member either lies wholly in Y or is in C (its subtree contains the leaf interval of y; if it is not wholly right it crosses the cut). The C members precede the Y members, because any such ancestor C cannot be a descendant of a wholly right node. All their a ranks are <=a_y<M. Therefore the C prefix has length at most b, and the wholly-right suffix has length at most B_t (the longest unrestricted role-2 chain starting at a wholly-right node). This proves

  E(y)<=b+B_t for every y in Y.                            (4)

For x in X, let e_X(x) and p_X(x) be respectively the longest role-2 and role-0 chains ending at x using only nodes of X. Any b-chain in C can precede any role-2 chain within X: C consists of ancestors of every X node, so all its d ranks are smaller; by definition all the a ranks of the b-chain are <M<=a_w for every w in X. Hence

  E(x)>=b+e_X(x),    p_X(x)<=A_t.                           (5)

The second inequality holds because r(x)=t and A_t bounds the unrestricted role-0 ending chain lengths for all such roots.

If x is charged at cut t with next root y, E(x)=E(y). From (4)-(5), e_X(x)<=B_t. The local pair label (p_X(x),e_X(x)) is injective on X, since each ancestor-comparable distinct pair is comparable in exactly one of roles 0 and 2, and the associated ending length strictly increases along comparable roots. Thus all charged roots at this cut inject into the rectangle [1,A_t] by [1,B_t]. The capacity A_t B_t pays every charged duplicate, with no fractional rounding or global matching assumption.

Let M0 be the number of distinct global labels (S,E), at most |D_20|. Summing these charges over all cuts gives

  n-M0 <= sum_t A_t B_t.

Combine with (3): n <= M0 + sum_t A_t B_t <= |D|. This proves the theorem for all n, including m=1 and singleton n=1.

## 6. Scope and checks

This is a direct unweighted combinatorial count, not a graph-coloring or coefficient-rank surrogate. A forest is needed for one opposing order only. The proof permits degenerate realizability of the three-order model (strict ranks themselves are required) and therefore covers all actual additive realizations in that class. It does not prove the unrestricted triangular ES count, nor that arbitrary local-capacity two or higher can be reduced to one without loss.

Run `node check.js`. The deterministic checker independently enumerates every weak consistent stock through n=6 satisfying q_1=1 and randomly generates 15,000 ordered rooted forests with 5..30 nodes, using preorder d, postorder c and right-to-left child blocks with each ancestor inserted at an arbitrary position in the a order. It tests consistent order, forest width, (1) on all endpoint pairs, exact direct degree count from the original cut tables against (3), (2) on every pair of degrees for n<=12, and the local inequalities (4)-(5) and injected charges at every leaf cut. The all-size proof is independent of these finite controls.

An earlier potential claim, that the number of distinct global labels occurring on both sides of each leaf cut is at most A_t B_t, is false; it counts nonconsecutive occurrences even if a spanning ancestor has the same label. The proof above charges only consecutive occurrences, at the left interval endpoint. It is important not to replace this charge by the false stronger claim.
