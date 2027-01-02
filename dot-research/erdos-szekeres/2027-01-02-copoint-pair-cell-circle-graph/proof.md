# Circle graphs in individual positive pair cells

## Exact structural theorem

Use the three strict stage orders, weighted box-child count body, and role-0 chain families of the preceding direct fractional chain-cover theorem. Fix any positive pair cell (j,k). For every ground root x define

  ell_x = min{ B : L_1(I_1(x), B) >= j },
  r_x = max{ B : L_2(B, I_0(x)) >= k }.

Use ell_x=+infinity or r_x=-infinity when the corresponding set is empty. Let X be the eligible roots, those with finite ell_x<=r_x. A common cut B for a role-0 chain S exists exactly when B lies in every interval [ell_x,r_x] for x in S. Indeed the admissible stage-2 cuts for role1 form a suffix, and those for role2 a prefix. The role1 lower threshold ell_x is nondecreasing in I_1(x); the role2 upper threshold r_x is nondecreasing in I_0(x).

For x in X put the following two strictly distinct rational positions on a line:

  L_x = 3 ell_x + I_1(x)/(n+1),
  R_x = 3 r_x + 1 + I_0(x)/(n+1).

All left endpoints are distinct, all right endpoints distinct, and no left endpoint coincides with a right endpoint. For each x, L_x<R_x. Their left order is exactly I_1, their right order exactly I_0. In particular L_y<R_x iff ell_y<=r_x, even if ell_y=r_x. Regard these 2|X| linearly ordered endpoints as distinct points on a circle after closing the line; draw one chord for each pair (L_x,R_x).

**Theorem.** The allowable nonempty role-0 chains in this pair cell are exactly the sets of pairwise-crossing chords in this chord diagram (the cliques of its circle graph).

For necessity, a role0 chain has the same increasing order in I_0,I_1, hence in L,R. A common cut gives max ell<=min r, so for any two members x before y, L_x<L_y<R_x<R_y. This is precisely strict chord interlacing.

Conversely, pairwise-crossing chords cannot have opposite left and right endpoint orders (that would be containment rather than interlacing). Thus the roots form a strict role0 chain. Every two have intersecting unperturbed intervals [ell,r], because interlacing implies both cross left-right inequalities. A finite family of closed intervals with pairwise intersections has a common intersection, here containing an integer since the endpoints are integers. The resulting shared cut establishes compatibility with the partner chains and the cell. Singletons are eligible by construction. Both directions include common-cut equalities through the deliberate gap in the endpoint perturbation. There is no genericity requirement beyond the original strict total orders.

This gives a graph model for every individual cell in the direct covering LP, with explicit ordered chord endpoints, not an assertion of a graph-theoretic solution of the full coupled cover problem.

## Actual nonperfect cells (including unit widths)

A tempting simplification is to treat each cell compatibility graph as perfect, or the chain incidence as a comparability/permutation graph. This is false already in ordinary true additive ranks with unit widths. The exact companion has nine integer points (a,b,0), all three stage orders strict, u=v=1, and the cell (j,k)=(3,2). On ground labels 1,4,6,2,7 in that cyclic order, the compatibility graph induces C5: each consecutive pair including wrap is allowable, and every other pair is not. It is therefore nonperfect: clique number 2, chromatic number 3. Its complement is also C5, so a general comparability or permutation graph reduction cannot follow merely from the ordering geometry.

The second explicit eight-point example has u=(1,1,2,1,1,1,1,2), v=1 and cell (3,2). It also induces C5. This is an ordinary physical additive macro, not an abstract arbitrary interval arrangement. These are existence controls, not a minimum-n theorem. The code computes all stage ranks and LCS thresholds, and independently enumerates the chain masks of the pair cell. It compares all ten undirected pairs in each induced cycle both to this mask enumeration and to the chord crossing condition.

Neither negative result refutes the weighted direct count inequality or the fractional cover conjecture: other cells may compensate for the failure of perfect graph behavior in one cell. It only rules out a too-simple fixed-cell graph theory shortcut. A possible global strategy now has to exploit the joint family of chord diagrams as j,k vary, rather than independent perfectness.
