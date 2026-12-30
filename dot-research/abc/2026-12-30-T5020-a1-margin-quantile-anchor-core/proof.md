# A1: aspect-free global margin-rank anchors via offset cores, with simultaneous quantile guarantees

## 1. New rank objective and theorem

For a finite stock P of n distinct actual Euclidean stations, let r_t(q) denote the distance of the t-th closest actual station to the real external query q (t=1,…,n, including repeated distance values for ties). Fix an integer cluster budget m∈[1,n] and margin 0<γ≤1.

There is a single set S of genuine data labels, with
    |S|≤O_d(min(n, γ^{−(d−1)/2} floor(n/m))),
such that simultaneously for EVERY actual query q and EVERY integer t∈[1,n],
    #{s∈S : ||q−s||≤(1+γ) r_t(q)} ≥ floor(t/m).
Thus the same anchor set has a one-sided multiquantile profile, not merely a single nearest entry bound. In particular, for t≥k≥1 choose m=floor(t/k): there are at least k different anchor labels within (1+γ) times the true t-th distance, at cost O_d(min(n,γ^{−(d−1)/2}kn/t)) labels. This is a top-k SEED guarantee, not a claim that the seeds themselves are k nearest results or that a single-sink greedy graph can retrieve all k nearest labels.

For k=1, take m=t. At fixed positive γ this removes the high-dimensional logarithm of exact shared entry ball nets, independently of aspect ratio. The cardinality order in n/t for fixed d,γ is sharp by disjoint tiny groups of t labels separated sufficiently far, each one forcing an anchor near its own group's queries even with the (1+γ) slack. The dependence on γ is an upper bound, not claimed optimal. For γ approaching 0 choose the better between this construction and the earlier exact shared entry ε-net bound; the exact d≥3 logarithmic lower is not contradicted. Our core estimate is geometric and self-contained.

The following proof also shows how to construct the local core via a regular grid and exact squared-distance tests instead of any smoothness or convexity of the input. Only a simple packing argument is used for the local core. A greedy clustering by minimum station-centered t-th distance is sufficient, with no need for solving minimum enclosing ball instances.

## 2. Parallel-set shell volume (no boundary regularity assumption)

Let C be a finite nonempty distinct subset of the closed unit Euclidean ball in R^d, and denote V(a)=vol_d{z:dist(z,C)≤a}. Its ordinary closed Voronoi cells are convex, contain their respective sites, and have pairwise intersections of d-dimensional measure zero (distinct sites). For 0<a<b, intersect each cell with its site-centered closed b-ball, then scale that intersection by a/b toward its own site. The scaled set remains in the same cell by convexity and within the corresponding a-ball. Summing over cells gives
    V(a) ≥ (a/b)^d V(b).
This holds also for lower-dimensional site stocks, boundary singularities, coincident distance ties, or cells with unbounded faces; only the sites being distinct is needed for the measure decomposition.

For fixed c>0 and 0<δ≤c/2, this implies
    vol{c−δ≤dist(z,C)≤c+δ}
      = V(c+δ)−V(c−δ)
      ≤ [1−((c−δ)/(c+δ))^d] V(c+δ)
      ≤ (2dδ/c) vol(B(0,1+c+δ)).
The equality of closed/open differences is legitimate since the positive-distance level set lies in the finite union of spheres of radius c−δ or c+δ about the sites, of measure zero. Thus the shell has volume O_{d,c}(δ), without smoothness, derivative, surface-area estimate, or regular normal assumption.

In particular on the level F_c={z:dist(z,C)=c}, any δ-separated subset has cardinal O_{d,c}(δ^{1−d}), by disjoint open δ/2-balls centered on those points lying in the shell and the elementary d-dimensional volume bound. The level set is compact. A maximal packing supplies a finite metric δ-net of this level, of the displayed order.

## 3. Local margin core for a normalized stock

For any fixed parameter C0≥1 (we will use 2 or 4), set β=1/C0, c=β/4. There is a subset T⊆C, consisting only of genuine sites, of cardinal O_{d,C0}(γ^{−(d−1)/2}), such that for EVERY q∈R^d,
    dist(q,T) ≤ (1+γ) max(β, dist(q,C)).
The positive floor β is important. We are not approximating nearest distance multiplicatively all the way to zero for every q in a finite cluster.

Add first a maximal β/2-separated subset of C. It covers C with β/2 distance and has O_{d,C0}(1) sites by disjoint β/4-balls within the unit ball enlarged by β/4. If r=dist(q,C)<β/2, the triangle inequality already gives dist(q,T)≤β.

For r≥β/2=2c choose a genuine nearest p∈C, write q=p+r v with ||v||=1. The point m=p+cv satisfies dist(m,C)=c, because p is still a nearest station along the segment from p to q. Explicitly for any y∈C,
    ||m−y||²−c²
      = (1−c/r)||y−p||² + (c/r)(||q−y||²−r²) ≥0.
