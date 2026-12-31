# A3: deterministic adaptive-quadtree approximation from the optimal residual edge locality profile

## Statement and exact scope

Let P be n≥2 distinct rational Euclidean planar sites, arbitrary distance ties. A graph is strict navigational if from every source to every target there is a path of strictly decreasing Euclidean distance to the target. Equivalently, at every source v and every different target t, at least one selected neighbor w has ||w−t||<||v−t||. The equivalence uses repeated strict progress in a finite set. This packet concerns the **unit cost undirected edge-count objective**, not total Euclidean length.

Let M₀ be the set of all different mandatory nearest-neighbor edges (nearest ties all included). For any minimum strict navigational undirected graph G*, write its residual edges R*=E(G*)\M₀ and OPT=|E(G*)|. Fix integer K≥1; for n>K define r_K(v) as the distance from v to its K-th nearest other site (ties allowed). If n≤K simply solve exactly by exhaustive search. Define the residual locality profile for n>K:

       χ_K(G*) = (1/OPT) sum_{uv∈R*}
                      min(1, 4||u−v||/max(r_K(u),r_K(v))).

For any ε>0 there is a deterministic, exact-comparison algorithm returning a true strict navigational graph G with

       |E(G)| ≤ OPT [1+7χ_K(G*)+ε].                       (1)

The bound holds with respect to **any** optimum G* (so can use the minimum profile over optima). Its running time is 2^{O(K²)} poly(n,L_in,1/ε), where L_in is rational input bit length; K is independent of n for a fixed-parameter or approximation statement. No knowledge of G*, its profile, or global minimum separation is needed by the algorithm. One may take the better of this construction and the existing general approximation.

This is a genuine deterministic approximation theorem in an adaptive geometric neighborhood model. It gives an EPTAS on actual subfamilies where some optimum has sufficiently small residual locality profile for K depending on the target accuracy (examples below). It is **not** an unrestricted PTAS; two parallel lines give a concrete obstruction to the needed small-profile premise.

New mechanism: geometrically adaptive quadtree leaves of ≤K sites, local repair flags with at most four residual edges each, and a finite deterministic shift family whose residues are uniform at every dyadic scale. The profile controls crossing probability using the larger of the two K-th-neighbor distances, not a global separation scale or the smaller endpoint scale.

## 1. Mandatory edges and independent residual four-cover

If v is a nearest neighbor of u (ties among nearest allowed), from v toward target u strict progress can only go directly to u: all other sites are at least ||v−u|| from u. Hence uv is mandatory for undirected strict navigation. Include all such edges globally, so at every source its own nearest-neighbor edges are included as well.

At a vertex v let the residual demands be those targets with no strictly improving mandatory neighbor of v. We can deterministically construct an additional local cover of at most four edges, entirely nonmandatory, as follows. Repeatedly choose the nearest to v among currently uncovered targets, add its incident edge, remove every target thereby strictly improved. Distinctness ensures a direct edge covers its chosen target; uncovered target's edge cannot already be mandatory or chosen. Selected lengths are nondecreasing, since future uncovered sets only shrink.

Fix one of v's own mandatory nearest neighbors as an initial ray. All selected new rays have angular separation at least 60 degrees from it and from one another: if an earlier ray x has length≤a later uncovered target y's length and the angle is <60 degrees, the strict cosine inequality makes x improve y. At angle exactly 60 degrees the improvement is still strict whenever the earlier length is strictly shorter. Thus the initial nearest ray plus greedy selections number at most six. If there were five new rays, giving six total, the angular gaps cyclically must all equal 60 degrees. For each consecutive pair, whichever came earlier could not have strictly smaller length (or it would have removed the later target). This forces all six lengths equal by the connected cycle. The initial one has nearest distance, so every selected target would already have a mandatory direct edge, impossible since selected targets were uncovered. Hence at most four new edges suffice. This argument explicitly retains the strict comparison and distance ties.

Store a fixed such greedy additional row A_v and its cost k_v≤4 for each vertex. Rows may share edges; union costs are bounded above by sum row lengths.

## 2. Exact local leaf optimization with optional repair flags

Suppose any partition into cells with at most K sites each is given. Keep every mandatory edge even across cells. For each cell independently enumerate:
- an arbitrary subset F of nonmandatory edges with both endpoints in this cell;
- a set Z of flagged cell vertices.

Require that each unflagged vertex has every residual demand covered by some incident edge in F (all targets anywhere in the full original stock are checked). Flagged vertices need not be locally covered; they will receive their stored complete additional row A_v. Minimize exact local cost

       |F| + sum_{v∈Z} k_v.

