# A linear chromatic and fractional gap even on compressed LCS critical-point graphs

**Status: proved structural negative for a proposed compressed rank-color representation, not for actual count superadditivity.** The sparse semi-local LCS critical points define a natural compatibility graph whose clique number is exactly the inflated role capacity G. Even this much smaller graph cannot in general be colored with G colors, fractionally or integrally. We prove an exact uniform box-child substitution theorem for these compressed graphs and use it to amplify a six-root true stock to a linear gap:
   ω=5k, χ=5k+ceil(k/2), χ_f=11k/2.
This is a different obstruction from the earlier original inflated-role graph color gaps; compressing to sparse LCS support points does not remove it.

## 1. The threshold-critical graph

For a stock of n pair-generic tropical roots, the earlier exact threshold formula uses three suffix/prefix LCS tables F_r(i,j), 0≤i,j≤n. The sparse mixed-difference support S_r is a partial permutation matrix with one for each critical point (u,v) and |S_r| equal to the pure role width. Recall
   F_r(i,j)=#{(u,v)∈S_r:u≥i, v<j}.
In physical rank threshold coordinates A,B,C∈{0,...,n+1}, a role0 critical point contributes 1 exactly if
   A≤u+1, C≤n−v;
a role1 critical point contributes 1 exactly if
   B≤u+1, C≥v+1;
a role2 critical point contributes 1 exactly if
   A≥v+1, B≥n−u.
These follow by the previously verified suffix/prefix coordinate conversions; note all inequalities are inclusive.

Create a graph on the disjoint three support sets, with adjacency exactly when the corresponding two rectangular threshold conditions can be met together. Within the same role all support points are pairwise compatible, since their inequalities face the same directions. Between role0 and role1 it means v_1+1≤n−v_0; between role0 and role2 it means v_2+1≤u_0+1; between role1 and role2 it means n−u_2≤u_1+1.

Any graph clique corresponds to simultaneous feasible conditions: in each of the three independent threshold coordinates, all intervals of allowed rank values are pairwise intersecting (the only conflicting directions occur across the two relevant roles). For finitely many integer intervals this implies their full common intersection, since max lower endpoint≤min upper endpoint. Conversely the set of active critical points at any thresholds is a clique. The maximum total active count L0+L1+L2 is exactly the inflated maximum G by the prior threshold theorem. Hence this compressed compatibility graph has clique number G, exactly.

The actual six-root stock
  (a,b,0) =
  (571,951,0),(437,567,0),(797,559,0),
  (667,868,0),(633,677,0),(221,551,0)
has support points
  role0: (3,3),(5,0);
  role1: (0,2),(2,4),(5,0);
  role2: (0,3),(3,5),(5,0).
Enumerate these eight points in the displayed role/list order as nodes 0..7. The exact nonedges are
  {0,3},{0,6},{2,5},{2,6},{3,5};
all other pairs are adjacent. The complement is the five-cycle 0−3−5−2−6−0 plus isolated nodes 1,4,7. Thus already G=5 but χ=6 and χ_f=11/2.

## 2. Exact compressed blowup theorem

Replace every root of an arbitrary actual macro stock by a small distinct true tropical child stock, preserving inter-child signs exactly. Suppose all child stocks have pure role widths k in every role, and admit a single actual inflated clique of joint count (k,k,k). The balanced k×k×k anisotropic-product child with all sides k is one explicit such construction, proved previously. The child sizes need not otherwise coincide for the combinatorial theorem.

For each role's LCS pair of orders, the resulting full permutations have aligned contiguous child blocks: the order of these blocks in X and Y is exactly their macro order, including every reversal in the role definition; the internal two-order relative permutation at a child is its local same-role chain order. Let F' be the full suffix/prefix table and F the macro table. At **block boundary indices**, F'=kF exactly. Indeed any common subsequence selects a common increasing sequence of macro blocks, uses within each at most its LCS width k, and can attain k independently inside every selected block. This holds also when no blocks are selected and at both domain boundaries.

Consequently in every rectangular block cell (macro row u, macro column v), the sum of all nonnegative mixed differences D' of F' telescopes to k D(u,v). Thus if the old support cell was zero there are no new support points in that block cell; if it contained one there are precisely k new support points there. Since the full support is a partial permutation, each of these k occupies a distinct full row and column. This defines the desired partition of the new support nodes into groups indexed by old support nodes.

We additionally need the exact within-block row and column positions of these supports to handle original threshold comparisons that are equal at a macro rank. A macro row block u is active iff its complete-column suffix value drops by one on the deletion of that macro block; equivalently it contains one old support point. Write H_next for the longest macro common subsequence using only later X blocks against all Y. A full macro subsequence using this first block has length at most 1+H_next. In an active row block it attains 1+H_next, so the maximum number of **later** compatible macro blocks after choosing this current block is exactly H_next. Now partially delete labels from the first current X block while keeping the full Y side. A common subsequence either skips the current block, yielding k H_next, or uses it and adds a local suffix subsequence of length h(t) against that child's whole Y order plus k H_next from the compatible later blocks. This holds for every nonempty partial current block, and also at the empty boundary by h=0. Therefore the full suffix value in this active block is exactly k H_next+h(t). Its dropping row indices are precisely the critical rows of the local child suffix/whole-prefix LCS table. In inactive macro rows there are no full support points by the telescoping identity. Analogously for an active macro **column** block, keeping full X and partially adding its final Y block, the full prefix value is a constant multiple of the maximum number of earlier macro blocks plus the local full-suffix/prefix LCS value of that child's partial block. Its rising column indices are exactly the child's own local critical columns.

