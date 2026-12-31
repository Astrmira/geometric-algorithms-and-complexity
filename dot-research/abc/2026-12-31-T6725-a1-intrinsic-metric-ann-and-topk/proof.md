# A1: intrinsic metric packing version of weighted full-band navigation and top-k, with generic metric build and growing-dimension obstructions

## 1. General metric theorem and precise scope

Let P be n distinct labeled points in any genuine metric space (X,d), and allow an arbitrary q∈X, not necessarily in P. All required true distances are accessible as nonnegative real numbers (or their squares), on which exact arithmetic and comparisons are available. This is a metric-distance evaluation model, not an ordinal-only oracle. In particular the result needs no Euclidean coordinates or angular calculations. The query ambient space need not have bounded doubling dimension.

For ρ≥1 define the actual **data-stock** packing profile
    Π_P(ρ) = max over u∈P, r>0 of the maximum size of S⊂P∩B(u,ρr)
             whose distinct labels have pairwise distance >r.
This profile is finite (at most n) and nondecreasing. It depends only on the metric of P, not q. In a fixed-d Euclidean stock it is O_d(ρ^d), but in low-intrinsic-dimension stocks it can be much smaller regardless of coordinate dimension.

Set α=1−λ^(−2)>0, A≥64/α, M=2A+4 and κ=√(1+α/10), as in the previous continuous weight-balanced full-band construction. The following all transfer to this metric setting:

* The same canonical exact event hierarchy and actual continuous pair intervals, with at most n−1 positive events, mass-doubled parent chains of length at most floor(log₂ n), and ≤2(n−1)Π_P(2M) ordered interval records. An actual band row at scale s has size ≤Π_P(2M).
* For every q∈X, from every true original starting label, the same local-scale approximate-greedy route reaches a λ-nearest point within 1+floor(log₂ n) strict moves, even with any actual κ-approximate row minimum. Every bad move improves more than 3/4 of the true squared excess. The query uses O(Π_P(2M) [1+log((λ+1)/(λ−1))] log(n+2)) actual query-to-label distance evaluations; interval/ancestor metadata has the additional logarithmic factor described in the original proof. No ambient dimension enters these distance counts.
* All approximate radius count/report, weak top-k and rankwise-set results and the sparse post-seed event overlay transfer with the same geometric constants A,c,λ. Replace fixed-dimensional packing constants by the corresponding Π_P values (and fixed scale count). In particular for bounded P doubling and fixed ε, the rankwise-set output computation with a certified true 2-ANN seed costs O(log(n+2)+k) arithmetic/index/output operations and O(log(n+2)) real metric distance evaluations after the seed. With arbitrary initial graph source the already proved seed route still costs O(log²(n+2)) metadata. No sorted return order is promised without sorting output scores.
* A generic exact preprocessing algorithm uses O(n²) stock-pair distance evaluations, O(n² log(n+2)) arithmetic/index work and O(n²) temporary words, discarding the large pair array at the end. The final representation has the intrinsic packing bound above (times O(log A) for the optional sparse event overlay). The previously proved Euclidean near-linear theoretical build does **not** automatically transfer, because its exact dynamic closest-pair primitive was fixed-dimensional Euclidean. We give no general metric O(n log n) build claim without suitable extra primitives.

All these are static exact-index guarantees. They do not assert a near-linear dynamic-update recourse bound, practical high-dimensional performance, a bit-complexity statement, or novelty of general low-dimensional metric nearest-neighbor data structures. Cole–Gottlieb 2006 and earlier navigating-net literature already give intrinsic metric proximity methods; the consequence here is the preservation of the particular actual strict arbitrary-start full-band weighted route, record-count and top-k continuation when viewed as a metric construction.

## 2. Intrinsic doubling and local counting expansion

Suppose the finite metric P itself has doubling constant D: every radius-R ball centered at a point of P, restricted to P, can be covered by at most D balls of radius R/2 centered in P. Iterating the cover j=ceil(log₂(2ρ)) times covers a radius-ρr ball by at most D^j balls of radius ≤r/2, each with diameter ≤r and hence at most one member of a strictly >r-separated set. Thus
    Π_P(ρ) ≤ D^ceil(log₂(2ρ)).