This treats ties and non-smooth points of the offset level directly.

Let 0<δ=min(c/2, sqrt(γ)/(2C0)). Take a δ-net of F_c as above and for every net point m' insert an arbitrary actual nearest p'∈C into T. For m' within δ of m, write e=m'−m and a=p'−p. The comparison at m' gives
    ||a||²−2cv·a≤2e·a.
At the true q the squared-distance excess is bounded by
    ||q−p'||²−r²
       = ||a||²−2r v·a
       ≤ 2(r/c)e·a−(r/c−1)||a||²
       ≤ (r/c)²δ²/(r/c−1)
       ≤ 2rδ²/c = 8 C0 rδ².
Here the third inequality completes a square (or maximizes the concave quadratic in a), and the last uses r/c≥2. Since r≤C0 max(β²,r²) for all r≥0, the excess is at most
    8 C0² δ² max(β²,r²) ≤ 2γ max(β²,r²).
It follows that the selected p' achieves the desired (1+γ) factor, since 1+2γ≤(1+γ)^2. This proof does not assume the closest sample point on an offset is unique or has an outward normal. It uses nearest points in the original finite cluster, not in its convex hull.

Because γ≤1, δ=Θ_{C0}(sqrt γ). The shell packing count, plus the constant first cover, gives |T|=O_{d,C0}(γ^{−(d−1)/2}), and of course never more than |C|. The contraction exponent arises because nearest-site transfer incurs a QUADRATIC loss in offset-net spacing, and because the positive-distance offset level admits a codimension-one packing count. Both ingredients are needed.

### 3A. Rational grid alternative for a concrete finite construction

The offset level need not be explicitly meshed. Take a Cartesian grid of rational spacing h∈[δ/(2d),δ/d]; include each grid center z with dist(z,C)∈[c−δ/2,c+δ/2], and insert one actual nearest station to z. Every m∈F_c has a grid center within sqrt(d)h/2≤δ/2, hence that center is accepted by the Lipschitz distance function. The preceding transfer proof then applies with error≤δ (indeed ≤δ/2). The disjoint grid boxes around all accepted centers, of side h, lie in the c±δ shell, so their total volume is ≤O_{d,c}(δ); their number is ≤O_{d,c}(δ h^{-d})=O_{d,C0}(δ^{1−d}). This has the same exponent as the abstract packing.

For rational input choose a rational δ within a fixed factor below the stated value and rational h in the displayed interval, test membership with exact squared distances against the two positive rational cutoffs. Restrict the grid to a fixed enlarged neighborhood of the normalized unit ball, so this is a finite exhaustive grid algorithm (a naive full grid has O_{d,C0}(γ^{-d/2}) tested centers; only the accepted subset pays the smaller exponent). The small coarse cover can also be selected by exact distance comparisons. No continuous optimizer, derivative, smooth boundary, or inferred off-stock anchor is required. This is a constructive fixed-dimensional core, not a near-linear preprocessing-runtime guarantee.

## 4. One global set covers all rank quantiles

Maintain the remaining stock. While ≥m labels remain, select one of the actual remaining stations x whose distance to its m-th nearest label of the remaining stock (counting itself) is minimum. Let R be that distance, choose exactly m nearest remaining labels (ties arbitrarily) as a cluster C_x, then remove exactly those labels. The cluster lies inside the ball centered at x of radius R. If n=1 or m=1 the zero radius cluster is a single station and we include it directly. Otherwise R>0 by distinctness. For each positive-radius cluster normalize by R and apply the local core with C0=2 (floor β=1/2). Include its chosen labels in S. Thus for every actual q,
    dist(q,S∩C_x) ≤ (1+γ)max(R/2, dist(q,C_x)).
If preferring purely rational normalization, take a rational L∈[R,2R] (e.g. a dyadic power determined by exact squared-distance comparisons), normalize by L and use C0=4. Then the guaranteed floor L/4≤R/2, so the same inequality holds. The cluster search itself uses only real neighbor distances and can be done by enumeration with exact rational squared distances. We do not assert a fast construction on a huge stock.

Fix ANY actual q and t, and choose t stations with distances at most r_t(q) (ties may be chosen in any manner). Mark these t stations. Consider only successive removed clusters that meet at least one marked label. Before the j-th such cluster, at most (j−1)m marked labels have been removed. For j≤floor(t/m), at least m marked labels remain. Pick any one of these marked sites as a possible remaining center x'. Its distances to each of the other retained marked labels are ≤2r_t(q), by triangle inequality through q. Since the selected clustering center minimizes the current m-th nearest distance among ALL remaining centers, its chosen radius R is ≤2r_t(q). This proof does not require that the chosen actual center itself be marked. The intersecting cluster has at least one marked site, so dist(q,C_x)≤r_t(q). Its local core contributes at least one genuine label within (1+γ)r_t(q). Different clusters are disjoint, so these contributors are different anchor labels.

