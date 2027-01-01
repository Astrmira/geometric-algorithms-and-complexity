# Quantized affine-line ANN on navigating trees: logarithmic-in-precision metadata

## Statement
Given a finite distinct Euclidean d-dimensional stock with a true strictly site-navigating tree, and a FIXED affine query line q(t)=q0+tV, V!=0, for every 0<ε≤1 there is a deterministic index returning a (2+ε)-approximate actual nearest site. It has

    O(n log(2+1/ε)) auxiliary scalar words,
    O(d n log n+n log²n) preprocessing in exact real arithmetic,
    O((d+log(2+1/ε)) log n) query arithmetic,
    O(log n) actual d-dimensional distance evaluations.

Auxiliary geometric values are small integer grid coordinates (and branch/centroid labels), each O(log(2+1/ε)) bits, besides the original data, topology and fixed query line. This theorem improves the previous exact-real topology-preserving affine-line 2-ANN envelope algorithm's O(n log n) metadata and log²n support-search overhead at the cost of arbitrarily small approximation slack. A plain fixed-line nearest-neighbor problem without a tree-preservation constraint already admits a simpler exact global lower envelope: ||q0+tV−x||² has the same quadratic term t²||V||² for all labels, leaving one affine line per site. Its global lower envelope can store O(n) real coefficients and answer exact nearest queries in O(log n) comparisons after O(dn+n log n) preprocessing. Thus the present tree-native result is NOT a better asymptotic index for the unconstrained fixed-line problem; the contribution is compact quantized, branch-local routing on an existing navigating topology with exact gate reads and provable approximation. Likewise ordinary planar ANN already has standard general indexes. It is a scoped high-dimensional workload result, not a measured production speed claim or arbitrary-query HNSW guarantee.

## 1. Margin-safe quantized direction selection
Use the exact centroid decomposition and true articulation cap argument from A1-greedy-tree-centroid-two-ANN. At current centroid p, evaluate real L=||q−p||, update actual incumbent B=min(B_old,L), return if B=0. For target approximation α=2+ε, any actual site of distance <B/α has normalized ray w in cap with

    w·u > √(1−B²/(α² L²)) ≥ c_α=√(1−α^(−2)),
    u=(q−p)/L.

Here c_α>c_2=√3/2. Every pair of rays from distinct child branches has dot strictly less than 1/2. Hence the broad cap w·u>c_2 (angular radius 30 degrees) meets at most one actual branch.

Let S_p be the linear span of V and q0−p, dimension at most two. Compute an orthonormal basis e1=V/||V||, e2 from normalized component of q0−p perpendicular to V when nonzero (use just e1 if zero). For each actual noncentroid x in this subtree, project its normalized ray w to basis coordinates in [-1,1]^2 (coordinate2 zero if rank1). Round each to the nearest multiple of 1/M, storing integer pair j_x, for M chosen below. Let yhat_x=j_x/M. Because all u lie in S_p, for every actual query normalized direction u the error in its dot score is bounded by

    |(projected w−yhat_x)·u| ≤ √2/(2M) ≤ 1/M = δ.

This bound is independent of ambient d, parameter t, radial length, or proximity of q to p, since scores use normalized directions. No division by a small query distance occurs except the well-defined unit direction itself; exact B=0 terminated.

Choose δ=1/M and a threshold τ such that

    c_2+δ < τ < c_α−δ.

Such M=O(1/ε) exists uniformly for ε∈(0,1], for example c_α−c_2=∫_2^α 1/[s³√(1−s^(−2))] ds≥ε/27, so sufficiently large fixed multiple of 1/ε suffices. A rational τ can be chosen strictly inside this interval (the verifier chooses an integer-grid multiple). Compute the maximum QUANTIZED dot score s_hat over the stored subtree directions and a realizing integer point with branch label.

If s_hat≤τ, all true unit-ray scores are ≤τ+δ<c_α; hence no current branch has any actual site closer than B/α. Stop.

If s_hat>τ, the selected actual label has true ray score >τ−δ>c_2, and any other potentially α-improving site's ray score must also exceed c_α>c_2. Thus all true candidates belong to this ONE component: follow it. There is no need to fetch the original selected direction or recompute its exact high-dimensional dot. Several actual directions might map to the same integer-grid point; retain any one with its branch label. If that point triggers the high test, every actual preimage score exceeds c_2 by the same strict margin, and consequently all their labels belong to the same component. Arbitrary tie choice of maximizing grid point is equally safe.

