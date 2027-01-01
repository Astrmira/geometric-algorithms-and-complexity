# Sharp rank-halving navigation for arbitrary affine scores on a query line or plane

Let n distinct labelled sites have arbitrary affine scores on a fixed real query parameter space of dimension k∈{1,2}. Rank by increasing score, with a fixed total label order for ties. There exists a directed graph on the n labels with O(n log(2+n)) edges such that, for EVERY real query and EVERY source of total rank R≥2, some outgoing neighbor has total rank ≤floor(R/2). In particular greedy best-score neighbor reaches the deterministic exact nearest label from any start in ≤ceil(log₂ n) improving steps. The total-edge order is sharp in the worst case, already for equally spaced Euclidean sites on a line.

This extends the actual planar metric rank-halving idea to arbitrary affine scores, including power-diagram weights, whose ambient data coordinates can be of any dimension. For Euclidean nearest search with query restricted to an affine plane or line L⊂R^d, subtract the query-only common ||q||² term: all squared-distance rankings are affine functions of the k query coordinates. The same proof applies to any affine score (e.g. sign-reversed inner product with affine queries). This is a graph navigation theorem, not a new low-dimensional Voronoi point-location complexity theorem.

We also give two consequences: symmetrizing this graph enables exact top-k enumeration by best-first search from the nearest label; approximate query-flat perturbations produce a robust rank-window bound.

## 1. Prior geometric ingredients (explicitly not claimed new)

We use the classical (k,O(k))-shallow cutting of n lines in R² or planes in R³, with O(n/k) cells, covering every point with at most k planes strictly below it, each cell intersected internally by only O(k) planes. In vertical cell form the cells are downward prisms (below a piecewise-linear upper surface) with constant-complexity base. A conflict list contains every plane passing through the interior of that downward cell. Such a list includes every plane whose height at an interior base query is strictly below an interior point of that cell, by downward vertical closure.

In dimension two/three the existence is due to Matoušek's shallow cuttings. A deterministic geometric-scale hierarchy and its conflict lists in O(n log n) total time follows from Chan and Tsakalidis, *Optimal Deterministic Algorithms for 2-d and 3-d Shallow Cuttings*, SoCG 2015 (Fact 5, vertex-to-vertical conversion, Corollaries 8/10): https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SOCG.2015.719 and author PDF https://tmc.web.engr.illinois.edu/shacut_socg.pdf. Use any constant geometric ratio B>1 provided there. Equivalently independent levels suffice for existence. One may restrict to a bounding box containing the finite witness queries below; all shallow-cutting properties needed are on that domain.

At each conflict list, viewed as a finite labelled set of affine coefficient vectors in R^{k+1}, the strong epsilon-net theorem for halfspaces of bounded VC dimension gives a net of constant size at any fixed positive constant epsilon. Haussler–Welzl, *ε-Nets and Simplex Range Queries* (1987), https://doi.org/10.1007/BF02187876. Chan–Tsakalidis explicitly give deterministic O(m log r) construction of 1/r-nets for m points in R³ (application 7 of their paper); for constant r this is O(m). R² embeds in R³. A deterministic polynomial alternative is to enumerate fixed-size subsets and all halfspace traces on the finite set. We do not claim either primitive as new, nor that this graph is the fastest way to solve the exact low-dimensional nearest-query problem.

## 2. Graph construction for strict rankings

First suppose affine scores are strict at queries under consideration and the lifted planes are in general position required for construction of the hierarchy. For label i, write its score as h_i(x)=a_i·x+b_i; use plane (or line) z=h_i(x) in R^{k+1}.

Take all geometric shallow levels t=1,B,B²,... up to n, rounded as necessary to integer with adjacent size ratio bounded by an absolute constant B'=O(B). Append a trivial conflict list of all n labels at the largest level. For each cell in a t-shallow cutting, its conflict list C has |C|≤K t for an absolute K. On its coefficient vectors (a_i,b_i), choose a strong epsilon-net N(C) for arbitrary affine halfspace ranges in R^{k+1}, with epsilon a sufficiently small fixed constant (e.g. 1/(4 K B') after absorbing rounding). Add edges from EVERY label in C to EVERY label in N(C) except itself. Repeated edges can be deduplicated. Since the geometric hierarchy has O(log n) scales, each with O(n/t) cells and conflict O(t), and the net size constant, total edge count is O(n log(2+n)).