There must be at least floor(t/m) such intersecting clusters: if fewer had occurred, at least m marked labels would remain, whereas the procedure terminates with fewer than m unassigned labels TOTAL. Hence the claimed quantile bound holds simultaneously for all q,t. The total number of complete clusters is floor(n/m); multiplying the per-cluster core bound gives the stated size. For m=1 every site appears, including exact-distance queries with r_1=0. For t<m the assertion is vacuous; no nonempty anchor is needed for those t.

A sharp-in-order lower for fixed γ follows by putting floor(n/m) disjoint groups each of m distinct sites arbitrarily near a center with all center distances huge relative to the groups' diameters and γ. Query the centers. The first m labels of each query come from its own group, and the (1+γ) expanded radius still contains only that group. The m-th quantile guarantee requires one anchor per group. This yields Ω(n/m) even for a single rank threshold. It does not settle the γ exponent.

## 5. Application and limitation for strict-greedy routing

For k=1 choose m=t. Scan all S once, and start greedy from its closest actual anchor. Its initial distance is at most (1+γ)r_t(q). This is a **margin rank guarantee**, not exact strict rank; the annulus between r_t and (1+γ)r_t can contain arbitrarily many sites. Therefore an arbitrary sparse λ-sink graph does NOT automatically enjoy t moves from this anchor. The earlier exact shared-entry ball-net method should be used if that rank-bound is required for ordinary greedy with no quantitative contraction.

However, on the earlier A1 certified contraction graph (A1-uniform-greedy-contraction-aspect-tradeoff.md), which chooses relative squared-drop moves with factor κ=1−(1−λ^{-2})/544 and has a λ-sink guarantee under that stopping rule, at most
    H = 1+ceil[ 2 log(1+γ) / (−log κ) ]
accepted moves can occur without either stopping or crossing strictly below r_t(q). Indeed distance squared starts ≤(1+γ)^2r_t² and decreases by at least κ each time. At r_t=0 the anchor already has distance zero. Once strictly below r_t>0, at most t−1 labels have strictly smaller-than-r_t distance, and every remaining move is a strict decrease; hence total moves≤H+t−1 (also globally ≤n−1). Actual distance evaluations, caching duplicate labels, are ≤min(n,|S|+(H+t)B_c) where B_c is the graph maximum contraction row size. The earlier theorem has B_c depending logarithmically on distance aspect; this application does NOT remove that dependence. The new aspect-free part is the shared margin anchor set and its all-quantile guarantee. Top-k retrieval would additionally need a deletion-robust graph or other multi-result mechanism, not implied merely by selecting k seeds.

## 6. Independent actual controls

Exact integer-grid arithmetic replay checks four normalized true local stocks in 2D, 3D and 4D, including a dense 197-point planar disk and finer γ in 3D. It tests rational mesh centers by exact integer squared distances, inserts actual nearest labels, and verifies the coarse cover and the local margin bound at true rational queries. Independent directional rays use rational unit vectors, true-nearest filtering, explicit offset m, actual nearest grid center, exact level-set property, strict or tied nearest cases, and the quadratic transfer comparison with cleared integer denominators. The local bank uses rational grid h=δ/2 for d≤4, which still ensures round-to-grid distance≤δ/2. The global banks use exact station-centered m-th distance greedy clusters and a rational enclosing radius L=ceil(R)≤2R for these integer stocks (every positive R≥1), hence C0=4. For each true rational query, every rank t≥m is tested individually, including all first floor(t/m) intersecting cluster radius inequalities and their independent genuine representative witness. A 1D union length exact test verifies the parallel-volume scaling inequality numerically in an independent model; the general proof is above, not inferred from samples.

Native totals 149672 assertions; 4 local stocks, 226 labels and 96 selected, 76583 genuine grid centers tested, 54548 shell centers, 14372 true queries, 2670 actual rational nearest-ray cases including 1892 explicit offset-transfer and 778 near-cover checks. Dense planar disk 197→67 labels (the other sparse small higher-dimensional controls happen to select all labels, so do not claim broad numerical compression). Two global banks with 8 complete clusters, 267 true queries, 15999 actual quantile inequalities, 46602 independent first-intersect cluster checks. One hundred one planar stations with m=17 retained 85 labels; 17 three-dimensional with m=5 retained 15; 870 exact line-volume controls. These data are finite genuine controls, not workload timing or high-dimensional average-case benchmark. The asymptotic core proof is independent of these banks.