By the partial permutation property each active macro row/column has just one old support partner. Thus for every old support cell the new support points inside its cell have local row-index set exactly that child's local critical suffix-drop rows and local column-index set exactly the other endpoint child's local critical prefix-rise columns. The pairing correspondence inside a cell is not needed.

## 3. Compatibility of the expanded graph

Within each role all nodes remain a clique. Across two roles, compare one of the three physical thresholds. If the old inequality was strict (either direction), it compares ranks of **two distinct macro roots** on the corresponding physical coordinate axis. Every refined threshold endpoint lies inside exactly its specified macro child's contiguous rank block on that axis. Hence strict order, compatibility or incompatibility, is preserved for every pair of new points in the two groups. This includes reversal of the rank order when converting suffix/prefix indices.

The nontrivial case is an **old equality**: the upper and lower threshold endpoints refer to the same macro root. Use that child's joint local count (k,k,k) witness. There are common local thresholds A,B,C at which all three local role tables reach their full widths k. For role0, full width requires every local support row u_0≥A−1 and every support column v_0<C-reversed prefix length m+1−C (m the local root count). Thus every corresponding upper threshold endpoint is A-compatible, C-compatible. For role1 all rows satisfy u_1≥B−1 and all columns v_1<C, so every lower C endpoint and upper B endpoint is likewise compatible. For role2 all rows satisfy u_2≥m−B and all columns v_2<A, giving every lower B and lower A endpoint compatible. These statements simply say that a threshold activating all k support points in a role individually satisfies every one of their rectangular unit conditions. Since the active macro block row/column positions were proved to be exactly those local critical rows/columns, **all** refined lower endpoints remain ≤all refined upper endpoints in the corresponding same-child physical threshold. Hence every old equality adjacency expands to all pairwise adjacencies, not a subset.

Therefore the entire new compressed graph is exactly the clique blowup of the old compressed graph with k vertices per old support node: every old node's group forms a k-clique, every old edge becomes a complete bipartite graph between the two groups, and every old nonedge becomes complete nonadjacency. This is an exact structural statement about sparse critical support, stronger than multiplying the capacity table alone. In the argument for equal boundaries only the common full-width local clique is used, not a special shape of the internal child.

## 4. Sharp linear gap for the six-root family

Apply the theorem to the displayed six-root stock with balanced k³-root actual children. The total true root count is 6k³; the overall support graph has 8k nodes. Its complement is the blowup of the five-cycle by independent k-vertex groups, plus three isolated groups (3k isolated vertices). An independent set of the compatibility graph is a clique of this complement, thus has at most two vertices in the five-cycle part, and each isolated complement vertex must get its own singleton color. Hence any proper coloring of the cycle part requires at least ceil(5k/2) colors. This is attainable: if k is even, allocate k/2 disjoint cross pairs on each edge of the cycle (partition each group accordingly); if k is odd, allocate (k−1)/2 per edge and on the remaining five vertices choose two disjoint cycle edges and one singleton. Consequently
   χ = 3k+ceil(5k/2) = 5k+ceil(k/2).
For a fractional coloring, each independent set in the cycle part covers at most two vertices, so its cost is at least 5k/2. On each of the five cycle edges choose a perfect bipartite matching of its two k-vertex groups, and assign half a unit to every matched pair (each vertex then participates in exactly two half-weight pairs); this attains 5k/2. The three isolated groups add 3k, giving χ_f=11k/2. The maximum clique number is 3k+2k=5k, either from the blowup graph or the exact threshold theorem. Thus the compressed critical support graph has a linear proper and fractional coloring gap, even after all the original roots have been reduced to these sparse threshold labels.

This is an obstruction to any general proof strategy that requires the critical points to share a palette of exactly G labels with proper (or fractional) graph coloring. It neither disproves the main weak-order interval/actual count conjecture nor rules out a more subtle tableau construction where critical points are not globally colored.

## 5. Exact independent replay

Run node check.js and compare control.json. It verifies the initial six-root critical supports and complement cycle, then actual balanced substitutions k=1,...,12 (up to 10,368 real tropical roots) and further random true macro stocks with 2..12 children and k=1..4. For every family, it computes the full new sparse support directly, checks the exact k-per-old-cell grouping, every within-cell row and column set against the corresponding child suffix/prefix critical positions, every pairwise critical-graph adjacency against the old clique blowup, and the complete capacity table scale. All 477 families, 3,934 critical support blocks and corresponding active-row and active-column checks, 132,401 exact pair adjacencies, and 3,816 capacity comparisons pass. For the six-root seed at k=1,2 the independent finite subset coloring DP matches 6 and 11; for the remaining larger k the exact chromatic/fractional formulas follow from the explicit blowup/complement construction rather than an infeasible exponential coloring computation.

The analytic proof holds for arbitrary k and every macro with these uniform full-width children; the controls only replay the stated family and mechanism.
