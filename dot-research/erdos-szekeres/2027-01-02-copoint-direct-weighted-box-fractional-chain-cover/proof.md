# Direct weighted-box body as a fractional chain-cover problem

## Scope

This is an exact equivalent reformulation of the weighted *box-child* direct positive count-body inequality, not a proof of that inequality. It uses the true direct body D, never the overcounted critical triangle statistic T. It works for any three strict total orders on n ground labels with no pair increasing in all three (and hence no pair decreasing in all three). True additive ranks s=(a,b-a,-b) are a subfamily. Other arbitrary downset children are not boxes and are outside this formulation.

Let O_r be the increasing order of stage r, and I_r its positions, with indices r modulo 3. A role-r chain is increasing in both O_r and O_(r+1). Two consecutive-role chains coexist iff the I_(r+1) position of the last root of role r is at most that of the first root of role r+1; equality is allowed for different role copies of one root. These chain and endpoint rules are the earlier exact role compatibility criterion.

Give each ground root x a nonnegative width w_r(x) in role r. A compatible triple of chains has total width coordinates and contributes the closed origin box with these coordinates. D(w) is the union of those boxes. Empty chains are allowed; this convention affects only coordinate-plane portions. This is precisely the parent count body for box children. Its Lebesgue volume equals its positive lattice count for integer widths, because each integer anchored closed box is tiled up to boundaries by unit boxes (i-1,i] × (j-1,j] × (k-1,k].

Fix nonnegative integer u=w_1 and v=w_2; w=w_0 may be arbitrary nonnegative real. Write U=sum u, V=sum v.

## Exact chain family for a pair cell

Define L_r(A,B) to be the largest total role-r width of a chain whose first I_r position is >=A and whose last I_(r+1) position is <=B, or zero if there is no such chain. (An empty chain is allowed.) Since only role 1 and role 2 occur below, their weights are fixed as u and v.

For a nonempty role-0 chain S let A = min_{x in S} I_0(x) and C = max_{x in S} I_1(x); these are its first and last indices in the chain. Its role-1 and role-2 partners must start at I_1>=C and end at I_0<=A respectively. The shared stage-2 endpoint condition is equivalent to existence of a cut B with role-1 last <=B and role-2 first >=B. Therefore its feasible positive pair lattice cells are exactly

  R(S) = union_{B=0}^{n-1} ([1,L_1(C,B)] × [1,L_2(B,A)]).

The two directions are exact: a pair of partner chains supplies a common cut B; conversely independently choose maximizers of L_1,L_2 at such a B, and they and S satisfy all three endpoint inequalities. Any smaller positive counts belong to the same boxes. L_1 is nondecreasing in B and L_2 is nonincreasing, so a sweep need only add newly reached rows [old max+1,L_1] with the corresponding initial interval of columns. These rows partition the staircase even with zero width or repeated lengths.

For each positive integer cell q=(j,k), 1<=j<=U,1<=k<=V, let F_q be all nonempty role-0 chain masks S with q in R(S), together with the empty mask. F_q is downward hereditary under subchains: deleting vertices moves the first threshold A weakly later and the last threshold C weakly earlier. For nonnegative w it is enough to retain the inclusion-maximal nonempty masks (empty if none). Define

  H_q(w)=max_{S in F_q} sum_{x in S} w(x).

Then exactly

  Vol D(w,u,v) = sum_q H_q(w).                              (1)

Here all pair coordinates are integer endpoints; each open unit pair cell has constant highest role-0 coordinate H_q, so Fubini gives (1) for real w. For integer w the same equation gives the number of positive lattice triples. Independently, (1) follows by the common-cut box formula D=union_{A,C,B}[0,L_0(A,C)]×[0,L_1(C,B)]×[0,L_2(B,A)]. Thus there is no multiple-counting of overlapping boxes or different witness chains.

## Exact covering duality

Group the nonempty pair cells having the same collection F of maximal masks; let m_F be the number of these cells. Cells with only the empty mask have no effect. Put d_x=u_x v_x.