For any strict query x and source i of rank R≥2, choose the first hierarchy level t≥R so t≤B'R (or trivial largest list if needed). Take a height z strictly between h_i(x) and score of rank R+1 (or above all if R=n). Choose it with the exact level R, and in the cutting we need it in a cell interior. If x lies on any cutting cell vertical boundary, move x infinitesimally within its open strict ordering region to avoid all finitely many boundaries at this level; choose z in the same interval avoiding the top surfaces. This preserves ALL ranks, which is all the graph property tests. The point (x,z) now lies in an interior of a downward cell covering level R≤t. Its conflict list contains ALL first R planes, including source i: each lies strictly below z at this base point and hence passes through the downward cell interior. This is the reason for using downward cells rather than arbitrary bounded simplices. If using trivial largest list this holds directly.

The first floor(R/2) labels form a strict halfspace trace on the coefficient vectors, using any threshold between ranks floor(R/2) and floor(R/2)+1. Their entire set is in C, and their fraction in C is at least floor(R/2)/(K B'R)≥1/(3 K B') for R≥2. Thus the strong net contains one label from this true top set. Source itself is not in that set, so the edge was added. Ranks are preserved under any movement inside the strict order region; therefore it is a valid edge also at the original x.

This proves all-query (not high probability or average) rank contraction. The geometric hierarchy construction plus deterministic constant-size halfspace nets, as cited, gives O(n log n) real-arithmetic/comparison construction after the affine coefficient input is present, under its usual general-position and bounding-domain conventions. For arbitrary degeneracy the representative perturbation below gives deterministic polynomial construction/existence with the same edge/hop bound; we do not automatically transfer the O(n log n) preprocessing bound to every exact degeneracy-handling implementation.

## 3. Deterministic total ties and arbitrary degeneracies

We want lexicographic rank by (real affine score, fixed label). No uniform positive perturbation can generally preserve signs for all real x arbitrarily close to a score-equality locus; relying on such a perturbation would be wrong. Instead use finiteness of order patterns.

Take the finite arrangement of all nonidentical affine equality hyperplanes h_i=h_j in query space, including faces of every relative dimension. Identically equal functions are always ties. Choose one finite representative point in each nonempty relatively open face (for k fixed this is a polynomial-size arrangement in n, since O(n²) hyperplanes). Scores' weak order, and hence lex total order, is constant on each face. Choose a sufficiently small strictly ID-increasing intercept perturbation of the planes, so that at EVERY one of these finitely many representatives:
- all old strict inequalities are preserved;
- all tied scores become strict in label order.

This is possible by the minimum positive margin over the finite representative comparisons. Then an arbitrarily smaller generic perturbation of all affine coefficients makes planes general position while preserving every representative strict order. Representatives lie in some finite bounding box, so the geometric primitives can be applied there. Construct graph for perturbed affine scores on that domain. At each original representative, its original lex ranks are exactly the perturbed strict ranks; the proved edge depends only on labels' rank ordering. Every original real query belongs to one of the original faces and has the same order as its representative, so that edge is valid for the original query, even outside the bounding box. Thus the entire original graph achieves lex rank halving for all real queries and every source, including coincident affine functions, arbitrary tie multiplicities, and degenerate arrangements. Input Euclidean lift does not need to remain physical after infinitesimal perturbation: the output graph connects original labels, and property is proved for their original lex rankings.

Implementation can use exact real-algebraic representative construction and finite perturbations (polynomial for fixed k), or suitable symbolic perturbation. We claim deterministic polynomial existence/construction for arbitrary degeneracy rather than the sharp generic hierarchy running time without a separate symbolic complexity proof.

**Scope of ties:** If labels with equal real distance are traversed, a step may decrease label rank while holding score constant. Thus the theorem targets a deterministic exact nearest ID; it does not assert every step strictly decreases distance when scores tie. For strict-score queries there is no distinction.

## 4. Sharp worst-case total edges

