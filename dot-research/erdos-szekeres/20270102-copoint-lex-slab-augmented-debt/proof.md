# Nested position supports, lexicographic slab payment, and the two-component rank-deficiency exclusion

This packet uses the proven concrete degree-cell support C(t,r,j) at an ordinal old exit. All statements are unit-weight actual planar score results except the explicitly conditional consequences for a hypothetical least counterexample.

## 1. Upward nesting of concrete positional supports

If u>=t coordinatewise and j<=t_r, then

    C(u,r,j) subset C(t,r,j).

Proof: let the other degrees be b,q for t and b',q' for u. Increasing q raises the minimum feasible input a_q(c) at every fixed c, with q' >= q. It also lowers the role-s profile W_q, since the simultaneous output d=-a-c is lowered. Increasing b to b' and q to q' therefore weakly decreases the ordinal last exit c'<=c. Since a_q is nonincreasing in c we have

    a_{q'}(c') >= a_q(c') >= a_q(c).

So the higher cell's old canonical eligible role-r rectangle (input>=a_{q'}(c'), output<=c') is contained in the lower cell's rectangle. Ending and starting chain ranks in the smaller rectangle are no larger. If a root belongs to C(u,r,j), it has ending rank>=j and starting rank>=u_r-j+1>=t_r-j+1, hence belongs to C(t,r,j). Both constraints, on the input and output thresholds, are essential.

Consequently for any partition across which C(t,r,j) has no F_r edge, the same role and position are valid cross-block tail supports at EVERY u>=t, even if a different role/position had originally been chosen at u. The exact ray inequality can be summed over all other degrees at least t's other coordinates, proving

    |D(S) intersect upper_orthant(t)| >= sum_i |D(B_i) intersect upper_orthant(t)|.

This is an actual local-base orthant inequality. Distinct minimum orthants can overlap; there is no asserted nonnegative arbitrary union or naive inclusion-exclusion.

## 2. Augmented blocks and an exact disjoint lex slab payment

Select one actual globally extreme root x. For definiteness take x to have globally smallest stage-0 score (the other cases follow by cyclic coordinate choice or reversing all ordinary orders). In each degree cell t other than the base (1,1,1), choose the lexicographically first coordinate r with t_r>=2, using the fixed role priority 0,1,2. In that role choose position j=2 for roles0 and2 (x globally ordinary-minimal there), or j=1 for role1 (x globally ordinary-maximal there). This fixed position excludes x from every selected group C_t. The choice is valid because the selected degree is at least 2. The lex slab of a cell is determined by the first coordinate >=2.

Take any nonempty family J of these selected non-base cells. Let U be the union of their supports, W=S minus U, and form the graph on U whose edges are all actual F_r pairs within each chosen C_t in its chosen role. Let its b connected components be U_i; choose any partition of these components into k nonempty superblocks G_i. Then all cross-superblock pairs inside a selected C_t are ordinary comparable in its chosen role: if not, they would be actual F edges joining the two original components. No comparison condition is asserted on pairs not sharing such a support.

Put L=D(S) minus D(W). For each t in J include in R all cells on its complete selected-axis ray from t up to the actual old canonical height m. The concrete deletion ray theorem gives R subset L, since C_t subset U. These selected-axis rays occupy three **disjoint lex slabs**:
- first coordinate>=2, varying first coordinate;
- first coordinate=1, second>=2, varying second;
- first and second=1, third>=2, varying third.
Within each slab only one axis varies. For a fixed other-degree ray, take the least selected degree p along that ray among J. Its complete suffix p,...,m contains all other selected suffixes on that ray. Therefore R is a disjoint union of exactly such complete suffixes. No perpendicular rays overlap in R.

Use the AUGMENTED bodies

    A_i = D(W union G_i) minus D(W).

At a selected t with first degree p in its chosen role and other degrees b,q, let h_i be the role height of W union G_i for those other degrees (0 if absent). If h_i>=p, the ordinal dominance argument places an actual h_i-chain of the augmented stock in the old S rectangle. Positions j through h_i-p+j of that chain lie in C_t. Since C_t has no roots of W (it lies in U), these positions ALL lie in G_i. Across superblocks the selected middle chains are entirely ordinary comparable, and can concatenate to a single chain. Extending at its first/last ends inside the old rectangle, just as in the cross-block full-ray lemma, gives

    m-p+1 >= sum_i max(0,h_i-p+1).

