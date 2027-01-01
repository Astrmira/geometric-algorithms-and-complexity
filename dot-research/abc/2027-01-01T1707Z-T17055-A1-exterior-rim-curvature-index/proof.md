# A1 — curvature criterion for exact exterior-query rim navigation, and an order-only logarithmic nearest/top-k index

This is a geometric ANN/NNS bridge from the independently established A3 normal-chord characterization of universally navigating rims for finite **site targets**. Here queries are arbitrary external points, not necessarily stock members. The theorem gives a sharp continuous geometric condition and a genuine distance-evaluation algorithm on its finite-stock class. It is not a claim about high-dimensional HNSW, arbitrary data, latency, or production benchmark performance.

## 1. Exact external-query criterion

Let Γ bound a compact strictly convex planar body K with nonempty interior, and be a regular C² simple closed curve. For q∈Γ, let n(q) be its inward unit normal, κ(q)≥0 its curvature, and a(q)=q+L(q)n(q) the second inward normal intersection with Γ. Let S be any finite set of distinct stock points on Γ. The rim graph joins consecutive stock points in cyclic hull order (for |S|=2 the single edge). A genuine query z∈R²\K is strictly **outside the closed convex body**, and may be at arbitrary distance from Γ.

Call a graph an exact external navigator if, from every stock source s that is not a global nearest label to z, at least one incident neighboring stock label has strictly smaller distance to z. Any greedy procedure that always chooses some improving neighbor then terminates at a true nearest label, since the finite distance sequence strictly decreases along its moves. Ties among genuine nearest labels are allowed.

**Theorem.** The following are equivalent:

(a) For every finite S⊂Γ and every exterior query z∉K, the rim graph is an exact external navigator.

(b) κ(q)L(q)≥1 for every q∈Γ.

Unlike the previous universal *site-target* rim characterization, (b) needs no extra hypothesis ruling out a constant arc of the inward normal map. Strict exterior queries separate all such formerly marginal stationary points. The theorem also characterizes whether the rim has any uniform finite approximation guarantee for all exterior queries and all finite stocks: if (b) fails, its false-sink nearest-distance ratio can be arbitrarily large.

### Proof of sufficiency

For a fixed exterior query z, the squared distance function along arclength is

    F(s)=|γ(s)−z|².
    F'=2(γ(s)−z)·t(s).
    F''=2+2κ(s)(γ(s)−z)·n(s).

At any stationary point q, z−q lies on the normal line. If it points outward, q is the unique nearest point of the full convex body K to z. Indeed every p∈K has (z−q)·(p−q)≤0, so

    |z−p|² = |z−q|²+|p−q|²−2(z−q)·(p−q) ≥ |z−q|²+|p−q|².

There is exactly one such projection by convexity, and it is on the boundary because z is exterior. The derivative condition there is standard tangency (or follows from minimizing over the smooth boundary). Its stationary second derivative is 2(1+κ|z−q|)>0.

If instead z−q points inward, exteriority means it has passed the second normal intersection, so |z−q|>L(q). Condition (b) gives κ(q)|z−q|>1, and the second derivative is strictly negative. Thus every stationary point except the unique convex projection is a strict local maximum. There can be only one such maximum: two distinct strict maxima would have between them, on the arc not containing the projection, a distance-function minimum in the interior, because both maxima have lower neighboring values on that arc. It would be a second stationary local minimum, impossible. Compactness guarantees a maximum exists. Consequently F has precisely one stationary minimum and one stationary maximum; it strictly increases along one arc from the projection to the maximum, and strictly decreases along the other. Derivative signs are fixed on the open complementary arcs and follow from the strict extrema. There are no constant intervals or extra degenerate stationary points.

