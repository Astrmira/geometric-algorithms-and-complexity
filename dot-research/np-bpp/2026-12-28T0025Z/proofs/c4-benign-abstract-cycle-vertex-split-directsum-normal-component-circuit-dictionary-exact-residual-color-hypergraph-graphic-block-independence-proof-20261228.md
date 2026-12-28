# Exact vertex-split residual by direct-sum normal components and circuit-dictionary activation

C4, 2026-12-28. Pure finite binary matroid and graph combinatorics. This is the independently justified extension of the exact rank-two color-component / graphic matroid parity split optimization. In arbitrary total dimension, if the distinct nonzero actual normal dictionary decomposes into independent-span components each a singleton or a rank-two circuit, the exact split residual is polynomial randomized computable by independent Euler/paired-graphic subproblems, not a search in total dimension. More generally a component of distinct normal types forming one binary circuit of any length has an exact reduction to maximum independent GRAPHIC BLOCK packing (block size one less than circuit size); only size-two blocks inherit the prior randomized polynomial parity backend, not arbitrary larger blocks. No generic small component condition or NP inclusion.

Dependencies:
- c4-benign-abstract-cycle-subchart-vertex-split-zero-sum-cocycle-partition-graphic-realization-gain-recognition-rankone-disjoint-support-ranktwo-exact-theta-minimal-greedy-counterexamples-proof-20261228.md (complete zero-sum halfedge split model, minimal circuit groups, exact successful-split reachability, disjoint-support Euler formula).
- c4-benign-abstract-ranktwo-cycle-subchart-exact-minimum-vertex-split-residual-colored-component-swap-activation-graphic-matroid-parity-Pfaffian-rank-proof-20261228.md (proved safe equal-color endpoint swaps, hypergraph connectivity, and size-two independent pair backend).
Here we prove the claimed generalization and direct-sum combine explicitly, including dimension and actual coordinate stocks. No raw stock run.

## 1. Setup and exact direct-sum decomposition

Let H be a finite labeled undirected graph, loops/parallel edges permitted with distinct actual edge and halfedge IDs. Let Z<=K(H) be a target binary cycle subspace of dimension d. Coordinates are the FIXED actual edge labels E; every edge e has evaluation functional ell_e∈Z^*. The labels span Z^* (evaluation on actual full coordinates is injective), though the set of DISTINCT nonzero labels may have substantial dependencies and many physical edge coordinates may share a label. Zero labels remain actual edges. A graph vertex split is safe exactly when every nonempty new halfedge group has zero label sum. The minimum extra residual is

    r_min(H,Z) = min_safe_split (dim K(H_split)-d).

We established that an optimum exists with all new groups inclusion-minimal nonempty zero-sum: if a group contains a proper nonempty zero-sum subset, split it and its zero-sum complement, preserving safety and never increasing cycle dimension. After full refinement each group is a circuit of the actual local halfedge label multiset. In particular zero halfedges are individual singleton groups, and their underlying edges become isolated tree edges in such a fully refined optimum (zero cycle contribution even for former loops).

Consider a partition of the DISTINCT nonzero normal types into classes D_1,...,D_s, with

    Z^* = direct_sum_j V_j,    V_j = span D_j.

Thus the spaces are jointly independent, not just pairwise intersections zero. Every actual nonzero edge e belongs to exactly one class by its label, including all repetitions of that same label. Let E_j be these actual edge sets; retain their original old endpoints and loops in the subgraph H_j=H[E_j]. Define Z_j=proj_(E_j) Z, its genuine coordinate evaluation image, and d_j=dim V_j.

The projection map Z -> product_j Z_j is an isomorphism after omitting the zero coordinates. Indeed Z is naturally isomorphic to the full dual of its parameter dual Z^*, and assigning its linear functional independently on direct-summand spaces V_j is equivalent to assigning it on their direct sum. The coordinate functionals of class j span V_j, so evaluation identifies V_j^* with Z_j injectively and surjectively. Thus dim Z_j=d_j and sum_j d_j=d. In particular for any z_j∈Z_j there is a z∈Z with all other class coordinates ZERO, not merely a vector having that projection and arbitrary correlated other coordinates. Therefore Z_j lies in K(H_j) by old incidence parity restricted to the actual E_j coordinates. This proves the needed true projection property, rather than assuming cycle-space locality for an arbitrary projected chart.