The single-chain incumbent invariant from the exact 2-ANN theorem now uses B/α: every discarded subtree contains no site closer than incumbent-at-prune divided by α, hence no site closer than final incumbent divided by α. The final actual evaluated site is a valid (2+ε)-nearest neighbor. The margin proof makes the quantization deterministic and worst-case sound; it is not a mean error estimate.

## 2. Integer hull compression
Only the convex hull of the integer grid points j_x is needed for their maximum linear score. Its vertices have actual original branch labels, chosen as above. For a centroid subtree of m sites the hull has the trivial limit m−1. The crucial small-grid bound in the 2D case is

    number of hull vertices ≤ K = O(M^(2/3)).

Proof (self-contained). If the hull is a segment/single point, trivial. Otherwise remove collinear intermediate vertices; along the CCW hull the oriented primitive integer edge directions are all distinct. Each edge's Euclidean length is at least the norm of its primitive integer direction. There are at most (2r+1)^2 integer vectors of norm≤r. It follows that the sum of lengths of k distinct nonzero integer vectors is Ω(k^(3/2)) (e.g. for sufficiently large k at least k/2 vectors have norm≥sqrt(k)/8). On the other hand, a convex polygon in [-M,M]^2 has perimeter≤8M: its Euclidean perimeter is no larger than the total absolute x/y variation, each coordinate varying by at most 4M around a convex polygon. Thus k^(3/2)≤O(M), proving the vertex bound. Rank-one projection hulls require only the two extremes.

Store the integer hull vertices and cyclic outward integer edge normals, along with component child pointers/labels. A support query of a convex polygon is logarithmic in the vertex count: sort normals by their cyclic polar angle, locate the querying direction between successive normals by binary search, and the shared intervening vertex maximizes its dot. If exactly on a normal, either adjacent endpoint is maximal. Singleton and segment handled directly. This is standard plane convex support geometry and uses constant exact orientation operations per binary comparison. The query direction in basis coordinates can use the unnormalized q−p to compare s_hat with τ L; no arbitrary-precision angle evaluation needed. We reconstruct e2 from p,q0,V at each visit in O(d), so no O(d)-dimensional per-centroid basis metadata.

## 3. Total metadata logarithmic in precision
At each centroid of subtree size m, store at most min(m,K) hull vertices (plus normals/labels). The naive nK bound is unnecessary. Distribute the cost min(m,K) equally among its m original sites. Each actual site belongs to a single chain of ancestor subtrees whose sizes shrink at least by half. Its cost contribution at size m is min(1,K/m). For ancestors with m≥K, summing from the last such size backward is a geometric series bounded by 2. For remaining m<K, there are at most O(log(K+2)) levels, each contributes ≤1. Thus the total hull-vertex count is

    Σ_centroids min(m,K) = O(n log(K+2))
                         = O(n log(2+1/ε)).

This is a real worst-case metadata bound; it does not require random data, good compression empirical rates, or storing n full high-dimensional normalized directions at each level. Per integer coordinate or normal O(log M) bits, plus actual component/centroid IDs. The original high-dimensional input vectors remain available for the O(log n) exact gate distances.

At each subtree size m, compute its normalized direction projections in O(dm), quantize, sort/deduplicate and construct its hull in O(m log m). The total preprocessing is O(d n log n+n log² n), using the same centroid size sum. Every query visits O(log n) centroids. At one visit computing actual distance and the two basis direction coordinates takes O(d), and binary-search support takes O(log(K+2))=O(log(2+1/ε)). The claimed query arithmetic and exact distance evaluation bounds follow.

## 4. Controls and practical boundary
The exact native verifier selects a rational threshold τ=j/M using strict squared margin comparisons c_2<τ−1/M and τ+1/M<c_α. For an integer or rational normalized projection numerator a and squared denominator b, nearest-grid rounding can be certified by integer square roots and the comparison 4 M² a² versus (2k+1)² b; no floating angle or irrational rounding ambiguity is used. It constructs actual integer convex hulls and exact polar-sorted edge normals, compares every binary-searched support maximum to all quantized directions, verifies that every triggering label is the unique broad-cap component, and checks every actual returned approximation against the exact full-stock nearest distance. The orthogonal radial-arm trees and rational high-dimensional stars have true site-navigation by their actual cross-arm inequalities, not merely synthetic labels. A rational star with many projected circle directions and orthogonal residuals exercises large grid hulls; the projections and quantized duplicates are actual directions of true sites, not a virtual circle pretending to be high-dimensional data.

This is a mathematically proven coarse-direction filter with exact centroid distance rechecks. It does not claim empirical latency/OI, use of this index on arbitrary HNSW topology, or that arbitrary high-dimensional normalized rays can be stored at this cost outside the fixed affine line workload.