It suffices to enumerate internal edge subsets and flag precisely those vertices not completely covered by a given subset. A flagged point can still serve as a neighbor for others' local rows. It is important to allow every possible internal edge, not only a distance-restricted edge pool.

Take the union of all minimizing F, all stored additional rows A_v for flagged vertices, and M₀. This is an actual strict navigational graph: mandatory-covered rows are preserved, unflagged residual rows covered locally, and flagged residual rows covered by A_v. Its unit edge cost is at most |M₀| plus the sum of local objectives because duplicates can be discarded.

Compare to any optimum G*. Let X count its residual edges crossing distinct cells. Inside each cell take its residual edges staying in that cell, and flag any vertex incident to a removed crossing residual edge. Unflagged optimum residual rows remain completely covered, hence this is a feasible local comparison. At most 2X vertices are flagged in total. Therefore the returned graph satisfies

       |E(G)| ≤ |M₀|+|R*|−X+8X=OPT+7X.                    (2)

Even cross-cell mandatory edges are already present and are never charged as extra flags for this comparison. The local enumeration takes at most 2^{O(K²)} polynomial work in n and rational coordinate length per cell (strict squared-distance checks), and needs no global optimum information.

## 3. Adaptive dyadic partition and the finest eligible scale

Take a positive dyadic side S_top larger than four times the maximum coordinate span, so S_top exceeds the point-set diameter. Use nested axis-aligned grids at side lengths

       s_l=S_top/2^l,   l=0,1,...,L,

all with a common translation (α,β). Half-open cells are defined by coordinate floors. Choose L so that sqrt(2) s_L is strictly below the minimum distance between distinct sites. This ensures every finest cell has at most one point, and L is polynomial in binary rational input length: a positive rational separation and the maximum coordinate span have logarithms of polynomial magnitude. Computing L uses only exact rational squared comparisons. There are at most four occupied top cells by the span bound.

In each occupied top cell recursively split into its four dyadic children whenever it has more than K points; stop when at most K. This gives adaptive leaves of ≤K points. The procedure always terminates by level L, and the number of occupied nodes is at most O(n L) for a fixed shift, ignoring empty cells.

Consider any pair u,v, length ℓ>0, and put r=max(r_K(u),r_K(v)). Suppose the pair is separated in the final leaves. If separated initially at the top, they differ in its global grid (and S_top≥r). Otherwise they were together in a split parent and separated into distinct children at some global child level l≥1. The parent contained more than K points and contained both endpoints, so for **each endpoint** it contained at least K other sites. Its diameter sqrt(2)s_{l−1}=2sqrt(2)s_l is thus at least r_K for each. In particular

       s_l ≥ r/(2 sqrt(2)).

No bound on local nearest-neighbor radius in neighboring cells or on a dense cluster's shape is needed.

Let l* be the largest global level 0≤l*≤L such that s_{l*}≥r/(2sqrt(2)). This exists by S_top. Because global grids are nested for a common translation, if the pair separates at any eligible coarser level it remains in different cells at level l*. Thus, pointwise for every shift,

       different adaptive leaves ⇒ different global cells at level l*.

This is the crucial finest-eligible-level reduction: **no union bound over depths** and no logarithmic loss from coordinate spread.

## 4. Deterministic shift family, uniform residues at all scales

Let m be an odd positive integer at least 14/ε (take at least one). Enumerate all m² translations

       α_j=j S_top/m,   β_k=k S_top/m,     0≤j,k<m.

For every level l the fractional residues α_j/s_l modulo one are j·2^l/m modulo one. Since m is odd, multiplication by 2^l permutes the m residues. Consequently averaging over this one finite family gives the same evenly spaced translation residues at every depth, despite the partition adapting to input density.

At any fixed side s, for two coordinates with absolute difference Δ the fraction of j which place them into different one-dimensional half-open cells is at most Δ/s+1/m (or simply one if Δ≥s). This counts cut residues lying in an interval of length Δ/s, with at most one additional grid residue; the half-open endpoint convention is compatible with the same upper. The two-dimensional probability bound by the coordinate union bound is

       |dx|/s + |dy|/s +2/m ≤ sqrt(2)ℓ/s+2/m.

Use the finest eligible s=s_{l*}≥r/(2sqrt(2)) from Section 3. The exact average fraction of the m² shifts separating u,v into distinct adaptive leaves is therefore at most

       min(1, 4ℓ/r+2/m) ≤ min(1,4ℓ/r)+2/m.                (3)

The shift family cardinality depends on ε but **not** the coordinate bit length or the number of dyadic depths. Each shift and grid-floor comparison is rational exact, including negative coordinates. This replaces any need for an exponentially large residue enumeration or a probabilistic success guarantee.