Let n equally spaced integer sites on a query line, score squared Euclidean distance, label order increasing coordinate. For every source i≤floor(n/2) and each integer t=4^j≥4 with i+2t≤n, use query x=i+t. Exactly 2t−1 sites strictly closer than source i (the integer sites j strictly between i and i+2t), and the sole other tie i+2t is after i in label order. Thus source has total rank R=2t. The labels of ranks at most t are within distance t/2 of query, contained in integer interval [i+t/2,i+3t/2]. For distinct selected t values these intervals are disjoint (next lower bound i+2t exceeds previous i+1.5t). A rank-halving graph therefore requires a distinct outgoing neighbor for each such scale. Each of a linear number of sources has Ω(log n) scales. This proves Ω(n log n) directed edges. Restrict any higher affine query space to this line to obtain the same worst-case lower.

The upper and lower concern total edges, not every vertex degree. Some vertices may still have large out-degree. Rank hops count improving graph steps, not all distance evaluations, index build work, or wall-clock query latency.

## 5. Consequence: exact top-k enumeration using the symmetrized graph

Symmetrize edges (at most twice as many directed arcs). Every label of lex rank R has a strictly rank-decreasing path to rank1 through labels of rank≤R. This implies the graph induced by top k labels is connected, with a stronger monotone predecessor property: every label of rank R>1 has a neighbor of smaller rank.

Find exact nearest by the greedy contraction, then start ordinary best-first expansion from that nearest in the symmetrized graph, keyed by exact lex score, marking labels discovered and popped. Whenever a label is popped, discover all its unvisited neighbors. The first k popped labels are the true exact top k IN ORDER. Indeed by induction suppose ranks1..r popped. Label r+1 has a smaller-rank neighbor, which is already popped; hence r+1 was discovered and is either already popped (impossible) or in the frontier. Every other unpopped label has rank≥r+1, so best-first next pops exactly r+1. No connectivity hypothesis beyond the rank-halving property is needed, and no unseen vertex with smaller key can invalidate the guarantee.

This algorithm does not bound the total number of neighbor score evaluations by O(k+log n): high degrees may cause many discoveries. It is an exact graph property and potential index-design criterion, not a latency result. Also, if a fixed query plane is known perfectly, ordinary affine lower-envelope/halfspace data structures may already be preferable for direct exact nearest search; the graph requirement is the extra objective here.

## 6. Robust near-flat query rank window

For original Euclidean high-dimensional data, write query q=q_L+u with q_L on the fixed affine L. After removing the common query-only term, let s_i be its projected affine scores at q_L and t_i actual scores at q. Suppose uniform |t_i−s_i|≤η (e.g. 2||u|| times maximum norm of the sites' perpendicular projections, after a common translation). Define

    Δ = max_i #{j: |s_j−s_i|≤2η}.

This includes ties and each i itself. A pair with projected score difference strictly exceeding 2η cannot swap in actual ordering. Consequently the actual lex rank R_q(i) and projected lex rank R_L(i) differ by at most Δ (one can slightly improve by excluding i, unneeded).

If projected rank of i is at least two, the constructed graph has neighbor j satisfying R_L(j)≤floor(R_L(i)/2). Thus its actual lex rank is at most

    R_q(j) ≤ R_L(i)/2+Δ ≤ R_q(i)/2+(3/2)Δ.

A true-query greedy step evaluating exact actual scores and choosing its best out-neighbor can do no worse. If R_q(i)>3Δ, the projected rank cannot be one and this bound gives strict actual lex improvement. Iterating until rank≤3Δ, excess rank over 3Δ at least halves each step (integer ranks handle the last step), hence O(log n) such improvements suffice. A local optimum under actual score therefore has rank≤3Δ. When projected rank is already one, actual rank≤1+Δ≤3Δ, consistent. This is a distribution-free rank-window estimate, not a universal Recall@k or (1+ε)-distance guarantee for arbitrary noisy queries: Δ can be as large as n on a dense tie plateau. Tighter per-query/offset bounds can replace max Δ.

The result thus supplies a rigorous route to sparse navigation for intrinsically low-dimensional queries, with exact behavior on the flat and controlled rank degradation depending on the actual projected score density off the flat. It does not equate empirical workload dimension to a proved global query-flat condition.

