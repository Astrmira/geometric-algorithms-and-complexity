# 290. Compressed global rank-k elementary dictionary and linear-in-k sampled conflict storage

The deletion-tree lookup of 284/287 is needed when the query demands a certificate empty of one *specified* remaining candidate-deleted stock P without S. For the sampled top-k search problem of 287 this is stronger than needed: we only need the whole shrunken ball at the sample's kth distance to be covered, and all sample labels in its interior are already in the sample top-k candidate set. The arbitrary-center common-site theorem 288 and the sharp general sampling-with-removal bound 289 now allow us to keep only ONE optimizer region per angular direction even when the deletion budget is k-1.

We prove first a global shallow-elementary dictionary of O_d((1-eta)^(-(d-1)/2)) regions per site, INDEPENDENT OF k in the output size, covering shrunk balls of queries of rank at most k at that site. Then for a random m-site sample Q⊂P of N arbitrary distinct Euclidean sites we obtain expected conflict-label storage O_d(A(d+k)N), A=O_d((1-eta)^(-(d-1)/2)), with only O_d(m A) region metadata and no stored deletion trees. Uniform raw-vector distance counts and exact-or-approximate top-k guarantees follow as in 287. The construction still solves tolerant optimization problems, and is not claimed competitive with classical fixed-dimensional ANN algorithms or measured on a production system.

## 1. Union of rank-k relative cells and a global optimizer palette

Fix a stock Q of m distinct sites and p∈Q. Translate p to zero. For every other label q let its ordinary Voronoi constraint be h_q·a<=b_q with h_q=2(q-p), b_q=||q-p||²>0. Put b=k-1, 1<=k<=m. For all deletion sets D⊂Q without {p} with |D|<=b, let C_D be the corresponding closed relative Voronoi polyhedron with those constraints removed. Every C_D contains zero strictly irrespective of affine spanning, and their union

    C^{(b)} = union_{|D|<=b} C_D

is exactly the set of relative query positions y for which at most b sample labels are strictly closer to the query x=p+y than p is. This follows from the exact strict inequality for distance comparisons; nearest/cutoff ties are not counted as closer.

For each fixed angular program of 288 (one of the low narrow cones or one of the high midpoint directions), solve the symbolic positive Lorentz optimization of 282 on every C_D with the same permanent hard constraints. Compare values by their eventual quadratic polynomials and retain only the SINGLE greatest value and one witnessing affine optimizer a(T)=a_0+T a_1 from a component attaining it. At equal values choose an arbitrary witness by a deterministic index convention; no cross-component uniqueness is required. Since the component family is finite, their value comparisons eventually stabilize and the chosen optimizer really maximizes this objective over the entire UNION of their boxed center sets for all sufficiently large numerical T.

If the selected slope vanishes retain the elementary ball B(p+a_0,||a_0||). Otherwise retain the actual through-site open halfspace a_1·(z-p)>0 in the selected component's recession direction. It is empty of the retained sample stock Q without D for the witnessing component. Effects on deleted labels are allowed, so the original sample stock has at most b strictly interior labels of this region. It is a physically valid shallow region, not necessarily a true original Delaunay vertex/facet region.

The arbitrary nonconvex common-site theorem of 288 section 6 now applies exactly to C^{(b)}. The O_d(A) retained regions, one per direction at p, together cover every full open B(x,eta||x-p||) for any query x whose relative position is in C^{(b)}, i.e. p has at most k-1 strictly closer labels. Each whole target lies in the union of at most d of the same per-site list, by inversion and Helly. The proof of 288 did NOT require the optimal low or midpoint center and the target to lie in the same convex deletion cell: its reversed-Lorentz product bound requires only that the peak norm value dominate that target's norm value. That mathematical strengthening is what makes globally compressing the deletion trees sound. It would be unjustified to compress the older same-cell support-pair proof of 281 by this argument alone.

Pointedness or robust remaining affine spanning is not required for this elementary cover. If one separately wants all dictionary entries to be actual full-dimensional shallow Delaunay regions of their selected remaining substocks, one can under the robust rank condition perform the true constant-size replacement of 278, retaining the same angular exponent and each region's b-shallow emptiness. But different selected regions may correspond to different D; we do not claim all share an arbitrary query-deletion set S, and the true replacements are not used for the storage/conflict-sampling bounds below.