In particular every level set of distance has at most two points of Γ, the sublevel and superlevel arcs are connected, and the continuous order is strictly unimodal with a single valley and a single peak on the circle. Sampling finitely many distinct sites preserves the property that every rim local minimum is a global sample minimum. More explicitly, each monotone arc from the continuous projection has strictly increasing distance; the only possible closest sample labels are the first labels encountered in either cyclic direction from that projection, which bound its stock gap (or the projection itself if sampled). Every other stock label has a closer adjacent rim neighbor within its monotone arc, except when the selected stock contains no intermediate label before the projection gap, in which case the two bounding labels are themselves adjacent and their smaller-distance one is global nearest. This remains valid if one of the two monotone arcs contains no sampled labels. Thus a nonnearest label always has a strictly closer rim neighbor, proving (a).

### Proof of necessity, including unbounded approximation failure

If κ(q)L(q)<1 somewhere, choose ε>0 sufficiently small so κ(q)(L(q)+ε)<1 and consider the exterior query

    z=a(q)+ε n(q)=q+(L(q)+ε)n(q).

It is strictly outside K because the inward ray from q leaves the closed convex body at a(q), and the normal chord segment meets the body only through its finite interval. At q this is still a stationary point of the squared-distance function, but its second derivative 2(1−κ(q)(L+ε)) is positive. Thus q is a strict local minimum distinct from a(q), which has actual distance only ε to z.

Choose a finite four-site stock {q_−,q,q_+,a(q)} on Γ, where q_± are sufficiently nearby points of the curve on the two sides of q. They can be chosen so both have distances to z strictly greater than q's distance, while the last site lies outside that short arc. The rim neighbors of q are q_±, so q has no improving rim step; it is not a true nearest label because a(q) is much closer. In fact its distance divided by the true stock nearest distance is at least (L+ε)/ε, which becomes arbitrarily large as ε→0. The stock is always a genuinely strictly convex four-site set. Hence no universal finite approximation factor survives the failure of (b).

If queries on Γ itself are additionally allowed, the no-constant-normal-map-arc condition from the earlier universal-rim theorem becomes necessary again: three sites of a flat circle arc centered at an actual boundary query plus that center yield a false rim sink tied at the circle radius. Under both conditions the previous boundary analysis and the present exterior result cover all queries outside the *open* interior. This is a distinct quantifier from strictly exterior in (a).

## 2. Exact edge-count optimality of the rim for true exterior nearest-neighbor navigation

For ANY finite strictly convex stock S on a smooth convex body K with every stock point on its boundary (even without (b)), every rim edge is necessary in every graph satisfying exact exterior navigation for all outside queries. For consecutive sites p_i,p_j, let n be the outward supporting unit normal of their convex-hull side. All other sites have strictly smaller n-dot than p_i and p_j. Choose query z=p_i+R n with R>0 sufficiently large.

Because n is orthogonal to p_i p_j, |z−p_j|²−|z−p_i|²=|p_i−p_j|²>0. All other sites are strictly farther than p_j for sufficiently large R, by their strict supporting-height gap multiplied by R in the squared-distance difference. The query is outside K for sufficiently large R (K compact). Thus p_i is the unique nearest label and p_j the unique second-nearest; p_j has no strictly improving label except p_i. Its exterior navigation row forces the edge. Interchanging i,j also forces the reverse arc in a directed version. This reasoning applies to each side independently; no common query requirement is made.

Under condition (b), the rim graph alone succeeds by Section 1. For n≥3 it is therefore the unique minimum-edge exterior exact navigator in the undirected model (exactly n edges, every rim edge mandatory); n=2 gives one mandatory edge, n=1 none. This is a true external navigation graph, not station-to-station graph navigability or a recall bound.

## 3. Exact order-only nearest and top-k in O(log n+k) distance evaluations

Although strict greedy rim walking may take a linear number of steps, the same geometric class permits faster exact search by random access to the cyclic order of the finite stock. No continuous projection equation has to be solved. Store the n stock labels in cyclic hull order, using O(n) order metadata if the underlying vector store is separate (or O(1) extra metadata for an array already in order). Each query oracle evaluation gives its exact squared Euclidean distance to one label. Fix any deterministic total label-ID order for ties. We seek the first k labels of the exact sorted pair (distance,ID).

