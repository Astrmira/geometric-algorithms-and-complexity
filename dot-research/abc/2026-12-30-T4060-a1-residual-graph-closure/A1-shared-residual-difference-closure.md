# A1 / ANN: shared-residual edge certificates and exact joint difference-closure

## 1. Geometry-specific cheap metadata

For actual Euclidean query q and sites p_i, store approximate vectors c_i (e.g. low-bit codes), actual squared norms n_i=||p_i||², and a scalar e_i≥||p_i−c_i||_∞. Define residual r_i=p_i−c_i; the coarse squared score and actual error are

    shat_i = ||q||²+n_i−2 q·c_i,
    f_i = ||q−p_i||² = shat_i+x_i,
    x_i=−2 q·r_i.

The standard per-site interval is |x_i|≤2||q||_1 e_i (also f_i≥0). The earlier progressive exact-read scheduler uses such intervals, and the anchor displacement record changes the quantized representation. This packet instead keeps **one code per site** and augments edges of the existing index (or a separate sparse residual graph) with ONE scalar

    d_ij ≥ ||r_i−r_j||_∞.

For a metadata edge, the actual score residual difference satisfies

    |x_i−x_j| ≤ B_ij := 2||q||_1 d_ij.

Thus the approximate score gap has certified error dependent on the difference between residuals, not their two magnitudes. There is no mandatory exact anchor read and no full displacement-vector code per edge. Even two neighbors of a current source s can use the two-edge bound d_si+d_sj. A path in any residual metadata graph yields the corresponding sum bound by the triangle inequality. Relative error norms other than infinity and its dual L1 work analogously; this packet uses the one-scalar infinity version.

A zero-weight edge means the code residual vectors coincide exactly, hence the approximate difference between its endpoints is the actual score difference for **every query**. A connected component of zero-weight edges admits exact ordering by compressed scores alone, despite potentially very wide absolute score intervals. These geometric statements require exact or outward rounded metadata; no probabilistic independence assumption is made.

## 2. Exact joint closure from a sparse residual graph

Fix a query and a finite revealed label set. Suppose the cheap and precise records available at this point give residual intervals l_i≤x_i≤u_i. All are finite; exact reads make a residual interval singleton. Combine them with the symmetric graph constraints |x_i−x_j|≤B_ij on the stored metadata edges whose records are available. The actual residual vector is feasible, so the resulting difference-constraint polytope is nonempty.

Let D(i,j) be the shortest-path sum of the nonnegative edge weights B in this graph (infinite across disconnected components, zero on the diagonal). Define

    l_i^* = max_v (l_v−D(i,v)),
    u_i^* = min_v (u_v+D(i,v)).

Then:
1. l_i^*,u_i^* are **exact** coordinate extrema over the joint difference-constraint polytope.
2. The exact maximum of x_i−x_j is

       min(D(i,j), u_i^*−l_j^*).

   The exact minimum is minus the analogous maximum with i,j reversed.

These are exact extrema of the score information polytope, not merely triangle-inequality upper bounds. It is a relaxation of actual vector geometry, so the extrema need not be attained by a physical code-residual vector, but all actual scores satisfy it and the ensuing certificates are sound.

**Proof.** Introduce a dummy residual x_0=0. Use a directed inequality graph: a constraint x_v−x_u≤a is edge u→v of weight a. For every symmetric metadata edge include both arcs weight B. For every i include 0→i weight u_i and i→0 weight −l_i. All vertices are reachable from each other via 0 because intervals are finite. Feasibility of the actual scores implies no negative directed cycle.

Any path bounds its endpoint difference. Conversely for fixed source j, let z_v be shortest distances from j in this directed graph. All finite and z_j=0. For every edge u→v weight a, z_v≤z_u+a by the path triangle inequality. Setting x_v=z_v−z_0 yields a feasible residual vector with x_0=0 and x_i−x_j=z_i. Thus the shortest-path upper bound is attained in the abstract constraint polytope; reversing source/target yields the lower bound.