Writing d_int=log₂ D, this is O_D(ρ^d_int). Only the doubling of the **data stock metric** is required: every center used for the packing estimates is a real stock label. A query can be an arbitrary point of a much larger space, as long as its distances obey the same triangle inequalities.

There is also a direct formulation for the stock's cardinality expansion constant C, defined by
    |B_P(x,2r)| ≤ C |B_P(x,r)|   for x∈P, r>0.
For any S⊂B_P(u,ρr) with pair separation >r, the original-stock balls B_P(y,r/2) for y∈S are pairwise disjoint. Every one satisfies
    B_P(u,ρr) ⊂ B_P(y,2ρr),
so by k=ceil(log₂(4ρ)) expansions,
    |B_P(y,r/2)| ≥ C^(−k)|B_P(u,ρr)|.
Their union is contained in B_P(u,(ρ+1/2)r)⊂B_P(u,2ρr), of size at most C|B_P(u,ρr)|. Summing the disjoint sizes proves
    Π_P(ρ) ≤ C^[1+ceil(log₂(4ρ))].
This bound uses expansion of P, not of its active nets, which can have quite different local cardinality growth.

More locally, for any such ball and separated set,
    |S| ≤ |B_P(u,(ρ+1/2)r)| / min_{y∈S}|B_P(y,r/2)|.
Equivalently sum the actual local disjoint-ball masses, without assuming a single global C. This gives a genuine data-dependent localized packing account: each dropping label can be charged by its own pre-event local ball population; each query scan can be charged by its own local band output, rather than multiplying by a high ambient dimension. It is not an algorithm to infer the expansion profile from an unexamined index, or an empirical promise for vector embeddings. In particular large local packing can genuinely occur.

## 3. Event coverage and actual interval record bound in the metric

The canonical rule is unchanged. At stage i compute the true minimum distance δ_i of distinct active labels and t_(i+1)=max(2t_i,δ_i). Greedily retain a maximal set of labels separated strictly by >t_(i+1) in descending pre-event cluster weight, fixed label ties; drop the rest to an earlier retained actual neighbor within t_(i+1). Each stage drops at least one label, each dropped mass is at most its parent's pre-stage mass, and that parent receives at least double the dropped cluster mass. No Euclidean assumption enters. Positive event radii at least double; compressed parent drops strictly increase.

For s∈[t_i,t_(i+1)), define N(s)=N_i. At equality use the NEW net. If t_(i+1)=δ_i≥2t_i then the actual N_i separation is δ_i>s. If t_(i+1)=2t_i then δ_i>t_i>s/2. Thus N(s) is always >s/2-separated, including long empty aspect gaps. Before any event T=t_(i+1), the entire pre-event N_i is >T/2-separated. Along a true parent chain, each move has length at most its event radius. Triangle inequality and the finite doubling series give d(x,anc(x,s))<2s, including exact event equality; for s=0 the ancestor is x. This proof holds for every metric.

Every unordered actual pair with length L has live band interval
    [L/M,L/(A−4)] ∩[0,T_*),
where T_* is its earlier endpoint drop. Store iff L<M T_*, with a closed lower endpoint and an upper endpoint open exactly when clipped at T_*. This uses real metric lengths directly (squares give equivalent endpoint tests). Charge such a pair to its earlier-dropping endpoint u (fixed tie order for simultaneous drops). All charged partners for u at T_* belong to the same full pre-event N_i, because both endpoints survive until T_*; that set is >T_*/2-separated. All partner distances from u are <M T_*. Therefore at most Π_P(2M) partners are charged to u, giving ≤2(n−1)Π_P(2M) directed interval records in total. This uses the stronger pre-event separation; a weaker N(T_*/2) accounting would give Π_P(4M). At any live row scale s, the actual targets lie within M s of the source in a >s/2-separated stock, so the row count is also at most Π_P(2M). Centered interval trees, open-endpoint tests, child prefix arrays and sparse state arrays use only arithmetic/index operations, unchanged.

For local data-dependent reporting, the actual record bound can instead sum the packing counts in each individual pre-event ball B_P(u,M T_drop(u)); candidate-distance counts of a query can sum the encountered actual row target sizes. Global Π_P is only a uniform upper bound.

## 4. All-query metric progress and the ancestor charge

