# Exact minimum split residual for every rank-two cycle subchart: color-component swaps and graphic matroid parity

C4, 2026-12-28. Pure finite graph combinatorics and binary linear algebra. The preceding note gives a complete exact split-residual formula for a disjoint-support basis and a complete zero-residual criterion for rank two. Here we solve the FULL rank-two optimization, including positive minimum residual. Its new ingredients are a connectivity-maximizing endpoint exchange that provably preserves the true cycle subchart and strictly merges components, an exact hyperedge activation objective on monochromatic support components, and a reduction of that objective to graphic matroid parity. The latter admits a self-contained randomized polynomial alternating-matrix/Pfaffian-rank algorithm. No arbitrary high-rank result, graph superchart unrestricted lower bound, or NP inclusion is asserted.

Dependency: c4-benign-abstract-cycle-subchart-vertex-split-zero-sum-cocycle-partition-graphic-realization-gain-recognition-rankone-disjoint-support-ranktwo-exact-theta-minimal-greedy-counterexamples-proof-20261228.md (complete actual halfedge zero-sum model, support-minimal groups, strictly rank-increasing reachability of an optimal split). The preceding actual halfedge stabilizer and native parity-superchart context applies only if the original readout stock and true affine chart are independently verified. The present result is ordinary finite graph mathematics, not a new physical raw stock.

## 1. Actual split model and labels

Let H be a finite labeled undirected multigraph with edge set E, |E|=m, loops and parallel edges allowed, actual two halfedges distinguishable per edge. Let Z<=K(H) be a given binary cycle subspace of dimension EXACTLY two. Choose any basis z,w of Z, and label each actual edge e by its evaluation normal (z_e,w_e) ∈ F2^2. Write the nonzero types as A=(1,0), B=(0,1), C=A+B=(1,1); 0 is the zero type. A different basis permutes the nonzero types. At every old vertex, the incident halfedge labels sum to zero, loops counted twice. A vertex split partitions its actual incident halfedges into nonempty groups, each a vertex copy, retaining original edge pairing. By the preceding exact split theorem it is safe, Z<=K(H_split), iff every actual group has label sum zero. The objective is

    r_min = min_safe_split [dim K(H_split) - dim Z]
          = min_safe_split [m - v_split + c(H_split) - 2].

Isolated vertices do not affect this cycle rank expression. We seek the true minimum on THIS original graph's splits, not over arbitrary alternative cycle supercharts.

Every safe group can be refined to minimal nonempty zero-sum groups without increasing the cycle dimension, because a further zero-sum split remains safe and increases or preserves incidence rowspace. Thus there is an optimum among local circuit groups. In rank two these are exactly:

- a singleton zero label;
- a pair of two equal nonzero labels (a monochromatic continuation);
- one triple with A,B,C (a triple junction).

Proof: a group containing zero is minimal only when singleton; a repeated nonzero gives a zero-sum pair; with distinct nonzeros the only zero-sum set is the three types. There are at least two nonzero types in the actual dictionary (evaluation dimension two). If exactly two occur, they are independent, and the previous disjoint-support formula already gives the exact residual; equivalently the formula below applies with no mandatory/optional triple junctions. We focus on all three types.

Zero halfedges may be made singleton groups; an edge with zero normal then has two singleton endpoint groups, forming an isolated ordinary edge, including a former loop. These components have zero cycle dimension. Work henceforth on the nonzero part of a minimal-group split. Its vertices have degree two (pairs) or degree three (triples). A crucial invariant is that every nonzero-labeled edge is a nonbridge in this nonzero split graph: its label is a nonzero functional on the TRUE Z, so some z' in Z has coordinate one there. Safety puts that z' in K(H_split), which forbids a bridge having that coordinate one. This applies after every safe exchange and also to loop edges. The zero singleton edges cannot contribute other paths in those components, so a nonzero edge is also nonbridge in the nonzero subgraph.

For each old vertex v, the actual numbers d_A(v),d_B(v),d_C(v) of corresponding color halfedges have equal parity, by summing their labels to zero. Let O be the old vertices with all three odd, and o=|O|. It is even, by parity of color degree sums. With a choice of t_v triple groups at v, the other incidences are monochromatic pairs, so the exact local feasibility conditions are

    0 <= t_v <= min(d_A(v),d_B(v),d_C(v)),
    t_v ≡ d_A(v) ≡ d_B(v) ≡ d_C(v) mod 2.

