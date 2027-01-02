# Exact finite compiler for the residual sigma-three one-universal branch

## Scope

This is an exhaustive compiler for the residual **minimum-counterexample** case, not a claim of completed elimination at all proposed sizes yet. Its analytic predecessors prove: at sigma≤2 the full count is settled; at sigma=3 with no universal loop the count is settled; with exactly one universal loop the singleton-inner case is impossible for a smallest counterexample. The remaining one-universal m=2/3 cases have ordinary heights g0=g1=3, g2 between two and five, and n=g2+8 between ten and thirteen. Every bank has a nonloop; all heights and all occupied fixed-other-pair bucket ranks survive single deletion. All counted adjacent shared endpoints are forbidden by the established minimality lemma.

The two supplied compilers enumerate all rank triples satisfying the necessary reductions below. Hosted JavaScript completed n=10 and 11, with no state even passing the outer maximum-chain packing test. The native C++ replay is supplied for independent execution and deterministic sharding of n=12,13; do not claim those larger sizes eliminated until every required shard is complete and independently audited.

## 1. The precise residual shapes

Rotate roles so the sole universal is Q in role2 (globally maximal d and minimal a). Normalize labels as rising a, so Q is label0 with d-rank n−1. Role0 and1 each have exactly two loops O0,I0 and O1,I1 and exactly one nonloop F_N,G_N because their heights are three and no all-loop role is allowed.

The three extreme lines have Σg−1 boxes and the count is J=Σg+1=n−1, hence exactly two exceptional boxes. All overlap pairs between role0/1 give genuine counted boxes with Q using true endpoint witnesses. Their inner compatibility matrix excludes f=O0 and g=I1. Its m=2/3 cells form a Ferrers downset in increasing f output and decreasing g input. The m=2 diagonal-strip case may be transformed by the exact stage reversal/cyclic order involution (a,c,d)→(−d,−c,−a), swapping roles0/1 and preserving role2. Hence assume the m=2 domino is one f-row with both nonanchor g values: it must be row I0. The one non-Q exceptional box then has pair (I0,I1). In m=3 the inner matrix is the two-by-two L shape and both exceptional boxes have Q; every non-Q box has pair (I0,O1). Both conclusions are proved in the analytic height-thirteen packet.

For either case the two nonuniversal roles are of height three. At least one (and in the chosen m=2 row orientation always role1) has two distinct full-height fixed-other-pair buckets. Minimum-counter deletion-cost monotonicity gives at least three disjoint maximum chains in role1 (m=3 also role0), otherwise deleting a vertex cut of size at most two would lower J by at least two. Role0 and role2 always have at least two disjoint maximum chains. Our global chain-level pruning only requires the weaker necessary assertion that each maximum-chain layer contain at least the indicated number of vertices.

## 2. No coherent rainbow and exact overlap sufficiency

A coherent ordinary rainbow is x→y in role0, y→z in role1, z→x in role2 (or a cyclic role rotation). We show none in either residual shape.

For any z→x ordinary2 pair, role0 arcs active at both roots are exactly those active at x (the later x F0-dominates z), and role1 common arcs those active at z. Holding either partner pair fixed, the role2 spanning rectangle gives at least two arcs, one non-Q. In both residual shapes every non-Q box has f=I0. Therefore the active role0 set at x is exactly {I0}. In m=3 every non-Q box also has g=O1, so the active role1 set at z is exactly {O1}. These arguments use actual chain endpoint witnesses.

In a coherent rainbow, the role0 rectangle spanning x→y has rank≥2 and cannot contain O0, since O0 inactive at x (global minimum output) implies a_x>in(O0). It must therefore contain both I0,F_N. In m=2, F_N has no inner neighbor at all. But the role1 spanning rectangle y→z has rank≥2, so contains some g≠I1. All its inputs are ≥c_y, and every spanning role0 output ≤c_y; in particular F_N overlaps that g, contradiction. In m=3, I1 inactive at z implies d_z<out(I1) (global maximum input). Consequently the spanning role1 rectangle contains both O1,G_N. All four pairs of these two f and two g arcs overlap at c_y, impossible since the inner matrix has only three cells. This argument does not require specifying the missing L-corner.