The original proof's score inequalities use only triangle inequality. For completeness let p be any fixed true nearest label and r=d(q,p). At a bad source x with d_x>λr, true L=d(x,p) lies strictly between d_x(1−1/λ) and d_x(1+1/λ). Query local scales beginning d_x(1−1/λ)/A and doubling while at most d_x(1+1/λ)/A. One queried scale s_x satisfies As_x≤L<2As_x. The actual ancestor centers c=anc(x,s_x) and b=anc(p,s_x) are distinct: their distances to x,p are each <2s_x and L≥As_x>4s_x. By the metric triangle inequalities, their mutual distance differs from L by less than 4s_x. Therefore b is an actual live target of c's queried band and has
    d(q,b)<r+2s_x≤r+4d_x/A.
Any chosen actual κ-approximate minimum y satisfies d_y≤κd(q,b). As before
    κ(1/λ+4/A)≤(1+α/20)(1−7α/16)<1,
so every such bad-source choice strictly decreases d_x. Squaring the scalar metric distances gives
    d_x²−d_y² > (d_x²−r²) − [(α/10)+(1+α/10)(8/A+16/A²)]d_x²
               > 3(d_x²−r²)/4.
No Euclidean inner product or squared-distance triangle assumption is used; the triangle inequality is applied to ordinary distances first.

If the next source y remains bad, then λr<d_y<κ(r+4d_x/A). Since λ−κ≥9α/20, the same scalar bounds give r/d_x<7/48<1/6 and d_y/d_x<231/960<1/4. From metric triangle,
    d(y,p)≤d_y+r<5d_x/12,
    d(x,p)≥d_x−r>5d_x/6,
so d(y,p)<d(x,p)/2. The proof's selected scale s_y< s_x even if the respective local query scale lists have different origins. If anc(p,s_y)=anc(p,s_x)=b, then d_y≤κd(q,b)<κ(r+4d_y/A)<d_y because y is bad and b's now-finer covering displacement is <2s_y, a contradiction. Therefore every bad-to-bad move consumes a distinct reversed parent step on the same actual p chain, giving the original logarithmic horizon. Empty/nonimproving stops cannot be bad. Once good any further true strict move stays good. This includes nearest ties, a query equal to a stock label, and interval/actual event endpoint ties.

Metric packing controls each row's actual score count. All algorithmic scale generation uses only the present actual score and arithmetic, not an unknown r or global aspect scales.

## 5. Metric top-k and sparse event index transfer

Every ingredient of the earlier gap weak/rankwise-set argument is metric:
* actual cluster radius ≤2s and true source/center triangle bounds;
* count of clusters whose centers lie within R+2s of q, s=cR, giving an exact lower inclusion for radius R and upper inclusion for R+4s;
* absence of any desired distinct center at pair distance ≤s/2, by metric packing separation, and real interval queries covering all bounded relevant center lengths;
* adjacent NO/YES actual event index search, even without monotonicity, then use stronger pre-event separation >T/2 across a huge gap and actual center triangle bounds to retrieve all N_i centers within U=R_(i+1)+5T;
* lower NO implies t_i<c r_k; center-ordered clusters yield d_out(j)≤r_j+4t_i. Every true label strictly closer than r_k−4t_i lies in a fully taken cluster before the last center, as already proved; sorting the returned set distances therefore has rankwise factor A/(A−64) for sufficiently large A. Last-root NO uses metric diameter≤4t_h and the nearest-distance triangle bound.

All these steps transfer word for word with d replacing Euclidean norm, and exact distance boundaries and right-continuous drop times unchanged. Their candidate-count bounds use Π_P(2M) per queried band and O(log(A+2)) bands. The sparse post-seed overlay stores neighbors within K t_i (K=ceil(3A/16+4)), ≤Π_P(K) per active exact-event row by its strict separation >t_i. Every such unordered pair existed in the same actual interval graph and is reused at O(log(K+2)) true event radii; total sparse row data O(n Π_P(2M) log(K+2)). State mass storage/pointers and all three endpoint-preserving searches are metric-independent. For fixed intrinsic doubling (or bounded cardinality expansion) and fixed ε, these quantities are constants times n, and the earlier post-seed O(log n+k) operations and true-distance O(log n) bounds follow. In large-packing stocks the constants cannot be treated as independent of n.