## 2. Sharpness of the angular exponent in this shallow-elementary model

Even allowing up to b=k-1 closer sample labels cannot improve the worst-case delta-exponent for common-site tangent-ball union covers if the stock is allowed to grow with k. Let p=0. Choose a sufficiently fine angular net of unit directions u, of angular covering radius at most sqrt(delta)/8, and along each u put k distinct other old sites

    q_{u,j}=2(1+e_j)u,       0<e_1< ... <e_k<=delta/64.

These sites are all distinct across direction and within each bundle. The associated relative halfspaces are u·a<=1+e_j. Deleting at most k-1 labels leaves at least one constraint in EVERY direction bundle. Thus every a in the deletion-union center set satisfies u·a<=1+delta/64 for every net direction, implying

    ||a|| <= (1+delta/64)/cos(sqrt(delta)/8) <= 1+delta/32

for 0<delta<1. The last inequality follows, for example, from cos(sqrt(delta)/8)>=1-delta/128. All unit vectors y are feasible in every undeleted original cell since the right-hand sides exceed one. No nonzero recession halfspace occurs because all these cells are uniformly bounded.

To cover every B(y,eta) with ||y||=1, a finite union of selected tangent balls must cover the radial limit point (1+eta)y by their closed closures. The responsible center a must have a·y>=(1+eta)/2=1-delta/2, hence its direction has cosine at least (1-delta/2)/(1+delta/32)>=1-(17/32)delta. Its possible y lie in a spherical cap of angular radius O(sqrt(delta)); the surface measure of such a cap is O_d(delta^((d-1)/2)) for small delta. Covering the whole sphere requires Omega_d(delta^(-(d-1)/2)) such regions. For delta bounded away from zero the lower is just a dimension-dependent constant. This is an angular-exponent lower for actual shallow elementary tangent balls incident to the same p, not an all-N,k lower or a general nearest-neighbor-search lower bound. The bundle stock affinely spans and may use arbitrary genuine real coordinates; no robust general position is required for this lower.

## 3. Two exact preprocessing algorithms for the global tolerant optimizer

The deletion-tree method of 284 captures all distinct affine optimizers attained by deleting at most b constraints, with at most H_k=sum_{i=0}^{k-1} d^i nodes. Each node's symbolic solve costs expected O_d(m+1) by 282. Traverse this search tree to find the largest value and discard its intermediate nodes once the winner and its component are known. No deletion tree needs to be stored in the final compressed dictionary.

There is also a directly polynomial-in-m construction with no exponential k factor, though a higher fixed-dimensional exponent in m. For the given direction, enumerate all independent candidate active row subsets of size <=d from ALL original optional inequalities and the dimension-only permanent hard box/cone faces. For each E solve the square linear stationarity system of 282,

    E a=f(T),   h_j^T Q a=0 for a basis of ker E,

where Q here denotes the fixed Lorentz quadratic matrix. If nonsingular this gives a(T)=a_0+T a_1. Keep the candidate if it is eventually feasible for every hard constraint, has positive future Lorentz value, and violates at most b of the original optional inequalities in eventual affine sign. Every retained candidate is genuinely feasible for one allowed deletion component (the labels it eventually violates may be removed), for all sufficiently large real T. Conversely any optimal positive component optimizer is a stationary solution for its actual active face, and the Lorentz timelike argument of 282 shows its corresponding system is nonsingular. Thus the global eventual optimum occurs among these enumerated candidates. Choose the greatest quadratic value exactly.