The right hand side counts exactly the A_i cells on the selected suffix: that whole suffix belongs to L, so none is in D(W). Sum over the disjoint lowest-selected suffixes above, to obtain the true augmented payment inequality

    sum_i |A_i intersect R| <= |R|.

If e=|L minus R|, at most k augmented bodies can cover any one of those e outside cells, hence

    |L| >= sum_i |A_i| - (k-1)e.

These are unconditional actual subset/deletion inequalities for this lex role selection. They can be used without assuming any direct count for the augmented stocks.

## 3. Least-counterexample consequences: zero debt and exactly two components

Assume S is a hypothetical least-cardinality counterexample, so n=|S|, V(S)=n-1 and every proper subset satisfies V>=its size. In Section 2, W contains x and is nonempty; U is nonempty. Write

    s=V(W)-|W| >=0,    |L|=|U|-1-s.

For any coarsening into k>=2 superblocks, every W union G_i is a proper stock. Its new volume over W is at least |G_i|-s. Summing the unconditional payment inequality gives

    |L| >= |U|-k s-(k-1)e;
    1 <= (k-1)(s+e).

Thus the zero-debt case s=e=0 is impossible whenever the F-edge graph is disconnected (coarsen into just two blocks). This is exact; the inequality alone does NOT rule out positive s or e.

Suppose the selected family J is graphic-rank deficient: the rank of the actual F-edge graph on its support union U is |U|-b and this is less than |J|. Therefore |J|>=|U|-b+1. Since J subset R subset L,

    s+e <= b-2.

If b=1 this is already impossible. If b=2 it forces s=e=0, so the previous payment contradiction excludes it. Thus a rank-deficient family for THIS particular mixed lex role/position selection would need at least three components and positive low-ideal debt s+e, bounded by b-2. No arbitrary role selection is being treated as lex.

There is an additional clean full-nonbase result. Let J comprise ALL old non-base cells. There are n-2 of them. The general positional-support hyperforest inequality gives |U|>=|J|+1=n-1. Since x is absent from all selected groups, U=S minus {x}, W={x}. Here V(W)=1=s+|W| gives s=0; J is exactly L, so R=L and e=0. Any disconnected F-edge graph would permit two superblocks and the zero-debt contradiction. Hence the selected actual F-edge union on S minus {x} MUST be connected in a least counterexample. This is a full-family connectivity condition, not the assertion of one F edge per slot forming a spanning tree (that still needs every proper J's graphic-rank condition).

## 4. Upper-ideal normalization of a failing J

Because the role and position are fixed within each lex slab, Section 1 shows that if t in J is replaced by u>=t in the same slab and not in J, its support only shrinks. Its actual F-edge set also only shrinks (same role), so the graphic rank of the union cannot increase. The cardinality |J| is unchanged, hence rank deficiency persists. Each such replacement strictly increases the sum of all selected degree coordinates, bounded in the finite body. Repeat to obtain a deficient family upward-closed within each of the three lex slabs. Its union R of selected complete axis suffixes is then exactly J. Replacements may shrink U, enlarge W, and change b,s and e; after normalization ALL these quantities are recomputed from the new family. No original partition or original debt value is assumed preserved. The normalized family still excludes x, still satisfies every actual-deletion and hypothetical minimality bound, and still has a positive debt s+e<=b-2 (with b>=3). The remaining absent cells of L minus J lie below the selected upper ideals within their slabs; controlling their possible replication among augmented components is the unresolved issue.

## Replay

check.js checks position-support nesting on all comparable actual degree cells, then selects the stated lex supports on actual integer stocks. It forms the real F-edge graph components for arbitrary selected non-base families and full non-base families, builds R from exact complete rays, verifies R subset actual lost cells, the augmented per-ray payments, disjoint suffix aggregate, and outside-debt inequalities. It also checks explicit two-superblock coarsenings. The conditional contradiction consequences use minimality only in the mathematical proof, not as a premise for any tested actual stock.
