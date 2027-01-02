# Mixed-rank weak-split body and exact physical Ferrers completion

This is the variant with one forward rank and one backward rank, separate from the prior reverse/reverse pair code and its actual roles1,2 plane pair body. Let A be a pair-generic additive F0-chain, sorted strictly increasingly in a, hence strictly decreasingly in c, d=-a-c with distinct d values.

For root x at position i define b_x to be the longest decreasing-d subsequence STARTING at i in a-order, and f_x the longest increasing-d subsequence ENDING at i. Define the mixed weak-split rank body

    F(A)= union over i=1,...,n of [LDS(d_i,...,d_n)] x [LIS(d_1,...,d_i)],

where brackets mean positive integer initial intervals and the split position is available to both sides. This weak-split convention is explicit; a strict cut between two observations would be a different body.

## 1. Exact rank body and two grid orders

The mixed rank-image (b_x,f_x) is injective: if x precedes y and d decreases, b_x>=b_y+1; if d increases, f_y>=f_x+1. Moreover

    F(A)=Down({(b_x,f_x): x in A}).

A root's own code is achieved at its position by the respective suffix and prefix witness chains. Conversely any pair of chain lengths available at a weak split has a suffix decreasing chain starting at x and prefix increasing chain ending at y, with y preceding x or equal. If equal the root code suffices. If y precedes x, then either d_y>d_x and b_y>=b_x+1, so code y dominates, or d_y<d_x and f_x>=f_y+1, so code x dominates. This proves the exact downclosure.

The old a-order of the mixed code image respects the grid order alpha: p decreasing, f increasing. Indeed if p_x>=p_y,f_x<=f_y and y were earlier in a, a decrease d would imply p_y>p_x, while an increase would imply f_x>f_y, both impossible. The old d-order respects delta: BOTH p and f increasing. If p_x<=p_y,f_x<=f_y but d_x>d_y, then either x is earlier a and p_x>p_y, or y is earlier a and f_x>f_y, impossible.

Conversely, any two linear extensions of these orders on an occupied Ferrers downset force p to decrease along every decreasing-d chain in a-order, and f to increase along every increasing-d chain. To verify the first, if x precedes y in a and d_x>d_y with p_x<=p_y, then f_x>=f_y forces y before x by alpha, or f_x<f_y forces d_x<d_y by delta. To verify the second, if x precedes y and d_x<d_y but f_x>=f_y, then p_x<=p_y forces y before x by alpha, while p_x>p_y forces d_y<d_x by delta. Thus the prescribed p is an upper bound on decreasing-start rank, and prescribed f an upper bound on increasing-end rank. On a full downset both are attained by same-f row chains from (p,f) down through p, and same-p column chains from f=1 up through f ending at the cell. Every full Ferrers downset with such two orders is therefore exactly a mixed-tight rank image. No identification with the earlier reverse/reverse full plane pair body is implicit.

## 2. Coordinate-preserving insertion of a mixed minimal hole

Let E=F(A), I its existing mixed image, and take any coordinatewise inclusion-minimal missing cell h=(p_h,f_h). All strict lower cells of h in the positive grid are occupied. Let X be the last existing alpha predecessor of h (p_X>=p_h,f_X<=f_h) if present, and Y the first existing alpha successor (p_Y<=p_h,f_Y>=f_h) if present. All predecessors precede successors by transitivity and distinctness. The feasible a-order gap may be any gap between X and Y, or before all/after all if the relevant a bound is absent.

For the d order, let L be the maximum actual old d among delta predecessors (p_z<=p_h,f_z<=f_h), or minus infinity, and U the minimum actual old d among delta successors (p_z>=p_h,f_z>=f_h), or plus infinity. Always L<U by transitivity and the old delta extension.

If both X,Y exist, the piecewise linear interpolation of d along the inclusive a-subsequence X through Y must intersect [L,U]. Suppose L is finite and the entire subsequence were strictly below L; take an old root z attaining L. It cannot be between X and Y. If z is before X and d_z>d_X, the decreasing chain recurrence gives p_z>p_X>=p_h, contrary to p_z<=p_h. If z is after Y and d_Y<d_z, the increasing-ending recurrence gives f_z>f_Y>=f_h, contrary to f_z<=f_h. Symmetrically if U is finite and the whole subsequence is strictly above U, for z attaining U before X the increasing-ending recurrence gives f_X>f_z>=f_h, contrary to f_X<=f_h; for z after Y the decreasing-start recurrence gives p_Y>p_z>=p_h, contrary to p_Y<=p_h. Therefore at least one point has d>=L and one d<=U for finite bounds, and continuity gives an interval intersection, with the obvious one-sided modifications for infinite bounds.

As in the reverse/reverse completion, the actual open rectangle between consecutive old F-chain points has an open interval of attainable d=-a-c that contains BOTH old endpoint d values strictly in its interior. Hence at least one admissible a-gap has a real insertion point with d strictly in (L,U). If X is absent, choose insertion to the far left (a<a_first,c>c_first), where d can be any real value by independently adjusting a,c with prescribed sum. If Y is absent choose the far right (a>a_last,c<c_last), again any d. The feasible set is nonempty and open, so avoid all finite old stage score ties (and finitely many forbidden lines for general position), and choose rational coordinates if desired. No old coordinate is altered.

The enlarged two orders respect the grid orders. Every old rank retains its lower bound by old witness chains and its upper bound by the preserved order constraints. The new h also attains both prescribed ranks, by its lower same-f row and lower same-p column cells, all present because this hole was coordinatewise minimal. Thus the mixed image grows by exactly h and its downclosure E stays fixed.

Iterating fills every mixed hole and produces a real mixed-tight F-chain of exactly |F(A)| roots, literally preserving all old coordinates. The pure reverse/reverse pair ranks/body need not be unchanged under this other completion, and no claim is made about ambient V.

## 3. Ambient minimum layer stays genuine, including exterior insertions

If the initial A is the full ordinary0 minimum layer of some larger fixed stock A union B, every new insertion above remains in that same genuine minimum layer. For an interior gap, if a B root z were its ordinary predecessor, an A predecessor of z would have smaller a than the new root but c smaller than it too, contradicting the strictly ordered adjacent A rectangle. For an exterior insertion to the left, the first A input is global minimum a (every B has an A predecessor), so no B can have smaller a than the new input. For an exterior insertion to the right, the last A c is global minimum c and the new c is even lower, so no B can have smaller c. Old A roots and new ones are all F0 comparable, hence none becomes an ordinary predecessor of another. Every B retains an old A predecessor and stays nonminimal. Full original surrounding coordinates can be held fixed and new stage ties avoided by the open choice.

This is a separate physical completion theorem for the weak-split mixed body. Its simultaneous use with the pure reverse/reverse Ferrers completion would impose extra constraints and need not be possible preserving actual coordinates; a separate four-root counterexample handles that stronger request.

## Controls
The root's independently implemented exact rational control covers all 5,913 permutations through seven observations, fills 13,874 holes (7,214 exterior and 6,660 interior placements), with 149,434 exact original-coordinate equalities and genuine ambient minimum-layer preservation. The companion checker in this packet gives another smaller exact replay. The constructive proofs above, not those finite controls, settle the full mixed completion theorem.
