# Exact conditional interaction graph from mixed-log coefficient buckets, and automatic separator/component quotient-rank acquisition

NAV, 2026-12-28. Strengthening of the preceding explicit categorical table Cartesian/fiber decomposition and desired-partition hybrid witness hitting proof. C4's formal polynomial derivative criterion credited as before. The new point is that **one precomputed polynomial-size witness bank recovers the exact union-of-fiber interaction graph after ANY subsequent separator choice**. No desired region partition and no repeat conditional polynomial factoring are needed. This enables a complete measured separator search for bounded residual component size or actual quotient normal rank, including necessary virtual phase directions. It does not claim a universally favorable low-rank separator or raw solver.

## 1. Setup: exact sparse polynomials on actual categorical table coordinates

For a nonempty explicitly listed local relation S on actual distinct coordinate/port IDs V, use the one-hot categorical polynomial

P(z)=Σ_{x∈S} w(x) Π_{i∈V} z_{i,x_i},

with positive rational weights w(x). For support-only decomposition use w(x)=1. For simultaneous additive SINGLE recorded actual integer cost vector c(x) of polynomially bounded counted resources, use w(x)=Π_l p_l^{c_l(x)} with distinct primes and harmless constant shifts as in the preceding table theorem; its polynomial bit size and exact cost-factorization equivalence were proved there. No arbitrary large binary exponent or multi-profile factorization is presumed.

For distinct coordinate IDs i,j and actual category variables α=(i,a), β=(j,b), compute the exact sparse polynomial

H_{αβ}=P ∂_{αβ}P−(∂_α P)(∂_β P).

The preceding theorem proved that the graph on actual coordinate IDs with edge ij iff some such polynomial is nonzero has connected components exactly the finest Cartesian factorization (and additive recorded-cost partition for the weighted construction). This is via mixed derivatives of log P on the positive orthant and positive coefficient support, with exact original witness lookup. We use that theorem also on conditional fibers.

For any candidate separator subset C⊂V, and any observed profile c∈π_C S, let

P_c(z_{outside C})=Σ_{x∈S:x_C=c} w(x) Π_{i outside C} z_{i,x_i}.

This is the weighted support polynomial of that actual nonempty fiber. Define the conditional interaction graph G(S,C) on original IDs V minus C as the UNION of the finest fiber interaction edge graphs of all observed c (compute each mixed derivative polynomial of P_c). Its connected components are exactly the finest COMMON partition of remaining coordinates giving a Cartesian product in every observed fiber; weighted version also gives additive recorded costs conditional on that profile. This is the preceding conditional-fiber theorem. We now compute G(S,C) for arbitrary C from one fixed witness bank made BEFORE choosing C.

## 2. Coefficient-bucket multiset identity and all-or-none survival

Fix distinct i,j and α=(i,a), β=(j,b). Expand H_{αβ} into its monomial coefficient buckets, combining identical monomials exactly with rational coefficients.

Every summand before combination corresponds to an ordered pair of original tuples x,y∈S with a signed product of their weights. In the first product P ∂_{αβ}P the differentiated tuple has categories y_i=a,y_j=b; in the second product the first differentiated tuple has x_i=a and the second has y_j=b. Because every tuple monomial has exactly one variable per actual coordinate, each derivative removes exactly the specified category variable once and has derivative multiplicity 1 on any surviving tuple term.

Consequently any monomial bucket of H has total degree two in the variable group of each coordinate k other than i,j, and degree one in each of the groups i,j (with one known category removed from each). Restore the missing factor z_{i,a} z_{j,b} to that bucket monomial. The exponent multiset of the restored monomial in EVERY coordinate group is exactly the unordered pair of categories {x_k,y_k} of its contributing tuple pair, with multiplicity two when they agree. Thus **all ordered tuple pairs contributing to the SAME bucket have exactly the same per-coordinate category multisets**, regardless of which original product supplied the term, which tuple got which categories, signs or weights.

For that bucket define Δ to be the set of coordinate IDs where the restored pair multiset consists of two DIFFERENT categories. Every contributing pair has precisely this actual difference support. We can recover Δ directly from the bucket's exponent vector by the above restoration. Coefficients and signs remain the correctly combined polynomial coefficients.

