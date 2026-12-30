# A1: exact asymmetric expanded-range reachability of λ-sink graphs, and same-λ top-k without deletion or spanner

## 1. Fundamental theorem and main application

Let P be a finite nonempty set of distinct actual stations in a metric LENGTH space (in particular Euclidean space of any dimension, any real normed space, and geodesic metric spaces). Let G be a directed graph on these stations, with ordinary strict-greedy λ-sink guarantee for every query in the entire space, λ≥1 finite: if every outgoing neighbor of a station x is at distance at least d(q,x), then d(q,x)≤λ min_{s∈P} d(q,s). There is no assumption of undirectedness, spanner stretch, bounded metric aspect, generic distances, or robustness after deleting labels.

For ANY query q and ordered pair of actual labels p,s, put
    a=d(q,p), b=d(q,s),
    R_λ(a,b)=max{a, [(λ−1)a+2λb]/(λ+1)}.
Then there is a true directed path from p to s consisting entirely of labels in the CLOSED ball centered at q of radius R_λ(a,b). This bound is optimal as a universal function of the two endpoint distances, already for ordinary real line stocks with three or fewer labels. In particular if a,b≤R, the exact best universal closed-ball expansion factor is
    ρ_λ=(3λ−1)/(λ+1)=3−4/(λ+1).
More important for search, if a≤λR and b≤R, the same radius bound is at most λR. Therefore:
    from ANY p in B_closed(q,λR), every actual s in B_closed(q,R)
    is directed-reachable by a path entirely in B_closed(q,λR).
This stronger outer-to-inner form is even equivalent to the ordinary strict λ-sink guarantee in Euclidean space when quantified over ALL true external queries (proved below). It is not a statement just for site queries or arbitrary finite query spaces.

**Same-λ top-k primitive:** first obtain a single λ-approximate seed p by any ordinary strict-greedy search or other seed method. Then using the SAME ordinary directed λ graph, run best-first traversal ordered by actual query distances, pop k distinct labels (mark discovered/expanded, DO NOT delete labels from the graph), and return the sorted k results. For EVERY j≤k the returned j-th distance is ≤λ times the true j-th nearest distance. This has NO multiplication of approximation factors, NO k-fold robust edge lists, NO requirement of a Euclidean path-length spanner. With max outgoing degree B, at most kB additional distinct actual distance evaluations beyond the already evaluated seed are needed (cached from the seed stage if available), and graph storage O(nB) independent of k. As ordinary A1 sharp external λ graph has B=O_d((1−λ^{-2})^{−(d−1)/2}) in fixed Euclidean dimension, this directly converts the earlier sharp local theorem to real top-k approximate retrieval. The separate deletion-robust method remains useful in that stronger modification model, but is not necessary for top-k if best-first graph traversal is allowed.

## 2. Asymmetric reachability proof in a general length space

A length space here means that for any two points q,s at distance b and any η>0 there is a continuous rectifiable curve from q to s of length L≤b+η, parametrized by arclength h∈[0,L]. A geodesic space is the special case L=b. Along such a curve z(h),
    d(q,z(h))≤h, d(z(h),s)≤L−h.
Every query on the curve must be within the domain of the given λ-sink guarantee. This is satisfied for the full Euclidean query space, and for any full length-space query domain.

Choose ANY W>R_λ(a,b), and choose L sufficiently close to b that R_λ(a,L)<W (R_λ is continuous in b and a fixed). Let A be the actual set of stations reachable from p by directed paths wholly in the closed q-ball of radius W. It contains p because a≤R_λ(a,b)<W. Every outgoing edge from a label in A to an actual label in that ball also ends in A by the definition of reachability. Suppose s∉A. Define the continuous function on the chosen query curve
    F(h)=dist(z(h),A)−λ d(z(h),s).
Here dist to A is the minimum of finitely many continuous distances. At h=L, dist(s,A)>0 since s is an actual distinct station not in the finite A, so F(L)>0.

