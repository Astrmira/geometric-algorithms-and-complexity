# Independent stochastic affine foliation transport universality: exact unmarked capacity for arbitrary overcomplete transverse projections

## Main theorem (unmarked conjecture resolved)

Let Omega be a compact convex body with nonempty interior in R^d, d>=2. Fix finitely many scalar affine maps L_1,...,L_k:Omega->R whose nonzero linear parts are pairwise nonparallel (k may be arbitrarily larger than d, with any larger-subset linear dependences). Denote J_i=L_i(Omega), a compact interval. For each i INDEPENDENTLY sample a Poisson process of open intervals with physical start s and length ell>0, intensity

    (4/3) h^(-5) w_i(s) ell³ ds d ell,

where w_i>=0 is bounded continuous on J_i, fixed as h->0; demand only intervals wholly contained in J_i. A selected x in Omega hits every group's interval that strictly contains L_i(x). Let C_h be the least number of actual points to cover all intervals in all groups. Set r_i(s)=c_*w_i(s)^(1/5), c_*=(15^(1/5)Gamma(6/5))^(-1). Let

    T = inf { nu(Omega) : nu finite nonnegative measure,
                   (L_i)#nu >= r_i(s) ds for every i }.

Then

    h C_h -> T in probability,
    E[(h C_h)^u] -> T^u for every fixed u>0.                 (1)

This proves the unmarked independent-Poisson conjecture C of c4_full_rank_transport_phase_conjecture_final in its complete stated affine scope, including arbitrary overcomplete maps and continuous profiles that vanish. The previous full-rank theorem (same conclusion there under much weaker local-rate conditions) and the previous restricted x,y,x+y square theorem are special/companion results. The deterministic phase-lock counterexample remains valid: this theorem uses genuine independent local randomness, not just the scalar rate limits.

The proof introduces an arbitrary regularized macroscopic transport density, thins actual greedy slot inventories and pads them with dummy slots to fit its separate marginals, then uses a weighted true-strip-intersection hypergraph. Pairwise transversality gives uniformly small two-strip volumes. We only need UPPER weighted degree bounds and a large TOTAL weight; no uniform lower degree over each individual fiber is assumed. An explicit dummy-vertex degree regularization reduces weighted matching to the classical Pippenger near-regular theorem, avoiding any ambiguity in use of stronger fractional matching variants.

This is the unmarked affine stochastic model only. It does not assert the marked extension, correlated finite-stock conic processes across distinct indices, or nonlinear/tangent shape-index maps. Those need separate proofs.

## 1. Lower bound and an interior smooth almost-optimal transport density

For k=1 this is the previous one-color inhomogeneous renewal theorem. Assume k>=2. The scalar local hitting limit for intervals wholly contained in any fixed compact subinterval A of J_i is

    h tau_i(A) -> integral_A r_i(s) ds,

in probability and all moments, by the previously proved inhomogeneous single-foliation pressure theorem (one color, unweighted). The LP T is finite and attained: for each i a line segment in Omega connecting its minimum and maximum L_i exposes a continuous one-coordinate selector for all J_i (affinity and convexity), so pushing r_i ds along that segment and summing gives a feasible finite measure. Closed marginal constraints (test continuous nonnegative functions) and compactness on bounded-mass measures give attainment.

Every actual cover induces empirical measure h sum_x delta_x on Omega. Its i-th marginal mass on each fixed closed A is at least h tau_i(A). The same finite intersection compactness argument as A1 of the previous full-rank transport theorem (now on Omega itself, not a full-rank image) yields Pr(h C_h<T-eps)->0: a finite list of closed-interval marginal inequalities already excludes any fixed capped mass<T, and their sufficiently small relaxations remain incompatible on compact bounded-mass measures; whp all those relaxations hold by scalar local hitting limits. Rational interval banks imply full marginal domination by standard regularity. No upper bound yet uses rank.

If T=0 then every r_i is zero identically by continuity, every process has intensity zero, and the theorem is trivial. Henceforth T>0. Fix a small preliminary tolerance zeta>0. Take an optimal feasible measure nu of mass T. Contract it into the interior of Omega by x->(1-eps)x+eps x0 for a fixed interior point x0, with a definite eps-ball margin as in the earlier theorem. Then convolve this contracted measure with a nonnegative smooth compactly supported unit-mass mollifier whose support radius is smaller than that margin. The resulting measure is p(x) dx with p smooth nonnegative bounded, compact support inside Omega, and total integral T. Its scalar marginals have bounded continuous densities rho_i(s), indeed smooth, because L_i is a fixed affine map with nonzero linear part: integrate p in the orthogonal fiber coordinate with the fixed coarea normalization. Their total integrals equal T.

Since nu's i-th marginal dominates r_i ds, the contraction preserves domination of the affine-pushed density r_i^eps; convolution pushes to convolution with the one-dimensional marginal of the smooth mollifier (affine translation handled by the contraction formula), and preserves measure domination. By L¹ continuity of dilation/translation and the approximate-identity property of convolution, first take eps small and the mollifier scale sufficiently small, to achieve

    sum_i integral_(J_i) (r_i(s)-rho_i(s))_+ ds < zeta.      (2)

This only controls DEFICITS, not total variation of the full marginal measure; original singular surplus is harmless. All rho_i are now fixed continuous bounded functions and p is a fixed bounded density inside the actual body. This step works even if the original optimizer was supported entirely on a boundary face or a lower-dimensional subset. We do not assume existence of a smooth exact dominating transport optimizer.

## 2. Geometric volume bound from only pairwise rank two

For any distinct i,j there is a finite constant K_ij such that for any scalar intervals A,B,

    volume_d {x in Omega: L_i(x) in A, L_j(x) in B}
         <= K_ij |A| |B|.                                  (3)

Indeed the two affine linear parts are independent; extend them by d-2 linear coordinates to an invertible affine coordinate change. Its determinant is fixed nonzero. The remaining coordinates range in some fixed bounded box for compact Omega (when d=2 they contribute factor one). Integrating in these new coordinates proves (3), uniformly in offsets and widths. This is the only rank condition needed below; no joint full rank of all k maps is assumed. Marginal identity also gives for any interval A with rho_i>0 throughout it,

    integral_(x:L_i(x) in A) p(x)/rho_i(L_i(x)) dx = |A|.    (4)

## 3. Build independent locally randomized slot fields matching the regularized marginals

We need each group's retained REAL hitting slots (which actually serve demands) plus DUMMY slots (no demands) to have local rate approximately rho_i, not necessarily r_i. The cost of discarding the surplus real slots will be controlled by (2). We construct these slots and their mean fields explicitly, with all independence confined to local records.

### 3a. Homogeneous local slot rates, thinning, padding

In a scalar scaled block of length B, greedy optimal interval stabbing gives disjoint nonempty open slots, each any point of which hits its assigned intervals: at minimum remaining right endpoint b, collect all intervals with start <b, choose slot (max of their starts,b), delete them, and continue. This is the usual exact greedy hitting/packing theorem for open intervals. Such slots for different steps are disjoint. Let N_B(w) be their number for the homogeneous Poisson interval process of parameter w. By one-color renewal and the cut bound,

    r(w)-1/B <= E N_B(w)/B <= r(w), r(w)=c_*w^(1/5).

Let q_B(w,delta) be expected number per scaled length B of those greedy slots with width >=delta. Uniformly for w in any fixed bounded intensity range,

    0 <= r(w)-q_B(w,delta) <= 1/B+b_B(delta)/B,              (5)

where b_B(delta)->0 as delta->0 at fixed B. As in the preceding square proof, dominate every local block process by one homogeneous Poisson process of the maximum intensity on the contained-block parameter region. Its number of intervals is finite almost surely with finite second moment. Across its finitely many subconfigurations every existing greedy slot width is strictly positive, so the minimum of them all is positive almost surely (use infinity if none). Dominated convergence bounds the expected number of small slots uniformly in the thinning or varying intensity by b_B(delta). This is valid even when some w vanish. It is a fixed-B small-width truncation, not a uniform growing-block claim.

For a representative target slot rate R>=0 and local homogeneous parameter w, abbreviate q=q_B(w,delta). Retain each of these sufficiently wide real slots independently with probability min(1,R/q) if q>0 (if q=0 no real slots). Add deterministically

    m = floor(B (R-q)_+)

DUMMY slots of scaled length delta inside this block, with no interval request assigned. They can all use the same interior small interval of length delta (choose centered at B/2; delta<B); each is a distinct labeled vertex, so overlap is allowed and their count is finite. Dummies carry no demand but enable padding the different marginal inventories to the transport's potentially larger masses. Then expected total slot number divided by B lies in [R-1/B,R]. The expected number per B of original greedy slots removed by narrow cutoff and/or thinning is at most

    r(w)-min(q,R) <= (r(w)-R)_+ + 1/B+b_B(delta)/B.          (6)

Every removed real slot can still be served separately by a point chosen in that original slot; no discarded real demand is assumed free.

The resulting inverse-width scalar field (scaled lengths) is bounded deterministically by (1+B R_max)/delta when targets bounded by R_max: the real slots are disjoint and dummy count <=B R_max. This bound remains valid even if dummy slots overlap each other or real slots, since B is fixed. The total retained real slot count in a physical domain is <=domain length/(delta h), and dummy count is bounded by B R_max per full block, hence combined vertex count O(1/h) deterministically across all finitely many groups.

### 3b. Active macro bins and independent superblock shifts

Let eta>0 be small. Partition each fixed J_i into finitely many macro bins of sufficiently small length, to be chosen after the fixed microblock parameters. Use a fixed representative s_b in each bin, with target R_b=rho_i(s_b) and homogeneous intensity w_b=w_i(s_b). A bin is ACTIVE only if its infimum rho_i is at least eta. By uniform continuity of rho_i, if the within-bin variation is <=theta then every inactive bin has rho_i(s)<=eta+theta. Thus total rho_i mass of inactive bins is at most (eta+theta)|J_i|, regardless of how many connected components the set {rho_i>=eta} has.

Within EACH macro bin independently partition into deterministic full superblocks of physical length T0 h plus one shorter remainder, for a fixed T0>4B. Independently for every full superblock and group, draw a uniform shift in [0,B h), and tile with full B h blocks starting at that shift, plus at most two partial edge blocks (as in the preceding square proof). Use only full blocks wholly in the macro bin; all are contained in the superblock by construction. Call a full block CENTRAL in its superblock if its whole closure lies in the superblock with both B h edge layers removed.

In every active macro bin and every central full B h block, form actual greedy slots from the input intervals wholly in that block. Use the thinning/dummy prescription of §3a with its FIXED representative parameters R_b,w_b (and independent thinning coins), retaining only slots of actual length>=delta h. In inactive bins or noncentral blocks do not retain any slots; instead separately cover their actual greedy slots or use per-interval points as indicated below. Cover all small/narrow or thinned-away real slots individually, retaining their original feasibility. Cover all partial-edge block intervals and each final remainder separately. To cover every interval that is not wholly contained in one partition block, add one scalar hit at every cut of macro bins, superblocks, and their subblocks. Such a crossing interval contains some cut strictly in its interior (intervals merely ending or starting at a cut are on one side unless they straddle another cut). Every scalar hit lies in the coordinate range J_i and can always be realized by at least one actual point of Omega.

Each full superblock's slot record depends ONLY on its independent random shift and thinning randomness and on the Poisson restriction to intervals wholly contained in that superblock. These restrictions are disjoint parameter regions across superblocks, hence all such records are independent across superblocks in a group and across the independent groups. The point processes crossing cuts are not used in the records; the cut hits cover them. This establishes genuine LOCAL phase/field independence. Using a single global random offset per foliation would not be enough and is not our construction.

### 3c. Finite parameter choices and quantitative cost bounds

All parameters eta,B,delta,T0, macro bins are fixed BEFORE h->0. The inhomogeneous process on a physical full block, expressed in scaled coordinates, differs from a homogeneous block with parameter w_b by a Poisson coupling whose expected number of differing contained intervals is at most C B⁵ sup_(s in bin)|w_i(s)-w_b|. As bins refine this probability goes to zero uniformly. For cost counts, on the coupling where configurations agree use the same thinning coins; all real counts are bounded by the number of contained intervals in the dominating Poisson process, with uniformly bounded second moment for fixed B. Thus expected count errors are bounded by a fixed-B constant times the square root of this coupling failure probability. For scalar fields they are bounded by the same failure probability times the deterministic fixed field bound from §3a. The bin representative targets R_b are fixed in each bin, so dummy counts and thinning parameters in that comparison exactly agree. This also gives uniform errors near zero intensities; the thinning rule is allowed to keep none when q=0.

In particular choose macro bins sufficiently fine that both r_i and rho_i each vary by at most theta and the above expected count error per B is at most theta, with field error separately chosen as small as needed below. Such refinement is possible after all fixed B,delta,T0 choices; there are finitely many bins, so their total number of edge/remainder layers is constant as h->0. We may make theta arbitrarily small depending on other chosen constants.

Let N be the total number of retained REAL plus DUMMY vertices across all groups. Their expected normalized total is at most sum_i integral rho_i + arbitrarily small fixed errors from these macro approximations, because §3a expected rate <=R_b and only a subset of full blocks is used. The number of dummy vertices per block is deterministically bounded, and per-superblock real counts are bounded by number of Poisson intervals wholly contained in that superblock (scaled mean O(T0⁵) and bounded second moment for fixed T0). Hence independence of superblock records gives variance O(h) for their normalized totals, even over nonidentical macro bins. Therefore

    h N <= k T + O(theta) + o_P(1).                         (7)

Here and below constants multiplying theta can be taken depending on fixed domains; using a smaller macro approximation error absorbs any fixed-B constants.

For the separate cost E_sep (actual physical points to individually cover all omitted real slots and crossing cuts), the normalized rate can be made arbitrarily small. We detail the terms:
* Active central blocks: by (6) and the above coupling/continuity approximations, expected discarded-real rate is bounded by the integral of (r_i-rho_i)_+ over those active macro bins plus total domain length times O(1/B+b_B(delta)/B+theta). This includes both narrow widths and thinning discards.
* Inactive bins: separate greedy covering of full microblock contained intervals has expected rate at most integral r_i on those bins plus O(theta), by the same homogeneous scalar count mean bound. Bound integral r_i there by its part of the deficit (r_i-rho_i)_+ integral and (eta+theta)|J_i|. The deficit portions in disjoint active/inactive bins add just once to (2). (Counting all active bin masses for this bound rather than only used central blocks just increases the upper.)
* Every superblock has at most a fixed number of noncentral full B blocks and at most two partial blocks. Cover these separately by one actual point per contained interval if not handled by the preceding costs. Expected number in a block of scaled length <=B is O(B⁵), so normalized cost O(B⁵/T0) times total domain length; this goes small after FIXED B by choosing T0 large. The final superblock remainders at each of the finitely many macro bins have O(T0⁵) expected unscaled count each, negligible. This controls arbitrary crossing/near-edge interval counts without claiming any uniform scalar rate on very short remainders.
* The cut count has normalized upper sum_i |J_i|/B + O(1/T0)+o(1) (one point per full/partial boundary, two partial blocks per superblock, finitely many macro cuts), and covers all crossing intervals exactly.

All random separate counts just described are bounded per superblock by a fixed multiple of its Poisson contained interval count; they are independent across records and have uniformly bounded second moment at fixed T0, so their normalized sum concentrates around its expectation with o_P(1) errors. The counts in final remainders are negligible in probability. Cut counts have the deterministic upper. Thus, in particular,

    h E_sep <= zeta + O(eta+theta+1/B+b_B(delta)/B+B⁵/T0)
                    + o_P(1),                              (8)

where domain-length and fixed maximum intensity constants are implicit. This upper includes EVERY real interval discarded from the matching inventory. Dummy vertices have no request and no separate cost.

### 3d. Expected field control, with a uniform UPPER bound on ALL active slot positions

Let F_i(s)=sum_(slots in group i) (h/|I|) 1_{s in I}, including dummy and real. Its deterministic magnitude is at most K0=(1+B R_max)/delta, for R_max bound on all rho_i. It vanishes outside active bins and at all positions within B h of a superblock boundary, because we retained only central full blocks (ignore endpoint equality of measure zero), and on final remainders. It depends on independent superblock records and changes only on its own superblock if that record is changed.

Fix s in an active bin at distance >=B h from both boundaries of a full superblock. For EVERY random shift a full B h block contains s (except null exact-boundary cases), with relative scaled coordinate uniform on [0,B). Consider the hypothetical slot field there if all full blocks rather than only central blocks were retained. In the homogeneous representative coupling, integrated inverse-width field over a block equals number of slots (real+dummy), so uniform phase averaging gives its expected field at s equal to expected number per B, in [R_b-1/B,R_b] by §3a. The actual intensity coupling changes its expected field by at most K0 times a uniformly small coupling probability. The central-only restriction can only DECREASE the field; at s distance >=2B h from both superblock boundaries every phase's full containing block is central, so no decrease. This proves:
* Uniformly at ALL s where the field can be nonzero, its mean m_i(s)=E F_i(s) <=rho_i(s)+theta plus arbitrarily small field-coupling error; elsewhere it is zero.
* At s in active bins outside the deterministic 2B h superblock edge layers and final remainders, also m_i(s)>=rho_i(s)-theta-1/B minus that small error.

Choose B large and macro errors sufficiently small relative to eta times a desired relative tolerance xi>0, obtaining everywhere with rho_i(s)>0

    0<=m_i(s)/rho_i(s)<=1+xi,                               (9)
and on the good active interior set G_i,
    m_i(s)/rho_i(s)>=1-xi.

Where rho_i=0, F_i is identically zero (active bins have inf rho>=eta), so interpret normalized fields as zero. Crucially (9) is a uniform UPPER bound even on random phase boundary transition layers: cutting away all full blocks that meet the B h edge strips eliminates the possible high conditional bias where some shifts lack a block. Lower bound is only needed on the good interior. These estimates would not generally be valid if one simply retained all full blocks and tried to average a global phase near their boundary.

The missing rho_i mass outside G_i is at most (eta+theta)|J_i| for inactive bins, plus the deterministic width-2B h edge layer/remainder set times sup rho_i, namely

    integral_(J_iG_i) rho_i(s) ds
       <= (eta+theta)|J_i|+O(B/T0)|J_i| sup rho_i + o_h(1).  (10)

To see the boundary measure use at most total length/(T0 h)+O(number macro bins) superblocks, each edge layer total length <=4B h, plus finite macro-bin remainders O(T0 h). All slot-record independence and field bounds remain true with arbitrary profiles and macro partition choices.

## 4. A true compatible k-partite weighted hypergraph, without min-degree assumptions

For each group i, create one distinct vertex V for every retained real or dummy slot I_V (overlaps allowed among dummy vertices; each is a separate label). A candidate edge is a k-tuple of slots I_1,...,I_k, one per part. Give it weight

    W(I_1,...,I_k)
      = h^(-1) integral_Omega p(x) product_(i=1)^k
             [ h 1_{L_i(x) in I_i} / (|I_i| rho_i(L_i(x))) ] dx.  (11)

Use zero for any factor where the indicator is zero; actual slots live in active bins with rho_i>=eta, so there is no division by zero on their supports. Omit zero-weight tuples. Every positive weight edge is a TRUE simultaneous compatibility: a point of Omega lies in all of its k strict open strips (indeed positive p-weighted volume), no approximate relaxation of the affine relations. This is independent of whether some of the slots are dummy or real. A point chosen from it hits all assigned real demands. Pairwise transversality is not assumed for larger sets; arbitrary dependences may mean some tuples have zero weight, which is correctly accounted for by the actual integral.

### 4a. Uniform upper weighted degree, conditional on own group

For vertex I in part i, sum over other vertex tuples to get exactly

    d_W(I) = (1/|I|) integral_(x in Omega: L_i(x) in I)
               p(x)/rho_i(L_i(x))
               product_(j!=i) [F_j(L_j(x))/rho_j(L_j(x))] dx. (12)

Condition on the entire field/slot record of group i, so this I is fixed; other groups remain independent, and expectation of the product factors. By (9) each normalized mean <=1+xi for EVERY s (zero where unavailable/inactive). Equation (4) therefore gives the uniform conditional upper

    E[d_W(I)|own group] <= (1+xi)^(k-1).

No conditional LOWER bound is needed; some transport fibers might necessarily intersect low-density discarded regions of another marginal. We handle total weight separately.

Bounded differences give a matching uniform concentration upper. Changing one other group's superblock record (say j) alters F_j only on an index interval of length at most T0 h; its normalized value is bounded by K0/eta, as are the other normalized fields; own rho_i on I >=eta, p bounded. The physical volume of this altered integrand region inside the L_i strip I is at most K_ij |I| T0 h by (3). Divide by |I| in (12): absolute change of weighted degree <=C T0 h, constant independent of I's length, position or random phase. The number of other independent records over all finitely many macro bins and groups is O(1/h) for the fixed parameters. Sum of squared bounded-difference constants is O(h). Thus McDiarmid gives conditional upper-tail probability <=exp(-c/h) that degree exceeds its mean by xi. The deterministic O(1/h) bound on vertex numbers from §3a permits union bounds after own-group conditioning, for each part then over all parts. With probability tending to one,

    max_I d_W(I) <= (1+xi)^(k-1)+xi =: D_xi.                (13)

This avoids imposing uniform positive marginal densities across their entire ranges or lower degree at every individual retained fiber.

### 4b. Large TOTAL weight by independent mean fields and small omitted transport mass

Summing all edges gives exactly

    h W_total = integral_Omega p(x) product_i
                               [F_i(L_i(x))/rho_i(L_i(x))] dx.

Use independence across groups, (9) and its good-region lower. The set of x for which some coordinate L_i(x) lies outside G_i carries p-mass at most sum_i integral_(J_iG_i) rho_i(s) ds by the marginal union bound. By (10) this is at most an arbitrarily small fixed quantity (eta/theta small, T0 large), plus o_h(1). Therefore

    E[h W_total] >= (1-xi)^k (T - small_omitted_mass).       (14)

This is a global transported-mass calculation, not a uniform lower bound on every fiber.

It also concentrates: changing one group's record changes that normalized integral only on its physical coordinate slab of width<=T0 h. Its p-mass is at most sup rho_i T0 h by the marginal identity; the product normalized factors uniformly bounded by (K0/eta)^k. Thus every independent record change has magnitude <=C T0 h, O(1/h) records give exponential concentration by bounded differences, for any fixed tolerance. In particular whp h W_total is at least the right-hand lower in (14) minus xi, say. The parameters may make this as close to T as desired.

### 4c. Deterministic fractional pair-codegree is O(h)

For a pair of vertices in different groups i,j, sum (11) over all other vertices. On the intersection of their two strips, their two normalized inverse lengths contribute h²/(|I||J|); the remaining summed fields are uniformly bounded by K0/eta, p bounded and the two own rho denominators >=eta. By (3) the strip volume is <=K_ij |I| |J|. The h^-1 factor in (11) then gives

    sum_(edges containing this pair) W_e <= C h.            (15)

Same-part pairs have zero codegree. All constants are fixed after the macro and micro parameter choices. This requires only pairwise transverse linear parts; no rank assumption on 3 or more projections. Individual edge weights likewise <=C h since k>=2.

On the high-probability events of (13)-(14), scale all weights by 1/D_xi. They become a genuine fractional matching t (nonnegative, incident weight at each vertex <=1), with fractional pair-codegree O(h), and total h sum_e t_e as close below T as desired from (14) by making xi and omitted mass small. The deterministic normalized vertex count has high-probability upper kT+small from (7). This is enough for integer matching; we do not need to prove every weighted degree near one from below.

## 5. Explicit regularization to a near-regular unweighted hypergraph (use only primary Pippenger theorem)

We give the finite weighted padding argument directly; it avoids any reliance on a fractional matching theorem whose exact published hypotheses might be unclear. (Kahn's stronger fractional-codegree theorem would also apply, but is not used.)

Fix a realized original weighted k-uniform hypergraph H with N vertices and fractional matching t supplied above. Write W_t=sum_e t_e. The old vertex deficit at v is b_v=1-sum_(e containing v)t_e>=0, and total deficit

    B_def=sum_v b_v = N-k W_t.

Our bounds imply h B_def is as small as desired with high probability (N upper near kT/h, W_t lower near T/h). Since T>0 and all degrees<=1, N>=k W_t is also of order at least 1/h with high probability, while N=O(1/h) deterministically. Add

    m=max{k+1, ceil(2(k-1) B_def), ceil(sqrt(N))}

new dummy VERTICES (a different concept from the dummy slots of §3). Then h m can be made arbitrarily small plus o(1), and m>=c h^(-1/2) on the high-probability weight event. Give for each old vertex v an edge joining v and every (k-1)-subset S of the dummy pool, weighted b_v/binom(m,k-1) (omit zero weight). Its degree becomes exactly 1. Every dummy vertex receives by symmetry the same weight

    a=(k-1) B_def/m <= 1/2

from these old-plus-dummy edges. Add every k-subset of the dummy pool with uniform weight (1-a)/binom(m-1,k-1). This brings each dummy degree to exactly 1. The total augmented simple k-uniform weighted hypergraph is exactly regular weighted degree one (not necessarily partite, which Pippenger does not require).

Its fractional pair codegrees are uniformly O(h+1/m): old-old unchanged by added edges, old-dummy from v's own incidence spread is b_v(k-1)/m<= (k-1)/m; dummy-dummy weight from old-plus-dummy edges is B_def*(k-1)(k-2)/(m(m-1)) (zero if k=2), at most O_k(1/m) since B_def<=m/[2(k-1)], and all-dummy edges give (1-a)(k-1)/(m-1). Thus every pair-codegree, and every edge weight (k>=2), is O(h^(1/2)) on this event.

Independently sample each augmented edge with probability Q times its weight, Q=h^(-1/4). This is <=O(h^(1/4))<1 for small h, valid even for dummy-added edges. Every vertex has expected unweighted degree exactly Q. Conditional Chernoff and union bound over N+m=O(1/h) vertices show that ALL degrees lie in (1±tau)Q with probability tending to one, for any fixed tau>0. A pair-codegree has mean O(h^(1/4)); probability it reaches ceil(log(1/h)) is at most exp(-c (log(1/h))²) by Chernoff bound (e mean/t)^t; union bound over O(1/h²) pairs gives maximum codegree O(log(1/h))=o(Q). These uniform probabilities use only the verified constants on the high-probability geometry/field event; actual sampling is auxiliary.

Apply the classical Pippenger near-regular k-uniform matching theorem: for fixed k and any gamma>0, some mu>0 guarantees an integral matching covering at least (1-gamma) of vertices whenever minimum degree >=(1-mu) maximum degree and maximum pair-codegree <mu maximum degree. Theorem 1.1 in the primary paper N. Alon and R. Yuster, *On a hypergraph matching problem*, https://web.math.princeton.edu/~nalon/PDFS/ayhyper2.pdf, states precisely this Pippenger formulation. Choose tau sufficiently small relative to mu, then h small; the sampled unweighted augmented hypergraph satisfies its hypotheses on the event just proved. Thus it has a matching of at least (1-gamma)(N+m)/k edges. Discard all edges touching any of the m NEW dummy regularization vertices; at most m such edges are lost because the matching is disjoint. The remaining matching consists entirely of original true geometry edges and has size at least

    M_real >= (1-gamma)(N+m)/k - m
             >= (1-gamma) N/k - m.

Since N>=k W_t, we obtain normalized lower arbitrarily close to T by making xi/omitted mass errors, gamma and h m small:

    h M_real >= (1-gamma) h W_t - h m >= T - small.         (16)

This explicitly proves the approximate fractional rounding needed here using Pippenger's fully near-regular theorem, not a theorem assuming uniform lower degrees on our original real-slot graph. The number of appended dummy vertices is paid in the loss term h m; it is small from the total deficit estimate, not assumed negligible without proof. All auxiliary sampling/rounding operations concern existence of a cover; events of success in joint data+auxiliary randomness imply the same cost upper on the original sampled interval instance.

## 6. Shared cover cost, rigorous ordering of small parameters

Each edge of the original matching in (16) corresponds by (11) to one actual point of Omega lying strictly within all its assigned slots. It simultaneously serves every assigned interval of real slots in that matched edge. For each unmatched real slot choose one actual point realizing a scalar index in that slot; one point per unmatched vertex suffices even if some unmatched are dummy (dummy require nothing and can be ignored; the following upper counts them unnecessarily). Thus shared cost for the retained-slot inventory is at most

    M_real + (N-k M_real) = N-(k-1)M_real.

Adding E_sep from §3 for ALL discarded and crossing real intervals, we get using (7),(8),(16)

    h C_h <= k T + small - (k-1)(T-small) + small
             = T + arbitrarily small error,                (17)

with probability tending to one. The normalized number of dummy SLOTS added to pad marginals is included in N, and matched slots may be partly or entirely dummy; algebra (17) remains valid as an upper bound. New dummy VERTICES from matching regularization never correspond to selected shapes and are removed before (16). Thus no unjustified matching of fake vertices is counted as actual coverage.

We spell out the quantifier ordering to control all errors in (17). Fix desired final cost slack. First choose the regularized p with zeta in (2) arbitrarily small relative to the slack; p, rho and their sup bounds are thereafter fixed. Choose eta small so the inactive marginal mass bound from (10) is small and the eta term in (8) small. Choose xi small so all fixed-k factors (1±xi)^k, D_xi, and degree/total weight concentration errors are small. Choose B large to make 1/B small in separate cut costs and in the relative field error compared to xi eta, then delta small for b_B(delta)/B small in (5),(6),(8). Choose T0 huge relative to the fixed B⁵ and B sup rho bounds to make omitted layer and partial costs small; all records still have fixed finite scaled lengths and bounded moments, independent of h. THEN refine the finitely many macro bins so variation/coupling errors theta are small enough for both the normalized count estimates and the field means relative to xi eta. This choice can be arbitrarily precise even if p or w vary steeply, by their fixed continuity on compact domains. Finally choose gamma small in Pippenger so its matching loss is small, and only THEN send h->0. All concentration bounds used fixed parameters and finite macro partitions; no interchange of growing-B and shrinking-h without control occurs. This ordering makes h W_t near T, normalized N at most kT+small, and normalized deficit h B_def small, hence normalized regularization m small as required. It proves (17) for every slack, i.e. the desired upper in probability. Combined with the compact marginal lower, (1) follows in probability.

For all fixed moments, separately realize each group's ordinary optimal scalar hitting set by actual points of Omega and unite them: C_h<=sum_i tau_i(J_i). The one-coordinate inhomogeneous pressure theorem bounds all higher moments of these normalized scalar counts, hence uniform integrability and convergence of every fixed power in (1).

## 7. What has and has not been resolved

The theorem establishes, for independent inhomogeneous Poisson intervals and any finite pairwise nonparallel affine scalar index maps on a convex full-dimensional body, exact marginal transport capacity. In this stochastic model genuinely overcomplete microscopic constraints can be rounded near-optimally after local random block phases and weighted strip-volume matching. The deterministic half-grid phase-lock counterexample remains valid for nonrandom interval families with identical local rate profiles, showing the importance of the stochastic microstructure.

The proof hinges on flexibility of local hit slots, local iid Poisson restrictions and independently randomized phases, pairwise transverse strip volume, regularized macroscopic transport with small marginal deficit, and weighted degree/total bounds (not all-fiber lower bounds). This suggests extensions to finitely many mark colors and smooth nonlinear transverse foliations, but those require respectively actual local-capacity vector policies and projection-availability controls, and uniform two-map Jacobian/coarea estimates with singular-fiber care. True multi-atom C4 processes in different index families can be correlated at finite n and physical selector constraints involve limiting contact polynomials; the present theorem does not establish the full original C4 palette coefficient for those models.

## Native controls

Standard-library Fraction checker verifies exact two-affine-strip volume inequalities against polygon clipping on the unit square, the scalar thinning/dummy expected count inequalities, and exact weighted dummy-vertex regularization (all augmented weighted degrees exactly one, old pair-codegrees unchanged and new pairs O(1/m)) on finite random k=2,3,4 hypergraph banks. Replay python check.py -> MATCH 2749 5000 56 1043 9794 (2,749 exact affine pair-strip bounds, 5,000 thinning/dummy count identities, 56 weighted augmentation banks, 1,043 exactly regular weighted vertices, 9,794 weighted pair-codegree checks). These are independent finite arithmetic controls; the proof above establishes the stochastic/concentration and matching limit. The primary external matching theorem used is Pippenger as explicitly stated in Alon–Yuster Theorem 1.1, not an inferred theorem from an abstract.

Dependencies: c4_full_rank_transport_phase_conjecture_final/proof.md (original conjecture and deterministic contrast); c4_stochastic_overcomplete_square_matching_final/proof.md (restricted stochastic slot field construction and primary Pippenger theorem); c4_line_conic_renewal_single_atom_constant_final/proof.md and c4_weighted_mark_pressure_capacity_final/proof.md (one-color renewal and inhomogeneous pressure).
