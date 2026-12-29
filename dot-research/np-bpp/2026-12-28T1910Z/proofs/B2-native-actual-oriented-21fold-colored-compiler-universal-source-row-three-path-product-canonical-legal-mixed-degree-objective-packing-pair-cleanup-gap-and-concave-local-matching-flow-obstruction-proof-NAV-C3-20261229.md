# Oriented 21-fold native compiler: exact universal source-row matching product and mixed-variable objective; packing equivalence and local weighted-matching/flow boundary

NAV/C3. 2026-12-29. Co-credit C3 same-source-row path decomposition and Hall cycle matching gauge. This is an analytical reduction-family structural identity and optimization reformulation, not an algorithm for arbitrary triple packing. No new raw stock, no unproved lift soundness. The base is ordinary square cubic positive exact-one, not required high-girth at this step.

## 1. Actual source compiler orientation and canonical matching face

Take an ordinary connected square cubic incidence inventory with n source rows, n logical materials (variables), each degree3, each row contains three distinct materials. Label the three actual occurrences of each logical variable by a∈Z/3, separately within that variable. Triplicate each source row into payload replicas r=0,1,2 with a clone x_{v,a,r} at each occurrence. For each variable v build left groups L_a and right groups R_a (a mod3). Arrange clone group incidences by:

   replica0, occurrence a: L_a and R_a;
   replica1, occurrence a: L_a and R_{a+1};
   replica2, occurrence a: L_{a+1} and R_a.

These three disjoint perfect matchings make the complete K3,3 group graph for the variable. At each group its three equality rows are (clone, p_g, q_g), one per incident clone. Thus all rows contain distinct materials, each clone has one payload and two group incidences, each private p/q has all three group rows. Connected ordinary source implies connected compiled inventory since every logical variable's clone equality cloud is connected. Counts: 3n payload rows, 6 groups per variable times3 equality rows =18n, hence 21n rows/materials; clones9n, privates12n. The ordinary base has short cycles (private twins share rows), and is not claimed linear or high-girth.

Color payload replica r by r, left group row for clone replica r by r+1, right group row by r−1 mod3. Every clone has one row of each color, every private pair sees one group row of each, each class has n payload+6n equality rows=7n. This is the explicit three-dual-color partition proved with the earlier compiler construction. Thus using U=color0, the original materials form a graph matching problem between color1 and color2 rows with color0-row labels.

Canonical restriction p_g=0: on any exact compiled word, subtracting the three group equations forces its three clones equal, and then p_g+q_g=1−clone. Their values can be exchanged to achieve p_g=0 without changing any original exact row count. Through connected clone clouds, source logical bits are coherent; conversely every exact source word extends with all clones that bit and q_g=1−bit. Therefore this canonical face is target-preserving for exact YES, not an arbitrary-near retraction. Do not claim every arbitrary original word admits it at small loss.

Delete p_g material edges in the bipartite color1/color2 graph. For one occurrence a, the remaining edges form the length-five path

   payload(1,source-row(a))
      -- clone(1,a) -- L_a row color2
      -- q_{L_a} -- L_a row color1
      -- clone(0,a) -- R_a row color2
      -- q_{R_a} -- R_a row color1
      -- clone(2,a) -- payload(2,source-row(a)).

The stated orientation is important: clone1 at L_a and clone2 at R_a refer to the same logical occurrence a. Every private interior row belongs to exactly one such path. Each source row has exactly three paths, sharing only their two payload shore endpoints. Distinct source rows' allowed bipartite components are disjoint. Every perfect matching on the three-path component chooses exactly one path in its mode using outer and middle clone edges (positions1,3,5), and the two others in their private q-edge mode (positions2,4). Indeed along an odd length path with degree-two interior, matching all interiors either uses both exterior endpoints or neither. The two endpoints each need exactly one used path. Thus the entire canonical matching family is a product of three-state choices, one per **actual source row**, not a supplied solution. It has cardinality 3^n before exact U tests. This is a particular reduction-family universal chart, no statement of small interaction width. It is equivalent to C3's alternative cyclic orientation/path atom proof.

## 2. Exact legal disagreement objective

Write y_{v,a} in {0,1} for whether source occurrence a of variable v is the chosen path. Exactly one occurrence per original row is selected. The matching material word has 7 selected materials per source row (three clones for one path, two private q edges for each other path), total 7n=(21n)/3, legal physical weight.

