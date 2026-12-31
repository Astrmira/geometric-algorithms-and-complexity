# A1: sharp all-query rank-contraction graph space–hop law

## Model and theorem

Let P⊂R^d be n distinct sites, n≥2. Fix a directed graph on the sites without loops; directions can be bought independently. For an arbitrary external query q∈R^d (including a site), define strict distance rank

r_p(q)=|{x∈P:|q-x|<|q-p|}|.

Every site tied at a given distance has exactly the same rank; rank zero is precisely the entire nearest-neighbor plateau. Fix 0<θ≤1/2, allowed to depend on n. Call a graph θ-rank-contracting if for every p and q with r_p(q)>0 it has an outneighbor y with r_y(q)≤⌊θ r_p(q)⌋. It suffices to terminate a greedy search when no outneighbor is strictly closer and otherwise choose a closest outneighbor. Every such search, from every start and for every q, reaches a true nearest site after at most ⌊log_{1/θ}(n−1)⌋+1 directed hops: each step's strict rank is no larger than the best witness's rank, so after t steps it is ≤θ^t(n−1), and a nonzero integer rank is impossible once this is <1. No knowledge of ranks is required at query time.

**Theorem.** For an arbitrary planar stock P, including arbitrary collinear/cocircular degeneracies, the worst-case minimum total directed edge count of a θ-rank-contracting graph is

**Θ((n/θ) log(1+nθ))**

with absolute constants uniform over n≥2 and 0<θ≤1/2. The same conclusion holds for a stock on a common two-sphere in R³ (including subsets of smaller circles). At θ=1/2 this is Θ(n log n) total edges and at most ⌊log₂(n−1)⌋+1 greedy hops. As θ→0 the space law saturates at Θ(n²), consistent with the complete digraph's one-hop exact retrieval. For n=1 the graph has zero edges and zero hops.

This is a sharp **specific rank-contraction semantic requirement**, not a lower bound for every algorithm/graph taking logarithmically many hops, not a bound on the maximum outdegree, and not a logarithmic bound on the total number of candidate distances examined or wall-clock latency. It is exact nearest-neighbor navigation, stronger than external λ-sink approximation. On a unit sphere, maximizing q·p is exactly equivalent to minimizing ||q−p||² for any external Euclidean q, so the spherical theorem also describes exact MIPS/cosine ordering for nonzero q (q=0 is entirely tied). It does not establish a similar claim for unrestricted R³ stocks or high-dimensional vectors.

## Lemma 1: order-k strong empty-ball candidates

For integer k≥0, define the undirected graph G_k(P) by connecting p,y iff there exists a closed Euclidean ball with p,y on its boundary and at most k other sites of P in the **closed** ball, counting all co-boundary sites against the budget. Let N_k(p) be its neighbor set. In either stock class,

|E(G_k(P))|=O(n(k+1)).


The key hereditary bound is that every subset R has O(|R|) **strict** Delaunay edges, defined by a closed ball containing exactly its two distinct boundary sites and no other site even on the boundary. For a planar R the equality of the two distances and strict separation from all others give a relatively open interval on the perpendicular bisector belonging to both ordinary Voronoi cells; the pair is a genuine Voronoi-adjacency/Delaunay edge. These true edges form a planar straight graph; equivalently they are contained in any triangulation of the actual Delaunay subdivision, with collinear chains handled separately. Euler bounds the number by 3|R|, including tiny stocks. In the common-sphere R⊂R³ case translate and scale the sphere to unit radius. The strict empty-ball condition is equivalent to the two sites uniquely tying for maximum of a linear functional on R, since shared squared norms cancel. Thus every such pair is an exposed one-dimensional face of conv R (or the single pair if |R|=2). The true polytope edge graph has ≤3|R| edges in affine dimension at most three, including planar and segment cases. Conversely any exposed edge is witnessed by a sphere centered at a vector exposing that edge. No triangulation across coplanar/cocircular ties is counted as a strict edge.

For each edge of G_k fix one witness ball. Sample each site independently with probability s=1/(k+2). With probability at least s²(1−s)^k the two endpoints survive and every other site in the closed witness ball is absent, making it a strict Delaunay edge in the sampled stock. (For k=0 this is s²; general (1−s)^k is bounded below by an absolute positive constant.) By linearity of expectation and the hereditary bound,

