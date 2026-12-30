# Exact robust navigation across common order types; finite scenario witness

## Statement

Given L finite labeled plane realizations of the same n sites in general position such that the sign of every oriented triple is the same in all realizations (after applying a global reflection to a whole realization if desired), require a **single bought undirected edge set** that is plane and strictly navigating for every ordered demand in every realization. Let k be their common number of strictly interior sites. With fixed rational signed edge prices and specified required/forbidden purchases, the minimum robust graph or infeasibility can be found in

    poly(L,n,input bit length) preprocessing + 2^{O(k²)} n^{O(1)}

rational operations, using the reviewed general interior-parameter FPT algorithm after a simple interval compression. More precisely the geometric/preprocessing cost is polynomial in the scenario input, and after compression the actual optimization has no factor depending on L. The same objective permits a fixed rational weighted sum of per-scenario edge prices by adding their weights for each physical edge; it does not claim to minimize a nonlinear worst-case total price without further work.

More generally, **any family, even infinite, of realizations with the same labeled order type has a subfamily of at most n(n−1) actual realizations whose feasible plane graphs are exactly the family's robust feasible plane graphs.** This is an existence theorem for finite witnesses; it is not an algorithm to find them from arbitrary continuous uncertainty descriptions.

The primary setting here is Euclidean distance. The same geometric proof would also work with metric scenarios satisfying the independent convex-ball angular lemma and hull-attachment condition proved in A3-FPT-convex-ball-metric-transport, when given exact distance comparisons. The replay below uses Euclidean distances only.

## 1. Why geometric feasibility is common

Whether two segments cross properly is determined by the signs of four oriented triples. Thus a graph is plane in one realization iff it is plane in all. The hull labels and their cyclic order are determined by these signs too, so interior labels and k are common.

The CCW ray order around each source is determined **up to cyclic rotation**, not by an absolute Cartesian angle zero. To align it, choose the same labeled anchor ray at the source in every realization. The signs with that anchor divide the other rays into its two open semicircles, and the pairwise orientation signs order each semicircle. Therefore their aligned orders agree. At a hull vertex the inward rank order from successor to predecessor is the same. When computing an interval in a scenario, map its starting ray back to its labeled endpoint and then to the reference realization's rank; the number of forward rank steps stays unchanged. One must not assume unrotated numeric atan2 ranks are identical.

All geometric operations of the reviewed FPT solver (hull chords, convex caps, virtual connecting triangulations, exterior corners, visible spokes, crossing-equivalence order tests) can therefore be performed on the reference geometry. Geometric edge prices can be kept separate and rational; no exact irrational sum comparison assumption is changed.

## 2. Exact consolidation of all scenario rows

In each scenario, replace every strict response set by its smallest closed angular interval. The original monograph's angular lemma applies independently for that scenario because the graph is plane there and all ordered demands are retained. Consequently a graph is robust if and only if it is plane in the reference geometry and hits every scenario interval, written in the common ray orders.

For any source, represent a proper angular interval by its starting labeled ray and the number of successive rank steps to its end (cyclic for interior sources, linear on the hull). Among all intervals across all its targets and all scenarios with the same starting ray, retain only the smallest span. The retained interval is an actual interval and is contained in every longer one with that start. Hitting the retained interval therefore implies hitting all discarded intervals. This replacement is logically exact, including strict-distance ties. There are at most n−1 starting rays per source, hence at most n(n−1) retained intervals in total, independent of scenario count.

Run the reviewed FPT solver with these retained demands: every local actual-angle gap must contain no complete retained interval, and all geometric decomposition operations use the common reference geometry. Its geometric structural lemmas are independent of the number and identities of intervals; the necessary two distinct hull attachments per bought interior component holds for every robust feasible graph by considering a single scenario. This yields the stated complexity. If prices differ by scenario and the objective is their fixed rational weighted sum, set each edge price to that linear weighted sum before solving. Required/forbidden conditions for a single common graph are imposed on that graph as usual.

## 3. Finite witness for possibly infinite scenario families

