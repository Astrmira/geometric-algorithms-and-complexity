# Exact geometric index theorem: 2-ANN on navigating trees, one centroid chain

## Scope
An input is a finite distinct Euclidean stock and a given undirected tree that is strictly SITE navigating: for every ordered pair of actual sites s!=t there is a graph neighbor with strictly smaller distance to t. (Such drawings are called Euclidean greedy drawings; not every Euclidean MST or every stock has this property.) Queries are arbitrary external points. The goal is a deterministic returned actual site z with ||q−z||≤2 min_{x in stock}||q−x||.

For a true strictly navigating PLANAR tree, there is a direct topology-native index with O(n) auxiliary geometric words, O(n log²n) preprocessing, and O(log n) query time/exact distance evaluations in the exact real-arithmetic model. It takes a single balanced centroid-decomposition chain, without backtracking or requiring every visited point to be closer to the query.

For arbitrary ambient dimension d and a FIXED affine query line q(t)=q0+tV (V!=0), there is an analogous index for the same kind of true navigating tree with O(n log n) auxiliary scalar words, O(d n log n+n log²n) preprocessing, and O(d log n+log²n) arithmetic per query. It performs O(log n) actual d-dimensional distance evaluations, and one binary-searched upper-envelope support query per level. The tree, data vectors, and fixed query line are input; no production code or HNSW latency claims are made. The second result is particularly useful for seeing how a low-dimensional query workload can avoid expensive high-dimensional angular branch scans.

These are specialized proofs from the new articulation branch capacity, not a first-priority claim for approximate nearest-neighbor search in constant-dimensional spaces (many general ANN indexes already exist) or for classical branch-and-bound/centroid decomposition/upper envelopes. The primary greedy drawing terminology and existence question are treated by Nöllenburg and Prutkin, "Euclidean Greedy Drawings of Trees", arXiv:1306.5224, https://arxiv.org/abs/1306.5224. Their model context is cited, not a claim that their theorem proves this algorithm; no systematic novelty review has been completed.

## 1. Tree inheritance and balanced hierarchy
Any connected subtree S of a strictly site-navigating tree remains strictly navigating on its own labels: the original unique s-to-t tree path is contained in S for s,t∈S. A strictly decreasing path can never repeat a vertex, and in a tree must follow that unique path. Every first step therefore strictly improves within S.

