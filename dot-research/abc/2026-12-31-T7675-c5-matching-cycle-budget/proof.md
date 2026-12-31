# Matching subfamily repair-cycle budget and a genuine physical unconditional-forest counterexample

We continue the three-space ordinary inverse deletion-cavity duality and dual GF(2) cycle-basis results. For any genuine physical site a, let K be the ordinary furthest tetrahedralization of its inverse actual Delaunay neighbors plus origin. All K vertices are on its convex-polytope boundary. Its interior primal edges E consist exactly of the missing ordinary pairs repaired by a plus, when a is on the original hull, the extra origin edges corresponding to newly exposed physical hull vertices on deletion. Each e∈E gives a simple dual cycle C_e, and these form an independent complete basis of the tetrahedron dual graph's binary cycle space.

## 1. Any matching subset has a support-component budget

Let S⊂E be any matching (its primal endpoints are mutually disjoint). We do NOT require the whole E to be a matching. For pairs e,f in S let an edge of I(S) mean that e∪f is an actual full upper tetrahedron, equivalently their two distinct dual cycles meet at a node. Write s=|S|, q=|E(I(S))|, c=the number of connected components of I(S) (including isolated vertices). Build the primal graph with edge set E; let B consist of ALL interior edges in the connected components of that graph which contain a member of S. Then exactly

cycle-rank(I(S)) = q−s+c ≤ |B|−s ≤ |E|−s.

Proof: the cycles indexed by S are pairwise edge-disjoint, because two primal disjoint edges cannot lie in one triangle, hence cannot share a dual edge. Two such cycles can share at most one dual node (the tetrahedron has exactly their four endpoints), and that dual node belongs to at most two of these cycles because a tetrahedron cannot contain three disjoint edges. Their union U thus has E(U)=Σ|C_e|, V(U)=Σ|C_e|−q and c(U)=c. Its cycle-space dimension is precisely q+c. It contains s independent basis cycles, and its additional dimension is exactly the cycle rank q−s+c of I(S).

To upper bound every cycle vector of U, partition ALL interior primal edges into their endpoint-connected components. Dual cycle supports from different such components are disjoint on dual EDGES: a common dual edge would be a primal triangle containing two selected interior edges, which necessarily share a primal endpoint. Thus the whole basis partitions into groups supported on disjoint dual-edge sets. Any cycle vector supported in U has unique expansion in this complete basis. Basis vectors outside the components touching S have support wholly disjoint from U and from every group touching S (and from other endpoint components). Their combination within each outside component must vanish; independence forces each such coefficient zero. Therefore the entire cycle space of U lies in the span of the |B| basis vectors indexed by B, and q+c≤|B|. This establishes the stated inequality. The argument uses physical tetra face incidence and true binary rank, not a claim of generic arbitrary graph realizability.

Immediate stronger label-level corollary in H16: if a is an interior site, E is exactly the true missing-pair repair graph M_a on physical labels, with no artificial extra edges. If S consists of any set of **isolated edges of M_a**, their endpoint components each consist of that edge alone, hence B=S and I(S) is a forest. In contrast to the previous theorem, complex other components of M_a are allowed; they cannot supply the missing cycle rank for this isolated-edge subfamily. More generally if S touches only known limited-sized components, the number of independent cycles in its four-label deletion-tetrahedron adjacency graph is limited by the number of repair pairs in those components outside S. All such adjacency predicates are finite original trace-label conditions: e∪f is a genuine physical deletion lower tetrahedron iff every subset U of those four labels is true on deletion, i.e. U true on full stock OR U+a true on full stock. The matching and component conditions use actual true/false pair-repair indicators. Boundary a can be included if no hull activations arise, or if their true origin edges are also counted in E. Without either hypothesis it is invalid to omit those extra basis vectors.

This is a necessary condition on any candidate full trace table, not a claim that prior candidate equality profiles are fully ruled out or that H(16,3) is solved.

## 2. False stronger conjecture: matching subfamily is not always a forest

The following genuine ordinary rational point banks refute the natural but invalid unconditioned extension “every disjoint subfamily of repaired missing pairs has acyclic deletion-four-label adjacency.” The original full matching assumption or the new component-rank budget cannot simply be dropped.

