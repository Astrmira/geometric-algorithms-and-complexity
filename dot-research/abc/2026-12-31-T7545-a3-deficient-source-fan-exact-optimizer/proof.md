# A3: exact plane optimum parameterized by the number of unpaid sources

## Theorem

On a finite strictly convex planar stock of n distinct sites, keep all ordered strict-descent demands and Euclidean edge-length purchase costs. Construct the mandatory nearest-neighbor edges F including ties. A source is deficient if at least one target cannot receive a strict improvement through F alone; let p be the number of such sources. Then the exact minimum plane cost C, not an approximation, is constructible using

    2^{O(p)} (n+2)^{2p−2} O(p n² + n²)

real-arithmetic and exact length-comparison operations for p≥2, plus polynomial preprocessing. For p=0 return F; for p=1 use a single interval-cover DP. In particular p=2 gives O(n⁴) total with at most two free arc indices. There is no limit on the number of residual edges. Only the number of distinct sources with an unpaid row is parameterized. Comparing sums of Euclidean lengths is explicitly part of the real-arithmetic model; the theorem does not assert polynomial bit-time for arbitrary rational coordinates.

## Structure

F is plane. In an optimum delete any additional edge not incident to a deficient source: only rows at its endpoints could use it, and F already pays all their rows. Also discard any nonforced edge crossing F. The remaining candidates are central edges between two deficient sources and ordinary spokes from a source to a nondeficient vertex.

Treat the p deficient vertices in cyclic order as sources. Between consecutive sources put an arc symbol representing all ordinary vertices in this open boundary interval (an empty gap may retain its isolated symbol). Any plane solution has a skeleton on these 2p alternating boundary symbols: central edges join the corresponding two sources; if some spoke from source s lands in gap G, join s with the gap symbol. Coalesce repetitions. Two contracted edges disjoint in endpoints cannot cross: alternating skeleton endpoints would imply alternating endpoints for every pair of their physical realizations. Thus the skeleton is a simple outerplane graph, and the source-gap subgraph H is simple bipartite outerplane. If g gaps are active, there are at most p+g nonisolated vertices in H. Consequently, when H has an edge,

    |E(H)| ≤ (3(p+g)−4)/2.

Indeed in any nontrivial connected bipartite simple outerplane component on v sites the outer boundary walk has length at least v, every bounded facial walk has length at least four, and Euler gives |E|≤(3v−4)/2. This also covers a single bridge by its length-two outer walk; sum over components.

For one gap, list its physical ordinary vertices along the gap, and list its incident sources in **reverse** cyclic order along the complementary arc. For noncrossing fans the endpoint indices of each earlier source are ≤ all endpoint indices of the next source. Otherwise the four endpoints strictly alternate. Equality is permitted: many sources can share an ordinary endpoint, or even all meet it. Conversely this weak monotonicity suffices for edges landed in this gap. Therefore d incident sources are separated by only d−1 weakly increasing cut indices, each an actual gap vertex when d>0. Both adjacent fans may use the cut vertex. For a true drawing choose each cut at the maximum of the earlier source's endpoint indices; this never cuts out an actual edge and leaves valid slack if different fans do not meet. The total number of cuts is

    Σ_active G (deg_H(G)−1)=|E(H)|−g ≤ (3p+g−4)/2 ≤2p−2.

If H is empty use no cuts. This count is sharp for the combinatorial parameter: place one ordinary vertex in each of p gaps, take all alternating rim edges and a fan from one source to its p−2 nonadjacent gap symbols. There are 3p−2 source-gap edges without crossings. This example is not a lower bound on algorithm runtime.

## Exact optimization

Enumerate all plane skeletons, for example through triangulations of the convex 2p-symbol polygon and all subsets of their edges, retaining only source-source and source-gap kinds. There are 2^{O(p)} pairs of a triangulation and a subset (Catalan bound times subsets of at most 4p−3 edges); repeated skeletons do not hurt. Reject unavailable or forced central purchases as new purchases, crossings with F, and active gaps without ordinary sites. Enumerate the at most 2p−2 cut indices. The central purchases' cost is counted once. Their rows and the rows already served by F are removed.

For a source, allow only ordinary spokes to gaps incident in the skeleton and their inclusive cut blocks. Filter each spoke against F. Distinct source spokes on the same gap cannot cross by the weak monotone cut rule. Spokes to different gaps and central edges cannot cross unless their compressed, disjoint skeleton edges cross, which is ruled out. Edges sharing a physical source or endpoint do not cross in strictly convex position. It is fine to use fewer spokes than the skeleton permits. F and central edges have already been checked explicitly. This gives independent optimization at each source.

For fixed source s and helper u, targets t served by u satisfy |ut|<|st|, a strict halfplane in t. On a convex polygon the selected vertices lie on a contiguous cyclic interval; it excludes s, so it is an ordinary interval in the linear cyclic order after s. Intersecting it with the residual target list at s preserves interval structure. Use the prefix DP indexed by the number k of consecutive residual targets already covered. Try each allowed spoke that covers the first uncovered target k+1 and extend to the right end of its interval, charging its true length. Every optimal cover can be ordered by choosing a spoke covering the first missing target; charging a spoke twice is unnecessary since its contiguous interval was exhausted the first time. Precompute each spoke's interval endpoints by an O(n) scan if necessary. This uses O(n²) time per source per allocation, including endpoint computations, and recovers a minimum exact cost. Take the minimum over all configurations. A true optimizer has been represented, and all retained solutions are legal, proving equality.

## Exact controls

The first verifier constructs F and all rows from actual integer convex point sets, solves the source-gap/cut/interval problem, and independently chooses improving edges of uncovered individual rows under physical crossing exclusions by exhaustive branching. Its small-source implementation enumerates compatible skeleton subsets directly instead of relying on a triangulation bound. Each selected solution is decoded to actual edges and checked for all rows and crossings. Euclidean additive cost orders use integer lower and upper enclosures computed by BigInt square roots; ambiguous comparisons are accepted only if their complete squarefree-radical coefficients agree. No tiny differences are guessed. On these 214 banks, p=0,1,2,3 occur 49,55,55,55 times, and all objective values match. The controls are not an assertion that these source counts cover most real datasets.

A second, combinatorially independent verifier enumerates all 195 polygon triangulations for n=4,…,8, with every nonempty source mask (40,061 triangulation/source pairs). For each it projects every allowable edge of that triangulation, checks the outerplane skeleton, actual fan orders, shared endpoints and total-cut bound directly. Every noncrossing drawing is a subdrawing of a triangulation; removing edges cannot invalidate a previously admissible weak separation. The separate run includes 118,354 shared-contact separators and 5,643 examples attaining the cut count with p≥2. The six-site one-residual example is included in the physical optimizer regression.
