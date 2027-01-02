# Exact low-binary positive-join negative-clone model and finite state optimization

This is a separate restricted model following the physical negative-cap clone theorem. It is not the general sector conjecture. The architecture is a rooted ordered full binary tree of parent points. At each internal node, the left and right child stocks are placed so all cross slopes are positive and strictly smaller than every positive internal slope in either child, all cross edges increasing both coordinates. This is the usual actual low-slope positive Pascal construction, possibly with an arbitrary full binary tree. At each leaf the parent is replaced by a tiny negative strict-cap cluster of size e+1 (e≥0), as in the negative-clone theorem.

Such stocks exist for every finite tree and cluster sizes: recursively choose the child translations with sufficiently large positive X separation so their cross slopes are positive and low (choose Y translation to make all right Y larger). Then put the tiny negative clone clusters at parents with small rational scales preserving the strictly separated cross-slope inequalities and all three-parent orientations. GP holds as proved in the clone theorem. All C edges are within leaves and C-only cup≤1.

## 1. Exact state and low-join composition

For any subtree define:
- A = maximum pure B cup length (edges), equivalently maximum incoming or outgoing pure Bcup rank.
- B = maximum pure B cap length.
- Y = maximum over parent labels i of (pure outgoing Bcap rank at i + 1[e_i>0]), the exact rotated-cup maximum for the actual cloned stock.
- Z = maximum over parent labels i of (pure incoming Bcup rank at i + e_i).
- E = maximum e_i.
These five integers form the state. We separately require each subtree already satisfies the target original Xcup≤a, original Xcap≤b+1, rotated cup≤b and convex size≤K=a+b.

A leaf of multiplicity e+1 has state (0,0,1[e>0],e,e), count e+1. Its original cup max is 1[e>0], original cap e, convex size e+1, and rotated cup 1[e>0].

At any low join L,R with both nonempty, exact state recurrences are

    A=max(A_L,A_R+1),              B=max(B_L+1,B_R),
    Y=max(Y_L+1,Y_R),              Z=max(Z_L,Z_R+1),
    E=max(E_L,E_R).

A pure Bcup crossing L→R cannot contain a positive internal edge of L before the lower cross edge; it may continue in R after it. Similarly a pure Bcap crossing can use a positive cap in L then the lower cross edge, but no positive edge in R after it. Thus the pure rank maxima satisfy the first pair. Every left parent can extend its pure Bcap-out path by one low cross edge to the right child, while right parents are unchanged; every right parent's pure Bcup-in rank increases by one from a left point, left parents unchanged. These are exact Y/Z updates. The actual count is additive.

The exact maximum crossing ordinary cup length is

    A_R+1+1[E_L>0].

If the cup uses a negative edge it can only be at its first (left) clone cluster, before the positive cross; otherwise it starts directly at a left point. It then uses a maximal pure Bcup in R. Conversely all these choices are simultaneously possible because any cross edge is below every positive right-internal slope and above the negative internal clone edge.

The exact maximum crossing ordinary cap length is

    B_L+1+E_R.

Use a pure Bcap in L, the low positive cross edge, then the full negative-cap track of any chosen right leaf; a right positive internal edge cannot follow the cross in a cap. Equality follows from independent choice of the two child maxima.

Finally the exact maximum size of a convex subset with left-parent minimum and right-parent maximum is

    2+Y_L+Z_R.

Indeed for fixed parent extremes i∈L,j∈R, the base cup between them is one cross edge plus pure incoming Bcup of j within R, and the base cap is pure outgoing Bcap of i within L plus one cross. The negative-clone theorem adds the possible extra cup-start edge 1[e_i>0] and the cap-terminal e_j. Maximizing independently over i,j gives the displayed exact sum. The two actual fixed-endpoint chains form a convex polygon; no assumption of compatible independent internal paths is needed beyond their common chosen extreme endpoints.

Consequently a flagged feasible pair of child states joins feasibly if and only if

    Y≤b,
    A_R+1+1[E_L>0]≤a,
    B_L+1+E_R≤b+1,
    2+Y_L+Z_R≤a+b,

together with the already checked child feasibility. These are exact for this architecture, not sufficient-only recurrences.

## 2. Exact finite state dynamic programming

For fixed a,b≥1, enumerate feasible leaf states for e≤min(b+1,a+b−1). For each feasible state retain the maximum count of an architecture realizing it. Join all state pairs that meet the displayed constraints, using the state recurrences and sum of counts; a smaller count at the identical state cannot improve any later join.

The process is finite and has a simple acyclic grading: both children of a nontrivial join have strictly smaller A+B, since the left child's B≤B_parent−1 and the right child's A≤A_parent−1. Also A≤a,B≤b, and finite leaf e values give finite E; Z≤a+E. Thus enumerating increasing A+B gives every feasible tree architecture exactly at its state maximum, not an unbounded recursion or simulation. Its maximum over states is the exact extremal size in this restricted architecture for those parameters. Any maximizing state has an actual geometric representative by the recursive low join and clone construction.

The exact native DP for all 36 ordered integer pairs 1≤a,b≤6 gives maximum precisely binom(a+b,a). Examples: (3,3) gives20, (4,4)70, (5,5)252, (6,6)924; the last has 1434 retained feasible states. The lower bound is the ordinary all-positive Pascal stock, but many maximizing states include genuine negative clone multiplicities (e.g. a=b=3 a maximizing state has A=2,B=3,Y=3,Z=5,E=3).

These are rigorous finite-parameter extremal results for the recursively low-join negative-clone architecture. The equality for arbitrary a,b in that architecture is not yet proved analytically and is distinct from the unrestricted sector conjecture. Notably maximal states can have Z>a; simply applying Pascal on Z,Y would not establish the target bound. The exact state characterization identifies the remaining analytic problem: extract a sharper binomial packing inequality from the crossing constraints and the ordinary cup budget.

## 3. Scope and research use

The architecture provides actual large full-census/near-saturation or highly duplicated-rank examples without treating abstract occupancy tables as physical. It also provides exact finite stress tests for the canonical vacancy matching conjecture. The recurrence is ordinary geometric and does not concern a general complexity-class algorithm.

The native finite DP records every parameter pair, maximum count, state count and a maximizing state. A separate physical replay verifies its crossing identities against actual rational GP coordinates at small tree sizes, including random varied leaf multiplicities and low-join orientations, independently of the symbolic recurrence. No sampled evidence is used for the finite DP completeness or the general geometric formulas.