The preceding fixed-event randomized tie recourse proof likewise uses only path priority and local packing (replace degree 5^d by Π_P(2)); with fixed doubling dimension the expected polynomial-in-mass-level path radius bounds transfer. This does not repair global dynamic recourse across event radius changes, even for line metrics. The deterministic canonical linear record-recourse counterexample and all static-vs-dynamic distinctions remain.

## 6. Generic metric exact build by one sorted pair scan

We do not invoke a Euclidean closest-pair structure for arbitrary metric distances. There is a simpler exact preprocessing bound sufficient to make the generic theorem algorithmic. Compute all n(n−1)/2 actual stock-pair distances once and sort the unordered pair records by distance, with fixed label ties. Maintain the active-label flags and weights, and a cursor into this sorted array.

Initially t_0=0. All subsequent active sets are obtained by deletions only. At a stage with current radius t_i, no pair of length ≤t_i can still have both labels active, by the exact net separation invariant. Skip cursor records with an inactive endpoint until the first still-active pair. Its true distance is exactly current δ_i: every earlier cursor-consumed pair either had one inactive endpoint (forever) or had already been inspected at an earlier event radius ≤t_i (cannot now be active-active). Ties in pair distance cause no ambiguity; keep the minimum eligible record, and set T=max(2t_i,δ_i).

Advance the cursor through **all** pair records of length ≤T, including equality. Keep only their active-active edges in the current true conflict graph. This gives every conflict edge, since no active pair could have been missed in a previously consumed record. Process its nontrivial complete connected components locally in descending pre-event weight and fixed label ties, choose exact earliest true retained neighbor, and update retained and dropped labels as in the prior output-sensitive component proof. Isolated active labels never need processing. Each chosen component is unaffected by other components, so this reproduces precisely the original global order's net, parents and weights. At least one edge occurs and one label drops. Advance to T; no pair before the cursor can ever need reconsideration.

Every sorted pair is inspected or skipped once, and total recorded conflict edges are ≤the original pair count. Local component discovery and sorting are bounded by O(n² log(n+2)) even without a packing assumption (or O(log n) per processed label with intrinsic packing); there are at most n−1 stages. Scan the original sorted pair array once afterward to form exactly the nonempty live intervals using their actual earlier endpoint drops. The stored interval lists use intrinsic packing, and their presorted endpoint construction takes at most O(n² log(n+2)) further operations because there are at most n(n−1) ordered intervals. For fixed A, optional sparse event state construction likewise costs O(n² log(n+2)) in a worst-case generic metric when enumerated by paired event appearance; if A grows, retain the extra O(log(A+2)) per-pair appearance factor. For bounded packing and fixed A it is O(n log n). Final mass/tree/event/interval metadata can discard the original stock-pair array.

The result is O(n²) actual stock-distance evaluations, O(n² log(n+2)) arithmetic/index preprocessing operations, and O(n²) temporary words. This uses only exact real scalar ordering/distance arithmetic, no dyadic aspect loops. The older O(n³) streaming naive metric construction with no quadratic pair cache remains a lower-temporary-storage option. For metrics supporting both efficient exact dynamic closest-pair maintenance and dynamic constant-factor actual-neighbor queries, the earlier output-sensitive builder and ball-report reduction can be used with intrinsic packing; no blanket existence of those efficient metric primitives is asserted here.

## 7. Why growing intrinsic dimension cannot be ignored

Consider the stock P={p_1,...,p_n} with all distinct pair distances 2. An opaque external query has true distances 1 to one hidden p_j and 2 to every other label. This defines a genuine metric extension: all triangles obey the ordinary triangle inequalities (one may place all n possible query points simultaneously, at distance 2 except their matched short p_j distances). For any λ<2, the only acceptable approximate answer is p_j. The preprocessed stock metric is identical for all choices.

In the **black-box query score oracle** model, any deterministic algorithm querying t<n−1 distinct labels can encounter the all-far transcript and cannot distinguish the n−t unseen possibilities; one final unseen-label guess can succeed for at most one. Under uniformly random hidden j, any algorithm using at most t distinct adaptive score requests succeeds with probability at most (t+1)/n. Fix random coins and follow its no-hit branch to length t0≤n (duplicate requests do not help); adaptivity before the first hit sees identical scores. The same success bound (t0+1)/n holds for that deterministic branch strategy, and its expected number of requests over uniform j is at least
    (1/n) sum_(a=1)^t0 a + (1−t0/n)t0
    = t0−t0(t0−1)/(2n) ≥ t0/2.