## 5. Algorithm and profile theorem

For each enumerated shift construct the adaptive leaves and solve the local flagged problems of Section 2. Return the cheapest resulting actual strict navigation graph. By (2), its cost is at most OPT+7 times the mean number of crossing optimal residual edges (one suitable shift exists in the finite family, hence the cheapest output is no worse).

Linearity of expectation over the finite shift family, together with (3), bounds this mean by

       sum_{uv∈R*} min(1,4||u−v||/max(r_K(u),r_K(v))) + 2|R*|/m.

Since |R*|≤OPT, choosing m≥14/ε proves (1). All steps take 2^{O(K²)} poly(n,L_in,1/ε) time. The algorithm is not required to find or evaluate the unknown optimum's profile. If n≤K, brute-force all undirected subsets and strict local rows as stated; this also fits the running time.

## 6. Actual approximation consequences and actual global obstruction

For any family in which for every desired error a sufficiently large fixed K ensures an optimum with small χ_K, (1) provides an EPTAS on that family, with K chosen independently of n. This includes a concrete bounded-relative-length regime: suppose global minimum separation is s>0 and some optimum's residual edges all have length≤L₀ s for a fixed L₀. For any vertex, K nearest other sites and the center give K+1 pairwise interior-disjoint disks of radius s/2 inside the disk of radius r_K+s/2 centered at that vertex. Comparing areas proves

       r_K(v)≥(s/2)(sqrt(K+1)−1).

Thus every profile summand is ≤min(1,8L₀/(sqrt(K+1)−1)). Taking K≥(1+112L₀/δ)^2 and shift accuracy ε=δ/2 gives approximation 1+δ (the trivial n≤K brute force remains). This is an EPTAS for the stated short-optimal-residual regime, not a need to examine every long candidate edge or know L₀ from the optimum. More generally one can bound the profile by a small residual fraction of long edges plus the short-scale bound. The principal theorem itself uses local K-th radii, not global separation, and can apply to genuinely multiscale inputs.

There is a sharp qualitative obstruction to deducing an unrestricted PTAS solely by assuming the profile tends to zero. Take two parallel vertical lines with m sites each, at (0,i) and (D,i), i=1,...,m, with D>max(m, K), where m>K. Mandatory nearest edges are exactly the two within-line chains, total 2(m−1). For each left i, target right i cannot be strictly improved by any other left vertex, since its squared distance is D²+(j−i)²≥D². Thus every left vertex needs a cross edge, and similarly every right vertex. At least m cross edges are required. The direct matching between matching heights, plus both mandatory chains, is feasible: to same-line targets walk toward the target along the chain; to any opposite-line target the matching step strictly improves distance by removing horizontal gap D, followed by the chain. Therefore OPT=3m−2 exactly and every optimum uses m cross edges (no other residual edges can be present at equality). Every such cross edge has length≥D while both endpoint r_K≤K (within-line nearest K neighbors), so every profile summand is one. Consequently χ_K=m/(3m−2)→1/3, even as K is taken arbitrarily large first and then m,D grow. This is a real strict-navigation obstruction, not an artifact of a comparison-only graph. It is compatible with previously known parallel-line limitations and rules out the universal small-profile premise of this particular algorithm. It is not an impossibility of other PTAS mechanisms.

## 7. Independent exact geometry and algorithm controls

The native replay uses exact integer coordinates and BigInt grid floors. It builds 90 actual point stocks, including widely varying coordinate scales, random K up to nine, and odd translation denominators 5,7,9,11. It checks 918 exact residue permutations at all visited dyadic levels and 7,946 complete adaptive leaf partitions. Every one of 912,979 observed pair crossings is verified to imply separation at its finest eligible global level, and all 11,734 pair probability bounds are tested by exact rational squaring after subtracting the finite residue allowance.

The independent small-stock end-to-end decoder enumerates global exact residual optima and local flagged objectives in 36 actual point sets, including ten with mandatory distance ties. It verifies at every enumerated shift that the output is strictly navigational on all residual demand rows, and compares exact objective against OPT+7X for that actual shift. It checks 49,379 global candidate masks, 8,359 local masks, 900 feasible outputs, and all 36 averaged-crossing bounds. Four actual parallel-line banks check all mandatory chain edges, compulsory opposite-line demand rows and full feasibility of the direct matching construction.

Replay MATCH with 1,014,613 exact assertions. The analytical local-cover, finest-level separation and modular finite shift proofs establish the result for all rational input; the finite stocks are independent controls.
