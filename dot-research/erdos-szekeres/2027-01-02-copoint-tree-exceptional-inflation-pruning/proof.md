# Exceptional leaves, sharp single-port inflation pruning, and an exact one-bad-split upper theorem

**Status: proved structural lemmas and one-split subclass of the exact nonuniform hierarchy upper.** The all-tree pruning proposal remains a conjecture. Several stronger shortcuts are falsified below. This packet uses the earlier actual three-class tropical tree geometry, ordinary capacities F and inflated capacities G; no general planar ES upper is claimed.

## 1. Ordinary versus inflated selections and exact deficit bounds

For a tree with ordinary terminal F(B)=1 for proper external class sets B (zero for all three), let inflated terminal G(B)=3−|B|. Both obey
    H(B)=max(H_L(B),H_R(B),H_L(B∪i)+H_R(B∪j))
at pair split (i,j). Their exact geometric/auxiliary meanings are as in prior packets. Width w_k=F(all except k)=G(all except k) is unchanged by inflation. By direct induction on the same recurrence:
    0≤G(B)−F(B)≤2−|B| for |B|≤2,
and both vanish at all3. For a two-child term with B empty, each child additional block gives difference≤1; with |B|=1, at least one child has two blocked classes and difference0, while the other difference≤1; with |B|=2 both differences0. Single-child terms inherit the bound. The terminal values give the base. Also max_B(G(B)+|B|)=G(∅) by the previously proved strict-decrement property.

Fix one external class i, write j,k for the other two. In any selected leaf subset under external i, the blocked classes at a leaf are i plus all classes of the other selected leaves at that leaf. A chosen leaf can contribute two inflated roles iff its only blocked class is i; call it exceptional. There is at most one exceptional leaf in any selection: two different roots have different mutual exclusion classes at their lowest common ancestor, so cannot both see the other in class i. All other selected leaves have at most one unblocked role. Thus if G({i})=F({i})+1, each inflated optimal selection has exactly F({i}) leaves, precisely one of which is exceptional (otherwise its weight would be at most F({i})). Let E_i(T) be the set of all leaves that are exceptional in some inflated optimal selection for external {i}.

**Deficit theorem.** Whenever G({i})=F({i})+1,
    |E_i(T)| ≤ w_j+w_k−F({i}).
In particular deleting all E_i(T) lowers the induced tree's inflated external-{i} capacity to at most its old F({i}). This deletes actual labels and collapses empty branches. It is not an assumption that deletion of one arbitrary exceptional leaf suffices.

Proof. Write A=F({i}) in the parent. All child capacities below refer to their original trees. A child's exceptional set can contribute only when its external-{i} inflated capacity participates in a parent optimum. In each such active term, the child's ordinary table must be exactly one smaller than its inflated table: otherwise the identical ordinary term would attain parent G=A+1, contradiction. Thus the induction hypothesis applies to every active exceptional child.

First suppose the split pair is j,k, neither is i. In a two-child selection both external sets have two blocked classes, so no exceptional leaves occur; that cross term is at most A and cannot attain parent G=A+1. Exceptional leaves can only come from an optimal single-child term. Write a=w_j(L), b=w_k(L), c=w_j(R), d=w_k(R), orienting the pair so the ordinary two-child term with external i is b+c. Parent widths w_j=max(a,c), w_k=max(b,d), and b+c≤A. One active child contributes at most its sum of these two widths minus A, hence within the claimed parent bound. If both are active, their total by induction is at most a+b+c+d−2A≤a+d−A≤w_j+w_k−A. These are disjoint child leaf sets, so no double counting concern.

Now suppose i is the left class of the split and j the right class, omitted k; the mirrored case follows by exchanging children. Let a,b,c,d be the same respective widths j,k in the left/right children. Then w_j=max(a,c), w_k=b+d. In external state i, the ordinary recurrence simplifies to
    A=max(F_L({i})+d, F_R({i})),
since d>0 and strictly improves the left single term; inflated simplifies to max(G_L({i})+d,G_R({i})). An exceptional leaf can occur in the left cross term only from its left child (right has added class j), or the right single-child term. If only the left source is active, F_L({i})=A−d, so its induction bound is a+b+d−A, within parent. If only the right is active, its bound c+d−A is also within parent. If both active, sum is at most a+c+b+2d−2A. The cross equality A=F_L({i})+d≥a+d implies min(a,c)+d≤A, so this sum≤max(a,c)+b+d−A as required. This completes the induction starting from a leaf (F_i=1,G_i=2,w_j=w_k=1,E_i consists of its one leaf).

Deleting E_i eliminates every inflated optimum with weight A+1, because each such selection uses its exceptional root in E_i. No new selection can be created by deletion, so the post-deletion capacity is at most A. Monotonicity also preserves all other preexisting upper bounds.

## 2. Optional geometric-combinatorial interpretation of the deficit: high boundary injection

Let D be the stacked integer downset of the tree from the previous packet (its actual cardinality equals the leaf count). Assume G_i=F_i+1 and define its high boundary face
    H_i={(a,b): (coordinate_i=1, coordinate_j=a, coordinate_k=b)∈D,
                  a+b=G_i}.
There is an injection from H_i into E_i, proved by induction. At a terminal leaf it is immediate. The inflated strong pair bound G_i≥a+b holds for every downset point, including with unit faces, as established in the preceding all-K construction packet.

If the split misses i, its projection to j,k is the union of the child projections. A high point is supported in at least one child which then has G_i(child)≥a+b=G_i(parent); monotonicity makes it active and its ordinary gap must be one. Choose one such child, apply induction, and use disjoint child leaves for different branches.