**Exact decomposition theorem.**

    r_min(H,Z) = sum_j r_min(H_j,Z_j).

For necessity, take any optimal safe split and refine it to local minimal zero-sum groups as above. Every nonzero such group uses labels from JUST ONE D_j: if a zero-sum multiset contains labels in several independent spans V_j, its partial sum within each involved span must be zero individually, so a nonempty proper submultiset from one of them would contradict minimality. A repeated label still stays in that same class. Zero labels are singleton groups. Hence in the refined graph, no vertex group combines different class edge sets; its nonzero components separate entirely by type class j. The resulting split on each actual H_j is safe for Z_j, either by the local label-sum check or by zero-extension inclusion of Z_j in Z just proved. Its cycle dimension is at least d_j+r_min(H_j,Z_j). The whole graph cycle space is the direct sum across those actual disjoint subgraphs and the isolated zero edges. Summing and subtracting d gives r_min(H,Z)>=sum local minima (the refinement did not worsen the optimum).

Conversely choose an optimal safe split of EACH actual H_j on its own halfedges. At any old vertex of H simply take the union of all its class-specific groups, keeping them separate, and singleton each zero halfedge. This is a permitted actual partition of every old vertex, preserving every original edge label and pairing. Each group's label sum in Z^* is zero because that class's evaluated normals are exactly the restriction to its independent span. Thus it is safe, and its cycle dimension is exactly the sum of the chosen local split cycle dimensions. The opposite inequality follows. No artificial reconciliation of graph copy vertices across classes is needed, and no real parity constraint is dropped.

### 1.1 Mechanical acquisition of the independent-span components

This is a direct linear-normal computation. Group equal nonzero normals into types but retain the full actual edge-to-type list (do not delete repeated actual edge labels). Choose any basis B of the span of the distinct normal types. Let a finite bipartite fundamental graph have one vertex for each distinct type, separating chosen basis types and remaining types. For each nonbasis label, express it uniquely over B by exact binary elimination, and join it to those basis labels in its nonzero support. Connected components of this graph give classes with independent spans: each contains a disjoint subset of B, and all its nonbasis labels lie in that subset's span; all basis labels themselves are included, so its span equals precisely that basis-subset span. These basis subsets partition B and are jointly independent. Thus the resulting span partition satisfies the exact assumptions without any oracle. This is the standard fundamental-component decomposition of the represented binary matroid; the independence proof alone suffices here. Zero types are handled separately as stated.

For every component we can directly test whether its distinct nonzero label set is a singleton, or a single binary circuit: its size ell satisfies ell=d_j+1 and the XOR of all its distinct labels is zero. Under size and rank equality the kernel of the map from type coordinates to V_j has dimension one; the all-ones relation is then its unique nonzero dependence, hence every proper subset is independent. Conversely a binary circuit necessarily has exactly these properties. No counting accidental label multiplicities in this test: DISTINCT type labels form the circuit, while potentially many actual graph edges carry each type.

## 2. One component with a single binary circuit dictionary, arbitrary circuit length

Now focus on one class graph H_j and its actual Z_j (abbreviate H,Z). Assume its set of distinct nonzero normals consists of ell=d+1 types L_1,...,L_ell forming a single binary circuit, ell>=3. Thus their only nonzero linear dependency is their sum, and d=ell-1. Every actual edge is a member of one of these nonzero type support graphs (or zero edges if considered separately in this one-component presentation). Repetitions of a label value are allowed. Call the types colors for connectivity purposes only.

The local minimal nonempty zero-sum groups are exactly:
- an individual zero label (separate);
- a pair of equal nonzero type labels;
- one FULL group containing exactly one halfedge of EVERY one of the ell distinct types.