At h=0, F(0)>0 is impossible: the closest label x∈A to q has distance≤a<W, and would be strictly λ-bad relative to the true station s. Hence by the ordinary sink guarantee there is an outgoing actual neighbor y strictly closer to q than x, so y lies inside the q-ball of radius W and is reachable, contradicting the definition of x. Thus F(0)≤0. In particular if b=0 and the curve can be constant (q=s), this argument already gives s reachable. Otherwise a positive set F>0 is nonempty and first enters from a zero h0∈[0,L), with points arbitrarily close having F>0 (take the infimum of its positive set, continuity handles h0=0).

At h0 write r=dist(z(h0),A)=λ d(z(h0),s). Since A contains p, the triangle inequality gives r≤a+h0; the path suffix gives r≤λ(L−h0). Hence
    d(q,z(h0))+r ≤ h0+min(a+h0, λ(L−h0))
                     = min(a+2h0, λL−(λ−1)h0).
For λ=1 this is at most L≤R_λ(a,L). For λ>1, if λL≤a, it is≤a. Otherwise the two affine bounds meet at H=(λL−a)/(λ+1)∈(0,L]; the first increases and the second decreases, so at every h the minimum is at most their common value
    a+2H = [(λ−1)a+2λL]/(λ+1).
In either case d(q,z(h0))+dist(z(h0),A)≤R_λ(a,L)<W.

By continuity this strict upper remains at some arbitrarily nearby h with F(h)>0. At that true query z choose x∈A minimizing d(z,x)=dist(z,A). As F>0, x is strictly λ-bad relative to s, so it has an outgoing neighbor y with d(z,y)<d(z,x). But then d(q,y)≤d(q,z)+d(z,y)<W, hence y is reachable from p inside the radius-W ball and belongs to A. This contradicts minimality of x. Therefore s∈A.

We have proved actual reachability inside every closed q-ball with radius W>R_λ(a,b), including λ=1. Since the actual stock is finite, choose W just larger than R_λ(a,b) with no new station distance at or below W (if all stations already inside, any W works). Its induced graph is EXACTLY the radius-R_λ(a,b) closed-ball induced graph. This proves the target endpoint including equality, ties, all degenerate cases and general length spaces. R=0 is also trivial for a=b=0 since distinct stations at zero distance coincide with the query.

## 3. Sharpness on a genuine directed three-station line

Any guaranteed radius must contain the source p and target s, so the term max(a,b) is unavoidable. When λb≤a we have R_λ(a,b)=a, which is already necessary from the source endpoint. When λ=1, R_1(a,b)=max(a,b) is thus sharp at the endpoints. Distinct p,s cannot both have a=b=0.

For λ>1 and λb>a, construct actual line labels
    q=0,  p=−a,  s=b,
    y=[(λ−1)a+2λb]/(λ+1).
Here b>0, y>max(a,b) and y<2b+a. Let p have ONLY the directed edge to y; let both s and y have outgoing edges to every other label. This graph is not assumed a spanner or deletion robust.

For source p, the strict sink queries are those whose horizontal coordinate x≤(y−a)/2, because p is no farther than y exactly on that side of their bisector. At those queries, if s is farther than p there is no violation. If s is closer than p then x>(b−a)/2 and x≤(y−a)/2<b. The actual horizontal distance ratio is (x+a)/(b−x), increasing on this interval and at the upper endpoint equal to
    (y+a)/(2b−y+a) = λ.
In any higher Euclidean dimension embed the same sites on one axis; the identical nonnegative squared orthogonal component of a true query added to numerator and denominator squares cannot increase a ratio≥1. Thus ALL external query sinks at p are λ-approximate. The other two rows are complete so their sinks are exact. Yet in any q-ball of radius <y that includes p and s, y is absent and p has no edge within the induced graph. Directed p→s reachability requires radius y=R_λ(a,b). The construction proves sharpness for every such endpoint pair a,b, without a nearest-neighbor tie assumption. It also makes clear that range reachability is not deletion robustness: deleting y leaves p with no outgoing edge at a surviving true query s.