A shortest path may be chosen simple (delete cycles of nonnegative total weight). The shortest 0→i equals min_v[u_v+D(v,i)], since after first leaving 0 it need not revisit 0. Similarly shortest i→0 equals min_v[D(i,v)−l_v]=−l_i^*. For j→i a path either avoids 0 (best D(i,j)) or uses it once (best concatenation j→0→i, cost u_i^*−l_j^*). The concatenation may have a repeated nonzero vertex, but it is still a path/walk with the stated weight, and any cycles may be removed; considering both categories gives exactly the minimum. This proves the formula, including disconnected metadata graph and zero weights.

To certify the actual ordering of i versus j, add shat_i−shat_j to the exact joint upper and lower residual-gap bounds. If the upper numeric score difference is <0 then i precedes j; at upper=0 it is also certified if i wins the specified tie rule. Apply the symmetric rule for j preceding i. A label is an interval-model certified minimum over a finite set if and only if its robust pairwise comparisons to all competitors hold, since any violating pair permits a score completion where it is not the minimum. Max is analogous. Thus this gives an exact check for the strongest possible joint-constraint certification under the given metadata and paid levels.

The two marginal arrays can be computed by multi-source shortest paths with nonnegative B edges, using initial source labels u_i and −l_i respectively (a common constant may be added to shift all initial labels nonnegative). Pair D can be precomputed on a small local stock, approximated above by star path length for a cheaper safe but not exact global closure, or obtained by shortest path at request. Since B=2||q||_1 d, fixed residual metadata distances scale by the query factor. Query-time closure introduces computational work; exact read counts alone do not measure its speed.

## 3. Combining with weighted lazy refinement, with the correct competitive scope

Before any exact-score fallback in the earlier semantic-min/max or pair comparator, attempt a cheap robust certificate using the joint closure. If certified, return the exact answer; otherwise use the earlier two-label witness routine and weighted dual credits to advance one/both relevant precision records. Recompute or update closure as needed. This maintains the exact semantic search trace. A conservative implementation may simply use the original independent intervals for selecting witnesses after the joint free test fails. Even if joint-tightened interval marginals are used for witness selection, a witness remains valid against every certificate in the **original independent interval/precision model**, because each tightened interval lies within its baseline purchased interval; any hypothetical witness scores inside tightened intervals also lie within those larger independent intervals. Singleton implications for a known score use the same logic.

Accordingly the 2× paid-read bound remains valid **relative to the offline independent-interval certificate**, with extra free joint decisions treated as no paid reads. We do NOT claim competitiveness against the potentially much cheaper optimum allowed to derive other constraints from the joint graph after reading third labels. Example of why: if a and c have residual/score equality encoded by a zero-gap edge and b has independent interval [4,6], while a,c initially span [0,10] and both actually have score 1, reading cheap c can prove a wins against b without buying a or b. A two-label witness may not be obligatory for such a joint certificate. This abstract example only needs c to be a revealed metadata anchor, not a candidate label in the request. It establishes a modeling limitation, not a flaw in the original interval proof.

Practical use: add one residual-difference norm to each existing index edge, or use a sparse residual-space spanner to provide bounds to locally compared nodes. On an expanded neighborhood use path/closure to verify candidate order before precision fallback. This can capture common quantization errors while avoiding the memory of a separate vector displacement code on every edge. The extra memory, feature norms, graph closure cost, and compression representation must be measured on the actual index; no universal superiority or latency claim is made.

## 4. Arbitrarily large true geometric separation from independent intervals

For n≥2 take Q=64n² and query q=(Q,0). Let actual sites

    p_j=(Q+16j, 4),    j=1,...,n,

with grid step 16, rounding to nearest multiple. Their low-bit site approximations are c_j=(Q+16j,0), so all residual vectors are exactly r_j=(0,4). The stored norm metadata is exact. Because q·r_j=0 here, shat_j=f_j=256j²+16, strictly increasing. The **one-scalar per-site** residual bound is e_j=4, giving error radius 2e_j||q||_1=512n². All true scores are below this radius; the actual clipped intervals for scores thus have lower endpoint 0 and upper endpoint f_j+512n² greater than every true score.

In a minimum request containing all sites, the true winning label is 1. In the independent interval model every pair (1,j) has the property that neither endpoint exact alone certifies its order: revealing 1 leaves j's lower bound 0, revealing j leaves 1's upper bound above f_j. Therefore the independent semantic certificate forces every one of the n exact score reads. This is an actual integer Euclidean example, not an arbitrary incomparable score assignment.