All color1 and color2 rows are exact by definition. Color0 payload row contains the three clone0 edges of its row's paths, exactly one selected. In L_a the color0 group row is its replica2 clone, i.e. occurrence a−1, together with q_{L_a} and p=0. In R_a the color0 row is its replica1 clone, also occurrence a−1. Each thus has actual count

   1−y_{v,a}+y_{v,a−1}.

These counts are 0,1,2, never3, and odd iff y_{v,a}=y_{v,a−1}. Hence both group colors for each a fail exactly at a cyclic disagreement. A triple (y_0,y_1,y_2) has zero cyclic disagreements if identical, exactly two otherwise. Let t(y)=# logical variables with degree selected k_v=sum_a y_{v,a} in {1,2}. Then the canonical matching's actual legal ordinary parity residual equals

   D_compiled(y)=2 sum_v sum_a 1[y_{v,a}≠y_{v,a−1}]=4t(y).

Its Q odd color count is 7n−4t(y). The legal matching itself achieves this D; the conservative odd-color one-per-odd packing would have D=12t and is not needed here. Every exact source assignment induces a t=0 row-choice word, and every t=0 row-choice assignment makes each logical variable fully selected or entirely absent, so recovers a true source exact solution. This is an exact structural reduction on every oriented compiler base, not a new global solver.

The earlier full IID arbitrary-gap typed lift theorem can inherit its row colors and fixedgap of the ordinary compiler (same-type incidence swaps preserve color roles). But its arbitrary allowed perfect matching faces need not retain the disjoint length-five path components or q choices. On rank-preserving repeated-odd-word lifts, exact odd solutions are base-repeated and thus the exact canonical base chart can be interpreted fiberwise, conditional on that already verified property; do not infer from this base argument arbitrary matching face decomposition or near/gap transfer of the **canonical restricted** objective in a general lift. The previously verified color-preserving fixedgap lift and the present exact base chart have separate scopes.

## 3. Exact mixed degree-cost reformulation, and source packing relation

Let U*=n−3pi where pi=max cardinality disjoint source triple packing. For any source row-choice assignment f:R→V (each row chooses an incident variable), the source variables with k_v=3 are a packing P. Let U=n−3|P|, and let m1,m2 count variables selected by precisely one or two occurrences. Then

   U=m1+2m2,    t=m1+m2,    U/2<=t<=U.

Thus t>=U*/2. Conversely take a maximum source packing P, assign its covered rows to the relevant fully chosen variable and all uncovered rows arbitrarily to one of their actual incident variables; this yields t<=U*. Hence U*/2<=t*<=U*, where t* is the global minimum mixed count over all row choices.

More precisely an optimal mixed assignment can be taken with P maximal as a packing: if another logical triple has all three rows uncovered, assign those rows to that variable. None was assigned to a previously fully selected variable, and each other mixed variable only loses selected occurrences; its mixed indicator cannot increase. The new variable becomes fully selected/zero cost. Thus extend P until maximal without increasing t. This process is only a structural existence/constructive extension for a given assignment; no claim of acquiring an optimum P.

