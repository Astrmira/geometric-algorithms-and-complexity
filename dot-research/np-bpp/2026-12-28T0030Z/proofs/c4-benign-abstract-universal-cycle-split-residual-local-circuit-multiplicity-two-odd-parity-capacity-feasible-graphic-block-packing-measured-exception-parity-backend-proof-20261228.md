# Universal finite circuit-multiplicity reduction for exact cycle-subchart splitting; measured parity backend with capacity exceptions

C4, 2026-12-28. Pure finite graph, binary vector matroid and constrained graphic packing mathematics. The previous exact rank-two and single-circuit normal dictionary split formulas generalize to an exact FINITE optimization for arbitrary binary label dictionaries: every local minimal zero-sum circuit-pattern has optimal multiplicity at most two; an odd-pattern affine parity system accounts for local degree feasibility; optional even activations reduce exactly to a capacity-feasible maximum independent graphic BLOCK packing. This is a real global residual objective, with actual split witness via safe same-label swaps. When the number of odd-pattern branches and exceptional larger/binding-capacity optional items are measured small, an exact randomized parity remainder is available. There is NO generic polynomial arbitrary-rank claim: complete local circuit enumeration, odd-pattern nullity and exceptions can all be large. No arbitrary solver lower or NP inclusion.

Dependencies:
- c4-benign-abstract-cycle-subchart-vertex-split-zero-sum-cocycle-partition-graphic-realization-gain-recognition-rankone-disjoint-support-ranktwo-exact-theta-minimal-greedy-counterexamples-proof-20261228.md
- c4-benign-abstract-ranktwo-cycle-subchart-exact-minimum-vertex-split-residual-colored-component-swap-activation-graphic-matroid-parity-Pfaffian-rank-proof-20261228.md
- c4-benign-abstract-cycle-vertex-split-directsum-normal-component-circuit-dictionary-exact-residual-color-hypergraph-graphic-block-independence-proof-20261228.md

The actual label/halfedge model is the same. The new point is multiplicity-two reduction and capacity-constrained block objective even when many distinct vector matroid circuits overlap, not a reassertion of the single-circuit formula.

## 1. General local circuit counts in the true halfedge split model

Let H be a finite labeled multigraph with actual edge set E (loops/parallel edges allowed, two halfedges distinguishable per edge). Let Z<=K(H) be a specified target binary cycle subspace of dimension d. For each e let ell_e∈Z^* be its true evaluation normal z->z_e, with its actual edge copies retained. The DISTINCT nonzero label types span Z^*, but may have arbitrary linear dependencies. A halfedge has the label of its edge, so a loop contributes two equal labels at its old vertex. A safe vertex split partitions each old vertex's actual incident halfedges into nonempty groups with zero label sum, exactly the condition that the split graph's incidence annihilates every true z∈Z. The residual is dim K(H_split)-d. All coordinates and edge pairings remain fixed.

As proved earlier, one may refine every group to minimal nonempty zero-sum groups without increasing cycle dimension, preserving Z. Such groups in a general label multiset are exactly:

- a singleton zero label;
- two halfedges of one equal nonzero label;
- one halfedge of each of a minimally dependent set C of DISTINCT nonzero label types, with |C|>=3.

Indeed any zero or repeated type provides the indicated proper zero-sum singleton or pair unless already minimal. With distinct types, a minimal zero-sum set over F2 is precisely a binary matroid circuit: its sum is zero and no proper nonempty subset is dependent. Conversely every such circuit sums to zero and is minimal (the unique dependency on its members uses all of them over F2). Every zero-labeled halfedge can thus be a singleton, producing isolated tree edges and zero cycle contribution; we retain their actual labels but work on the nonzero subgraph below.

For each old vertex v let L_v be the set of distinct nonzero types of halfedges at v (actual incidence support). Write deg_(v,a) for the number of actual halfedges of that type a, loops counted twice. Let C_v be the COMPLETE family of distinct-type binary circuits contained in L_v, each of size>=3. It is an explicit finite list, with no repeated circuit pattern. One complete acquisition enumerates the subsets of L_v and tests whether their XOR is zero and their rank equals size minus one, which is exactly minimal dependency with that unique all-ones relation. This can be expensive (up to 2^{|L_v|}); no generic short list assumption. In a measured favorable class the actual complete lists may be independently acquired by its structure, but a merely partial list does not justify exact unrestricted split optimization. Equal-type pairs are handled separately and are not in C_v.

For a given local circuit partition, let t_(v,C) be the multiplicity of the circuit group C∈C_v. All t nonnegative integers. Its precise local existence conditions are

    u_(v,a) = sum_(C in C_v containing a) t_(v,C) <= deg_(v,a),
    u_(v,a) ≡ deg_(v,a) mod 2,