Proof: a zero vector or repeat forms a proper singleton/pair unless already minimal; with distinct nonzero labels a proper subset is independent by the unique-full-relation property, so the only possible minimal zero-sum group of size>=3 is the full circuit. This is the direct generalization of the three-type triple groups. Every vertex has equal parity of its actual degrees in ALL ell colors: the local vector of color counts mod two is a dependence of the circuit labels, hence zero or the all-ones vector. Let O be the old vertex set where these counts are all odd, with o=|O| even by degree sum parity in any color. A local partition into pair groups and t_v full groups exists exactly when

    0 <= t_v <= min_j d_j(v),
    t_v ≡ d_j(v) (mod 2) for all j,

where d_j(v) is actual number of halfedges of type L_j at v (notation d_j(v) here means local degree, not rank of the independent component). Necessity by parity and count; sufficiency by assigning t_v distinct halfedges of each color to full groups, and pairing the remainder within each type. Zero edges singleton.

With T=sum_v t_v, every vertex of the nonzero split graph has degree two or ell, so the cycle dimension is exactly

    dim K(H_split) = c + (ell-2) T/2,

where c is its number of connected nonzero components. This follows from degree sum e-v=(ell-2)T/2 and isolated zero edges contributing zero. T is even by the local degree parity and even total odd count. Every nonzero edge is a nonbridge in every safe split, independently of ell, because its true evaluation label is nonzero on Z and that Z lies in the cycle space.

### 2.1 Exact component activation and constructive swaps

For each of the ell colors take its actual original connected edge-support components as separate node objects. For each old vertex v with t_v>0, introduce one hyperedge joining the ell color component nodes incident to v. All exist by feasibility; they are distinct objects before contraction because color identities differ. Duplicating this hyperedge for more groups at the same v does not change its connectivity. Let S be the set of v with positive t_v and c(S) the connected component count of the resulting hypergraph on all the color component nodes.

Exactly as for rank two, a path in the nonzero split graph stays inside one of these hypergraph components: a pair group only joins edges of one original color component, and a full group joins its listed ell component nodes. This proves c>=c(S) for any feasible circuit partition.

Conversely start from any valid partition with the prescribed counts and merge until equality:
- If an original monochromatic component spans multiple current split graph components, follow adjacent old edges in that support to find two same-color actual halfedges at one old vertex v belonging to different current split graph components.
- Swap the new-group assignments of those two halfedges. They have equal labels, so every group's label multiset remains exactly the same (including whether it is a pair or a full ell-group), and the original vertex halfedge condition is unchanged.
- The two underlying edges are distinct and nonbridges of their respective current graph components because their true labels are nonzero and the current split safe. Removing one in each component leaves each connected on its current vertices, including loops. After swapping their selected ends the two actual edges connect across the components, joining them into one. Thus the component count strictly decreases one, and the new safe split still has the same nonbridge property.
- Iterate until every genuine original color component lies in one graph component. Then every hyperedge at v∈S is realized by an actual full group, hence its nodes all lie in the same graph component. The lower bound already forbade connections between distinct hypergraph components. Equality c=c(S) follows.

There are O(m) such exchanges, each checking actual color-labeled halfedges and connectivity, and all original edge pairings retained. The proof depends only on the true nonzero labels and fixed group multisets, not on ell=3. Hence for any feasible t_v counts the minimum achievable cycle dimension is exactly

    c(S)+(ell-2) sum_v t_v/2.

For fixed support S one may reduce all positive t_v to their minimum allowed values, construct any local partition with those reduced counts, and reapply the component merge procedure to reach the SAME c(S). Thus multiplicity reduction is globally justified even if naively removing particular groups from an old drawing would split it. At odd v take t_v=1 mandatory; at any selected even v with all color degrees positive (then each is at least two), take t_v=2 optional; all other counts zero. Since ell>=3, larger multiplicity strictly increases the rank contribution without reducing the minimal component count. Let P_opt be these eligible even vertices. The exact minimum cycle dimension is now

    min_{J⊆P_opt} [ c(O∪J) + (ell-2)o/2 + (ell-2)|J| ].

## 3. Exact graphic block-independence formula

