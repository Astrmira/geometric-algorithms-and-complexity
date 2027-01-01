# Actual counterexamples to the d1 periodic-potential shortcuts

Scope: Both stocks have C-poset height two, first/swapped directional bounds a,b, and actual maximum convex subset K=a+b. They refute proposed sufficient proof mechanisms, not the sector capacity or ES itself.

## 1. Exact multi-turn accounting in height two

Consider the periodic difference constraints from main README: A_i→B_j with weight U_ij and B_j→A_i with weight C_ij−K, for i≤j. A directed cycle alternates m cup and reversed-cap segments. Choosing maximal chains witnesses a closed walk whose unwrapped edge angles increase strictly within each respective half-turn; empty segments are allowed. Its edge count minus mK equals the cycle weight.

For C-height≤2 and coordinates with no horizontal/vertical edges, split each full turn into NE (positive B cup), NW (reversed C), SW (reversed positive B cap) and SE (C). Let counts be n_t,w_t,s_t,e_t in angle order, cyclic t. The SE and NW pieces each use at most one edge, because a sequence of two would, after reversing NW if needed, be a three-label C chain. First directional bound gives e_t+n_(t+1)≤a (directions SE then NE), second gives s_t+e_t≤b (reverse direction gives the swapped-coordinate cup). If e_t=1, then n_(t+1)+s_t+e_t≤a+b−1. If e_t=0, the SW/next NE junction is a common vertex z_t. If z_t is a C-sink, prepend an incoming negative edge to its NE cup, so n_(t+1)≤a−1. If a C-source, append an outgoing negative edge to the SW reversed positive cap, giving s_t≤b−1. The assertions also hold for empty respective pieces by the single C edge. Thus, writing I_t=1 only when the junction is isolated in the C order, e_t=0 and both adjacent B chains are saturated n_(t+1)=a,s_t=b, we have
```
n_(t+1)+s_t+e_t ≤ K−1+I_t.
Total edges−mK ≤ sum_t (I_t−1+w_t).
```
This isolates the exact offending terms, but does NOT establish their compensation. In particular an isolated saturated junction on a turn with w_t=0 can contribute zero, not necessarily the negative slack needed to cancel another turn.

## 2. Full periodic counterexample with just two isolated points

The second stock in input.json has 17 integer points, strictly GP (680 triple determinants nonzero). Exact all-subset enumeration gives first-direction a=4, swapped b=4, actual largest convex subset K=8. Its C-source labels are {2,3,4,5,8,9,14,15}, sinks {6,7,10,11,12,13,16}, with precisely two isolated labels {0,1}; no label has both incoming and outgoing C edge, so height two.

The bipartite difference-constraint cycle A_1→B_13→A_0→B_16→A_1 has exact ranks
```
U_1,13=4, C_0,13=4, U_0,16=4, C_1,16=5.
```
The sum is 17>2K=16, a positive directed cycle.Explicit maximal chains (all labels zero-based) are:
- U_1,13: 1,6,7,12,13 (all four B edges);
- C_0,13: 0,2,3,5,13 (all four B edges);
- U_0,16: 0,1,11,12,16 (all four B edges);
- C_1,16: 1,2,8,9,14,16 (four B then one C edge).

Thus the first turn has NE4 then SW4 with no NW/SE, isolated saturated junction at 0. The second has NE4, NW1, SW4 and no SE, isolated saturated junction at 1. Accounting gives one positive excess exactly. No coordinate potentials as in main README exist for this stock at k=8. The stock has only 17 points versus the sector target binom(8,4)=70, and is not an ES counterexample. The phenomenon also shows that acyclicity of only the NW-bearing saturated transitions would be insufficient: the positive transition is closed by a zero-weight turn.

Uniform random survey of 19,922 actual d1 candidate stocks had no periodic failure; a later targeted height-two separated inversion-component generation found this stock after 80,328 qualifying trials. These search counts are exploratory only. The fixed exact counterexample is independently certified below.

## 3. A separate two-level-potential restriction fails earlier

For a height-two C-poset, every full cap has at most b+1 edges (at most b positive cap edges followed by at most one negative edge). Hence a tempting sufficient restriction is A_i∈{0,1}, B_j=a+B'_j with B'_j∈{0,1}; U≤a, C≤b+1 makes all constraints except saturated ones automatic. They reduce to implications A'_i≤B'_j when U_ij=a, B'_j≤A'_i when C_ij=b, and forced A'_i=1,B'_j=0 when C_ij=b+1.

The first integer stock (11 labels) has actual a=4,b=3,K=7, height two. It has C_0,8=4=b+1 (forces A_0=1), C_1,10=4=b+1 (forces B'_10=0), and U_0,10=4=a (requires A_0≤B'_10). Thus this bit restriction is infeasible. We do NOT claim full real/integer periodic infeasibility for this first stock; only the second stock establishes that stronger statement. This rules out a simple two-level repair even before the full counterexample.

## Native exact controls

The bundled independent Python verifier enumerates all subsets to recalculate complete U and C tables both in original and swapped axes, checks integer GP, height-two partitions, directional values, all explicit chain signs/types, and the positive difference cycle. It also checks the three forced bit relations for stock one. The stored full rank tables are exact comparisons to independently executed JS BigInt subset enumeration. No floating solver is part of either counterexample.