At most O_d(m^d) row subsets are tested, each with constant-size linear solving and O_d(m) hard/optional sign scans, total O_d(m^{d+1}+1), independent of exponential k. One may then use the cheaper chosen strategy for these parameter regimes. Neither minimizes a numerical large-box radius nor performs a nonlinear stationarity solve. Both are genuine exact real-arithmetic constructions, not optimized production implementations of LP with violations. Classical fixed-dimensional linear programming with violations has more specialized algorithms (e.g. Chan, *Low-Dimensional Linear Programming with Violations*, https://doi.org/10.1137/S0097539703439404); we do not automatically transfer those bounds to this Lorentz objective.

## 4. Random-sample conflict storage via the general removal theorem

Let P contain N distinct original points, sample Q uniformly without replacement with |Q|=m>=k, and build the above compressed dictionary for Q. For each site/direction retain its ONE selected global optimizer region and its complete list of unsampled labels P without Q lying strictly inside. As in 286, true finite ball conflicts are exact eventual LP-type violators and true recession halfspace conflicts are included in them. This statement is about the elementary region itself, not its larger actual Delaunay replacements.

Conditional on p∈Q, the m-1 other sample labels are a uniform r=m-1 subset R of its M=N-1 original optional constraints. The winner a is one optimizer of R after deleting at most b=k-1 constraints, with arbitrary witness and ties allowed. The abstract violator-space theorem of 289 gives

    E[max_{|D|<=b} |V(R without D)|] <= 8(d+b) M/r   (r>=1),

and for r>=4(d+b) the UNSAMPLED tail

    Pr(max_{|D|<=b} |V(R without D) without R| >= h)
         <= 8^(d+b) exp(-r h/(2M)).                           (1)

These hold irrespective of the optimizer's degeneracy, choice of deletion rule, or noncanonical tree path. There is no factor H_k in this bound. As the selected optimizer's unsampled physical list is contained in this maximum, its expected length is O_d(k N/m) for m>=2 (using m/(m-1)<=2), capped deterministically by N-m. If m=1 then k=1 and the trivial length bound N-1 suffices. For m=N all stored unsampled lists are empty. Summing over m sites and A directions with the conditional sampling membership accounting of 286 yields

    E total stored conflict-label incidences = O(A (d+k) N).    (2)

Thus for fixed d,eta the expected total grows only linearly with k, instead of the old W_k exponential output factor in 287. In addition to P's own stored vectors and the sample, the region metadata is O(m A), and no deletion tree or mask of size k per stored list is needed for queries. A witnessing component's actual deletion mask can be retained if desired to audit sample emptiness, at additional O(m A k) label storage; it is not used by the query search rule. Repeated list labels are counted in (2) and may optionally be deduplicated; this is not a physical disk/cache count.

For beta∈(0,1) and r>=4(d+b), put

    h_beta = ceil((2(N-1)/(m-1))[(d+b)ln 8 + ln(m A/beta)]).

Using (1) conditionally on p∈Q, with probability at least 1-beta over the ONE sample, EVERY stored unsampled conflict list has size less than h_beta, also at most N-m. This event is uniform over all future queries because we union bound over all m A stored programs, not over a distribution of selected query sites. For smaller r use the deterministic N-m bound. Base optimization randomness does not alter correctness or void the bound, since (1) controls the maximum over all allowed deletions.

Build by choosing the winner for each program and then scanning P without Q ONE TIME to produce its one true conflict list. Combining the expected deletion-tree optimizer work and ordinary conflict scan work gives O_d(A m (m H_k + N)) expected arithmetic. The direct polynomial enumeration option gives O_d(A m (m^{d+1}+N)) arithmetic instead. One may select the smaller method for the relevant parameters. The important difference from 287 is that neither final storage nor conflict reporting scans multiply by H_k; the intermediate winner search may still have its explicit build-time factor. We do not assume free listing of any conflict range or any external index.

## 5. Query: exact top-k or certified kth-radius approximation, without deletion retrieval

For query x find an exact top-k set T_Q of the sample Q (for example via m brute sample distance evaluations and selection), and choose its farthest p. Let D_Q=d_k(x,Q)=||x-p||. If D_Q=0 the distinct-label k=1 query is exact trivially. Otherwise p has at most k-1 strictly closer sample labels. By section 1 its one already stored compressed palette of O(A) elementary regions covers the entire open B(x,eta D_Q). We do NOT need to retrieve a separate ordinary dictionary of Q without the other selected sample labels, and do not assume the global selected regions' deleted sample masks are all contained in that particular set. The coverage theorem is directly for the UNION of all allowed deletion cells.

Apply the exact fixed-radius subcover primitive of 283 to those O(A) regions, with expected O_d(A+1) metadata/geometry work, obtaining at most d chosen covering regions. This does not require these regions to be empty of all Q, because inversion and Helly concern their shapes and common site alone. Their stored unsampled lists have the true physical open-interior conflicts with P without Q.

Scan ONLY those at-most-d lists and combine all their unsampled labels with the already computed sample top-k T_Q. All original labels with distance strictly less than eta D_Q are included in this candidate bank: unsampled such labels are covered and listed, while all sample such labels have strictly smaller distance than D_Q and hence are already in T_Q. This last point is why the compressed global palette is safe even if some shallow regions contain sample labels omitted from T_Q; their sample conflicts were never used to certify emptiness of Q without S, and sample labels outside T_Q cannot be inside the strict shrunk target.

Select the k nearest distinct candidate labels and let D be their greatest distance. Because T_Q was included, D<=D_Q. If D<=eta D_Q, the returned set is an EXACT top-k set of P up to cutoff ties: any omitted strictly closer label is within the open target and would have been included; at equality unlisted labels can tie but not be strictly closer. For D<eta D_Q all labels at the returned cutoff lie in the candidate bank, so one may use an arbitrary external tie convention among them. If D>eta D_Q, fewer than k original labels have distance strictly below eta D_Q, hence

    d_k(x,P) >= eta D_Q,      D <= D_Q <= d_k(x,P)/eta.

This second branch is certified kth-radius/approximate selection quality, not exact membership or individual earlier-rank accuracy. Every unselected original label has distance at least eta D_Q. The branch might coincide with an exact answer without detecting that fact.

Thus the exact-or-approximate correctness is deterministic for any sample and its exactly built compressed index. Only storage and distance-count budgets depend on sample randomness. Given a true sample top-k oracle, there is no rank-deletion lookup at query time. With a brute m-sample scan, on the uniform list-tail event the total number of exact vector-distance evaluations is at most

    m + d min(N-m,h_beta),

plus exact ordinary top-k selection and metadata work O_d(A+1). The clearance parameter enters metadata and storage and the logarithm of h_beta, not a multiplicative A or H_k in the scanned vector count. As throughout 283–287, these are vector-label and arithmetic-operation bounds, not physical storage page I/O, cache or latency guarantees.

If an application specifically wants a certificate for an arbitrary candidate set T relative to P without S where S=T without its farthest p, use 284 instead. Its selected regions share that actual allowed deletion set and yield the stronger direct lower bound on the remaining stock. The compressed global palette trades away that query-specific emptiness; only the sample-exact-top-k precondition in the above algorithm makes its reporting guarantee sound.

## 6. Relation to established algorithms and prior packets

The abstract sampling-with-removal bound used here was proved from the pure violator-space axioms in 289, including detailed comparison to the prior Clarkson–Gärtner–Lengler–Szedlák work. The geometric contribution in this packet is combining it with the arbitrary-center tangent-union cover of 288 so the per-angle output count no longer grows as the deletion tree. Packet 287's exchange bound and retrieval representation remain valid, and still useful when one needs individual specified-deletion queries rather than a rank-wide common palette.

Classical fixed-dimensional approximate nearest-neighbor and approximate kth-nearest methods already have strong query complexities; see Arya et al., JACM 1998, https://doi.org/10.1145/293347.293348, and Har-Peled–Kumar, SIAM Journal on Computing 2014, https://doi.org/10.1137/130916448. This compressed sample index is a specific certified exact-or-approximate candidate and conflict-list tradeoff, not a general improvement in those asymptotic ANN bounds. It is also elementary-region storage; no claims about the conflicts of arbitrary selected Delaunay cells follow from the LP-type violator tail.

The native controls compare the global symbolic deletion-tree winner against direct active-row enumeration and all explicit deletion subsets on physical stocks, verify finite/recession interior sample violations, test nonconvex maximizing directions and static rank queries, and preserve the distinction between exact and approximate outcomes. The angular completeness and general random-sampling bound are the analytic proofs supplied above, not inferred from finite tests.