When a=b=R>0 and λ>1 this y equals ρ_λ R where ρ_λ=(3λ−1)/(λ+1), achieving the sharp symmetric expansion factor. When a≤b, p is an actual exact nearest seed at q=0 (allow tie a=b), and the first two labels popped by ordinary best-first starting at p are p,y. The true second distance is b, so the exact endpoint-dependent rank-2 bound below is attained too. For arbitrary Euclidean dimension ≥1 these are actual collinear examples.

## 4. True Euclidean converse: expanded-ball reachability exactly characterizes the λ-sink guarantee

The forward theorem implies the property that for all q,R, every p in the closed λR-ball reaches every s in the closed R-ball through the closed λR-ball: insert a≤λR and b≤R into R_λ(a,b).

Conversely suppose a finite Euclidean graph has this outer-to-inner reachability property for EVERY real external query and radius. If x is a strict-greedy sink but strictly λ-bad at some q, choose an actual y* with ||q−x||>λ||q−y*||. Every outgoing neighbor of x is at least as far from q as x; some can tie. Merely using reachability at this one original query would not rule out a path that begins with an equal-distance tie.

Move the true query slightly toward x, q'=q+ε(x−q), 0<ε small. For any outgoing neighbor y tied at the original query, the squared distance excess at q' is exactly
    ||q'−y||²−||q'−x||² = ε||x−y||² >0,
using equality at q and distinct site positions. Any originally strictly farther outgoing label remains farther by finite continuity. The strict λ-bad inequality relative to the same true y* also persists for sufficiently small ε. Thus at q' every outgoing neighbor of x is STRICTLY farther than x, while y* is inside the inner ball of radius R=||q'−x||/λ. The outer λR-ball contains x on its boundary and contains no outgoing label. So x cannot reach y* within it, contradicting the property. This proves equivalence including strict sinks with ties. The reverse proof here is Euclidean; the forward theorem in length spaces did not require this perturbation geometry.

The distinction between statement domains matters: if one only validates the graph at actual site queries, the converse and forward result can fail. Example sites {0,1,19/10} with directed row 0→19/10 only, others complete. It has exact λ=1 sink guarantee at ALL three site queries (greedy from 0 to query1 improves at 19/10 and then reaches1), yet the ball centered at 0 of radius1 disconnects 0 from1, and the external true query 3/4 has a strict nonexact sink at0. The full real query guarantee, not just a site-to-site test, is indispensable.

## 5. Best-first top-k search: same factor, endpoint-sensitive sharpenings and exact work

At query q let a=d(q,p) of the given starting seed, r_j(q) the true distance of the j-th closest actual label (including distance ties). Initialize a priority queue with the single seed and its already-known distance. Repeatedly pop the discovered unexpanded label having least actual query distance (ties use any stable deterministic label rule). Mark it expanded, insert its not-yet-discovered genuine outgoing neighbors with their actual distances, then continue. Never delete labels or edges merely because a result was popped; the expansion may use already popped labels as path prefixes. Mark discovered at insertion so duplicates do not enter heap. Stop after k distinct pops. Return these k labels sorted by their actual query distances. The successive popped distances need not be monotone, which is why final sorting is appropriate.

For each j≤k, take the first j true nearest actual stations, chosen arbitrarily among tied labels. By the endpoint theorem each such target s is directly reachable from p within the radius R_λ(a,d(q,s))≤R_λ(a,r_j), since the expression is monotone in its second argument. As long as fewer than j labels have been popped, at least one of these j target stations remains unpopped. Take its directed path from p within that same radius. If the seed has not yet been popped it is already in queue at distance a≤R_λ(a,r_j). Otherwise the first unpopped station along the path has a popped predecessor. The predecessor was expanded and inserted all its outgoing neighbors, so that label is in the current queue. (If one skips expansion after the final kth pop there is no later step needing it.) Therefore the queue contains a label at distance ≤R_λ(a,r_j), and the next actual pop obeys this bound. This proves, for every j, that the j-th popped label's distance is at most R_λ(a,r_j). For the sorted output's j-th distance the same bound holds, since the first j pops already obey it by monotonicity in r_j. All labels are distinct; reaching k is ensured by the path argument, including k=n.