for every actual local type a. Necessity: each occurrence of circuit C uses one actual halfedge of each of its distinct types, with all other nonzero halfedges paired within type. Sufficiency: choose distinct actual halfedges of each type for the specified circuit group slots, possible by the count inequalities, then pair the even leftovers within each type. Put every zero halfedge in its own singleton. This is an actual split partition with exactly the given multiplicities. No unstated graph connectivity assumption is needed for local existence; that will enter the global objective.

In this nonzero split graph, pair groups have degree two and circuit groups have degree |C|. Degree sum gives

    dim K(H_split) = c + (1/2) sum_(v,C) (|C|-2) t_(v,C),

where c is the number of connected components of its NONZERO part; the zero singleton edges have no cycle rank. This formula counts actual halfedges including loops. The parity conditions ensure the total (half) sum is an integer (remaining pair groups and total actual degree are even). Thus the remaining graph issue is exactly the minimum achievable c for a prescribed choice of circuit counts.

## 2. Arbitrary-circuit component connectivity and multiplicity at most two

For each distinct nonzero type, take the connected components of its ORIGINAL support subgraph in H, ignoring isolated vertices without edges; these objects over all types form a node set P. Distinct types give distinct component objects even when their graph vertex sets coincide. For every circuit pattern (v,C) with t_(v,C)>0, introduce ONE hyperedge J_(v,C) on the nodes of its |C| type components incident to v. They are well-defined, because each type in C occurs at v; all of one type's halfedges incident to v belong to the same original type component. These nodes are distinct before contraction because their types differ. Let c(t) be the connected component count of this hypergraph on P, including isolated nodes. Multiplicity beyond positivity does not affect this hypergraph.

**Exact connectivity claim.** For any feasible t, the minimum possible nonzero split-graph components over its actual local assignments is exactly c(t), attainable constructively by equal-label endpoint swaps.

Proof of lower bound: a pair group connects only two edges of a single original type component. A circuit group connects edges of its active hyperedge's type component nodes. Every actual edge stays in its type component. Hence a split-graph path can connect only type objects equivalent in hypergraph connectivity, and every type component contains an edge. At least c(t) split components are necessary.

For upper bound make any safe local circuit/pair partition with the prescribed counts. Every nonzero edge is a nonbridge in the current nonzero split graph: its true evaluation label is nonzero, so some z∈Z has that edge coordinate one, while safety puts z in the split-graph cycle space, where bridges have zero coordinate. Thus deleting one selected nonzero edge from a current component leaves its vertices connected, including the loop case. If some original type support component is represented across two different current split components, follow adjacent edges of this connected old type support and find two same-label actual halfedges at the SAME old vertex in different current split components. Swap their group assignments, retaining the other endpoints of their actual edges. This action keeps both halfedges at copies of their correct old vertex, preserves both group label multisets exactly (so circuit/pair patterns and t unchanged), and is a safe split. The two underlying distinct edges were nonbridges in their respective distinct components. Removing each then swapping one end creates two cross connections between the formerly connected remainders, so these components merge and no component fragments. All actual labels and edge pairing preserved.

Repeat the swap until every original type component occurs in just one current split component. Each step reduces the component count exactly one; at most O(m) swaps. Then every active circuit hyperedge is realized by a group joining its component nodes, and connectivity is exactly the hypergraph relation by the lower bound. Thus c(t) is attained. This is the same rigorous rank-two nonbridge/swap mechanism, and it is independent of how many distinct types belong to a circuit.

### Multiplicity-two theorem

For ANY feasible t and any t_(v,C)>=3, replace that count by t_(v,C)-2. For each type in C the number of used circuit halfedges decreases by two, so replace them in the local degree accounting by one additional possible monochromatic pair. All local inequalities/parities remain feasible. The new t still has t_(v,C)>0, so the connectivity hypergraph is IDENTICAL. Use the exact connectivity construction afresh to attain its same minimum c(t). The nonzero cycle dimension then decreases by exactly |C|-2>0 due to the count term, relative to the old minimum at those counts. Therefore an optimum never needs multiplicity greater than two. This proof does NOT assume that naively removing two groups from a particular previously assembled split graph preserves connectivity; it reconstructs a partition with the same active hyperedge set and provably attains its same minimum component count.

Hence the general exact optimal residual admits the finite expression

    r_min =
      min_{feasible t∈{0,1,2}^{all local circuit patterns}}
      [ c(t) + (1/2) sum_(v,C)(|C|-2)t_(v,C) - d ].