For clarity the following overlap sufficiency is self-contained. In any pair-consistent stock without coherent rainbows, every overlapping triple is counted. If a triple with lower coordinates l_r=v_(r−1) has no source, let q_r be the output root of arc r. It satisfies stages r and r+1 at least their lower bounds by ordinary endpoint monotonicity and overlap, so necessarily fails the third stage r+2. Thus
   q0.a≥l0, q0.c=l1, q0.d<l2;
   q1.c≥l1, q1.d=l2, q1.a<l0;
   q2.d≥l2, q2.a=l0, q2.c<l1.
Their ordinary orientations are q0→q1 role1, q1→q2 role2, q2→q0 role0, a coherent rainbow (strict where needed by stage genericity and the three distinct deficit identities). If the triple has no target, take instead its input roots p_r. They satisfy the upper bounds in stages r and r+1 and exceed that in r+2. This gives p0→p1 role0,p1→p2 role1,p2→p0 role2, again coherent. Hence both roots exist. We may use literal overlap implications without assuming arbitrarily compatible pairs are witnessed in general.

Normalize a-order labels i<j<k. Every backward ordinary edge in a-order is role1. A directed cycle of three cannot have two backward edges, because their c,d comparisons would force the third also backward. Thus a coherent directed triangle has i→j role2, j→k role0, k→i role1. Its c-rank pattern is (3,1,2) and its d-rank pattern is (2,3,1), meaning d_k<d_i<d_j. Conversely this pattern gives just that coherent rainbow. The third-order DFS therefore explicitly forbids it: when proposing to append label i, reject if there is any such i<j<k with the c pattern, k already placed, j not placed. Every forbidden completed pattern would be caught exactly when placing i. This adds no approximation and requires no additive score realization.

## 3. New overlap-based forced strips

These are consequences of Section 2 and the exact exceptional shapes, not generic properties of the J count.

If some non-Q h had out(h)≤in(O0), the overlap triple (O0,O1,h) would exist: O0 has globally minimal output and O1 globally minimal output in the successive shared stages, while the assumed h/f comparison provides the third overlap. It counts by overlap sufficiency. It would be a forbidden non-Q box since all such boxes have f=I0. Therefore every non-Q h has output strictly above in(O0). The ordinary2 output prefix a≤in(O0) has critical rank one (only Q). Thus for all roots in this prefix, d decreases strictly as a increases. These comparisons are added as precedence constraints to the d DAG.

Every h in m=3 except Q fails compatibility with I1: otherwise (I0,I1,h) is overlapping, since I0's input is globally maximal and I1's input globally maximal; that non-Q triple would be forbidden. Hence h.input<out(I1).

In m=2 no non-Q h can overlap G_N either, because I0 overlaps G_N and (I0,G_N,h) would be forbidden. Thus every non-Q h has input<out(G_N). The actual non-Q exceptional h_* satisfies in(h_*)≥out(I1), so necessarily out(I1)<out(G_N). Among the three role1 outputs the least is out(O1) (globally min), second then out(I1), third out(G_N).

Combining both cases, if D3 is the third-smallest role1 critical output then every non-Q h has input <D3. The d-suffix starting at D3 has ordinary2 rank one, and its a coordinates strictly decrease in increasing d order. The d compiler knows that D3 is exactly the position where its growing c-LIS first reaches three (critical cumulative output count). Therefore once that transition has occurred, every subsequent appended a label must be strictly smaller than its immediate predecessor, including the root causing the transition. This is the new late-d strip prune.

## 4. Central c-permutation generation and all earlier prunes