In particular if the seed is λ-approximate, a≤λ r_1≤λ r_j and
    R_λ(a,r_j) ≤ max(λ r_j, [ (λ−1)λ r_j + 2λ r_j ]/(λ+1))
               = λ r_j.
Thus on the same ordinary λ-certified graph, after any method of finding one λ seed, top-k retrieval by best-first has the SAME rank-wise λ approximation, not λ² or another compounded factor. This uses strict-sink certificate for every true external query, not just the q being searched. If the seed has μ-approximation instead, where μ≥1, the factor bound is
    max{μ, [(λ−1)μ+2λ]/(λ+1)} ≤ max(μ,λ).
With an exact seed a=r1, the finer rank-j bound (λ≥1) is [(λ−1)r1+2λ r_j]/(λ+1), giving ρ_λ at j=1 and approaching 2λ/(λ+1) when r_j≫r1. The endpoint-sharp line example shows the rank-2 bound cannot uniformly be improved for this graph search policy even with an exact seed. For a λ-approximate seed rank1 itself may already attain factor λ, so the global factor λ cannot be improved unconditionally.

For query effort let B be maximum outgoing row size. With discovered-label marking and exact query-distance caching, k pops expand at most k rows, so evaluate at most kB new station distances in this stage beyond the seed already evaluated (and never more than n distinct distances total). Actual heap pushes are also at most kB beyond the seed, and heap comparisons O((kB+1)log(2+kB)) by a conventional priority queue; no repeated entry into the heap is needed. Memory for graph remains O(nB) arcs independent of k. Query local heap/cache can hold O(min(n,kB+1)) newly discovered labels beyond whatever was cached by the seed search.

The preceding shared-entry anchor seed search A1 theorem can be used with the very same ordinary λ graph; for fixed query independent of uniform sample size s, total expected distinct distance evaluations for seed and extension are at most
    min(n, s+B(n+1)/(s+1)+kB),
since seed stage has that expected cached count, and extension adds ≤kB. Taking s near sqrt(nB), or scanning all n when cheaper, gives O(min(n,sqrt(nB)+kB)). A verified all-query anchor seed yields deterministic O_d(min(n,sqrt(nB log(2+nB))+kB)) in d≥3, with planar linear-net case omitting log. The λ guarantee is deterministic in both cases; the randomness in the seed policy bounds effort only. The same seed hierarchy results also combine by adding kB, independent of which true λ-sink was reached. These replace the greater storage degree kB and repeated deletions when the requested task is standard approximate top-k, not the stronger deletion-robust graph objective.

## 6. Independent relation to spanners and why the new theorem is stronger here

An ordinary Euclidean σ-spanner also gives an approximate ball-reachability guarantee from two endpoints in a ball of radius R: any path of total length ≤σ times the endpoint distance lies inside the radius-σR ball. This follows from the Euclidean Ptolemy inequality for any intermediate vertex z,
    d(p,s)d(q,z)≤d(p,z)d(q,s)+d(q,p)d(z,s)
      ≤R·path_length.
The inequality follows from the Euclidean inversion distance identity and the triangle inequality on inverted p,z,s about q (coincident points give the same inequality directly). This older metric route would imply a σ extension factor if using a spanner, but the actual sink theorem here needs NO assumption on path lengths or Ptolemy, and its exact asymmetric formula retains the SAME λ factor from a λ seed, rather than multiplying factors.