If the split is missing k and pair i,j, with i left, let H_L,H_R be child k-fiber heights at the base (p_i=1,p_j=a), and d=w_k(R). A high point of height b satisfies H_L+H_R≥b. If H_L>0, the inflated pair bound gives G_L(i)≥a+H_L, and parent G_i≥G_L(i)+d≥a+H_L+d≥a+b. All are equal, so H_R=d and H_L=b−d>0. The left child is active with gap one and contains its high point (a,b−d). This is an injective shift of the parent's pair coordinate by the fixed d. If H_L=0, then H_R≥b, and the right child itself has G_i≥a+b, so it is active; inherit its high point. These two mappings use disjoint children. The opposite orientation or other stacked axis is symmetric. Thus the injection holds. In particular high boundary face counts are limited by the same exceptional-leaf deficit theorem. This does not solve the joint three-face overflow count (previous explicit collision and overflow-only counterexamples remain valid).

## 3. Exact sharp upper for a single overinflated root split

Suppose a tree has ordinary physical K, and its two root children each have inflated G(∅)≤K. The root may itself have a bad two-child inflated term. Then one can delete at most K−3 leaves so the *whole remaining* tree has inflated capacity ≤K. Consequently this class satisfies the proposed sharp upper
    N_inner ≤ binom(K,3)+K−3,
since the remaining inflated tree has at most binom(K,3) leaves by the exact inflated simplex theorem.

Proof. If root G0≤K nothing must be removed. Otherwise root has pair split i,j, omitted k; write a=F_L({i}), b=F_R({j}), u=w_k(L), v=w_k(R), x=w_j(L), y=w_i(R). Ordinary root bounds give
    a+b≤K,
    u+v=w_k(root)≤K−2,
    x+y≤F_root({k})≤K−1.
The inflated cross exceeds K by at most two, and only external single gaps δ_L,δ_R∈{0,1} matter. If a+b=K, delete the exceptional sets of those children whose relevant gap is one. This brings both port capacities down to their old ordinary values. Their total sizes are at most
    (x+u−a)+(y+v−b) ≤ (K−1)+(K−2)−K = K−3.
Terms with gap zero need no deletion (the corresponding deficit is nonnegative by partitioning an ordinary independent selection by its missing class). If a+b=K−1, bad inflation requires both gaps one. Delete only the smaller of the two exceptional sets; the total available cost bound is K−2, so the minimum is at most floor((K−2)/2)≤K−3 for K≥4. A genuine split has ordinary K≥4, since its omitted-class width is at least two and K≥w_k+2. No other case gives a bad cross. Children were already safe and remain so under deletions; the recurrence shows root inflated ≤K.

This handles an arbitrary physical three-class hierarchy whose only possible excess beyond the target K is produced by its root cross combination, not the full arbitrary tree. A general tree may have overinflated proper children; the above deletion cost cannot simply be summed without accounting for overlap/reuse across its recursive bad nodes.

## 4. New exact-pruning conjecture and explicit failures of stronger shortcuts

**Tree inflation-pruning conjecture:** every ordinary tree of convex capacity K has a subset obtained by deleting at most K−3 leaves (and collapsing empty child branches) whose inflated capacity G0 is ≤K. A proof would immediately close the exact ordinary nonuniform tree upper by the inflated simplex bound. The previous all-K augmented lower witnesses show this bound on deletion count would be sharp in the worst case: their N_inner=binom(K,3)+K−3, while any inflated-safe remainder has at most binom(K,3) leaves.

There are two simpler tempting statements that are false:
- Instead of deleting, mark ≤K−3 leaves as weak (leave their original ordinary leaf contribution one) and inflate every other leaf. In the four-leaf tree [0,1,[0,2,0,[1,2,0,0]],0], with terminal leaf encoded as 0 and ordinary K4, inflating either one of the leaves at paths [left,left] and [left,right,right] alone already exceeds K. Both would have to remain weak, exceeding the budget one. This is a true actual-realizable tree, not an arbitrary graph. Deleting one strategically chosen label can nevertheless resolve both, so it does not falsify the pruning conjecture.
- Decreasing a single external inflated capacity to its ordinary value using at most w_i deletions (width of the *blocked* class) also fails: three-leaf tree [1,2,[0,2,0,0],0], external class i=2, ordinary F=[3,2,3,1,2,2,2,0], inflated G=[4,3,3,1,3,2,2,0], w_2=1. Exact subset pruning requires two deletions to get external-2 capacity down from3 to2. The correct proved deficit bound uses the two *unblocked* widths minus F_i, equal to two here.
No empirical result is used as proof of the pruning conjecture. It remains a separate route, potentially avoiding the previously false cyclic overflow injection.

## 5. Replay and controls

The standalone check.js verifies the exact E_i recursion and deficit inequality, the high boundary injection counts, the one-split theorem and all two explicit negative controls, then tests small exact pruning via subtree state enumeration; see control.json. For each subtree and deletion option the inflated state is computed exactly by the max recurrence, with empty subtree all zero. Keep a maximum leaf count per state; dominance pruning discards a state only when another state has componentwise no larger capacities and at least as many leaves, which is safe by monotonicity in all future merges. Thus random test results are exact on those trees (not a numerical solver). This supports further exploration of the all-tree pruning route, but the proofs above cover only the stated structural quantities and one-bad-split class.

Observed exact controls: 5,900 random trees (sizes 2..60), 359,900 recursively audited nodes, 316,706 exceptional deficit tests, 261,360 high-boundary injections, 4,900 roots with inflated-safe children of which 2,501 bad cross combinations repaired by deleting 3,369 leaves in total. Further 3,400 exact small-tree pruning DPs (sizes 2..18), all satisfy K−3 bound, largest observed loss3; both explicit stronger counterexamples replayed. No all-tree proof is inferred.
