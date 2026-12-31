# A1: weighted rank-one residual completion and a true low-dimensional robust-stop index

## Setting and result

Let the eligible database contain finite vectors x_i (unit normalized for cosine). Query q is unit. Exact previously bought scalar dot probes determine u=P_V q, where V is their span, and η=sqrt(1−||u||²). All statements are about real score semantics; a finite-precision implementation must retain inward/outward error bounds. Let H=span{x_i−x_j} be the score-difference subspace. There is no requirement that V contain the database's common offset.

Suppose R=span{P_{V⊥}(x_i−x_j)} is one-dimensional. Let g be its unit basis vector, and let a_i=P_V(x_i−x_0), b_i=<g,x_i−x_0>. Centering subtracts the same query score from all candidates, so neither the original ranking nor additive regret changes. Every compatible true query has the same ranking as the affine scores u·a_i+z b_i, with |z|≤η. Both endpoint worlds q=u±ηg are true unit queries. The minimax regret of returning i is therefore exactly

    R(i)=max{H+−u·a_i−η b_i, H−−u·a_i+η b_i},
    H±=max_j(u·a_j±η b_j).

This is an exact worst-case additive regret among all eligible items, not merely a certificate against candidates already visited by a graph. A single index can select the optimal robust output **without a full score scan**. Set A=(H++H−)/2 and m=(H+−H−)/2. Then

    R(i)=A−u·a_i+|η b_i−m|.

For η>0, maximizing u·a_i−|η b_i−m| is equivalent to two ordinary maximum-inner-product range queries:

    b_i≤m/η: maximize u·a_i+η b_i, then subtract m;
    b_i≥m/η: maximize u·a_i−η b_i, then add m.

Take the better returned candidate. A range tree on b_i stores ordinary support-query structures in the lifted (a_i,b_i) space. After two unrestricted support queries for H± the prefix and suffix each decompose into O(log n) canonical disjoint nodes; one ordinary support query per node suffices. The data are replicated O(log n) times. In the concrete rank(V)=1 case all these are planar support queries: build upper/lower monotone convex hull chains, then a binary search on the relevant concave linear-score chain. Straightforward construction uses O(n log² n) real arithmetic, O(n log n) words; a query uses O(log² n) low-dimensional real arithmetic and no further original database-vector score reads. Other ranks can substitute an actual fixed-dimensional support index; no high-dimensional sublinear guarantee is claimed merely from this reduction. η=0 is one exact support query.

## Weighted exact fallback and the information lower bound

At a fixed observed u, suppose the remaining allowed scalar probe dictionary consists of directions d with P_{V⊥}d in span(g), possibly zero. This includes centered secant probes and raw data directions when their common residual offset is in span(g). Let c be the cheapest cost of a direction with nonzero g component. Such a reading determines z exactly by subtracting the known component <u,d> and dividing by <g,d>. Then one support query gives the exact top item. For deterministic additive tolerance τ:

* If min_i R(i)≤τ, the rank-one index returns a valid item with zero further scalar reads.
* If min_i R(i)>τ, every policy must buy at least one informative reading on every compatible input before claiming a guaranteed answer: without this, the fixed output fails on at least one of the two true endpoint worlds. Uninformative readings have identical values in both and add no information. Thus the optimal additional cost is exactly c, achieved by buying the cheapest informative direction and finishing exactly. If no such direction exists, a guaranteed answer is impossible at this u.
* This applies to deterministic guarantees, not an expected-loss randomized objective; no claim that probe cost equals wall-clock query time is intended. In particular raw score probes with residual common offsets outside R are not silently treated as informative one-step secants.

This gives a complete **online weighted precision decision** at the rank-one endpoint. In contrast, insisting on preserving every original greedy graph comparison may require information even when an approximate final item is already certified. The method is a separate approximate-answer mode, not an unannounced transcript change.

## Certified approximate support components

If the support index can only provide certified upper values U± with H±≤U±≤H±+δ, replace H by U and compute the same pivot and range queries. The resulting upper proxy R_U(i) obeys R(i)≤R_U(i)≤R(i)+δ. If the two range maxima are found within an absolute additive ε, the returned item has R(i)≤R_U(i)≤min_j R(j)+δ+ε. Evaluating R_U for the candidate yields the actual certificate. Thus all queries with R*≤τ−δ−ε still stop safely. In the uncertainty band further computation or a read may be needed. Empirical Recall@k or uncertified graph search does not supply U±. This is why independent upper bounds or an exact fallback remain necessary.

## Near-rank-one real stock (no exact low-rank assumption)

For any chosen residual g perpendicular to V decompose the centered vectors as a_i+b_i g+r_i, with r_i perpendicular to both V and g. Precompute a trustworthy tail diameter Δ≥max_{i,j}||r_i−r_j|| (twice a maximum tail norm is cheap; it need not be optimal). Let R_1 be the rank-one regret calculated from a_i,b_i by the index. The exact full-data worst-case regret obeys

    R_1(i) ≤ R_full(i) ≤ R_1(i)+ηΔ.

Indeed the full pair uncertainty is η sqrt((b_j−b_i)^2+||r_j−r_i||²), bounded below by η|b_j−b_i| and above by it plus ηΔ. Endpoint worlds certify the lower direction. With the exact support index, i_1 minimizing R_1 satisfies R_full(i_1)≤R_full*+ηΔ. With certified approximate support oracles the additive gap is ηΔ+δ+ε. Return only when the actual computed upper proxy plus ηΔ is within tolerance. The extra rank-one residual direction itself can be bought when provided as an exact secant-direction probe, after which the residual radius and remaining diameter are recalculated; if needed use a genuine full-data exact search. A large ignored tail defeats this mode: e.g. unit sites ±e_3, V=span(e_1) and g=e_2 give a_i=b_i=0, R_1=0 for every item; actual worst regret is 2. Hence a numerical low-rank fit cannot substitute for a true worst-tail certificate.

For production evaluation compare fixed memory, probe/byte cost, low-dimensional support time and total wall time, the fraction of safe early stops, Recall@k or additive regret, and exact fallback count. Nonuniform query and candidate-filter workloads matter. These are mathematical guarantees and a native executable control for planar support; no production code or latency claim.

## Independent integer replay

Use 500 random stocks of integer points on radius-65 circles (normalized by 65 for cosine), plus 400 general integer planar stocks (maximum-inner-product version). An independent exhaustive score scan checks global support, sorted-prefix/suffix support, the direct two-world regret and its minimax output against the monotone hull range tree. Different prescribed upper support errors U+,U− check the corrected pivot. A deterministic weighted-stop test separately identifies cases where no item can meet its tolerance without another informative read. Then 220 true integer stocks on the radius-9 sphere with 2,200 observed-query cases verify all near-rank inequalities by integer squared comparisons, not by sampled residual directions. The fixed pair bank includes a positive omitted tail. See replay.json for exact counts. Query coordinate triples are integer Pythagorean, all comparisons scaled to integers. This counts low-dimensional hull operations only, not a CPU or I/O benchmark.

Source frontier: main branch at 160e9e21e5d748dd3898a0c8015647361bda38b2ee707284deeaeb0e7b5abe60. Builds on independent A1 secant regret and weighted probe packets; not a claim about any frozen B2 line.
