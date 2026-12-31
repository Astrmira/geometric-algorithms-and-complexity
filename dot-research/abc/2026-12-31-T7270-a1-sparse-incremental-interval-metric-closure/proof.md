# A1 — Sparse exact interval-metric score closure, with local incremental probes

## Model

This is the computational companion to A1-interval-stock-metric-ranked-certificates. The stock has finitely many labels n≥2, a connected undirected graph of **valid upper distance bounds** with positive edge weights, and a (possibly different) sparse undirected graph of **valid lower distance bounds**. Distinct stock distances also have a common known lower bound a0>0; the sparse lower edge bounds are at least that baseline. Thus distances not assigned a special lower bound have lower bound a0, and unspecified upper bounds are bounded by connected upper paths. The metric-completion model is feasible. Query distances have finite nonnegative closed intervals [l_i,u_i] that are jointly feasible. An exact probe may reveal f_a to any stock point. This is the metadata-only possible-metrics contract, not a claim of necessity in actual known Euclidean geometry.

The earlier exact theorem uses the upper shortest-path metric D and the closed lower matrix
 M_ab=max(0, max_{j,k}(A_jk−D_aj−D_bk)),
where A_jk is the lower-bound table including the default baseline. Tight query intervals are
 U_i=min_j(u_j+D_ij),
 L_i=max(0, max_j(l_j−D_ij), max_j(M_ij−U_j)).
Here we show these exact endpoints require **no explicit all-pairs D or M table**.

## 1. Two sparse graph passes

The upper endpoint formula is precisely a multi-source shortest-path computation on the upper graph (initial value u_j at every vertex j). Edge weights are nonnegative and finite; all original query upper bounds are nonnegative. The resulting U is 1-Lipschitz relative to D, so min_j(U_j+D_jb)=U_b for every b.

For the lower closure, expand the M formula:
 max_j(M_ij−U_j)
 = max(−min_j U_j, max_{a,b,j}(A_ab−D_ia−D_jb−U_j))
 = max(−min_j U_j, max_{a,b}(A_ab−D_ia−U_b)).
The first term is nonpositive and disappears in the outer maximum with zero. The second equality uses the preceding Lipschitz closure. For the *specified sparse lower edges* define a local seed
 h_a=max(0,l_a,max_{b:ab is a specified lower edge}(A_ab−U_b)).
Treat the maximum over no lower neighbors as absent. Then their entire contribution, together with l, is
 L_i^s=max(0,max_a(h_a−D_ia)).
This is exactly a second multi-source shortest-path calculation on the same upper graph, using negative initial offsets −h_a and negating the resulting minima before clamping at zero. To use textbook Dijkstra with nonnegative initial values, shift every initial offset by H≥max h_a, and undo the shift afterwards. Equivalently use a maximum heap, sending a label minus edge weight, clamped at zero. Scanning each special lower edge in both directions once computes all h seeds.

It remains to include the complete baseline A_ab≥a0 for a≠b, without materializing its n(n−1) entries. Baseline contribution to L_i is max_{a≠b}(a0−D_ia−U_b). For every a≠i it is nonpositive, since D_ia≥a0 by feasibility and U_b≥0. For a=i it equals a0−min_{b≠i}U_b. Therefore the exact endpoint is simply
 L_i=max(L_i^s,0,a0−min_{b≠i}U_b).
This expression treats the complete baseline contribution lazily and correctly includes it even at special lower edges (their additional constraints are already handled separately). Maintain the least and second least U entries, counting different labels rather than different values. The excluded minimum for each i is either the ordinary least or, if i is the label realizing that chosen least, the second entry; ties cause no problem. With n=1 the baseline has no pair and is omitted. A case with a0=0 can use pseudometric completion with coincident labels as separately defined; the primary theorem keeps labels distinct.

For n stock points, e_U upper edges and e_L specified lower edges, two multi-source Dijkstra passes plus the local seed scan take O((n+e_U) log(2+n)+e_L) ordinary arithmetic/heap time, plus O(n) memory beyond sparse metadata. No pairwise metric matrices are required. Exact shortest path arithmetic needs enough precision for the input bounds, not assumed finite machine rounding.

## 2. Local incremental exact reads

Initially retain U,h,L^s and a binary tournament tree of the top two U label/value pairs. On a genuine exact probe at label a with value f_a, replace l_a and u_a by f_a. All feasible score sets shrink; in particular the upper endpoint never increases. Run the upper graph decrease relaxation starting with candidate f_a at a, discarding a candidate that is no smaller than the currently stored U. This yields the exact new U because the previous U was already the shortest-path envelope of all old upper sources, and we have added precisely the new improved source at a. Keeping the old u_a source is harmless (the new value is no larger).

For each genuinely decreased U_j, update its top-two tournament entry and scan its incident lower edges j−i: the candidate contribution A_ij−U_j to h_i only increases. Thus h_i can be updated by a maximum with this new candidate; no deletion or recomputation of earlier maxima is needed. Also update h_a by max(h_a,f_a), since the actual revealed score increases its original lower bound. All other h entries unchanged. Collect the seeds where h really increased.