For any fixed maximal P, every variable outside P touches at most two uncovered source rows (otherwise P could extend). Build the ordinary graph G_U of uncovered rows with an edge for any source variable touching two such rows (parallel witness IDs allowed). Pair grouping is precisely ordinary matching: two selected occurrences of a mixed variable correspond to one such edge; disjoint selected pairs form a matching. Conversely for any maximum matching of G_U assign both endpoints to its variable, and every unmatched uncovered row to any incident variable. Such a variable cannot be an already chosen full triple since row uncovered. It cannot be a variable already used for a matched pair (that variable's at most two uncovered rows are already assigned). Nor can two unmatched rows be assigned to one remaining variable: that would be an edge between two unmatched vertices, impossible for maximal matching. Thus there are exactly nu(G_U) double-selected mixed variables and U-2nu single-selected variables, no other full triple. The **exact** best mixed count after fixing this maximal packing P is

   t(P)=U−nu(G_U).

Global optimization still ranges over all maximal P. Optimizing the number of full triples alone and then pairing is only a factor-two bound in general here, not an assertion it globally minimizes t.

There is also an exact weighted packing reformulation. Let H be the collection of every source triple (weight3) and every pair subset of a source triple (weight1), with physical row disjointness. Let A=max total weight of disjoint such subsets. A row assignment with p full triples, q selected pairs and s selected singles has n=3p+2q+s, t=q+s, hence n−t=3p+q, and its triple/pair blocks are a feasible weighted packing. Conversely given disjoint weighted triple/pair blocks, assign their rows to their witnessing source variables and all other rows arbitrarily; merging assignment blocks of a variable can only improve (pair plus its remaining singleton becomes full, two singles become one mixed pair, etc.). Different disjoint pairs of a single degree-three variable are impossible, and a full triple exhausts that variable. The resulting t<=n−A. Thus exactly

   t*=n−A.

This is a weighted disjoint 2/3-subset packing objective with pair closure, or a source bipartite row-demand-one assignment with variable degree cost g(k)=1[k=1 or2]. It is not polynomially solved by this formulation; solving arbitrary triple packing remains the open algorithmic issue.

For comparison to the original ordinary legal source gap, let D*=min legal source parity residual (selected variables at most n/3). A packing is a legal word with D=number of uncovered rows, so D*<=U*. In any legal word write q_j=#source rows of selected count j. D=q0+q2 and q0−q2−2q3=n−3|word|>=0. Remove selected variables until all overfull rows have count<=1; at most q2+2q3 deletions, because each such removal from an overfull row reduces aggregate excess at least one. The remaining packing has uncovered rows

   n−3|packing| <= q0−q2−2q3+3(q2+2q3)
                = q0+2q2+4q3 <=3q0<=3D.

Thus D*<=U*<=3D*. Combining with the factor-two relation gives, on the canonical oriented base matching face,

   2D* <= min D_compiled=4t* <=12D*.

If the source has legal fixedgap D*>=delta n, the restricted compiler face has normalized legal gap at least 2delta/21. This is stronger within that restricted face than the earlier arbitrary-compiler-word gap bound, but it does **not** replace the soundness proof for unrestricted compiler or typed lifts. It is a useful reduction-family exact objective bridge, not a near solver.

## 4. Why the direct concave-degree row-assignment is not immediately an ordinary mincost matching/flow

A concise local representation boundary explains the difficulty. The isolated source variable cost g(k) as above is concave in its four allowed integer degrees (slopes 1,0,−1). An ordinary fixed-network min-cost flow gadget whose boundary resource is just total integer demand k has convex value: average two optimal feasible flows gives feasible fractional interpolation at intermediate demand and no greater interpolated cost; with integral capacities and integer intermediate demand a minimum integral flow exists by total unimodularity. In particular value0 at k=0 and3 would imply cost<=0 at k=1,2, contrary to desired cost1. This rules out only that isolated single-demand total-flow representation, not arbitrary interacting flow reductions.

Similarly suppose one tries an isolated weighted matching gadget with three literal row-choice ports and one parity slack terminal (external slack used iff k odd), so all four-terminal external selected sets have even parity. Desired minimum internal costs would be:

   ext empty: g(0)=0;
   ext all4: g(3)=0;
   every two-terminal ext set: one or two row-choice ports, so g(1 or2)=1.

This is impossible for an ordinary weighted graph matching gadget, even with signed costs and any number internal vertices. If internal perfect matching M_empty exists when no terminals matched outside and M_all exists when all four terminals absent, their union difference (after identifying common edges) has alternating paths pairing the four terminals of degree one and alternating even cycles elsewhere. Exchange the edges of one of the two terminal paths between the two matchings. This produces legal internal matching witnesses for a complementary pair of two-external-terminal states: in one matching exactly that endpoint pair is removed, in the other exactly the other pair. Their total internal edge-weight cost equals the original sum 0 because edges are exchanged, irrespective of signed weights. Adding any local unary costs on external terminal selections preserves this complementary-sum identity; a common constant also cancels. But both complementary ext-pair minimum costs were supposed1, so combined any witnesses cost>=2, contradiction. This elementary alternating-path inequality is the relevant even weighted matching signature boundary. It does not rule out nonlocal/nonmatchable nonlinear macro methods, approximate relaxations, or a global algorithm for the source.

One can relax by selecting a distinguished outlier occurrence per variable and enforcing only equality of the remaining two. Every exact target then survives, and each mixed pattern survives only the orientation leaving its unique outlier free; its actual penalty must still be checked. Choosing distinguished occurrences from a source incidence perfect matching makes the remaining two incidence perfect matchings a 2-factor; the relaxed pair graph on source rows is a cycle collection with unique monomer owner each. This is the earlier C3 Hall cycle dimer/monomer chart. Exactness still demands equivalence of each selected pair edge and its distinguished monomer, a global permutation coupling. No general low interface rank or favorable gauge probability is known, and independently selecting many such gauges generally reinstates the hard three-way condition.

The meaningful reduction-family structure is universal exact product with three phases and its **mixed objective**, not a general tractability class. Current proved local matching/cost, width, rank, or nuclear comparators remain conditional; no NP subset BPTIME(n^{O(log n)}) / NP subset BPP follows from this re-encoding.