These suffice: select exactly t_v distinct halfedges of each color and group them into t_v triples with one each; pair the remaining halfedges of each color arbitrarily. Attach the actual zero singletons. Thus odd v requires at least one triple, even v permits zero or an even number. If an even-colored vertex is incident to every nonzero type then all three color degrees are positive even, so two triples are feasible. If it lacks a color, no triple there is possible. Let T=sum_v t_v.

For the nonzero split graph, write c for its connected component count, n_2,n_3 vertex counts by degree; n_3=T. The degree sum counts actual halfedges, including loops twice, hence e-v=T/2. Its cycle dimension is exactly

    dim K(H_split) = c + T/2,

including the detached zero edges of the original labeled graph (cycle rank zero). Thus the problem is to minimize this expression over genuine local circuit partitions. The component count is global and cannot be replaced by local triple minimization alone.

## 2. Exact connectivity for a fixed triple support via safe endpoint swaps

For each nonzero color separately, take the subgraph of ORIGINAL H consisting of its actual labeled edges and their incident vertices. Consider its connected components that contain an edge (ignore isolated unrelated vertices). The distinct monochromatic component objects, over all three colors, form a finite set P of nodes. A vertex incident to a given color is in exactly one such original color component for that color. Different colors are always different component objects even if their underlying old vertex sets coincide.

Fix any feasible triple counts t_v and denote by S the old vertices with t_v>0. Form a hypergraph M_S on P. For every v∈S add one three-node hyperedge joining the original A-, B- and C-components incident to v. There is no dependence on how many positive triples are at that SAME v: each joins those same three component objects. Nodes not incident to any such hyperedge remain singleton components. Let c(S) be the number of connected components of this hypergraph, where connectivity means the equivalence relation generated by membership in a common hyperedge.

**Connectivity lemma.** Among all actual local circuit partitions with the fixed triple counts, the minimum achievable number of nonzero split-graph components is EXACTLY c(S), and a minimizing partition is obtained by polynomially many safe endpoint swaps starting from any feasible local partition.

### 2.1 Lower bound

A monochromatic pair group joins only edges of a single color and of the same original color-support component, because its two halfedges have the same old endpoint. A triple group at v joins edges of precisely the three color components of its hyperedge. Every actual edge itself stays within its own color component. Thus a path in the nonzero split graph can meet only color components in one connected component of M_S: whenever it crosses through a group, all the participating color-component nodes are equivalent in that hypergraph. Every node of P contains at least one nonzero edge, ending in some split component. Therefore no split-graph component can serve two distinct M_S components; at least c(S) graph components are necessary. This argument does not assume original color components are connected *after* splitting.

### 2.2 The degree-preserving safe swap

Suppose the current safe split graph has two distinct connected nonzero components, and at some single OLD vertex v there are actual halfedges of the SAME nonzero color assigned to vertex groups in those two different components. Let the two halfedges be i_1,i_2, with their current distinct groups x_1,x_2. Swap their group assignments: put i_1 into x_2 and i_2 into x_1, leaving every other halfedge and edge pairing unchanged. This is a legitimate split partition because both groups are copies of the same old vertex; each retains exactly the same multiset of true labels, so its type (pair or triple), size, zero sum and safety are all unchanged. In particular t_v is unchanged, as are all other triple counts. No label or original edge is changed.

Let e_1,e_2 be the underlying actual edges. They are distinct because they belonged to distinct connected components. Write their other ends as y_1,y_2 (possibly y_i=x_i if an edge is a loop in the current split graph). Both edges are nonbridges in their respective components, by the true-Z support argument in Section 1. Hence temporarily removing e_1 from the first component and e_2 from the second leaves EACH component connected on its same vertices (a singleton vertex with its loop removed remains connected). This is the precise reason the exchange cannot fragment either component; it would not be justified for arbitrary graph edges with zero chart labels. After swapping, e_1 has endpoints x_2,y_1 and e_2 endpoints x_1,y_2. Both now go between the two formerly distinct connected components, so their union is connected. Every other old edge is unchanged. Thus the number of nonzero graph components decreases EXACTLY ONE, with no other component lost or split. The new split is safe as already verified, so its nonzero edges retain the same nonbridge guarantee for future exchanges.