The exact sparse lower envelope L^s is a maximum of seeds minus D distances, clamped at zero. Since seed contributions only increase, propagate from the increased seeds via a max heap on the upper graph (subtract edge weight per step). Discard any candidate not strictly exceeding the currently stored L^s. The previous envelope can be retained as an initial state, and only new improved seeds matter. Finally the complete-baseline term is obtained on demand from the maintained top two U minima, with no dense pair scan.

## 3. Affected-region bound

The two incremental passes can use ordinary indexed binary heaps (or lazy heaps with stale entries discarded). In the upper pass, every truly improved vertex is finalized once in order of increasing new tentative upper value. A path reaching a vertex with candidate ≥old U cannot improve an onward neighbor via that path, because old U_j≤old U_i+w_ij. Thus it is safe not to expand nonimproving vertices. Standard nonnegative-edge Dijkstra ordering guarantees first valid finalized value is optimal. For the lower pass the symmetric argument uses old L^s_j≥old L^s_i−w_ij (this envelope is D-Lipschitz even after clamping) and max-heap expansion with nonnegative decrements; a nonimproving label cannot improve a neighbor along that path. All increased seeds are supplied together before the lower pass. A truly changed vertex is finalized once; ties do not require expansion. Zero-weight edges would still work with strict improvement, though the distinct positive lower model excludes zero upper edges.

Define P_U as the set of vertices whose U genuinely decreases in the step, P_L the vertices whose sparse L^s genuinely increases, and H_+ the set of increased h seeds. Then the amount of upper-graph edge scanning on this step is exactly at most sum_{i∈P_U} deg_U(i)+sum_{i∈P_L} deg_U(i). The sparse lower metadata scan is at most sum_{i∈P_U} deg_L(i). There is one additional initial probe and at most |H_+| initial lower seed insertions. Tournament updates use O(log n) per member of P_U. Thus the bound, including heap overhead, is
 O((1+|P_U|+|H_+|+sum_{i∈P_U}(deg_U(i)+deg_L(i))+sum_{i∈P_L}deg_U(i)) log(2+n)).
It is separate from outputting all n score intervals, which necessarily costs n. At any chosen label the final L_i is O(1) from its stored sparse value and the tournament's exclusion minimum. A whole-heap update of candidate rank order in a separate search index may need additional work; this theorem only maintains exact query distance intervals, not end-to-end retrieval time. A background global-min change can affect many final baseline-adjusted L_i simultaneously, but has O(1) expression/query overhead and does not invalidate the sparse scan accounting.

A new proof cannot guarantee small affected sets. One localized family: n stock points on a line with adjacent upper/lower exact distance ten, a0=1, all actual query distances equal 10n (a genuine one-point metric extension; every stock distance is ≤10(n−1)<2·10n). Every prior interval is [10n−1,10n+1]. Reading one previously unread label tightens only itself in both sparse passes (neighbor distance ten exceeds the unit changes; lower edge sum constraints are inactive). This avoids a global scan even though all initial score intervals were nonsingleton. Conversely, stock on positions 0,1,…,n−1, exact adjacent upper edges one, one lower bound n−1 between endpoints and a0=1. These metadata force exact line distances. With broad prior intervals [0,2n] and query at 0, reading its zero distance improves all upper endpoints and all nonzero sparse lower endpoints, causing a global cascade. No universal sublinear worst-case claim is justified.

## 4. Independent replay

The native replay checks 180 small actual Manhattan metric stocks with connected sparse upper edges, separate lower edges, positive global baseline and external query. It constructs the complete D,M tables independently for every read state and compares every endpoint to the two sparse passes and local incremental updates. It verifies the two minima including tied values with a tournament, finalized changed vertices exactly by old/new coordinate comparison, and stale heap handling. Five large-aspect-in-score localized banks (n=16,32,64,128,256, three distinct reads each) and four global cascades (n=8,16,32,64) test opposite behaviors; their independent oracle recomputes all shortest-path envelopes and lower seeds from scratch (no full quartic M enumeration there). Counts: 189 banks, 1,018 reads, 9,246 exact endpoint checks, 15 localized reads and four global cascades, 1,725 upper label changes, 1,923 sparse lower label changes, 4,986+5,322 upper-graph edge scans by the two incremental phases, and 2,626 incident lower metadata scans. These are explicit finite controls of the mathematical mechanism, not production throughput measurements.

The exact pointwise rank comparison and offline certificate theorems of the preceding packet follow from the resulting tight L/U intervals without computing D/M for that comparison. If one needs the full offline per-probe witness sets, those pair quantities may still require additional computation; the present result does not claim an efficient offline optimizer. All statements apply to metadata-consistent possible metric completions and true distance observations, with safe numerical/metric conversion needed for floating cosine or approximate score kernels. No production library change or benchmark is made.