For n=1 or 2 handle directly. For n≥3, begin at any seed index i and evaluate it and its two adjacent indices.
- If neither adjacent sample has strictly smaller distance, the seed is one of the true global nearest labels by Section 1.
- Otherwise choose either cyclic direction with a smaller neighbor. In that direction let j=1,...,n−1 count offsets from i, and define predicate P(j) that the distance at offset j is strictly less than the seed distance. The strict continuous lower sublevel arc is connected and excludes the seed. Since offset 1 belongs to it, P is a true prefix from 1 through some m, interpreted as m=n−1 if all other labels are closer. Binary search using false sentinel offset n=seed finds this last true offset in O(log n) exact distance evaluations.
- On offsets 1,...,m the distances first decrease toward the unique continuous valley and then increase (some monotone arm may have no sample). If two labels tie for the sample minimum they are adjacent across the valley. Standard adjacent-comparison binary search finds a minimum: test d(mid)≤d(mid+1) to keep the left half including mid, otherwise keep the right half after mid. It uses O(log n) more evaluations and remains valid at a two-adjacent-label minimum tie.

There are at most two stock labels with an equal given distance since the continuous level has at most two points. If two nearest labels exist they bound the unique continuous valley and hence are adjacent in cyclic stock order. Check the immediate neighbors of a found nearest to choose the correct smaller label ID among equal minima. This adds at most two distance evaluations.

Remove the chosen first label. The remaining finite labels form a linear cyclic interval after that label which is strictly quasiconcave in distance (a single peak): the continuous valley is either at the removed label or in one of its adjacent empty stock gaps, since the sample nearest labels bound that valley. Thus the remaining interval has no sampled interior local minimum and every intermediate label is strictly farther than the smaller endpoint. The next smallest pair (distance,ID) is one of its two endpoints (if equal compare IDs). Remove that one, shrink the remaining interval, and repeat until k labels have been emitted. Each step evaluates at most one new frontier label after the first endpoint pair, so costs O(k) further exact distance reads. Every interval remains a subinterval of the original unvisited linear arc and maintains strict quasiconcavity. Correct tie order follows because no interior label can share the smallest endpoint distance.

Therefore the entire exact ordered top-k query uses O(log n+k) distance evaluations and comparisons, with O(n) cyclic label storage. This is an exact static index for actual finite data on the specified planar curves, assuming an oracle to evaluate distances. It is distinct from local greedy graph hop count and does not claim bound for arbitrary high-dimensional vectors, approximate-only scoring, or physical disk/time latency. Building the cyclic order is independent geometry (ordinary angular order around an interior reference suffices on a convex stock).

## 4. Ellipse specialization and controls

For Γ an ellipse of semiaxes a≥b>0 the earlier explicit normal product minimum is 2b²/a². Hence exact exterior rim navigation, its unique minimum edge count, and the order-only logarithmic nearest/top-k index for all finite ellipse stocks apply precisely when a/b≤sqrt(2). For every supercritical ellipse and any finite approximation factor, the four-site exterior false sink above is realized by taking q at the upper minor-axis tip and z slightly beyond the opposite bottom (the inward ray condition gives the strict local minimum). Thus the same geometric phase threshold appears for the original A3 plane length property and for this A1 true external-query navigation property, with different proof mechanisms.

The native checker uses rational stereographic circle points, exact rational squared distances with x scaling sqrt(K), including K=2 exactly. It independently checks rim progress for every exterior query on its actual finite banks, randomized seed/k search against full exact sorted distance-ID order, and literal exterior top-two query witnesses for every sampled rim edge. Four supercritical axis ratios each exhibit physical four-point false sinks with nearest-distance ratios above requested large values (up to ten to the sixth). No continuous projection numerical solver or floating score geometry is used.
