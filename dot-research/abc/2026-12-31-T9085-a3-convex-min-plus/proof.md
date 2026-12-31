# A3 convex-boundary DP: two free endpoint states, O(N^6) time

This is an algorithmic refinement of A3-convex-boundary-interval-automaton-planar-DP. All geometry, eligibility, strict improvement intervals, signed rational prices, forced/forbidden edges, weakly convex boundary treatment, and positive Euclidean length FPTAS remain exactly as in that theorem. The only change is table compression and a faster min-plus merge, which preserves the original graph optimum.

For each source (or abstract boundary occurrence) i, prescribe the initial and terminal state A_i and B_i of its incident-neighbor automaton in cyclic order starting immediately after i. In the ordinary convex-boundary problem A_i=0 and B_i=N−1 at every vertex; the more general formulation is useful for sector states but does not by itself prove a geometric sector reduction.

At a subpolygon [i,j], the scan for left endpoint i over its possible neighbors i+1,...,j is an initial prefix of its full cyclic order. There are no neighbors before this subscan in the full order, so its input state is always A_i whenever the subproblem occurs in a complete solution. Conversely the scan for right endpoint j over possible neighbors i,...,j−1 is the final suffix of its cyclic order; there are no further neighbors after it, so its output state is always B_j. The other two boundary states are free. Thus only keep

    D[i,j; b_i,a_j] = D_full[i,j; A_i,b_i,a_j,B_j].

This restriction loses no transitions. Indeed, in the old split recurrence with triangle (i,k,j), the left child has initial state A_i at i and final state B_k at k; the right child has initial state A_k at k and final state B_j at j. Hence both recursively requested entries are in the restricted table. The root requires D[0,N−1; B_0,A_{N−1}].

For each side (i,j) and split k, compute the min-plus product

    H_k[x,y] = min_z { D[i,k;x,z] + D[k,j;z,y] },

where z ranges over the automaton states of k. Here x is the left child's output at i, y is the right child's input at j. Composite scans at k run from A_k through the right child to z and through the left child to B_k. Side (i,j) has a binary purchase choice δ (subject to restrictions). If not purchased, both endpoint automata use identity; if purchased, let V_i(x,j,δ) and V_j(a,j's neighbor i,δ) be their single-neighbor transitions. For each parent right-input a and left-child output x, use

    y = V_j(a,i,δ),     b = V_i(x,j,δ),
    D[i,j;b,a] ← min(D[i,j;b,a], H_k[x,y] + δ price(i,j)).

This last transformation costs O(S²) when each automaton has ≤S states, and min-plus merge costs O(S³). Reconstruction retains the split, z and side choice. For consecutive sites the only side choice gives output b=V_i(A_i,j,δ) and must satisfy V_j(a,i,δ)=B_j. Structural admissibility and forced-edge checks are unchanged. No side price is duplicated.

There are O(N³) triples i<k<j, table storage O(N²S²), total O(N³S³) arithmetic operations. Ordinary convex-boundary automata have S=N; therefore exact signed-rational optimization in O(N⁶ poly(L)) time and O(N⁴ poly(L)) space. Euclidean rounding FPTAS unchanged. If automata differ by vertex, use the maximum S and skip invalid states/transitions.

The control verifier includes the original four-boundary-state solver, the reduced two-state solver, and an independent exact geometric oracle. On the same 100 stocks, all exact prices and infeasibility statuses agree; 9,733 reduced states versus 92,749 sparse original states, and 10,894 reduced min-plus joins versus 181,500 original joins. These are implementation counts, not elapsed-performance benchmarks. 382,182 exact assertions overall, including three-way matching. See verify.mjs and replay.json.
