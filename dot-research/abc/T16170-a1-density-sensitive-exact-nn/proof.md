# Density-sensitive exact nearest-neighbor search on a navigating planar tree

## Theorem and scope
Use the same topology-preserving index from A1-greedy-tree-centroid-two-ANN: input an arbitrary finite distinct planar stock and a **true strictly site-navigating tree**, build a balanced centroid hierarchy with at most five angular-run intervals per centroid. Preprocessing O(n log²n), O(n) auxiliary words.

There is a deterministic EXACT nearest-neighbor algorithm for arbitrary external query q with

    O((k+1)[1+log(n/min(n,k+1))])

query arithmetic and actual Euclidean distance evaluations, where r*=min actual distance to q and k is the number of actual sites in the OPEN ball B(q,4r*). If r*=0, the initial O(log n) 2-ANN pass already returns the exact site. More precisely use min(n,k+1) in the multiplicative factor as well if desired; both bounds differ only by absolute constants. For k=O(1) this is O(log n), for dense queries worst O(n). No distributional assumption, no floating-point approximation in the bound.

This is a density-sensitive theorem for the existing tree-native branch-local index, not a better general planar NN complexity than the classic O(log n) Voronoi index. Its value is an explicit proof of when the same topology-native approximate index can be upgraded to exact search with limited gate reads and when it might need a larger local traversal. It does not claim arbitrary HNSW or production speed.

## 1. Exact branch search with an initialized incumbent
First run the exact geometric 2-ANN centroid-chain algorithm to obtain an actual candidate distance B0≤2r*. Maintain an exact incumbent B that only decreases; if B0=0 done. At a centroid p in a current connected subtree, evaluate L=||q−p|| and update B=min(B,L). If B=0 done. To improve the exact answer we seek actual sites with ||q−x||<B, a strict test (ties may be ignored because returning any nearest actual site suffices).

By the true articulation ball-to-cone inequality, any such site except p has a normalized direction in the open cap

    θ = arcsin(B/L) ≤ 90 degrees

around the actual query direction q−p. The stored circular run intervals from the previous theorem cover all actual branch directions. They are separated by the true consecutive interbranch angular gaps >60 degrees, even when each interval fills its internal gaps. Thus a connected cap arc of diameter≤180 degrees can hit at most THREE run intervals: four would span at least three strict >60 gaps, impossible. In particular at most three distinct child branches require further search.

If more than one child survives, the cap arc must span at least one >60 degree gap, so 2θ>60, i.e. B/L>1/2 and L<2B. As B≤B0≤2r*, this branching centroid lies in the actual open ball B(q,4r*).

Use ordinary depth-first exploration of the surviving at-most-three children, updating the incumbent on each gate. One may recheck a child's angular exclusion after a later improvement before recursing; this only reduces visits. Every excluded subtree has no actual site closer than its contemporaneous incumbent B, and later incumbents cannot increase, so it has no site better than the final exact result. Every other site is evaluated or exhaustively excluded, proving exact nearest correctness.

The angle test is the same exact two-endpoint/interval comparison as for the previous 2-ANN algorithm: at ray w and e=q−p, cap membership is e·w>0 and (e·w)²>(L²−B²)||w||² when the central query direction is outside the interval. If it lies inside, the interval hits (B>0). Even including boundary conservatively, four runs cannot hit because all gaps are strict. The run intervals may include directions with no actual sites; they cannot create false exclusions.

## 2. Visit bound sensitive only to actual local data count
Consider the rooted tree of visited centroid nodes for the exact pass. Its maximum out-degree is three. Every node of out-degree≥2 is an actual site within 4r*, hence there are at most k branching nodes, because every actual centroid label occurs at most once and the search visits each node once. Let ℓ be the number of leaves in the visited tree; elementary rooted-tree degree counting gives

    ℓ=1+Σ_{v internal}(outdeg(v)−1)≤2k+1,

and ℓ≤n. All visited nodes lie on at least one of the ℓ root-to-leaf paths of the original balanced centroid decomposition.

We bound their union more sharply than ℓ log n. Set size threshold a=n/ℓ≥1. Across the ENTIRE centroid hierarchy, number of nodes whose original subtree size m≥a is at most 2n/a=2ℓ: charge one such node equally among its m contained original sites. For a fixed site, its ancestor subtree sizes shrink by at least a factor of two at successive levels, so the charges 1/m from ancestors with m≥a sum ≤2/a. Summing over n sites gives the bound. Any root-to-visited-leaf path has at most ceil(log₂a)+1 nodes of subtree size m<a, by the same halving property. Therefore the total number of smaller visited nodes is at most ℓ[1+ceil(log₂(n/ℓ))].

The exact pass visits O(ℓ[1+log(n/ℓ)]) gates. Substituting ℓ≤min(n,2k+1) yields the claimed O((k+1)[1+log(n/min(n,k+1))]) bound (natural-log expression is monotone up to n; constant bases equivalent). The initial 2-ANN visit cost O(log n) is absorbed. Each visit evaluates one exact Euclidean distance and a constant number of polar run tests. This proves the full query complexity.

The local data bound can be restated in metric-spacing language: if the actual stock's pairwise separation is at least h>0, packing disjoint radius-h/2 balls around sites within 4r* gives k≤(1+8r*/h)^2. Thus for bounded nearest-distance-to-spacing ratio the exact tree-native query is automatically logarithmic. If many sites lie at comparable query distance, the bound honestly allows much more searching.

## 3. Exact native replay
The checker reuses the credited previous centroid/interval code, with a real exact branch-and-bound DFS. It tests exact integer collinear, nonuniform-spacing and perturbed-path stocks, plus true three-arm navigating trees. Every input site's full strict navigation property is checked. It initializes by the actual previous 2-ANN query, verifies every branching centroid lies strictly in the exact 4r* local ball, every node visits at most three children, number of leaves≤2k+1, the explicit balanced-union visit bound, and the final distance equal to the exact full-stock nearest. Query cases include exact matches and far-away/densely clustered query situations. All comparisons are integer squared distances and exact orientation tests. This is a proof of algorithm correctness and a density-sensitive visit bound, not a latency estimate.