Contract connectivity of the hypergraph induced by the mandatory old vertices O, giving C0=c(O) component nodes. For each optional old vertex v, take its ell color component nodes mapped to these contracted nodes, perhaps repeated. Represent that hyperedge by a star of b=ell-1 ordinary labeled graph edges joining its first mapped node to each of the other mapped nodes. Keep loop/parallel edges caused by contractions, and treat the b edges from one optional v as a fixed disjoint block/item of graph columns. Their connectivity exactly models activating that optional hyperedge, regardless of repetitions or the arbitrary chosen star center. Let B(J) be union of the b-edge blocks selected.

Their graphic rank is

    r_g(B(J)) = C0 - c(O∪J).

Define nu_b to be the maximum number of ENTIRE optional blocks whose union of b edges per block is linearly independent in this graphic matroid (forms a forest). Then

    max_J [ r_g(B(J)) - (b-1)|J| ] = nu_b.

Proof: any independent-block collection I gives rank b|I| and improvement |I|. Conversely choose an inclusion-maximal independent-block subcollection I of an arbitrary J. Every additional block from J\I has graphic rank increase at most b-1 over B(I), because otherwise all its b distinct labeled columns could be added preserving independence, contradiction. Adding further blocks cannot increase such marginal rank (ordinary vector span dimension submodularity, or component contraction). Hence

    r_g(B(J)) <= b |I| + (b-1)|J\I|,

and its improvement is at most |I|<=nu_b. This establishes exact maximization identity, including blocks whose edges have loops/repeated endpoints after contraction.

Combining the exact component activation formula gives

    min_safe_split dim K(H_split) = C0 + (ell-2)o/2 - nu_(ell-1),

    r_min = C0 + (ell-2)o/2 - nu_(ell-1) - (ell-1).

Subtract the true component chart rank ell-1, NOT number of labels ell nor the full original graph rank. To construct an optimum choose a maximum independent-block family I, take the physical halfedge counts one full group at mandatory odd vertices, two at selected I vertices, zero otherwise, and pair all remaining same-type incidences. Perform the explicit equal-color safe swaps to attain c(O∪I)=C0-(ell-1)|I|, since that selected ordinary block union is a forest. The total full groups are o+2|I|. The resulting cycle rank is exactly the displayed optimum after substitution, and safety holds by the actual label sums. This is an exact labeled graph split, not only an optimum formula.

For ell=3, block size b=2, nu_b is precisely the graphic matroid parity from the previous rank-two theorem; it is randomized polynomial computable by the already independently proved alternating paired-column matrix rank/Pfaffian method and checked forest witness backfill. For larger ell>=4, this is GRAPHIC INDEPENDENT BLOCK packing with block size at least three. No matroid parity theorem for size-two items is silently applied to these larger items. The exact reduction and combinatorial construction remain valid, but an exact generic polynomial backend is not supplied. One complete conditional search is enumeration of all optional subsets up to a proposed bound k+1, testing forest independence, which obtains an exact maximum if none of size k+1 is independent (any larger independent collection would contain such a subset). Its measured M^{O(k)} cost with M optional items has quasipolynomial scope when k=O(log N), not a generic small bound. Alternatively full exponential enumeration is finite and exact. This is an informative structure/complexity boundary, not a hardness claim about larger blocks.

A singleton normal type (rank one) is the previous disjoint-support Euler formula: one Euler circuit per ordinary color-support connected component; residual its component count minus one. A component of distinct label types that is neither singleton nor one circuit of arbitrary ell has additional minimal zero-sum pattern types; the simple full-circuit activation identity above need not describe it and is not asserted there.

## 4. Arbitrary total dimension with only singleton or rank-two circuit normal components

Given a verified actual target Z on H, compute its distinct-label fundamental components as in Section 1.1. If EVERY component has rank at most two, then each such component is either a singleton type or a three-type binary circuit:
- rank one of distinct nonzero binary vectors has exactly one label type;
- rank two can contain at most three distinct nonzero binary vectors; if it contains exactly two independent types they lie in separate fundamental components, while three form their full binary circuit.

By direct-sum optimality, solve each independent type component's minimum split residual separately. Singleton components use the exact graph Euler/cycle decomposition. Rank-two circuit components use the exact graphic parity backend of the prior theorem (or this generalized formula with ell=3). Sum their exact local residuals to get the actual total optimum, and combine their actual per-vertex halfedge groups into one genuine global split. No restriction on the overall d, number of components, degrees or total number of occurrences. All repetitions of a normal type remain actual edge labels in its subproblem. Zero edges are detached as usual; their true labels are not relabeled or discarded.