**Theorem.** The following are equivalent:
1. For all nonnegative real w, Vol D(w,u,v) >= sum_x d_x w_x.
2. There exist nonnegative numbers y_(F,S), one for each maximal mask S in F, such that
   sum_{S in F} y_(F,S) <= m_F for every group F,
   sum_F sum_{S in F:x in S} y_(F,S) >= d_x for every root x.
3. For each pair cell q choose a probability distribution on its allowable masks (including empty), such that the total expected number of chosen masks containing x is at least d_x.

2 and 3 are equivalent by grouping distributions; any group solution is spread equally among its m_F cells and the unused probability is placed on the empty mask. If F is empty or m_F=0 it can be omitted. 2 implies 1 by multiplying coverage by w_x and summing: each group's contribution is at most m_F max_S sum_{x in S} w_x. Conversely let K be the compact convex set of all coverage vectors obtained from nonnegative y satisfying only the per-group capacity constraints. Its nonnegative downward closure K_down = {z>=0 : z<=c for some c in K} is compact convex. If d is not in K_down, strict separation gives a functional with d dot w > max_{z in K_down} z dot w. Replacing negative coefficients of w by zero preserves strict separation: d>=0, and the maximum over the downward closed set is unchanged, because coordinates with negative coefficient may be set to zero. Therefore a nonnegative separating w violates 1 by (1), since max_{c in K} c dot w equals the sum of group capacities times their respective largest mask weight.

All constraints of 2 are rational. Whenever feasible, it has a rational solution (a rational vertex of the bounded polytope). If an integer solution exists it can be allocated to distinct actual pair cells of each group, one mask per cell. Any excessive root membership can be removed from its chosen chains without invalidating eligibility, since subchains remain allowed. The resulting chain allocation covers each root exactly d_x times. Existence of an integer solution is stronger than the theorem; no universal assertion of integrality is made.

For an algorithmic alternative, minimize the homogeneous convex support function from (1) over w>=0 with d dot w=1, unless d=0 (trivial). An exact strict counter has value <1. Equivalently maximize

  d dot w - sum_F m_F h_F
  subject to w,h>=0, d dot w<=1, h_F>=sum_{x in S} w_x for all masks S of F.

A positive optimum is a counter. All such rational counterweights can be multiplied by a common integer denominator without changing the sign. The earlier actual anisotropic box-child construction realizes strictly positive integer width boxes by taking lexicographic first-difference role chains and produces exactly product widths ground roots per module. If some widths are zero in a strict violating weight witness, adding sufficiently small positive rational widths preserves strict violation by continuity of this finite body support formula, and then clearing denominators (or replacing originally zero fixed widths by a small positive rational as needed) gives positive integers. Thus a strict box counter for a true additive macro would produce a strict unweighted direct-count counter through that separately proved realization bridge. The LP reformulation does not establish such a counter or the universal weighted inequality.

## Finite certificates, not a global proof

The companion checker enumerates each actual chain and its pair staircase, merges identical maximal-chain families, then uses a floating simplex only to FIND candidate dual covers. The final checks are exact integer arithmetic after common-denominator reconstruction: all numerators are nonnegative integers, the normalization dual is zero, each group's sum is <= m_F times the denominator, and each root's coverage is >= u_x v_x times the denominator. The validity of a reported positive certificate does not rely on the numeric optimum or a floating tolerance. Small integer magnitudes remain far below the exact Number integer limit throughout this checker.

Controls:
- All 33,782 consistent strict-order triples for 1<=n<=6 after fixing stage0 to identity; counts 1,3,17,151,1899,31711. We tested unit weights and one seeded independent integer u,v sample per triple.
- Another 1,440 true additive stocks, n=1..12, each with independent integer u,v. The first 40 at each n<=10 additionally compare (1), direct common-cut body and an independent exhaustive selected-root box composition with random integer w, producing 400 exact volume comparisons.
- Total 69,004 verified rational covers: 69,000 reconstructed with denominator 1, four with denominator 2, no unresolved case. A half-integer basic solution is not a proof that no integer solution exists. That first example is preserved in the output, including group mask capacities and exact numerators.
- This is finite evidence for the newly identified direct chain-cover condition, not an assertion that all widths or all n admit such a cover.