Let a proposed separator C avoid i,j. A tuple-pair contribution belongs to one conditional fiber H(P_c) iff x_k=y_k=c_k for every k∈C. By the restored multiset identity, this criterion is UNIFORM on each bucket:

* If C intersects Δ, no contributing pair of the bucket can have one shared C profile, so NONE appear in any one conditional fiber polynomial.
* If C misses Δ, EVERY contributing pair has the SAME shared C profile c (read its doubled category in each coordinate of C). Thus ALL terms of that bucket appear in exactly that fiber's H(P_c), with their original coefficients and signs, after removing the common squared variables Π_{k∈C} z_{k,c_k}².

There is no new collision of different original monomial buckets within a fixed conditional fiber coefficient. Indeed the fiber profile c and the remaining monomial reconstruct the original bucket uniquely by multiplying those common squared variables back (since both derivative coordinate groups lie outside C). Distinct original buckets with different doubled C categories go to different fibers; with the same doubled profile they remain distinct on the remaining variables. Thus the exact coefficient of a surviving bucket is unchanged in its one fiber. In particular a zero bucket due to algebraic cancellation NEVER becomes nonzero by conditioning, since its terms are either all retained together or all excluded; and a nonzero surviving bucket stays nonzero without other buckets cancelling it.

This proves the exact iff:

For i,j both outside C, some mixed derivative H(P_c) is nonzero in some observed fiber c iff, for some α,β as above, its original H_{αβ} has a NONZERO coefficient bucket whose restored difference support Δ avoids C.

This statement concerns symbolic polynomial coefficients, not mixed derivative values at one numerical point. It holds for arbitrary positive tuple weights and exact rational cancellation.

## 3. One fixed edge-labeled witness bank

For every pair of actual coordinate IDs i,j and every nonzero coefficient bucket of any original H_{αβ} between them, record the edge-labeled support

W = Δ union {i,j}.

Keep the edge label ij with W; duplicate supports for the same edge may be removed. The two endpoints are included even if their restored categories happen to agree, so pinning/deleting an endpoint necessarily deactivates every witness of that edge. This bank is polynomial in the explicit table size: for each pair of category variables the two sparse products have at most |S|² terms each before combining, polynomially many category pairs, each stored exponent/support vector length at most the scope encoding, and exact rational coefficient arithmetic of polynomial bit size. We store only the nonzero combined coefficient buckets, not unsupported pair guesses.

For ANY chosen separator C, an edge ij is ACTIVE iff at least one of its stored W supports is disjoint from C. By the preceding iff, this active graph, on the unconditioned coordinate IDs, is EXACTLY the union-of-all-observed-fiber interaction graph G(S,C). Merely hitting one witness of an edge need not delete it: every stored witness of that edge must be hit, unless an endpoint is pinned (which hits all automatically). Edges can only disappear as C grows. This exact monotonicity would not follow just from pairwise covariance at one profile; the full symbolic bucket identity is what proves it.

Now take a network of explicit local factor tables on shared actual coordinate IDs, each with its own computed bank. Form the union of the edge-labeled witness banks, preserving factor ownership/backpointer data. For a global separator C, each factor uses C intersect its scope; any witness disjointness test is the same on the actual global IDs. The resulting global ACTIVE graph is the union of the exact local observed-fiber interaction graphs. Let its connected components be R_1,...,R_q (include isolated unconditioned actual coordinate IDs).

These are exactly the finest global partition that makes EVERY ORIGINAL FACTOR's observed C fibers a product across their intersections with the regions (and additive recorded costs if encoded). Any active local edge must remain in one region of such a partition by the local finest-product theorem. Conversely each local fiber's components refine the global connected components, so splitting it across global components is valid. This is a LOCAL-table-product comparator, not an assertion that the full global feasible relation cannot factor even further by exploiting mutually incompatible local separator profiles.