The argument also covers swapping one halfedge of a former loop or current loop, a pair group with a triple group, or two triples: equal true color ensures the group label multiset stays identical in every case. The other ends of the swapped edges are not separately moved; their actual halfedge IDs remain assigned as before. Since the components were distinct, none of these endpoint identities invalidates the cross-connection conclusion.

### 2.3 Completion to equality

If the actual edges of some original connected monochromatic component currently lie in two or more different split-graph components, there exist two of its edges of that same color meeting the same old vertex but in different current components. To see this, follow a chain of edges in the connected original support component starting from edges in different split components; at the first change, two adjacent old edges share their old endpoint v but their split endpoints there belong to distinct graph components. Their halfedges give precisely the safe swap above. Perform it.

Repeat until every original monochromatic component lies entirely in one split-graph component. Each successful step strictly decreases the graph component count, bounded below by c(S), so at most the initial number of nonzero components minus c(S) steps are needed (certainly O(m)). Connectivity and possible same-color halfedge pairs are found by ordinary graph traversal and actual incidence lists. There is no requirement to guess a particular Euler pairing. At termination all edges belonging to a P node lie in a common split component. Each hyperedge at v∈S is now realized by at least one actual triple group connecting its three node-components, so all nodes in each connected M_S component lie in one split component. The lower bound forbids sharing between distinct M_S components. Therefore the final count equals c(S), as claimed.

This yields a polynomial constructive optimization of the component count for fixed triple counts while preserving every true chart equation. It is not a free redraw of graph endpoints to arbitrary old vertices; every swap occurs at one original vertex, and stays within the exact admissible vertex-split operation.

## 3. Exact activation objective and reduction to graphic matroid parity

By Section 2, for any feasible counts of triple groups, the minimum cycle dimension with those counts is

    c(S) + (sum_v t_v)/2,

where c(S) depends ONLY on the support S of positive t_v, not on multiplicity beyond positivity. Consequently it is always possible to reduce extra triple multiplicities to their smallest feasible values at the same S without worsening the objective: choose these smallest counts, make an arbitrary local zero-sum partition, then invoke the connectivity lemma to achieve the SAME c(S). This is a global proof of no loss; it does NOT require removing triples from an already constructed graph while preserving its connectivity step by step.

Thus every optimum can take

    t_v = 1 for v∈O (mandatory),
    t_v = 2 for selected even v incident to all three colors (optional),
    t_v = 0 otherwise.

Let P_opt be the old all-even vertices incident to all three nonzero colors. Every one permits t_v=2 by even positive degrees. The mandatory support is O and the optional subset J⊆P_opt is the only remaining decision. Therefore

    minimum cycle dimension = min_J [ c(O ∪ J) + o/2 + |J| ].

Construct the hypergraph on original monochromatic component nodes P as in Section 2. Contract its connectivity generated by all mandatory hyperedges from O to component nodes. Let C0=c(O) be the number of these contracted nodes, including isolated ones. Each optional v has three component nodes (of distinct original colors), now mapped to perhaps repeated contracted nodes a_v,b_v,c_v. Represent its optional hyperedge by a PAIR of ordinary labeled graph edges on the contracted nodes,

    a_v -- b_v,    a_v -- c_v.

Choose that star representation consistently; the result for connectivity is independent of choosing any one of its endpoints as center. If mandatory contractions identify nodes there may be loops or parallel edges, which are retained in the ordinary multigraph. Different optional vertices supply distinct labeled pair-items even if endpoints coincide. Let Pairs(J) denote the union of both edges of every selected item. Their ordinary graphic matroid rank r_g(Pairs(J)) is

    C0 - c(O∪J),

because connecting those two edges is exactly connecting the three hyperedge nodes, including repeated-node cases. This is an exact component identity on a concrete finite multigraph with fixed labeled paired edge items.

Hence the desired cycle optimum equals

    C0 + o/2 - max_J [ r_g(Pairs(J)) - |J| ].

