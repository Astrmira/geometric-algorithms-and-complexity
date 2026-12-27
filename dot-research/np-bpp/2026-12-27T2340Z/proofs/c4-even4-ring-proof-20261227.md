# Even four-edge-cut rings: actual phase reduction, crossing-menu boundary, and signed submodular gauge solver

C4, 2026-12-27. Pure ordinary graph/cycle-space and finite-menu mathematics. The preceding cographic arbitrary ternary even table solver uses laminarity of ODD size-three minimum cuts. At size four, crossing cuts can create arbitrary binary phase interactions even when every individual local even-port table has an exact matching gadget. We prove this on genuine labeled cycle spaces, and give a conditional exact mixed-block ring solver when the induced phase interactions admit a common submodular gauge, possibly after a measured small phase deletion/pin bank. This concerns arbitrary nonlinear EVEN FOUR-PORT MENUS on a true cycle chart (e.g. larger boundary response tables), not the ordinary native odd physical weighted row-defect objective, which is unary as separately proved. No actual raw cubic NP-hardness or general solver lower is claimed by this ring example.

## 1. A genuine cographic cycle ring with common parity and independent phases

Let H consist of a cyclic list of m>=3 vertices v_i (indices mod m), with TWO actual parallel edge labels between each consecutive pair v_i,v_{i+1}. Denote that edge bundle B_i={e_{i,0},e_{i,1}}. All edge objects are distinct and nonloops. H is connected, its true binary cycle space is the set of assignments z on these 2m labels satisfying even graph degree at every vertex. Write

    b_i = z_{i,0}+z_{i,1}  over F2.

The actual parity equation at v_i is b_{i-1}+b_i=0. Hence all b_i are one common bit b. Conversely for arbitrary b and arbitrary m bits x_i, the assignment

    z_{i,0}=x_i,     z_{i,1}=x_i+b

satisfies every true graph parity equation, and these are all such assignments. Thus the actual cycle-space dimension is m+1. Its homogeneous edge-coordinate normals are the distinct nonzero functionals x_i and x_i+b on these independent bits. No zero or alias identification is hidden. In particular this is a genuine cographic normal chart with labeled actual edge-cycle words.

Every nontrivial graph cut crosses at least two consecutive-pair bundles of the underlying undirected rim cycle, each consisting of two physical graph edges. Thus its size is at least four. For any two distinct bundles B_i,B_j, take the nonempty proper cyclic interval of vertices between their positions. Its exact edge boundary is B_i union B_j, a genuine size-four MINIMUM cut. Every unordered pair of bundle indices is therefore represented by an actual four-edge cut of this one simple cyclic bundle system (graph parallel edges counted distinctly).

The even boundary profile on B_i union B_j has the exact parameterization

    ( x_i, x_i+b, x_j, x_j+b ).

It is a bijection between all eight triples (b,x_i,x_j) of bits and all eight even four-bit tuples: the parity of the first bundle equals that of the second, as required by even total parity, and directly recovers b. Every tuple is globally attainable because all x variables and b are independent in the true cycle chart.

Consequently an arbitrary nonnegative finite even-four-cut MENU f_ij on B_i union B_j is precisely an arbitrary function of (b,x_i,x_j). After fixing the legitimate one-bit parity condition b=0 or b=1, it becomes an arbitrary binary PAIR cost table on the phases x_i,x_j. All unary edge costs likewise become unary costs of their actual bundle phase at fixed b. Because there is a real cut for every pair of distinct bundle indices, any desired finite pairwise binary objective graph on these m phases may be placed among the four-cut menus, despite the underlying cycle-space graph itself being just a doubled ring. This is a constructive boundary to naively extending odd-mincut laminar local-table matching to all crossing even minimum cuts. For example pair cost zero when phases differ and one when they agree gives an arbitrary graph's maximum-cut score upon minimization, at fixed b. No external hardness theorem is needed for this exact representation observation.

This example is an actual GRAPH-CYCLE model with arbitrary nonlinear cut menus, not an assertion that the earlier native weighted trio-row defect objective realizes arbitrary such menus. On a true native odd chart that objective is affine unary in actual material bits, so it does not acquire these arbitrary phase pair costs merely because the graph has crossing four-cuts. The relevant application is to larger nonlinear boundary messages (e.g. beyond the verified triangle-interface sum tree), not a raw native algorithm lower bound.

## 2. Every individual even-four-port menu may itself be matching-realizable