After any one global assignment of separator variables C, reject it if a local observed profile is absent. Otherwise replace each conditioned local table by its exact projections on intersections with the acquired regions. All original local semantics now factor across regions. Independent regional satisfying assignments assemble into one full tuple of every original factor by the verified fiber product, whose original witness is retrieved. Weighted recorded costs have the exact conditional additive reference decomposition from the previous theorem; constants and original material/owner terms counted once. This is exact for the stipulated explicit model (and target-covering actual physical model when all original semantics/backfill are independently enforced). No automatic partition of the underlying physical owner groups for payment is inferred. Retained factored semantics and paid ownership remain distinct.

This precomputed bank therefore supplies exact region decomposition after every prospective separator, with no repeated fiber polynomial computation and no supplied desired partition.

## 4. Complete acquisition for bounded residual COMPONENT SIZE

Fix a desired upper bound B≥0 on the number of unconditioned actual coordinate IDs in any active graph component, and a permitted separator cardinality budget k. Let h be the maximum size of a stored witness support W, taking at least 1 for convenience. We give a deterministic complete bounded-search procedure on the fixed bank, rather than simply enumerating all possible rank-k coordinate subsets of the full inventory.

At a current separator C, compute its exact active graph by testing stored supports. If every component has size≤B, return C (structural certificate verified). Otherwise pick one component of size>B and grow an actual connected vertex subset of size B+1 in it (e.g. deterministic BFS order retaining connection), choose an actual spanning tree of it with B edges. For each of these tree edges choose ANY one of its currently active witness supports W disjoint from C. Form Y as the union of these chosen supports and the tree vertex set. All members of Y are outside C; for B≥1 the endpoints were already included in the edge supports, so |Y|≤Bh, while for B=0 take the one vertex Y directly.

Any valid final separator C_* containing the current C and with all remaining components of size≤B MUST contain some coordinate in Y. Otherwise every chosen witness stays disjoint from C_* and hence every spanning tree edge remains active, all B+1 vertices remain unconditioned, and they still form a connected set violating the cap. This is a direct obstruction proof using the exact bank; no heuristic graph width inference.

Branch by adding each permitted actual coordinate in Y to C. Depth bounded by the separator budget k, since each step adds a new coordinate. If no permitted branch coordinate remains, no extension of this C is feasible for the stipulated comparator. Completeness is by the preceding obstruction: any true feasible comparator extension is represented by at least one child (choose its contained member of Y), repeatedly maintaining containment. Exhaustion at depth k excludes that measured separator budget only, not existence of a true target. Runtime is max(1,Bh)^k times polynomial bank/graph size (one may include an extra constant branching factor for the B=0 edge case). Weighted positive integer separator costs may decrement their budget similarly; categorical branching domain prices can be applied separately as in the previous global hitting theorem.

This is automatic joint separator/region acquisition: region partition need never be fixed in advance; after the selected deletions it is the exact active graph's components.

## 5. Complete acquisition for bounded QUOTIENT normal rank with virtual directions

For binary affine phase charts suppose each actual global coordinate label has a verified nonzero normal ell_i over GF(2) (fixed constants are already substituted). We may assume distinct actual normal IDs (aliases represented as such); more generally let mu be the maximum number of separately kept coordinate IDs sharing one ORIGINAL normal. We do NOT globally alias-merge labels after a new pin, to maintain the original explicit table witness bank. The parameter C(H) for a pin direction subspace H is the set of actual labels with ell_i in H. Conditioning on a phase restriction to H fixes those label bits with their actual offsets; the active graph of the original fixed tables uses separator C(H) exactly. We will measure QUOTIENT ranks of the remaining labels modulo H, stronger than their original ambient span ranks.

Fix a desired quotient rank cap r for every residual active component and a total pin-subspace rank budget k. Suppose a comparator H_* of rank≤k exists such that every active component after C(H_*) has its remaining normals of quotient rank≤r in the quotient by H_*. The following deterministic complete search acquires such an H if one exists; H_* is not supplied.