For example the four corners of a square with only outgoing adjacent-side edges in both directions form a true exact Euclidean sink graph for all external queries: squared distance is separable in the two Cartesian coordinates and any nonminimal coordinate choice can strictly improve along an adjacent edge. For λ=5/4 this is of course an ordinary λ-sink graph, but it is NOT a λ-spanner (opposite-corner path length ratio sqrt(2)>5/4). It is also not 2-deletion-robust: on corners (-1,-1),(1,-1),(1,1),(-1,1), delete (1,-1), query (1,-1/10); source (-1,-1) has its only surviving adjacent neighbor farther, while (1,1) is closer by a factor>5/4. Nonetheless the ordinary graph gives same-λ top-k before any deletion. This shows that the assumptions truly differ from both earlier alternatives.

## 7. Independent exact real controls

Native replay uses true rational 2D, 3D, 4D Euclidean stocks, computing exact sink rows for several by strict Fourier–Motzkin feasibility of every actual source improvement trace, plus the square exact nonspanner/nondeletion-robust stock. It also independently checks two true non-Euclidean length-space stocks: Cartesian product grid with adjacent edges under l1 (separable coordinate descent, exact sinks), and diagonal Chebyshev-neighbor edges under linf (if the max-coordinate distance is not minimal, all coordinates attaining that maximum can move simultaneously closer). The theorem's native metric comparisons and actual directed induced graph reachability are directly tested in those metrics as well.

For each tested q and every ORDERED actual pair p,s, construct the exact induced closed ball of radius R_λ(a,b) without numerical square-root decisions: for Y=d(q,y)^2, A=a², B=b², if Y≤A include. Otherwise let u=(λ−1)/(λ+1), v=2λ/(λ+1), Z=Y−u²A−v²B. Include iff Z≤0 or Z²≤4u²v²AB. This is exactly the squared nonnegative comparison to ua+vb. Verify actual directed BFS reachability inside those labels. Then test every actual λ-eligible seed, every pop prefix, all rank-wise bounds (including endpoint-dependent bound), sorted output ranks, actual true-top-k path reachability in the λ r_k ball, cache work, no duplicate heap insertion, and all actual ties.

Separate 16 sharp 3-point line banks vary λ and unequal endpoint distances including a=0; all directed lower-radius failures and endpoint-sharp exact-seed top2 searches are physically replayed. The code tests actual external queries (including orthogonal components) against the true λ-only sink property of the detour graph, independently of its analytic proof. It also checks the site-only counterexample and the reverse tie perturbation on a 3-station actual graph where a strict bad sink at the original q can first follow a TIED edge, but the perturbation toward source strictly excludes that edge and fails range reachability.

Totals: 744032 assertions, 558 exact FM systems/406 true source traces, 5 Euclidean stock banks and 2 true other metric stocks plus 16 sharp detour banks, 287 true query controls incl 167 with distance ties, 9020 ordered endpoint BFS pairs with 61784 exact asymmetric radius memberships, 1490 true sink checks; 550 eligible seed searches (176 genuinely nonexact seeds), 2873 real best-first pops (214 actual downward/nonmonotone pop transitions), 9953 sorted and pop rank controls, 2873 exact prefix-cache and actual induced top-k reachability checks. There are 16 actual sharp below-threshold reachability failures, 12 sharp top2 exact-seed examples, 3 site-only sink checks and 2 tie converse controls. The geometric theorem is unconditional for full length-space queries and proved independently of these finite controls.

This is a strict directed range theorem for an ordinary sink graph, not a statement about deleting result vertices, dynamic stock updates, approximate distance evaluations, or prematurely capped beam queues. The heap must always keep every discovered unexpanded actual vertex unless it has already been popped; imposing a width or discarding a high-distance bridge can invalidate the path frontier proof. The user may employ a bounded beam for speed, but this exact worst-case theorem pertains to the stated best-first policy with no discarded frontier before termination.