We substantiate that the obstruction is in gluing overlapping menus, not merely in a bad isolated local table. The standard required-matching table convention from B4/C4 associates an actual boundary port bit ONE with a port required to be matched internally, and bit ZERO with a port consumed externally (absent from the internal matching). A local graph may have additional internally required and optional vertices. Here the menu is finite on all eight even subsets of four ports and infeasible on odd subsets. True edge weights and known constants define the minimum internal matching cost for each status.

Let C_I be arbitrary finite costs indexed by even subsets I of {1,2,3,4}. Their four complementary-pair sums are

    C_empty + C_1234,
    C_12 + C_34,
    C_13 + C_24,
    C_14 + C_23.

If their minimum is attained at least twice, the table has a simple exact required-matching realization.

Choose one minimizing complementary pair (P,P^c). Both sets are even. Normalize status by XOR with P, so that this pair becomes empty/all. This is achieved at the actual ports by inserting the exact required-port inverter for every bit position in P: the new outer required vertex connects to the old required triangle/clique port, and the new outer port's external status is the opposite of the old port's external consumption. The sign convention is verified directly: if new port externally matched, old remains to be matched internally; if new port not externally matched, it must use its private inverter edge and consume old. Thus the old internal status is precisely the desired flipped bit. Since P is even, total bit parity is preserved.

Write C'_I for the normalized table. Its minimum complementary pair sum is attained at empty/all and at least one OTHER pair, so

    C'_empty + C'_1234
      = min(C'_12+C'_34, C'_13+C'_24, C'_14+C'_23).

Take four old required ports with every internal pair edge ij present, of signed weight C'_{ij}-C'_empty. Add the constant C'_empty once. If internal required set is empty, this gives exactly C'_empty. If it is one pair, the matching is forced and gives exactly its table cost. If it is all four, a minimum perfect matching pairs them by one of the three partitions and its restored cost is

    min pair-sum - C'_empty = C'_1234.

Odd internal sets cannot be matched, as required. Inverters restore the original actual status table. This proves sufficiency for all finite costs satisfying the stated tie condition, with negative internal differences permitted and exact restored costs.

For completeness the tie condition is also necessary for an arbitrary exact required-matching realization with even statuses only. Compare optimal local matchings for complementary even port subsets I and I^c. Every port occurs in exactly one of the two matchings, so is an endpoint of an alternating symmetric-difference path. Required internal vertices are saturated in both. An alternating path ending at another differing port toggles their two status bits when exchanged between the matchings. A path ending at a nonport optional endpoint would toggle exactly one port and produce feasible odd statuses after exchange, which contradicts their stipulated infeasibility. Thus the four port endpoints are paired in two alternating paths. Exchange one of these paths between the two matching witnesses. The resulting two valid complementary even statuses differ from the original pair, and their witnessed total matching cost is unchanged because the total actual edge multiset across the two matchings is unchanged. Their optimum cost sum is no larger. Therefore a unique strictly smallest complementary-pair sum cannot exist. This is the four-even-status analogue of the earlier B4 general three-port tropical complementary-pair tie matching table. The argument concerns a fixed required status model and exact feasibility; it is not a statement about arbitrary four-bit tables including allowed odd profiles.

Return now to the actual doubled ring. For each desired phase pair cost at b=0, give the four associated even cut tuples their arbitrary specified nonnegative costs. Give ALL FOUR b=1 boundary tuples zero cost. Bitwise complement of a tuple fixes b and complements x_i,x_j, so the four complementary-pair sums include two zero sums from b=1, and the other two sums are nonnegative. Hence their minimum is tied. By the proven sufficient construction EVERY such even-four-cut menu is individually realizable as an actual required matching table. Impose the genuine homogeneous parity pin b=0 (the XOR of the two actual line values in any fixed bundle) on this chart. The simultaneous arbitrary phase pair costs described in §1 remain exactly present. Equivalently a separate sufficiently large finite table charging b=1 could make its branch unattractive, but we need no such objective modification. The conclusion is that individual exact matching realizability does NOT automatically permit gluing arbitrary crossing four-cut menu banks through a single simple global matching formulation. The simultaneous phase-pair interaction chart is actual and must be solved. This is a structural table-family observation, not a nonexistence theorem for every conceivable matching reduction or a generic algorithmic lower bound.

## 3. General cycle-block ring: exact local responses and phase-pair objective