At the current search state H, compute C(H), the exact active graph, and every component's actual normal rank modulo H by Gaussian elimination. If all ≤r, return the verified H. Otherwise pick one violating component and grow an actual CONNECTED vertex set T inside it until the quotient span of its normals has rank r+1 (each added vertex raises rank by at most one, so the first violation is exactly r+1). Use a connected growth order such as BFS. Before the final addition the normals modulo H span dimension at most r. There are at most 2^r−1 nonzero quotient labels in such a span, as all currently unpinned normals have nonzero images. Each quotient coset contains at most 2^{dim H} distinct original normal vectors, and each such vector has at most mu actual ID copies. Hence before the last addition there are at most mu(2^r−1)2^{dim H} selected vertices, so

|T| ≤ mu 2^{r+k}+1.

If pi(T) grows fewer vertices, use that actual smaller count. This bound needs no assumption that quotient labels are already deduplicated. For r=0 a violating set is one nonzero quotient label, handled directly.

Choose an actual spanning tree of T and one currently active witness support W disjoint from C(H) for each tree edge. Let Y be their union including all tree vertices. All its actual coordinate normals are outside H. Branch on TWO KINDS of possible extra pin directions:

1. the actual normal ell_i of every coordinate i∈Y;
2. all nonzero quotient directions in the (r+1)-dimensional quotient span U of the normals of T modulo H, using any fixed basis of r+1 actual tree normals modulo H and taking each nonempty binary sum of those original basis vectors as a lifted direction.

The second branch bank may contain virtual directions which are not actual normal readouts. Every listed direction is outside H, so each branch strictly increases pin rank by one. Deduplicate them by their quotient classes if desired. All vectors and spans are computed exactly, with at most 2^{r+1}−1 virtual direction candidates.

We justify why some child preserves containment in any valid comparator H_* extending H. If H_* contains the normal of any member of Y, the first branch type finds such a direction. Otherwise no chosen witness support of the spanning tree and no tree vertex is pinned by H_*. All those chosen witnesses therefore remain active after C(H_*), so T remains a connected vertex set in one residual component. Its quotient normal rank modulo H_* must be≤r by comparator feasibility. But its image span U in the quotient by H has dimension r+1. The additional quotient map from the quotient by H to the quotient by H_* must DROP rank on U, so U intersects its kernel H_*/H nontrivially. Some nonzero binary sum of the chosen quotient basis belongs to that intersection. Its lifted original basis sum is in H_* (because its class lies in H_*/H and H⊂H_*) and outside H. The second branch type explicitly includes that direction. Thus even when the comparator does not pin any actual witness label, it is represented by a virtual span contraction that reduces the remaining quotient rank. Omitting this second kind of branch would not justify the quotient-rank comparator; tree survival alone only certifies original-normal rank, not quotient rank after an unknown additional span.

Starting H=0 (or the prior fixed verified quotient chart), maintain H⊂H_* inductively along at least one branch whenever a valid comparator exists. Each branch consumes one rank unit, so depth≤k. Exhausting all branches at that cap without a valid structural state excludes all comparators of this measured type (not all exact targets). The branching factor is at most

O(h mu 2^{r+k} + 2^{r+1} + 1),

including the isolated-vertex witness case and optional duplicates. Thus the structural acquisition time is bounded by

2^{O(k(r+k+log(h mu+2)))} poly(actual table encoding, normal dictionary).

In particular if k,r=O(log N) and the explicit actual bank/normal multiplicities are polynomial in physical N, this acquisition is deterministic quasipolynomial. There is no supplied component partition or useful direction bank beyond actual local tables and their verified normal chart; the directions come mechanically from surviving edge witnesses or the low-rank connected tree's span. No favorable small k,r is claimed generally.

### Actual local solving after this measured acquired quotient-rank cap

Branch on the phase values of the acquired H, at most 2^{rank H} restrictions. Each true target in the stipulated affine chart chooses one such phase restriction. Its pinned actual coordinates C(H) are fixed by their normal offsets. For every observed local separator branch the exact witness graph decomposition gives independent regional factor tables as in Section 3. Each region's remaining normals span dimension≤r modulo H, so one may enumerate all at most 2^r local linear extension phases on H plus that regional span, using a quotient basis and actual affine offsets. This covers every true target's regional assignment (and imposes only actual local affine consistency); no full ambient phase enumeration is needed within that region. Optimize/check its actual retained regional tables and additive modeled costs exact by these finite evaluations, combining independent regions rather than multiplying counts. Thus the post-acquisition time is at most 2^{k+r} poly(actual bank) in this simple regional-rank backend.