Label by ascending a and enumerate the c-increasing list one label at a time. Its ordinary0 height is its LIS; it must be exactly three. Prefix record maxima of a along increasing c are precisely the F0 maxima (loops), so their number is exactly two. Prune prefix LIS>3 or record maxima>2. O1's extreme loop I1 has input at c-max, so that root cannot also be a critical role0 output (would give counted adjacent endpoint equality with Q providing the third role). In particular final c insertion cannot increase LIS. Q cannot be a critical role0 input (Q's output a_min would give counted equality with role0); the central global single-deletion rank test also implies this: the difference of the first two input rows is a cumulative nonnegative critical row sum, hence if the full-height difference is zero the row has no arc. If c-min label is Q, Q is a role0 loop and forbidden by that equality. If c-max label is a-max, I0 shares output endpoint with I1 and is forbidden. Accordingly the first label cannot be Q and the last cannot be a-max.

Let the three f critical outputs in increasing c be v1<v2<v3. They are exactly the positions at which ordinary0 prefix LIS increases. In m=2 both nonanchor g inputs fall strictly between v2 and v3: v2 is out(I0) as the sole f row, both g arcs overlap it, no adjacent equality, and neither may overlap v3. Thus v3−v2≥3. In m=3 let the g inputs sorted decreasing be u1>u2>u3. The inner two-by-two L with its missing last cell and no endpoint equality gives v2<u3<v3<u2, hence v3−v2≥2 and v3≤n−3 (u2<u1=n−1).

In both cases the true prefix below the first rank3 transition has rank two and contains two vertex-disjoint ordinary0 pairs. Indeed choose the lower of the two nonanchor g input thresholds in the inner matrix; it lies strictly between v2 and v3, so its fixed g,Q bucket has exactly two f arcs and must preserve rank under every root deletion. The height-two comparison graph is triangle-free and if no two edges are disjoint every edge shares one vertex; deleting that vertex would lower the rank. Therefore the larger prefix c<v3 immediately before rank3 must have two disjoint pairs. The compiler maintains starter bitmask and number of distinct ending roots of increasing pairs in the partial c permutation. Before rank3, existence of two distinct starters and two distinct endings is equivalent to two disjoint pairs by this star characterization. Reject at the first rank3 transition if either count is below two or v3−v2<2.

At a finished c permutation check the usual maximum-chain layer robustness criterion: compute longest prefix and suffix ranks E,F per root; E+F=g0+1 identifies all maximum-chain vertices, and each such chain uses one root per E-rank layer. Two disjoint maximum chains require at least two vertices in every layer, and three disjoint chains require at least three. We use only these necessary layer-size conditions, not an unjustified converse for three disjoint chains. The m=2 branch remains possible if out(I0)=v2 and v3−v2≥3. The m=3 branch remains possible if its bounds v3−v2≥2,v3≤n−3 hold and the central maximum-chain layers all have size≥3. If neither shape remains possible prune the c permutation. Since the terminal central robustness forces the minimal-input critical row to be empty, the native compiler defers constructing E0 until a d-order candidate reaches the later bank stage; the JavaScript compiler explicitly checks the same row and output absence.

## 5. d generation and terminal filters

For any labels i<j (in a-order) with c_i<c_j, d_j<d_i is forced by pair consistency; conversely these are all pair consistency constraints on d. Set Q=0 lastly in d (maximal stage2 coordinate). Role1 must be nonuniversal, hence the first d label cannot be the global c-max root (would be both max input and min output). Add the reversed comparisons on the low-a strip from Section 3. The compiler uses the forbidden-pattern masks of Section 2 and the late-d monotonic strip from Section 3 at each branch.