For every source/start pair for which any interval occurs in the family, its forward span is an actual integer from a finite set. Hence there is a smallest occurring span, attained in at least one realization of that family. Choose one actual realization witnessing it. At most n(n−1) choices suffice (and duplicates can be removed).

Any graph plane and navigating in those chosen realizations is plane in the entire family by the common order type. It hits the corresponding shortest intervals, hence all scenario intervals by inclusion. Applying the angular lemma separately in every realization then proves it navigates the entire family. The opposite implication is immediate. No topological closure, compactness, probabilistic coverage, or assumption of attained minimal geometric margin is required; the minimum is over a finite set of **rank spans**, each chosen from a genuinely present interval. This proves the existence of a finite exact robust certificate. Constructing such witnesses from a given continuous geometric uncertainty set remains a separate task; for explicit finite input the preceding scan constructs them directly.

## 4. Local stability and explicit minimal robust infeasibility

For a **fixed** realization in general position, any feasible graph remains feasible in a sufficiently small coordinate neighborhood: its finitely many strict progress witnesses have positive gaps and all nonzero orientation signs persist. Thus for fixed edge prices a neighborhood containing the center and small enough that a center optimum persists has exactly the same robust optimum as the center, even when unrelated distance comparisons are tied. There is no claim of a uniform numerical perturbation radius.

Across widely different scenarios of the same order type robust feasibility is not guaranteed. Four sites already suffice, and four is minimal absent external prohibitions (for n≤3 the complete graph has no proper crossings and serves all scenarios). Use the two integer convex quadrilaterals in the same CCW label order a,b,c,d:

    P₀: (0,−10), (60,0), (0,12), (−50,2)
    P₁: (0,−50), (12,0), (0,60), (−10,10).

The second is diag(1/5,5) applied to the first, so every orientation sign agrees. All six distances in each scene are distinct. In P₀ the nearest labels are [c,a,a,c] (a,c uniquely nearest to each other), forcing diagonal ac. In P₁ they are [b,d,d,b], forcing diagonal bd by b,d uniquely nearest. These diagonals cross in both scenes, so no robust plane graph exists. Each scenario individually has four feasible plane edge masks; independent exact enumeration verifies there is no common mask. This is a geometric incompatibility, not a cost or bit-precision artifact. The separate four-point replay contains all 64 masks per scene.

## 5. Independent exact multi-scenario controls

The companion replay uses the reviewed FPT solver with common-order interval preprocessing, and independent enumeration of every plane edge subgraph in small stocks. It asserts all three predicates identical at every complete graph leaf: original distance rows hold in **all** scenarios, the compressed shortest-interval rows hold, and the rows hold in the finite witness subset of actual scenarios. It also checks common orientation signs, cyclic-rank alignment, all minimizing actual masks in all original scenarios, and individual-scenario optimal costs.

There are 32 banks of 5–7 sites and 344 actual scenarios, formed from positive-determinant affine transformations or small integer perturbations preserving the complete labeled order type. One bank has 100 affine scenes and another 80 small-perturbation scenes. Of the banks 20 have a robust optimum, 12 are infeasible. In seven of those infeasible banks every scene is individually feasible; three feasible banks exhibit a strict robust price premium over the maximum individual minimum. The 80-small-perturbation bank has 242 actual response-incidence changes, uses only 7 witness scenes, and has robust signed price 26 versus individual maximum 24. Across every bank: 6,509 response-incidence changes from reference; 12,348 full intervals compressed to 675; 344 original scenes compressed to 114 witnesses; 1,308,800 direct complete plane graph leaves with exact three-way feasibility agreement. The 100-affine bank needs 21 witness scenes. All robust costs or infeasibility flags matched exactly, and reconstructed feasible graph masks were tested on **every** original scenario.

These finite controls support the algorithm and its compression, while the witness bound for infinite families is the finite-rank argument in §3. If order types vary, crossing relations and exterior spoke orders may vary too; the reference-geometry DP cannot simply be reused. Also optimizing the worst-case objective over scene-specific edge costs, or computing the witness family for arbitrary geometric uncertainty constraints, is not solved here.