Averaging over coins implies any randomized algorithm with success at least 2/3 for each query has worst-case expected Ω(n) score requests (at least n/3−1/2 under this distribution). The query is opaque and gives no separate coordinate, label-ID association, or side information about j. For a larger fixed λ the same construction uses a common far/stock distance D>λ and near distance 1; the short edges may be taken as a matching so triangle inequalities still hold. The intrinsic doubling constant of the equilateral stock, using data centers, is n at its full scale, and Π_P(ρ)=n for ρ≥2.

A corresponding physical high-ambient-dimensional Euclidean example needs no abstract metric realizability assumption. Let p_i=2e_i∈R^n and q_j=e_j. Then d(q_j,p_j)=1 and all other distances are √5. For every λ<√5, including factor 2, every other label is bad and all their true distances are equal; the only strictly improving actual arc from any p_i with i≠j goes directly to p_j. Hence any fixed directed actual all-query strict λ-sink graph on this stock **must contain every ordered edge i→j**, a complete graph. For arbitrary fixed λ one may use q_j=(2−η)e_j with sufficiently small η>0, giving true near distance η and common far distance √((2−η)²+4). This is a genuine growing-dimension degree/explicit edge obstruction for strict sink graphs. It does not prove a coordinate-aware ANN time lower bound: in this particular Euclidean example the query coordinates may directly reveal j. Nor does it forbid implicit compressed graph representations. The black-box score lower bound and the fixed physical arc lower bound are separate precise statements.

## 8. Independent native metric controls

The replay constructs six genuine finite metric families, not just distance tables without metric checks: Manhattan and Chebyshev grids with external locations, a weighted tree path metric with edges 2^128 and 2^256 and external ambient vertices, a weighted cycle-geodesic stock, an ultrametric with scale powers 2^50 (data-stock cardinality expansion C=2), and the equilateral spike family. It independently verifies all stock triangle inequalities and all query-to-stock pair triangle inequalities, computes exact cardinality expansion C over the finite possible threshold states, and checks the corresponding packing estimates and stronger actual pre-event separation. Exact squared metric distances are rational/integer throughout.

The canonical naive all-pair event hierarchy and the new sorted-pair conflict schedule are independently implemented and required to match every actual stage event, selected labels, all weights, actual drop parents and equality boundaries. All actual interval stabbing answers continue to be checked against physical metric membership. For λ=2 each true query and every original start row is inspected, and EVERY qualifying κ-approximate minimum is tested for >3/4 true excess progress and the bad-to-bad nearest-ancestor chain bound. The same independently controlled metric rankwise top-k / sparse count overlay runs from actual seeds, with all metric score evaluations dependent only on the distance oracle. Lower controls also directly evaluate the physical Euclidean high-dimensional examples and equilateral metric forced edges, and the exact no-hit transcript budget count.

Six banks, 147 actual data labels, 242 genuine external/internal query metric rows; 97,563 stock-triangle checks and 162,675 query-triangle checks. 1,792 sorted stock pairs, 1,701 consumed cursor records before completion, 403 actual conflict pairs, 69 conflict components and 31 exact matched canonical stages. 6,163 actual query/start rows, 5,426 bad rows, 5,466 qualifying approximate moves (all true-progress certified) and 2,237 bad-to-bad ancestor transitions. 2,276 actual ordered live interval records, 141 checked intrinsic packing bounds. 1,694 top-k requests, 18,536 metric rankwise/weak factor checks, 10,716 exact early rank inclusions, 1,043 exact zero ranks, 476 huge squared-event-gap checks, 4,774 exact sparse count tests and 75 missing-state exact count tests. All pass. Separate lower suite n=2,4,8,16,32,64: 5,334 forced metric directed edges and 5,334 forced actual Euclidean directed edges, 126 exact oracle no-hit budget controls. These are finite correctness controls, not measured high-dimensional speed or a proof of a general coordinate lower bound.

Files: proof.md, replay.js, data.json.