|E(G_k)|s²(1−s)^k≤3ns,

hence |E(G_k)|≤C n(k+1). This is a counting proof, not an algorithm needing a random stock or general position.

## Lemma 2: true nearer sites have shallow order

Fix real q, source p, and let r=r_p(q)>0. For every strictly nearer site y the ball centered at q of radius ||q−p|| contains y strictly inside and p on its boundary. Contract this ball toward its tangency point p: center c_t=p+t(q−p), radius t||q−p||, 0≤t≤1. At t=0 only p is present; at t=1 y is strictly inside. More explicitly, y lies on the boundary at the unique

t = ||y−p||² / [2(q−p)·(y−p)] ∈ (0,1),

because the original strict inequality is exactly 2(q−p)·(y−p)>||y−p||². This contracted closed ball lies in the original closed ball and touches its boundary only at p. Indeed equality in the triangle inequality ||z−q||≤||z−c_t||+||c_t−q||≤||q−p|| for 0<t<1 forces z=p. Thus every other site in the contracted closed ball belongs to the original strict-closer set; excluding y there are at most r−1. Therefore y∈N_{r−1}(p).

This direct geometric witness counts ties correctly even when q lies on a distance-bisector arrangement boundary, or a circle/sphere contains arbitrarily many co-boundary sites.

## Lemma 3: accepted rank plateau is a ball trace

Given r=r_p(q)>0, let h=⌊θr⌋<r. At least h+1 sites have strict rank ≤h: when sorted by nondecreasing distance with any tie resolution, each of the first h+1 has at most h strictly nearer sites. All sites of rank ≤h belong to one initial block of complete distance plateaus, because rank is nondecreasing with distance and strictly increases across different distance levels. The cutoff lies strictly before p's plateau. Choose an open ball centered at q with radius strictly between the furthest accepted distance and the next distinct excluded distance. Its P-trace is exactly the full accepted set A_{p,q}; it has ≥h+1>θr sites, does not contain p, and consists only of sites closer than p. This remains true when the nearest plateau contains many sites or q equals one of the sites.

## Upper bound: one strong net per rank band and source

Use dyadic k=1,2,4,...≤n−1, covering r∈[k,2k). By Lemmas 2–3, the entire accepted set A_{p,q} is a ball trace of N_{2k}(p), and its size is >θk. For each p and k take a strong ε-net T_{p,k}⊂N_{2k}(p) hitting every ball trace of size ≥max(1,⌈θk⌉). (When the required threshold exceeds the stock size, the net may be empty.) For planar disks there is a universal size bound C/ε, where ε is the threshold divided by the candidate stock size; primary result Bus–Garg–Mustafa–Ray, *Tighter Estimates for ε-nets for Disks*, Comp. Geom. 53 (2016), 27–35, https://doi.org/10.1016/j.comgeo.2015.12.002, https://arxiv.org/abs/1501.03246. For common-sphere stock, ball trace is an affine halfspace trace on R³, whose strong linear ε-net bound is classical; see primary alternative proofs in Har-Peled et al., *ε-Nets for Halfspaces Revisited*, https://arxiv.org/abs/1410.3154. Open and closed traces over any fixed finite stock differ only by infinitesimal threshold adjustment, so the strong net applies without genericity. Consequently we can choose

|T_{p,k}|≤C'|N_{2k}(p)|min(1,1/(θk)).

The trivial option T=N gives the first term. Direct an edge p→y for each y∈∪_k T_{p,k}, deduplicating across levels. The accepted set for every nonzero-rank query is hit because the corresponding band net hits its trace. Sum Lemma 1 over p to obtain at most (C''nmin(k,1/θ)) edges per level (k≥1). If nθ≤1 then the sum is O(n²); if nθ>1 the lower levels k≤1/θ have geometric sum O(1/θ) and higher levels contribute O(θ⁻¹ log(1+nθ)). These regimes combine since log(1+x) is Θ(x) for 0<x≤1:

|E|≤C_0(n/θ)log(1+nθ).

All constants are absolute and independent of θ, aspect ratio and degeneracy.

## Matching lower bound

Use the distinct integer line stock P={1,...,n}⊂R². Consider each integer source p≤⌊n/2⌋ independently. For integer t in 1≤t≤T=⌊n/4⌋ choose query q=p+t. The r=2t−1 strictly nearer sites are p+1,...,p+2t−1; none is clipped by the stock boundary. If a site y has rank ≤⌊θ(2t−1)⌋, its integer distance d=|y−q| satisfies

d≤θt+1/2.

Indeed d≥t is impossible (rank nondecreasing with distance and p has rank 2t−1), and for integer 1≤d<t both symmetric nearer sides are inside the stock so rank=2d−1. The nearest d=0 is accepted. Thus its candidate interval is contained in

[p+(1−θ)t−1/2, p+(1+θ)t+1/2].

Every disjoint set of such intervals forces distinct outgoing neighbors for that source.

For 0<θ≤1/4, take bands K=4^j with K≥4 and 2K≤T. Within each band t∈{K,...,2K−1}, choose t=K, K+L,... with L=⌈5θK+3⌉. The largest accepted halfwidth in the band is <2θK+1/2, so L>4θK+1 gives pairwise disjoint intervals. Across consecutive bands, the previous upper endpoint is <p+2.5K+1/2, while the next lower endpoint is ≥p+3K−1/2; K≥4 makes them disjoint. The number in each band is ⌊(K−1)/L⌋+1≥K/L≥c min(K,1/θ). Summing these geometric bands gives

**Ω(θ⁻¹ log(1+nθ))**

per source: if nθ≤a fixed constant, the largest K is Θ(n) and the sum is Ω(n); if nθ is large, the largest term below K≈1/θ is Ω(1/θ), and all subsequent bands contribute Ω(1/θ) each, with Θ(log(nθ)) such bands. Adjust constants for bounded n where at least one outgoing edge per source is compulsory.

For 1/4≤θ≤1/2, take t=4^j≥4 up to T, giving disjoint intervals since the next lower endpoint is at least p+2t−1/2>p+1.5t+1/2, and hence Ω(log(1+n)) forced outgoing choices = Ω(θ⁻¹ log(1+nθ)). Sum over the first floor(n/2) sources. For n=2 or other bounded n, each nontrivial source needs at least one outgoing edge: query any other site, where p is not nearest. This gives the uniform lower constant.

The identical rank rows are realized on a common two-sphere by putting these n sites at equally spaced angles around a short great-circle arc with total angular length <π and using the same site-index queries. Chord distance increases strictly with angular separation within [0,π], so all the integer-stock ranks and disjoint candidate sets are unchanged. Thus the same lower law holds for both stock classes. A planar lower stock need not be supplied in general position; the theorem explicitly includes distinct collinear sites.

## Constructivity and scope

For rational inputs, all rank rows are finite and can be enumerated exactly. The squared distance difference for p_i,p_j is affine linear in q. Enumerate every relatively open face (all dimensions, including boundaries) of the arrangement of their O(n²) perpendicular-bisector hyperplanes and choose one rational sample in each face; the complete weak distance order is constant there. In fixed d this has O(n^{2d}) faces and polynomial rational-combinatorial processing; the spherical case uses the same principle (its bisectors are central). No position perturbation is necessary. Each pair's G_k threshold can likewise be found by minimizing the number of other sites no farther than the pair over the arrangement faces on their common bisector. All blocker comparisons are exact. One need not explicitly construct G_k to optimize the final graph; the theoretical net argument provides the worst-case size bound independently.

The proof gives polynomial construction by selecting a constant-factor geometric hitting set for the appropriate finite ball/halfspace trace family on each N_{2k}; it need not be efficient in a production index. The separate PTAS note gives direct near-optimal selection for the true rank-query rows. The graph's total degree and hop bounds do not bound maximum outdegree, all distance evaluations per greedy hop, precomputation latency, update cost, memory/cache cost, or performance on high-dimensional real vector datasets. A separate construction-time improvement or empirical engineering evaluation must address those issues expressly.