Store just n−1 residual-difference metadata edges connecting all labels, each of weight d=0 (for example the exact index star from source 1 to all others). Then D(i,j)=0 for all pairs. All actual differences are exactly coarse differences and the minimum label is certified with zero exact reads, without fetching the source anchor. For a complete index or a star with entry label 1 and all others in its outgoing list, this is an actual first greedy request, and choosing 1 itself terminates. The separation is unbounded for the stated scalar metadata model; richer directional per-site metadata (e.g. already encoding that the residual x component vanishes) can of course avoid the large independent interval and is not included in this lower bound.

One can also perturb residuals slightly to get nonzero tiny d, retaining free comparisons when the actual score-key margins exceed the induced path-bound errors. The exact zero example makes the central effect transparent.

## 5. Independent replay

The companion replay first checks the exact closure theorem on small rational/integer difference-constraint banks, exhaustively enumerating every feasible integer residual vector and independently comparing every marginal and pair-gap extremum. Our constraints have integer weights, and the shortest-path attaining construction is integral, so integer controls verify the actual real extrema in these banks. It also builds actual integer-coordinate Euclidean low-bit stocks, computes their real residuals, exact squared norm scores and residual graph edge weights, verifies all joint bounds on the true scores, and checks the shared-residual separation at several n. The replay includes both connected and disconnected metadata graphs, zero edges, singleton/negative residual intervals and deliberately nonzero residual differences. The global theorem is the difference-constraint proof, not empirical interpolation of finite banks.

This packet is a direct graph-plus-quantization design suggestion complementing the progressive exact fallback theorem. The main practical question is whether typical compressed embedding residuals are correlated along index edges enough that the one extra scalar pays for itself. That needs real held-out index/query experiments; this note supplies rigorous soundness and a falsifiable narrow hypothesis rather than claiming they are already measured.

### Actual third-anchor control of the joint-optimum caveat

Take q=(1008,0), sites a=(1028,0), b=(1040,0), c=(1060,0), grid step 16. The actual scores are 400,1024,2704, compressed-score estimates 8464,1024,10768. Sites a,c share residual (4,0), hence a–c metadata edge weight zero; b is disconnected in the residual graph and its absolute interval is already singleton. Before any precise read the joint upper bound of f_a−f_b is 15,504, so the comparison a<b is not certified. Revealing only c's exact score makes x_c=−8064, hence x_a=x_c; the joint upper of f_a−f_b becomes exactly −624. The ordinary pair path a→b is still absent and the independent per-site interval of a still too wide. Thus an inexpensive third-site anchor can certify a comparison without either candidate's read, genuinely refuting the stronger joint-certificate witness assumption for actual low-bit Euclidean records, not just an abstract constraint model. If the cost of a is arbitrarily large and c's read cost is one, the independent-witness routine can be arbitrarily more expensive than the joint optimum here unless it deliberately uses external anchor refinements. This is why the competitive scope in §3 is explicit.

### Replay results

Run `node A1-shared-residual-difference-closure-replay.js` and compare compact JSON. There are 55,748 exact assertions. 48 independent small difference-constraint banks exhaustively enumerate 15,960 possible integer residual vectors and 3,074 feasible ones, checking each coordinate extremum and every directed pair difference against the formula; explicit shortest-distance potentials independently attain all pair extrema. Six genuine shared-residual stocks n=2,4,8,16,32,64 contain 126 actual integer sites, 120 scalar metadata edges of weight zero and 2,667 actual pair comparisons; independent per-site intervals certify zero comparisons, whereas all 2,667 are jointly certified by path/closure, and all required winner inequalities are free. 32 mixed actual low-bit stocks (240 sites, 288 metadata edges including 37 zero, 800 pair comparisons) have 69 independently certified comparisons versus 222 from residual-path/closure bounds; 44 vs 95 winner/competitor inequalities. These mixed banks happen not to benefit from propagating marginal bounds beyond path bounds; the explicit third-site physical control above provides that deliberately nontrivial additional joint closure (upper 15504→−624). All are exact score/certificate controls, not measured wall-clock or recall benchmarks.