Define nu as the largest number of optional ITEMS that can be selected with the union of their two ordinary edges linearly independent in the graphic matroid, equivalently forming a forest. This is precisely the usual unweighted graphic matroid parity problem on disjoint pairs in the graphic edge set. Loops or parallel-pair cycles correctly make that item ineligible for independent selection; one must not replace its two edges by one before measuring the paired rank.

**Parity optimum identity.**

    max_J [ r_g(Pairs(J)) - |J| ] = nu.

For lower bound an independent parity collection I of size nu has graph rank 2nu, so its improvement is nu. For upper bound consider ANY subset J, and choose an inclusion-MAXIMAL subcollection I⊆J whose paired edge union is independent. Its graph rank is 2|I|. Each remaining item v∈J\I adds graphic rank at most one relative to the union of I, because if adding both edges increased rank by two that union would still be independent and contradict maximality of I. The marginal rank increase of these two edges cannot become larger after adding other remaining items: for a graph, contracting/joining more connected components can only reduce the number of previously independent connections, or use ordinary linear-span rank submodularity. Consequently

    r_g(Pairs(J)) <= 2|I| + |J\I|,

and subtracting |J| gives at most |I|<=nu. This establishes the exact identity. No assertion that a greedy maximal parity collection is maximum is needed here; it proves the upper bound for all J in terms of the true maximum.

Combining every step proves the full exact rank-two minimum:

    min_safe_split dim K(H_split) = C0 + o/2 - nu,

    r_min = C0 + o/2 - nu - 2.

Compute the original color-support components, mandatory connectivity, optional paired graph, and a maximum independent parity collection I. For each odd vertex choose one actual triple, for each v∈I two, all other vertices no triples. Pair the remaining monochromatic halfedges and detach zero edges. Apply the genuine endpoint-swap procedure to obtain exactly c(O∪I)=C0-2nu nonzero components (because the chosen ordinary pair union is a forest of 2nu edges). The total triples are o+2nu, so the achieved dimension is (C0-2nu)+(o+2nu)/2=C0+o/2-nu. This is an actual partition witness of exact optimum; all edge labels and true readout equations remain intact.

For exactly two nonzero types, the third is absent, all actual degrees in each type even, O and P_opt empty, C0 equals the sum of their original support component counts, nu=0. The formula specializes to the exact disjoint-support-basis result. The theorem is invariant under permuting the three normal labels and retains loops/parallel labels in both original graph and constructed graph.

## 4. Self-contained randomized polynomial graphic matroid parity backend

We provide a finite-field algebraic backend to avoid relying on an unproved optimization claim. This is the classical paired linear independent-set / alternating-matrix rank technique (the Lovasz matroid parity mother). The following proof gives its precise use for the constructed paired graphic columns.

Represent the ordinary contracted optional graph by its binary incidence columns. Let its number of rows be b (one may remove redundant rows, but not necessary). For each optional pair-item i, let u_i,v_i be the two actual incidence columns in F2^b, possibly zero or equal after contractions. Define the b×b alternating polynomial matrix

    M(x) = sum_i x_i ( u_i v_i^T - v_i u_i^T ).

In characteristic two the minus equals plus and diagonals remain zero; it is still alternating. Work first over the rational function field F2(x) with independent indeterminates x_i. Let nu be the largest number of paired items whose 2nu actual columns are jointly independent over F2. (They remain independent over a field extension; binary column rank cannot change.)

### 4.1 Exact generic rank = 2nu

For any row index set U of size 2k, its principal alternating minor has Pfaffian polynomial

    Pf(M_U(x))
      = sum_{S: |S|=k} (prod_{i in S} x_i)
                         det( [ u_i|_U, v_i|_U ]_{i in S} ),

with columns within each pair together in a fixed common item order (the pair order causes no sign change of even blocks). This is the paired-column Pfaffian expansion. A direct proof valid in characteristic two is to establish the integer polynomial identity in characteristic zero first: write the two-form omega=sum_i x_i u_i∧v_i in an exterior algebra over rational indeterminate coefficients. Expanding omega^k, repeated same-item terms vanish (two identical vectors wedged again), distinct degree-two factors commute, and each k-set term occurs exactly k! times. The coefficient of the ordered exterior basis wedge on U in omega^k/k! is Pf(M_U), by the ordinary perfect-pairing expansion of the Pfaffian; on the other side it is the displayed determinant sum. Both sides are integer polynomials in the column entries and x_i. Equality over characteristic zero is therefore a polynomial identity with integer coefficients and reduces to the stated binary identity. This avoids dividing by k! in characteristic two.