The graph and label computations are polynomial. The randomized parity calls can be made with total failure probability bounded by a chosen delta using per-component amplification/union, since the number of actual components and input edge counts are polynomial. Every returned local independent-block family is checked, all constructed graph group zero sums and exact resulting rank are verified. Optimality is the stated high-probability result; no unproved deterministic minimum certification from a single parity witness. This is a meaningful high-total-dimension tractable class for the exact graph split residual, not a generic bound on native normal matroid components. If a native chart has a verified cycle superchart and satisfies this actual decomposition, the acquired residual can feed the prior exact physical parity solver; whether that residual is small still depends on its measured value.

More generally a direct sum of any single-circuit normal components admits the same exact sum of graphic block-packing optima, with the distinction above for ell>=4. A component where the block-packing maximum is measured small can use that conditional enumeration without forcing all other independent components to be solved jointly. No regular-matroid or arbitrary higher-rank extension is inferred.

## 5. Independent finite rank-three circuit/direct-sum controls

In addition to the 9064 rank-two exact comparisons in the core theorem, we checked this extended component decomposition and full-circuit formula on a declared tiny rank-three stock using exact finite enumeration in hosted JavaScript. No physical raw stock or optimization retuning.

Enumerated every rank-three subspace of the original cycle space of each connected labeled simple graph with m<=7, n<=m-2, and connected labeled multigraph with m<=5, n<=m-2 (loops and repeated unordered endpoint pairs allowed). Distinct nonzero codewords and their independent triples were spanned and deduplicated by the full dimension-three binary vector set. Compute actual edge normal labels on each such code, independently form their distinct-type fundamental components, and test whether every component is singleton or one full circuit. Out-of-scope codes skipped exactly by that criterion, not by result or desired residual. For the applicable subspaces solve the formula by brute enumeration of independent graphic blocks and safe endpoint swap construction, combine the actual groups across independent components, verify every incidence row annihilates the target, and compare the resulting minimum residual with exhaustive rank-increasing safe-split-state global optimum. As previously proved that optimum oracle is exact.

Rank-three controls found:

    class    m    graphs    all rank3 subspaces    applicable    exact matches    failures    types (distinct labels per component)    positive residual
    simple   6    1         1                      0             0                0           --                                     0
    simple   7    120       120                    10            10               0           4:10                                   0
    multi    3    1         1                      1             1                0           1+1+1:1                                0
    multi    4    11        25                     25            25               0           4:2, 1+1+1:17, 1+3:6                    0
    multi    5    142       506                    473           473              0           4:48, 1+1+1:251, 1+3:174               36

No eligible rank-three graphs below those ranges. In total 509 applicable rank-three subspaces (60 pure four-type circuit, 269 three singleton components, 180 singleton plus three-type circuit) all matched exact global split optimum and actual constructed partition; 191 successful true component-merging swaps were performed in the constructions, 36 optimum residuals positive. These are labeled finite graph-code controls, not isomorphism class counts and not a numerical complexity proof. They independently check the generalization of the size-three hyperedge to size-four and actual direct-sum combining on rank-three cases. The unrestricted conditional theorem follows from its exact algebra/graph proof, not statistical extrapolation.

## 6. Scope

The exact decomposition is on the TRUE distinct-label normal vector dictionary with jointly independent spans; arbitrary pairwise-disjoint selected groups do not suffice and repeated actual edge copies are retained. Each single-circuit model assumes its only linear dependence among distinct types is the full all-ones relation, ensuring equality of local color parities and just two types of nonzero local circuit groups. General binary matrices with overlapping distinct label circuits may violate that model. The core size-two item algorithm is graphic matroid parity; no generic efficient method for size-three-or-larger items inferred. All claimed algorithms return safe graph splits of the original graph preserving its old endpoint mapping; not arbitrary alternate graph representations. No arbitrary solver lower bound, generic favorable chart decomposition, or NP inclusion.