The phase reduction also supports a positive conditional algorithm beyond the doubled-vertex example. Suppose a graph H is built from a cyclic list of m>=3 disjoint nonempty actual vertex regions R_i. Every edge between distinct regions belongs to the exactly two-edge bundle B_i between R_i and R_{i+1}; there are no other interregion edges. Within each R_i any finite internal graph is allowed (loops/parallel edges and possible internal disconnection permitted). Label every actual edge. Consider its true binary graph cycle space, with nonnegative integer unary edge costs (or exact signed costs shifted to nonnegative unary tables), and a list of actual even-four-edge cut tables each on B_i union B_j for some distinct i,j. These are the real boundaries of cyclic intervals of regions. They have cardinality four; they need not be MINIMUM cuts if an internal region has a smaller cut. No laminar assumption is made about these arc cuts.

Summing the TRUE vertex parity equations over region R_i cancels all internal edges and gives b_{i-1}=b_i, with b_i the parity of actual bundle B_i. Thus every global cycle word has the same common b. Choose a first-edge phase x_i in each bundle, making its actual ordered status (x_i,x_i+b). Conversely once all bundles have specified statuses of a fixed common b, global vertex parity is exactly the remaining independent constraints inside each region with these fixed boundary half-edge statuses. Local feasibility of those constraints is not presumed when a region is disconnected; it will be solved exactly below.

Assign every internal graph edge its unary cost within its own region. Assign every interregion bundle edge's unary cost once (e.g. to its own one-bit bundle phase function), so it is not charged twice at endpoint regions. For each region R_i and each of the two common parity values b, compute its exact finite boundary response table

    C_i^b(x_{i-1},x_i)

for all four phase pairs, as minimum actual internal unary cost among vertex-even assignments realizing the specified four actual boundary edge statuses. If no extension exists, the entry is infinity.

This local response is ordinary exact weighted matching by the earlier direct graph-cycle unary construction: put a required port on each internal or boundary incident nonloop edge half-end at each vertex of R_i; pair all bit-one ports internally by a zero-cost complete clique; give each internal edge its true external-zero status link with correctly offset unary cost; at each boundary half-end force its actual external matched status by a private required dummy for bit zero, or no external edge for bit one. Internal graph loops are independent unary bits. All actual internal graph parity equations and fixed boundary statuses are thus enforced. Ordinary minimum-weight perfect matching (or direct independent loop optima) gives exactly the table, with an actual internal-edge witness stored for every finite state. Each table has only eight entries across both b values irrespective of region size. No hidden state-space truncation.

At fixed b, the exact whole objective over possible bundle phases is

    F_b(x_1,...,x_m)
       = sum_i C_i^b(x_{i-1},x_i)
         + sum_i unary bundle cost_i^b(x_i)
         + sum_{actual arc table owners (i,j)} f_ij(x_i,x_i+b,x_j,x_j+b).

Each term is a unary or binary TABLE on genuine phase bits. If multiple tables have the same pair of phase labels, sum them using their actual orientation/order. Every finite feasible phase assignment has independent realizations in all R_i, because internal edge sets are disjoint and their assigned actual boundary values are the same at the two neighboring endpoints. Conversely every true graph cycle word induces one such phase assignment and compatible regional word, so cannot have cost below the corresponding response sum. Hence the minimum over both b cases equals the exact optimum of the original graph-cycle objective with these local tables, and stored internal matching witnesses backfill an actual assignment of ALL labeled graph edges. Check graph incidence parity, bundle statuses and every original local/table cost after reconstruction.

Thus the broad four-cut ring coupling is reduced exactly to a global binary PAIR energy on phase variables. This reduction alone does not solve arbitrary such pair energies; §1 gives examples where they are entirely arbitrary. The following common-gauge and small-deletion conditions give a genuine tractable subclass.

## 4. Exact signed submodular phase solver (conditional), including infeasible states

Fix one common b. Let C be an upper bound on the total of all original nonnegative unary and actual finite four-cut menu maxima, so every genuine feasible graph-cycle word has cost <=C. Each finite regional response is bounded by its own internal unary maxima. Replace any infinite regional response entry by the sentinel C+1. This defines finite nonnegative actual restored tables. If any phase assignment uses any sentinel, its total restored cost is >=C+1, because all other restored terms are nonnegative. If a genuine graph-cycle extension exists, some phase assignment has total <=C. Thus an exact minimizer of the finite tables yields a genuine feasible phase assignment iff its restored cost <=C; otherwise the b branch is genuinely infeasible. This finite sentinel is a sufficient implementation, even if it makes a previously nice finite table fail the gauge condition below; no completeness claim about submodularity with infinities is made.

Gather the unary phase costs and aggregate each unordered pair's actual finite table (from adjacent regional responses and/or arc menus), giving c_ij(00), c_ij(01), c_ij(10), c_ij(11), with a consistent ordered endpoint convention. Define its actual mixed difference

    Delta_ij = c_ij(00)+c_ij(11)-c_ij(01)-c_ij(10).