Compute the standard centroid decomposition by selecting a site p in the current subtree S whose removal leaves components each of size at most |S|/2. Such a centroid exists: walk into any larger-than-half component until none (that component's size strictly decreases and the walk cannot return). Record its component subtrees as children, recurse. There is exactly one stored centroid node per actual site, and depth at most floor(log₂n)+1. Each centroid level partitions the surviving site set; the sum of all subtree sizes over all levels is O(n log n).

For any two distinct components of S−p, the true strict paths cross p, hence for x,y from different components,

    ||x−y|| > max(||x−p||,||y−p||).

Their normalized rays about p therefore have inner product <1/2, i.e. angular separation strictly >60 degrees. These are the same articulation inequalities established for arbitrary navigating graphs.

## 2. Single-branch search certificate
At gate p let L=||q−p||. Maintain an incumbent best exact actual distance B, initializing by the first gate and updating B=min(B,L) on every gate visit. If B=0, return that actual exact match. Otherwise B≤L and L>0. To certify a factor-two result it suffices to find a candidate strictly better than B/2 if one exists, or prune it.

For any x distinct from p with ||q−x||<B/2, the actual ray w=(x−p)/||x−p|| lies in the open spherical cap about (q−p)/L with half-angle arcsin(B/(2L))≤30 degrees. This is the exact quadratic ball-to-cone argument of T16110, valid for arbitrary actual radii and external query. Rays from distinct components of S−p are strictly farther than 60 degrees; hence this cap can meet at most ONE component's real direction set. Even if cap boundaries are included, two distinct branches cannot both meet it, since their two rays would have mutual angle ≤60.

If a summary identifies a component whose directions or a sound covering angular interval intersects this cap, follow that child only (even if it later turns out not to contain any good site). All other children have no actual site of query distance <B/2. If no component hits and p has already been evaluated, terminate. This one-branch invariant is price-free, distribution-free, and robust to exact distance ties.

At the eventual returned distance B_final, every pruned subtree contains no site closer than B_at_prune/2≥B_final/2. Visited centroids already contributed to the incumbent. Hence every actual site has distance ≥B_final/2, which proves the 2 approximation. There is no need to know the optimal nearest distance in advance or perform iterative binary search on radii. The returned site is an actual evaluated gate. A later gate can be farther from q than an earlier one; the proof does not rely on external-query greedy navigation (which need not hold even for a true site-navigating tree).

## 3. Planar O(n) angular metadata
For each centroid p of a planar current subtree S, sort all other sites by polar ray about p, identifying their tree components. Equal-direction rays must belong to one component since cross-component separation is strict; collinear/other actual distance ties are allowed. In circular order there are at most FIVE transitions between different component labels: each such angular gap is >π/3 and all sum to 2π. If there is more than one component, store the closed angular interval from first to last actual ray of every monochromatic circular run, its component's child pointer, and the centroid's label. There are at most five runs. If only one component, storing the full circle as a safe covering interval is enough. No point coordinates are duplicated other than these constant-size endpoint rays (or use original labels to calculate the rays).

Each real direction lies in its branch's interval. Distinct runs are separated by actual transition gaps >60 degrees. Filling each run's internal gaps does NOT destroy the one-component condition at caps of angular diameter≤60 degrees: a connected cap arc meeting two separate run intervals would have to traverse one of these gaps of width>60 (unwrap about a point in the cap if needed). Thus at most one child hits even these very coarse stored intervals. Intervals that belong to one component simply use the same child label. Some false-positive internal direction gaps are allowed and cannot cause incorrect pruning, because every true direction is covered.

The cap/interval test is exact with constant dot/determinant comparisons: if the query direction lies in the closed run interval, the cap hits; otherwise the best cosine attained on that arc is at one endpoint. For endpoint ray w and e=q−p, strict cap membership is

    e·w>0 and 4(e·w)² > [4||e||²−B²]||w||².

Orientation and a fixed polar half-plane comparator give exact circular interval containment, even across the angular origin. If B=0 handled already; all other caps have positive half-angle. Closed interval arithmetic can be conservative at exact cap boundary; using strict comparison when endpoint is outside is sound because the target threshold is strict. The verifier uses these exact rational comparisons, not angle approximations.

At each centroid, sorting O(m) direction rays costs O(m log m) for m=|S|; summing over levels costs O(n log² n). Computing centroid and partition components costs O(n log n) with ordinary DFS. The output metadata is at most five intervals and child pointers at each of n nodes, hence O(n) words in the planar real model, not O(n log n) copies of subtree membership. Every query visits one centroid per level and constant ray intervals at each: O(log n) exact arithmetic and O(log n) actual distance computations. It is a genuine single-chain deterministic ANN procedure for arbitrary external planar q.

## 4. High-dimensional fixed affine query line: one labeled support envelope
For arbitrary ambient d let all queries lie on the fixed affine line q(t)=q0+tV. At centroid p of subtree S, for each actual x∈S\{p}, store its normalized direction's score as an affine function of scalar t,

    f_x(t)=a_x t+b_x,
    a_x = (x−p)·V /||x−p||,
    b_x = (x−p)·(q0−p) /||x−p||.

Retain the branch label of x, determined by S−p. This is equivalent to projecting exact normalized rays to the span of q0−p and V, but no orthonormalization is required. Store the UPPER ENVELOPE of these lines: sort by slope, remove lower equal-slope intercepts, and process in increasing slope order with a stack of lines and their strictly increasing breakpoint coordinates. Each line enters and leaves at most once, so after sorting the stack is linear. The envelope stores ≤m−1 actual lines, each carrying its actual branch label. Query its maximum by binary search of breakpoints, exact in the real model. Equal maximal lines may yield either winning label. If the maximum lies inside the strict cap, all maximizers must be from the same component by the strict cross-branch separation. Otherwise no chosen maximizer label is used.

At each visited gate p compute the actual L and update B. The branch-cap test is exactly whether max_x f_x(t) exceeds sqrt(L²−B²/4), because f_x is the unnormalized dot with the actual q−p; comparison can use positivity and squaring. If no strict hit, no branch can contain a site better than B/2. If strict hit, follow the unique actual branch label of a maximizing line. This support oracle can identify the unique branch without a scan of ambient-dimensional direction sets or of potentially many branch children. Repeat invariant of Section 2.

Building coefficients costs O(dm) at a centroid of m sites, upper envelope sorting O(m log m), total O(d n log n+n log²n). Storing line envelopes over all levels uses O(n log n) scalar words (plus original data and tree). Original query t can be supplied as part of the fixed line/workload, or recovered in O(d) exact work. Visiting one centroid per level costs O(d) actual distance and O(log m) binary search, so O(d log n+log² n) arithmetic, O(log n) actual distance evaluations, with 2-ANN for every query on that line. The result is not a bound for arbitrary high-dimensional query workloads; the fixed-line assumption is essential to this concrete compact support representation.

## 5. Independent exact controls
The self-contained Python verifier builds actual centroid trees and polar interval summaries of planar collinear/perturbed long paths and genuine three-arm navigating trees. It validates every original strict site row, each angular transition, the unique candidate child test, O(log n) depth and returned factor-two bound against exact full-stock distances. It also includes a true tree whose one fixed external query makes an actual graph gate a poor greedy sink. The centroid query can still find the near site.

For the affine-line support version it generates balanced actual orthogonal radial-arm trees in dimensions 3,8,32,64, for which each normalized direction in the centroid subtrees is rational (at the center all arms, thereafter collinear chains). The orthogonal cross-arm distance inequalities and decreasing radial path certify true site navigation. It constructs the actual rational upper envelopes, compares each binary-search support maximum and chosen branch with exact full-support controls, and compares returned distance against exact full-stock minima for rational line parameters. The algorithm is real-arithmetic for general normalized directions, not a guarantee of arbitrary-input bit complexity; rational fixtures remove numerical ambiguity in the verification.

Both versions guarantee a mathematical approximation under their exact input model. Neither claims general production HNSW behavior, measured latency, data-dimensional coverage or exact retrieval in a graph which is not a truly navigating tree.