A caution about phase consistency: independent choices of regional extensions need not be a SINGLE global extension of the guessed virtual H phase, because different regional quotient spans may intersect. The construction deliberately does NOT claim this. For the original exact-one physical task, where the explicit hard factor model with verified witness/material backfill enforces ALL original physical rows, any assembled assignment obeying those actual rows is already a true exact physical word, regardless of whether its global phase matches an abstract guessed virtual restriction. If the regional enumeration is used only to find some true target, this suffices; every true target is covered in its own global restriction branch, and if every branch has an infeasible region, no such target exists. If an additional outside constraint, prescribed virtual phase or different exact chart restriction must hold for acceptance, it needs its own verified consistency/backfill check or solver; it is not implied by this regional decomposition. In a retained paid-row model the assembled word may similarly lie outside full odd parity, and actual row defect/legal weight check is authoritative. True target coverage yields a legal W≤N/3 minimum under the prior verified actual cost ownership when a target exists; all retained actual rows exact gives D≤paid count. No generic feasibility/gap acceptance from region rank alone is implied.

## 6. Checks and strict scope examples

The prior analytic positive monotone-chain macro on k actual state bits has relation S={0^j1^{k−j}:j=0,...,k}, unique actual private slack witness x_{i+1}−x_i, verified logical counts R=2k+2,V=3k+4 and 21-fold proper cubic physical compiler. Its nontrivial unconditioned macro is irreducible on all k coordinates despite both values available everywhere. Conditioning any interior coordinate yields exactly a product of the earlier and later chain pieces in every observed fiber, as previously proved. The present precomputed bucket graph therefore recovers those two exact components after that one separator, without a supplied left/right partition; the size-cap search can acquire such a split directly. No new raw inventory or lift is generated. For the small three-bit inequality fiber x≤c≤y, the ordinary binary support polynomial 1+y+cy+xcy has mixed x,y log-numerator equal to c (nonzero), but fixing c yields product between x and y in both possible fibers. The corresponding restored multiset differs in the separator coordinate, explaining why a non-endpoint hit can remove that edge. This is a simple algebraic illustration, not a replacement for the categorical bucket proof.

The quotient virtual direction alternative is genuinely distinct at the stated abstract structural level. Take a binary phase space with independent basis h,a_1,...,a_t, and for each j an original pair of actual observed normal IDs a_j and b_j=a_j+h; no observed coordinate has normal h. Give each pair the same explicit nonproduct binary table {00,01,10}, no other interactions. All-zero phase is feasible, and the unpinned interaction graph consists of t disjoint pair edges, each ambient rank two. The virtual rank-one pin span H_*=span(h) pins none of these coordinate IDs but makes each pair's quotient rank one, meeting the quotient component cap r=1 without changing the graph. In contrast any rank-one span generated by one observed actual normal (from one pair) has zero intersection with the span of any other pair's normals when t≥2, so some other pair still has quotient rank two. Thus a rank-one actual-label-only pin search would not realize this feasible quotient-rank comparator. The virtual branch on the tree quotient span contains h=a_j+b_j and acquires it. This is an explicit abstract observed-normal/table control, not a claim of a new physical raw compiler or hardness.

## 7. Scope

The mixed-log polynomial coefficient bucket identity proves exact conditional interaction graphs under arbitrary coordinate conditioning, preserving all observed local fibers and optional additive counted SINGLE witness cost vectors. The bounded separator search is complete for its actual component-size or quotient-rank structural comparator, with new mechanically acquired virtual affine directions for the latter. The results depend on explicit local tables and measured small comparator parameters; they do not assert a universally favorable low component rank, generic paid owner partition, or general B2/NP algorithm. No raw sampling, no NP inclusion.