Additionally for m=2-only c states, since both nonanchor g inputs are strictly below v3, the entire c-suffix c≥v3 has ordinary1 rank one, so d decreases strictly with c there. Add all these DAG comparisons. If m=3 remains possible, allow ordinary1 rank at most two on c≥v3, since only the larger nonanchor input and I1 can qualify. The compiler maintains the LIS of c ranks within that d-scanned subsequence. For both shapes the suffix c>v2 has ordinary1 rank three (all g inputs are strictly >v2), so it independently tracks that LIS.

The d-prefix LIS of c ranks never exceeds three (target g1), and that of a labels never exceeds t=n−8 (target g2). Role1 loops are record-high c ranks during increasing d scan; exactly two are needed and >2 pruned. Q cannot be the final role1 rank increase (would be a critical role1 output root equal to the role2 Q input, forbidden adjacent counted equality). At every terminal order require both total heights, exactly two loops, and the c>v2 suffix height three. Then check that every role1 maximum-chain layer has at least three vertices and every role2 maximum-chain layer at least two, both necessary by the analytic packing bound.

Finally reconstruct genuine E0,E1,E2 by interval longest-chain rank tables and unit mixed differences. Check the actual inner matrices meet exactly the m=2 row or m=3 L shape. Reject genuine role0-output/role1-input equalities (Q is universal) and role1-output equal to Q (all varying-role1 arcs appear on an extreme line). Check the exact necessary local rank-two robustness (two actual disjoint ordinary pairs): the role0 prefix at the smaller nonanchor g input, and for m=3 the role1 suffix c≥v3. These are actual fixed-other-pair bucket ranks two, preserved under every single deletion in a smallest counterexample.

At the end count all J triples by their actual three overlaps and both independently searched root witnesses, even though no-coherent overlap sufficiency already holds. Retain a candidate only if J=n−1 and there is no counted adjacent shared endpoint equality whatsoever. No earlier or later finite observation is used as a substitute for these filters.

## 6. Reproducibility and completion state

Hosted JavaScript completed both n=10 and 11 with the fast no-coherent filters. The exact counters are in hosted-expected.json:
* n=10 cNodes 1,086,274; cLeaves 156,894; cBank 64,021; cDAG 10,201; dNodes 271,852; dLeaves 2,476; exact heights 543; real outer chain-layer robustness zero.
* n=11 cNodes 7,802,940; cLeaves 1,094,691; cBank 589,822; cDAG 141,460; dNodes 9,970,981; dLeaves 115,005; exact heights 67,285; real outer chain-layer robustness zero.
The initial n10 run without the additional no-coherent/strip filters also completed and had zero robust survivors; its old n11 nonoptimized trial was stopped and is not counted as completed.

Compile sig3one.cpp (C++17 with optimization) and run, e.g.:
   g++ -O3 -std=c++17 -o sig3one sig3one.cpp
   ./sig3one 10
   ./sig3one 11
   ./sig3one 12
   ./sig3one 13
For deterministic shard execution:
   ./sig3one n K k
where K≥1 and 0≤k<K. Assign each central permutation by its ordered first two labels (first*n+second) modulo K. This is a disjoint exhaustive partition. Every shard must explicitly report complete=true and found=null (or the found candidate is retained) before the size is excluded. Counters sum across shards except cNodes: shallow root and one-label prefixes are duplicated, so subtract n*(K−1) from their sum to compare to the unsharded run. All final candidate tests and counts are shard-independent.

The C++ implementation is a direct separate-language replay of the hosted algorithm; its central bank reconstruction is deferred until a d candidate survives global robustness. The minimal-input and maximal-output critical row absence inferred from global height preservation exactly replaces the corresponding explicit JavaScript bank filter (nonnegative mixed differences and cumulative row/column sums). Thus the small native counters should match hosted-expected.json. Verify that before trusting larger outputs.

Run the JavaScript reference with node hosted.js 10 11 (or specify one size). Larger sizes are intentionally left to native execution. The present packet supplies the finite proof obligations and completed hosted n10/11 only; completion of n12/13 must be independently recorded, and the other universal-count sigma-three branches remain open.