Choose ten integer three-vectors p_i (labels 1 through 10 in the displayed order):

1: (8360, 205, 6247)
2: (4170, 8895, -1465)
3: (-8014, -3486, 5718)
4: (10017, 2415, -1389)
5: (1582, -1903, 9699)
6: (-2944, -6713, -6597)
7: (-9240, -3328, -3450)
8: (4488, -8295, -4347)
9: (3818, 9025, -3130)
10: (8758, 3932, -2176)

Put y_i=10 p_i−Σ_j p_j and y_0=0. The origin is strictly interior to the convex hull of the ten nonzero y_i, by their centered sum-zero positive weights and full dimension. The y bank is in affine and full lifted GP, as directly checked. Form an ordinary original physical stock P consisting of a=0 plus x_i=y_i/||y_i||², or equivalently multiply all original coordinates by the same positive integer L=lcm_i||y_i||² to make every coordinate an integer. This is actual unweighted Euclidean inversion, not a symbolic perturbation or abstract tetrahedralization. Exact affine and paraboloid GP holds by direct checks on BOTH banks (and follows from the earlier inversion determinant theorem).

Exactly nine ordinary missing pairs are repaired by a:

{1,3}, {1,7}, {1,9}, {3,4}, {4,7}, {4,9}, {5,9}, {7,8}, {8,9}.

Choose the disjoint subfamily S={{1,3},{4,9},{7,8}}. Their pairwise unions (1,3,4,9), (1,3,7,8), (4,7,8,9) are all strict actual upper tetrahedra of the integer inverse bank, certified by exact norm interpolation and full strict upper gap signs. They are independently present as newly created physical lower Delaunay tetrahedra in the full original deletion stock. Thus I(S)=K3 and has cycle rank 1, not a forest. All 2,048 original ordinary trace masks and all nine repair pairs were independently retrieved by raw homogeneous score rays. The original ordinary stock has eleven physical sites and eight safe fives.

To get exactly sixteen physical sites, add five distinct integer inverse vectors sufficiently close to zero, chosen sequentially with direct full affine and paraboloid GP checks and exact physical hull support signs placing every new inverse vector strictly inside the OLD inverse convex hull. They are not additional upper vertices: strict convexity of the squared norm implies they cannot touch or modify the old inverse upper surface. They also do not modify any original Delaunay neighbor of a. Invert the enlarged literal bank and clear all positive denominators as above. Every old physical point is unchanged up to a common positive overall scale. The added five original physical sites are actual NONneighbors of a. The exact same nine repaired pairs, sixteen new deletion tetrahedra and same three-cycle I(S) are obtained; full true ordinary masks (65,536) and independent lower triangulations were rechecked. This sixteen-site bank has 310 safe fives and is **not** a free H16 extremal witness. It is a concrete counterexample only to the unjustified unconditional matching-subfamily forest. The full original triangle and pair memberships are provided in the reproducible physical records.

## 3. Reproduction

Run `python -B counter.py PATH_TO_POLAR_PACKET`, with codim.py and core.py from the previous polar packet. It constructs the literal 11 and 16 physical integer stocks, directly counts all ordinary score masks, directly enumerates literal inverse GP, strict upper spheres, original lower Delaunay including complete deletion, all hull and true neighbor statuses, and exact pairwise matching-union tetrahedral supports. This verifies union adjacency via BOTH the ordinary full deletion Delaunay table and all original truth-indicator disjunctions. Every output field is canonical; GZ line encodes raw compact JSON plus one final newline.

Run `python -B audit.py PATH_TO_INVERSION_PACKET/replay.json PATH_TO_COUNTER_PACKET/counter.json`. It uses the previously verified full physical inversion/deletion replay and these two newly verified physical counterexample stocks. Across them it exhaustively enumerates every matching subfamily of at least two actual interior edges: 577 total, 290 pairwise cycle intersections, 50 cases where the endpoint-component budget is strictly sharper than the global interior-edge budget, 19 cases exactly attaining the component bound, 19 isolated matching subfamilies (all forest), and two positive matching-subfamily cycle-rank cases, exactly from the specified new real banks. No assertion of complete no-safe-five equality-case exclusion follows.