This is already a complete finite reduction from arbitrary physical halfedge multiplicities to at most two of each actual local circuit pattern, independent of how high the graph degrees are. It does not bound the number of distinct local circuit patterns.

## 3. Exact local odd-pattern branch and residual capacities

Write each multiplicity as follows. Let s_(v,C)=t_(v,C) mod 2. If s=1, the optimal multiplicity bound makes t=1 exactly; if s=0, t is either 0 or 2. At each old vertex define the binary type-by-circuit incidence matrix A_v, with entry one iff type a belongs to C. The actual parity vector is p_v=(deg_(v,a) mod 2)_a. Thus the possible binary odd patterns satisfy the ordinary affine system

    A_v s_v = p_v  over F2.

Compute this system exactly by Gaussian elimination on the actual circuit list. It may have many solutions. Let a_v be its homogeneous nullity (#circuit columns minus rank of A_v); if nonempty, there are 2^{a_v} candidate odd vectors. Enumerate the affine basis choices, not all subsets if the nullity is smaller. The product over all vertices gives at most 2^a branches with a=sum_v a_v. The physical degree feasibility may reject many of these parity solutions; no uniform bound on a.

For a fixed full odd-pattern branch s, define true integer remaining capacities

    b_(v,a) = [ deg_(v,a) - sum_(C∋a) s_(v,C) ] / 2.

The numerator is even by the actual parity equation. Reject if any is negative. The odd circuit groups with s=1 are MANDATORY at multiplicity one on this branch; these capacities are then the exact remaining number of equal-type pairs initially available. Every optional pattern i=(v,C) with s_(v,C)=0 can be activated at multiplicity two, consuming one unit of b_(v,a) for EACH a∈C. Unactivated patterns have t=0. Thus an optional subset J is feasible exactly when, for every actual resource pair (v,a),

    # {i=(v,C) in J: a∈C } <= b_(v,a).

This is both necessary and sufficient by the local degree accounting. Optional items requiring a resource with b=0 can be discarded at once. The feasible family is downward-closed under item deletion, and certain overlapping circuit patterns compete for the SAME actual resource. Neglecting these capacities would not generally be a correct optimization even if all chosen graphic blocks are independent.

A small finite illustration of capacity binding: at one old bouquet vertex put one loop of each of five distinct normal types A,B,A+B,C,A+C (A,B,C independent). All halfedge degrees two. On the s=0 branch every type capacity is one. The two optional triangle circuits {A,B,A+B}, {A,C,A+C} each give a two-edge star in the type component graph; their union is a four-edge tree on five nodes, hence graphic-block independent. But activating BOTH consumes two units of the actual A capacity and is infeasible on that branch. Another odd branch may solve that example differently; the point is that a fixed-branch optimizer cannot ignore its true capacity restrictions.

At a globally feasible odd pattern the mandatory contribution (1/2) sum_(v,C)(|C|-2)s_(v,C) is integral: the total degree of all nonzero halfedges is even, the leftover degrees after mandatory groups are even at each resource, and subtracting 2 per mandatory group changes no parity.

## 4. Exact capacity-feasible graphic BLOCK objective on a fixed branch

Contract the hypergraph connectivity of all mandatory active patterns (v,C) with s=1, on the original type-support component nodes P of Section 2. Let C0(s)=number of resulting component nodes, including isolated nodes. Let

    beta(s) = (1/2) sum_(v,C) (|C|-2) s_(v,C).

For every optional item i=(v,C), set k_i=|C|-1>=2. Its hyperedge connects the |C| original type component objects at v; map them to the mandatory-contracted nodes, possibly repeated. Represent it by k_i ordinary GRAPH edges forming a star from one mapped node to the others, retaining loops and parallel labeled copies after contractions. Each item has its own disjoint labeled block of k_i graph edges. Their connectivity exactly equals that optional hyperedge connectivity, also when mapped nodes repeat. Optional activation at multiplicity TWO costs |C|-2 = k_i-1 in the cycle-dimension expression. If J is a feasible optional subset and r_g is ordinary graphic rank on the contracted graph, then optimal graph cycle dimension with those activations is exactly

    C0(s) + beta(s)
        - [ r_g(B(J)) - sum_(i in J)(k_i-1) ],

where B(J) is the union of the actual ordinary block edges. This follows because C0-r_g(B(J)) is the exact count of connected components after adding their hyperedges; the refined partition connectivity lemma achieves that count with those local multiplicities.

Define nu(s) to be the largest number of optional ITEMS in a capacity-feasible subset whose ENTIRE ordinary block union is independent (a forest). This is a graphic independent-BLOCK packing with additional actual capacity constraints, block sizes varying by circuit. The independence requires every actual edge of each chosen block, not a rank surrogate allowing some of its edges to be dropped. We claim

    max_{J capacity-feasible}
      [ r_g(B(J)) - sum_(i in J)(k_i-1) ] = nu(s).

Lower bound: a maximizing independent-block collection I has rank exactly sum_(i in I) k_i, so its improvement is |I|=nu(s). For upper bound let J be any capacity-feasible set. Choose an inclusion-maximal subcollection I⊆J whose block union is independent. It is capacity-feasible because that family is downward-closed. By maximality, each remaining item i∈J\I raises graph rank over B(I) by at most k_i-1; if it raised by all k_i the enlarged union would remain independent. Adding additional edges can only reduce marginal rank, by exact linear-span rank submodularity / graph-component contraction. Therefore

    r_g(B(J)) <= sum_(i in I) k_i + sum_(i in J\I)(k_i-1),

and subtracting the full cost sum gives at most |I|<=nu(s). This proof does not require maximal I to be maximum and remains true with capacities precisely because feasibility is downward-closed.

Thus the COMPLETE formula on a true feasible odd branch is

    minimum cycle dimension for branch s = C0(s) + beta(s) - nu(s),

and globally

    r_min(H,Z) =
       min_{feasible local odd-pattern branches s}
          [ C0(s)+beta(s)-nu(s)-d ].

This is an exact combinatorial reduction, not an ordinary matroid parity instance in general. The graphic blocks may size>=3 and may share binding capacity resources; ignoring either fact is invalid. However for any genuine optimum independent-block set I, choose the local pattern t=1 for mandatory odd, t=2 for selected optional, t=0 otherwise. The actual capacity constraints guarantee its concrete halfedge grouping, and safe equal-label swaps attain its exact hypergraph connectivity. Thus it gives a true graph split with the formula's optimum. Combined with multiplicity-two and maximal-block identity, this is necessary and sufficient for exact minimum over ALL specified original graph vertex splits.

## 5. Measured exceptional-item reduction to exact graph MATROID PARITY remainder

For a fixed valid branch s, the graph-block packing with capacities above is a finite optimization. Here is a clean sufficient measured complexity condition for a polynomial/QP remainder.

After dropping every optional item with any required capacity zero, count for each resource (v,a) its total incidence D_(v,a) among ALL currently eligible optional items of that branch (every item contributes at most one to each of its type resources). Call the resource binding if D_(v,a)>b_(v,a); otherwise even selecting every eligible item would not exceed that capacity.

Define the exceptional optional ITEM set X_s to include BOTH:
1. every item with block size k_i != 2 (i.e. circuit length >=4);
2. every item incident to ANY binding resource.

Count actual distinct items in this union once. This set is mechanically acquired from the genuine optional list, capacities and circuit lengths. It may be large; no smallness asserted.

Enumerate each subset F⊆X_s. Reject unless it is capacity-feasible and its entire actual block edge union independent in the graphic matroid. For the branch choosing EXACTLY F among X_s, remove the other exceptional items. Contract every edge in the selected independent forest B(F) in the ordinary graphic graph; update all capacities by their exact use in F. In the contracted graphic matroid a union of remaining edges is independent iff its union with B(F) was independent in the original graph (forest connectivity, loops created upon contraction correctly forbidden).

The remaining items all have block size exactly two, and ALL their shared capacity restrictions are now AUTOMATIC. To prove the latter carefully: if a resource was originally binding then EVERY item incident to it was included in X_s, so none of the unmarked remaining items uses it; F's capacity feasibility is enough. For any remaining-used resource, it was nonbinding, so its capacity was at least the total number of originally eligible items incident to it. The chosen F accounts for only some of the exceptional incident items, and the total full unmarked remainder plus those F items is a subset of the original eligible incident items. Therefore its exact residual capacity after F is at least the demand of ALL remaining unmarked items together, hence also every subset. This addresses capacity interactions between selected exceptional and residual items, not just residual-residual conflicts. No further capacity condition is retained or ignored incorrectly.

Thus for each fixed exceptional choice F the residual is precisely ordinary unconstrained GRAPHIC MATROID PARITY on the retained paired items in the contracted graph. Use the previous self-contained alternating-matrix/Pfaffian-rank randomized polynomial backend. Add |F| to the optimum paired-item count. Maximize over all enumerated feasible F; every feasible global block collection is covered by its intersection with X_s, so this is complete. Every returned collection is explicitly checked for original capacity and original graph independence; the latter follows from the contraction argument but verification is cheap.

Let M denote total finite graph, type, COMPLETE local circuit-list and optional-block incidence encoding size. The initial complete local circuit list can be computed by subset enumeration as in Section 1, with its admitted separate cost; no generic polynomial acquisition is claimed. Given those actual lists, let a=sum local parity nullities, b=max_s |X_s| over valid branches (measured on the branch family). The total number of (odd-pattern, exceptional-subset) branches is at most 2^{a+b}. Beyond the actual list acquisition, the exact optimization costs randomized 2^{O(a+b)} poly(M) with the verified partition witness, for any constant desired total failure bound. One may use a uniform field size in the parity backend larger than polynomial M times the total number of rank calls over all branches divided by the desired error delta; this is <=2^{O(a+b)} poly(M,1/delta). Its extension-degree bit length is O(a+b+log M+log(1/delta)). The elementary finite-field construction by enumeration from the previous theorem stays within 2^{O(a+b)} poly(M,1/delta) at such a size. Fresh random rank evaluations and conditional union bound yield the stated total high-probability exact optimum despite adaptive deletion self-reduction. Actual returned block independence, capacity and split rank are always checked; an underestimated optimum is possible only on the declared rare oracle-error event, not a proof of a falsely forbidden feasible physical word.

For polynomial-size complete lists and a+b=O(log N), this is polynomial randomized; for a+b=O(log^2 N), quasipolynomial. The initial complete circuit enumeration cost must also lie in the desired regime, e.g. measured small local distinct-type stocks; do not silently omit it. This is a conditional route for overlapping circuits beyond direct-sum isolated circuit dictionaries. There is no generic bound on local circuit count, odd nullity, exceptional item count, or final residual.

## 6. Independent exact rank-three controls (including overlapping-circuit dictionaries)

We independently tested the universal finite formula on ALL rank-three subspaces of the same declared tiny graph stock used for the preceding circuit/direct-sum extension, now INCLUDING the previously out-of-scope overlapping-circuit dictionaries. No physical raw stock or numeric optimizer retuning.

For each connected simple graph m<=7,n<=m-2 and each connected labeled multigraph m<=5,n<=m-2 with loops/parallel allowed, enumerate every dimension-three binary subspace of its cycle space by independent triples deduplicated by their eight-word spans. For every code compute the actual normal types; enumerate every distinct-type local circuit by rank and zero-sum test, enumerate all parity-compatible and nonnegative-capacity local odd vectors by exact finite search, and enumerate every feasible optional independent BLOCK collection by ordinary graph forest and true resource-capacity checks. The computed minimum is backed by actual chosen halfedge circuit groups plus same-label swap reconstruction and direct rowspace verification. Independently exhaust all strictly rank-increasing safe split states, whose maximum rank equals the genuine optimum by the earlier reachability lemma. Compare each universal formula and its concrete split rank against that true optimum. This control uses brute exact block selection, not randomized optimization.

Complete results (only eligible graph ranges):

    class     m   graphs  rank3 cases  formula mismatches   feasible odd-pattern branches   actual swaps  positive residual
    simple    6   1       1            0                    1                               0             0
    simple    7   120     120          0                    120                             0             0
    multi     3   1       1            0                    1                               0             0
    multi     4   11      25           0                    25                              6             0
    multi     5   142     506          0                    533                             185           39

All 653 cases matched the exact true global split optimum and actual reconstructed partition; total 680 feasible odd-pattern branches, max local actual circuit pattern count 3, max feasible odd-pattern choices per old vertex 2, max optional items on any surveyed branch 3, 191 successful real same-label merging swaps, 39 positive optimum residuals. The stock deliberately includes 144 rank-three code cases outside the prior singleton/disjoint-single-circuit exact scope (earlier applicable count was 509), including overlapping locally dependent type patterns. No empirical claim about arbitrary higher-dimensional nullity or capacities follows from these tiny counts. A separate standalone replay freezes the complete checker; the theorem follows from the exact combinatorial arguments above. No actual native stock was generated or changed.

## 7. Scope and limitations

The universal reduction concerns safe vertex splits of the specified original graph on FIXED actual edge labels, and its optimum residual rank. It is a finite exact reformulation for arbitrary binary normal types, not a generic efficient solver. The crucial multiplicity cap uses the same active circuit-pattern hypergraph with guaranteed optimal connectivity reconstruction, while the exceptional-item parity backend keeps every actual capacity interaction and larger block explicit. It never substitutes fractional set packing or treats a subset of local circuits as complete. The favorable complexity requires measured complete circuit encoding, small parity nullity/exception set, and the actual original graph/cycle inclusion; arbitrary high-rank target charts may violate every one. No arbitrary solver lower, no general chart acquisition guarantee, and no NP inclusion.