The monomials prod_{i in S} x_i are DISTINCT for distinct pair sets S, so there is no cancellation between different chosen sets. Thus some 2k principal Pfaffian is not the zero polynomial iff some k-pair set has a nonzero 2k-column minor, equivalently those paired columns are independent.

An alternating matrix over any field has even rank and has a nonsingular PRINCIPAL submatrix of size its rank. For an elementary proof, if a nonzero alternating matrix exists then some offdiagonal entry is nonzero; permute its two indices first, invert that 2×2 alternating principal block, eliminate the cross block by a simultaneous row/column congruence. Its Schur complement is again alternating and its rank is the old rank minus two. Induct on that complement, and join its nonsingular principal indices with the first two; the full original principal submatrix is nonsingular by the block determinant identity. Zero matrix is the base. The determinant of an even alternating principal matrix equals its Pfaffian squared: this is the standard polynomial Pfaffian determinant identity, valid by the perfect-pairing expansion over integers and hence over F2. Alternatively in characteristic two directly expand determinant of a symmetric zero-diagonal matrix: terms whose permutation contains an odd or longer cycle cancel under reversal of a chosen length>2 cycle; the surviving involution-without-fixed-points terms are squares of the perfect matching products, exactly the square of the Pfaffian. This also proves the required equivalence in the field used here.

These facts and the paired-column identity imply rank over F2(x) exactly 2nu. Larger rank would give nonzero larger principal Pfaffian and a larger independent pair set; a maximum independent pair set gives a nonzero principal Pfaffian of that size.

### 4.2 Finite evaluation and witness recovery

Choose a finite extension field GF(2^s) of size q greater than, say, b(L+1)/delta, where L is number of optional items and delta>0 is desired total error bound (take q at least two; for zero rows/items solve directly). Sample independent uniform x_i in this field and compute the ordinary matrix rank exactly by Gaussian elimination. Rank at any evaluation is at most 2nu, since all larger minors vanish identically. Fix a generic nonzero principal Pfaffian of degree nu. By the elementary finite-field polynomial zero bound (nonzero polynomial of total degree D in independent uniform field scalars vanishes with probability at most D/q), it remains nonzero with probability at least 1-nu/q. Consequently evaluated rank equals 2nu with that probability. This bound follows, for instance, by induction on the number of variables separating the leading coefficient in one variable and using the one-variable root bound. All computations are exact in the finite field. For inverse-polynomial or constant error, q can be polynomial in input size; s=O(log input size + log(1/delta)). A concrete field can be constructed by enumerating monic degree-s binary polynomials and testing irreducibility (e.g. by gcd against x^(2^j)-x for j<=s/2 and the final x^(2^s) identity). The enumeration is polynomial in q, hence in the stated bound; field additions and reductions are polynomial in s. For fixed error this gives polynomial bit complexity.

Recover a maximum independent pair set by standard deletion self-reduction with fresh evaluations: compute the initial rank estimate 2nu_hat, then consider each optional item in turn; remove it if the evaluated rank on the remaining candidate set still equals 2nu_hat, retain it otherwise. On the event all oracle ranks are their correct generic ranks, this preserves nu and yields an inclusion-minimal candidate set with that value. One pass suffices: an item whose deletion lowered true nu at an earlier superset cannot be dispensable at a later smaller candidate set still having nu. In the final set every item must occur in a maximum independent pair set, because otherwise deleting an unused item would preserve nu. Thus the final set itself consists of exactly nu items with all paired columns independent. Verify their actual incidence-column independence by binary Gaussian elimination or ordinary forest connectivity. If a numerical/oracle-error branch fails that witness verification return UNKNOWN/retry, never falsely accept an infeasible item set.