A binary cost table is submodular for minimization exactly when this number is <=0. Complementing one of its endpoint phase coordinates changes the sign of its mixed difference, while complementing both keeps the sign. Thus a common gauge of all phases to submodular binary costs exists exactly when the parity equations

    sigma_i sigma_j = -sign(Delta_ij)  for every nonzero Delta_ij,

have a solution in signs sigma_i in {+1,-1}, where -1 means complemented phase. Tables with zero mixed difference impose no gauge equation. Compute consistency by parity union-find or a signed-graph DFS, on the actual AGGREGATED pair tables, not separately on every owner contribution.

If the gauge succeeds, express each gauged submodular table c as

    c(u,v) = c00 + l_u u + l_v v + w |u-v|,

where w=(c01+c10-c00-c11)/2>=0, l_u=c10-c00-w, l_v=c01-c00-w. Direct evaluation at all four Boolean pairs verifies the identity. Add original unary costs (transformed by the same phase gauge) and constants. Represent each nonnegative difference term by an ordinary cut edge and arbitrary signed unary terms by source/sink arcs plus constants. All arithmetic is exact, clearing factors two if using integral maxflow. An ordinary minimum cut gives the exact optimum phase assignment for this b over ALL phases. Restore its true nonnegative cost, reject sentinel solutions as above, and choose actual stored internal matching witnesses. This is deterministic polynomial on the measured gauged chart, with no enumerated phase count or number-of-cut-tables restriction.

### Measured phase-deletion/pin acquisition

If the signed gauge is inconsistent, compute an actual contradiction cycle in the graph of nonzero pair sign equations (a signed cycle whose required parity product is inconsistent). Suppose some set of at most k phase variables, when removed and fixed by enumeration, would leave a consistent sign gauge on the remaining induced pair graph. Such a comparator is a feedback set only for inconsistent signed cycles, not necessarily all ordinary cycles.

At a current set of removed phase variables, if the residual sign graph is inconsistent choose a genuine witness cycle, and branch by removing one actual remaining phase variable of that cycle. Any successful comparator containing the current removed set must remove at least one variable of that unchanged contradictory cycle. Each branch adds a new actual phase, and depth <=k is complete along a compatible comparator path. A witness cycle can be long, so the worst-case branching is N^{O(k)}, not a claimed constant-branch FPT bound. If every witness has a verified constant-size support, the corresponding smaller branching bound applies; no generic such bound is used.

Once a balanced residual is acquired, enumerate every binary value of the removed phases. Pair terms incident on fixed phases become actual unary costs/known constants on the remaining phases, and mixed differences of the surviving pair tables are unchanged. Hence the previously verified sign gauge remains valid. Solve each residual exactly by mincut, restore original costs and backfill genuine graph-cycle words. This is exact for the tested b branch, conditional on the existence/acquisition of the k-pin set. A structural failure at the cap is not proof no feasible phase word exists.

To claim the global ring optimum, both b=0 and b=1 branches must be solved exactly (possibly with different verified gauges or measured pin sets), or a branch must be excluded by a separate true infeasibility/lower certificate. If only one branch is supported, its actual word is a verified upper solution, not a certified global optimum. For k=O(log N) the complete branch-and-enumeration complexity is deterministic quasipolynomial on this specified parameter class. There is no generic favorable gauge or small frustration-deletion set.

## 5. Scope and distinction from ordinary native unary objective

The doubled ring demonstrates on an actual cographic graph cycle space that even size-four minimum cuts may cross and their arbitrary even four-port tables can induce all possible pairwise phase energies, despite every single chosen table admitting a genuine required-matching representation. The ring-block extension gives a precise conditional positive solver using true regional responses and a common signed submodular gauge, including exact objective/witness reconstruction. This concerns arbitrary nonlinear four-port response/menu composition; it is not the ordinary unweighted or weighted native odd row objective, whose global affine linearization was separately proved and can be solved directly on a cographic chart. We do not infer an actual raw cubic hardness control or arbitrary algorithm lower from these arbitrary table choices. The result is a boundary and a measured rescue condition for extending cographic local nonlinear composition beyond the earlier odd-three-cut/triangle interfaces.

Credit B4's tropical complementary-pair matching table principle (here given a direct proof for finite even four-port tables), earlier actual C4 matching/normal chart methods, and standard signed submodular cut gauges. No numerical stock or target-word search was performed. No generic small rank, genus, phase-frustration parameter, or NP conclusion.