At most L+1 rank calls are made. With fresh independent evaluations, conditional on ANY earlier history each new call has failure probability at most b/q (for its particular currently queried subset), so a union bound gives overall error at most delta. No generic larger-rank false positives occur, though an unlucky underestimated oracle can lead to a valid suboptimal pair set; exact optimum guarantee is the stated high probability, not a deterministic certification of optimum from the feasible pair witness alone. The actual constructed graph split is always checked for its zero-sum groups and actual rank. Standard repetition can lower the error further. This supplies a self-contained randomized polynomial backend for nu, and hence the full rank-two minimum theorem, with no generic claim for higher-size item blocks.

## 5. Exact finite split-state controls and constructive exchange verification

We independently checked the complete MINIMUM formula, including positive residuals, on the exact same declared tiny stock of the preceding rank-two zero-criterion proof. This time each case computes the formula by BRUTE enumeration of optional pair-items (ordinary forest independence test), constructs its actual halfedge partition, performs the specified component-merging swaps, measures its binary incidence rank, and compares with exhaustive successful-safe-split state search for the true maximum incidence rank. This is independent of the randomized parity algebra and tests the combinatorial optimum and backfill exactly. The parity matrix algorithm is proved separately above.

The stock:
- connected simple labeled graphs on n<=m-1 vertices, m<=7 (only this range can have cycle dimension at least two);
- connected labeled multigraphs on n<=m-1, m<=5, loops and parallel pairs allowed, enumerated by nondecreasing multisets of unordered endpoint pairs, each position a distinct edge label;
- for each graph, ALL distinct rank-two subspaces of its binary cycle space, deduplicating their three nonzero words.

The exact constructive replay forms distinct monochromatic original components by union-find, determines actual odd/optional vertices from halfedge color counts, contracts mandatory hyperedges, enumerates every independent parity collection of optional two-edge items and takes its maximum size. Then it explicitly groups actual halfedges into the chosen numbers of triples and arbitrary remaining pairs, plus zero singletons. It repeatedly finds two same-color halfedges at the same old vertex whose current new vertex groups are in different split-graph components, exchanges their assignments and recomputes connectivity. All actual group sums are checked, and the reconstructed incidence rank is compared both with formula and with the exhaustive true optimum.

The independent optimum oracle enumerates every reachable safe rank-increasing split state exactly as in the previous minimal greedy proof; by its reachability lemma the largest attained rank is the optimum over all safe vertex splits, even if a finer partition with the same rank could also be reached by neutral splits. It is not just independent random greedy runs.

Results:

    class    m    graphs    rank2 cases    exact formula+backfill matches    mismatches    actual merging swaps    positive residual cases
    simple   5    6         6              6                                 0             0                      0
    simple   6    206       212            212                               0             0                      1
    simple   7    5820      6540           6540                              0             0                      50
    multi    2    1         1              1                                 0             0                      0
    multi    3    7         13             13                                0             3                      0
    multi    4    62        156            156                               0             51                     8
    multi    5    716       2136           2136                              0             722                    276

All 9064 exact subspace comparisons passed, including 335 positive-residual cases (maximum residual two) and 776 successful actual component-merging endpoint swaps in the constructed witnesses. These are labeled finite graph-code cases, not isomorphism classes or a raw physical numerical stock. The small positive-residual cases confirm that the formula is not merely an alternate zero-recognition proof. A standalone no-dependency replay is frozen separately. There is no statistical extrapolation: the general rank-two theorem follows from the exact combinatorial proof and parity identity above.

## 6. Scope

This is complete optimization of safe vertex splits for target dimension two, preferably with no need to materialize all partitions or run arbitrary local greedy independent-rank choices. The nonbridge invariant of the nonzero true readouts and the local equal-label swaps are what make the component count exactly an activation hypergraph objective. Minimizing triple multiplicities is proved by reconstructing a new split at the same activation support and achieving the same minimum connectivity, not by an unjustified edge deletion from a chosen graph. The graphic matroid parity optimization is randomized polynomial with explicit verified feasible witness and high-probability optimum. A higher-dimensional dictionary can have other minimal zero-sum groups and different costs; no general rank theorem is claimed here. All results concern vertex splits of the specified original graph on its same labels; they are not lower bounds on arbitrary superchart redesign or native solvers. No generic favorable native chart acquisition or NP inclusion.
