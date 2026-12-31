# Uniform iid circular ellipse palette: exact leading constant via Poisson interval renewal

## Theorem

Let n points be sampled iid uniformly on the physical circle. Let E_n be their minimum strict SPD pair palette in the ordinary circular model (every nonadjacent pair's doubled-axis feasible window, adjacent pairs free), and let ν_n be the maximum disjoint actual arc packing. Then

    E E_n ∼ c_* n^(6/5),
    E_n/n^(6/5) → c_* in probability,
    E[E_n^q]/n^(6q/5) → c_*^q for every fixed real q>0,

where

    c_* = 1/[15^(1/5) Γ(6/5)] ≈ 0.6336643062276827.

The same limits hold for ν_n. The previous exponent and moment-order 6/5 laws are dependencies/precursors; the new assertion is the exact leading constant and normalized moment limits. The main new ingredient is the local weak limit of the small physical Voronoi-sum arcs, a Poisson interval process of intensity (4/3) ℓ³ ds dℓ in rescaled start/length coordinates. Greedy interval packing then becomes an exact renewal process with interarrival tail exp(−t^5/15). The proof counts **all** joint factorial moments, including pairs sharing original selected sites and overlapping small Voronoi neighborhoods, rather than postulating independence of candidate arcs.

Only the uniform circular model is covered here; no general smooth oval, constrained aspect-ratio, fractal measure or nonuniform density constant is asserted in this theorem.

## 1. Physical setup and Poisson rescaling

Parametrize the circle by turns in T=R/Z. For each point x of a finite distinct stock, let d_-(x),d_+(x) be the actual gaps to its immediate counterclockwise/clockwise neighbors (or left/right in an increasing angular lift). Its open Voronoi interval is

    V_x=(x−d_-(x)/2, x+d_+(x)/2) mod1.

The exact physical circular pair-window criterion says that for a nonadjacent selected pair {x,y}, its strict feasible doubled-axis arc is V_x+V_y mod1 and its length is v_x+v_y where v_x=(d_-(x)+d_+(x))/2. Adjacent pairs are free, and one fixed nonround SPD ratio suffices to realize all chosen directions. These are actual physical windows; their proper open nature and adjacency exclusion will be preserved. As established earlier, ν≤E≤ν+1 and both monotone under inclusion of stock.

First take a Poisson process of intensity n dx on the circle, n a positive real tending to infinity. Write

    h=n^(−6/5), M=h^(−1)=n^(6/5).

Scale angular lengths and arc starts by 1/h, giving a circular coordinate of length M. Define the marked point process of **nonadjacent unordered pair windows**, counting by their actual pair identities, at their scaled start s∈[0,M) and scaled length ℓ>0. For a given pair of selected sites, define its scaled left/right half-gaps

    a_x=d_-(x)/(2h), b_x=d_+(x)/(2h).

Its start in turns is x+y−h(a_x+a_y) mod1, and scaled length ℓ=a_x+b_x+a_y+b_y. We seek convergence on every fixed bounded rectangle of starts and lengths in these coordinates. If a window has ℓ≤B for a fixed B>0, then each of its two selected points has both actual neighboring gaps≤2B h. This implication will control local collisions.

We use the standard multivariate Mecke formula for Poisson processes (see Last and Penrose, *Lectures on the Poisson Process*, Cambridge 2017, Thm. 4.4, https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf). In this finite circle setting it follows directly by writing N∼Poisson(n), conditional iid locations, expanding the ordered selection of v distinct indices, and reindexing N−v: the expectation of a sum over v distinct chosen points becomes n^v times integration over the v fixed positions, with an independent original-intensity Poisson process supplying all other points. We will also use this formula for counting possible additional distinct neighboring witnesses.

## 2. Local factorial moment convergence: dominant disjoint pairs

Let r≥1 be fixed. Specify for each of r ordered pair labels a Borel test set D_j in a fixed rectangle [0,L]×[0,B] of scaled start-length coordinates, with boundary of Lebesgue measure zero. To prove the joint mixed factorial moment statement for counts in disjoint sets, sum over ordered r-tuples of **distinct unordered original pair identities**, requiring their marks to lie in the respective D_j (repetition of a test set for factorial moments is allowed). There are two types of configurations: the matching case of 2r distinct selected sites all separated at the local h scale; and all remaining coincidences/proximity cases, to be bounded in §3.

In the matching separated case apply the 2r-variate Mecke formula to ordered endpoints of the r pairs and divide by 2^r because each unordered pair has two endpoint orders and the event is symmetric within each pair. Restrict circular pairwise distances between all these 2r selected sites to >4B h. Then for each selected site, its left and right local arcs out to distance 2B h are disjoint from those of all other selected sites and contain no other selected fixed points. Conditional on the selected positions, the remaining Poisson processes on these neighborhoods are independent. The joint density of its two scaled first half-gaps (a,b) within 0≤a,b≤B is

    (2 n h)^2 exp[−2 n h(a+b)] da db,

since the left and right first distances are independent exponential(n) on their respective neighborhoods, with the usual mass of having no point before the cutoff handled by restricting the event. For windows of length≤B the half-gaps automatically lie in this range. Also each selected pair in this separated matching term is nonadjacent: each endpoint has both neighbors within 2B h, so each arc between the two separated endpoints contains another site. This ensures the computed pair windows are genuine nonadjacent physical demands.

For a given pair and fixed half-gap marks a_1,b_1,a_2,b_2, its scaled length is ℓ=a_1+b_1+a_2+b_2. Under independent uniform endpoint locations x,y, the sum x+y mod1 is uniform, independent of one endpoint coordinate (the map (x,y)→(x,x+y) preserves Haar measure on T²). Translating by the fixed start offset h(a_1+a_2) preserves uniformity. Restriction of the scaled start s to D_j's slice thus contributes h ds exactly whenever n is large enough that the fixed [0,L] is contained in [0,M). Across r pairs the integrals factor if temporarily ignoring the pairwise separation requirement.

That separation restriction changes this main integral only by relative O_{r,B}(h): condition on all pair sums (and marks), leaving one independent uniform endpoint coordinate per pair. Endpoints in different pairs are then independent uniform, and within one pair their difference equals 2x minus the fixed sum, which is itself uniform modulo one. Hence the chance that any of the finitely many endpoint pairs are within circular distance 4B h is O_{r,B}(h), uniformly over the conditioned sums and marks. This justifies dropping separation in the main density integral for its leading limit, without treating dependent pairs as independent globally.

The prefactor per unordered pair is

    (1/2) n² (2 n h)^4 h = 8 n^6 h^5 = 8.

The exponential mark factors tend uniformly to 1 on the bounded half-gap domain because n h=n^(-1/5)→0. Thus the matching separated contribution converges to the product over pairs of

    8 ∫ 1{(s,a_1+b_1+a_2+b_2)∈D_j} ds da_1 db_1 da_2 db_2,

over nonnegative four half-gap marks. The simplex slice with their sum ℓ has Lebesgue density ℓ³/3!=ℓ³/6 (integrate the volume ℓ^4/4! up to sum ℓ and differentiate). Hence the limit intensity of each interval is

    Λ(ds,dℓ) = (4/3) ℓ³ ds dℓ,   ℓ>0.

This is the exact constant, including the half-Voronoi-gap scaling and unordered-pair factor.

## 3. All coincident-endpoint and overlapping-neighborhood terms vanish

We bound every other factorial moment contribution uniformly over the fixed target sets. Each ordered tuple of r distinct unordered pairs defines a graph on v distinct selected site identities (v≤2r), with r edges, no loops on original sites and no repeated unordered edge because factorial counts use distinct physical pair identities. There are only finitely many such label-partition graph types for fixed r.

Partition its chosen site locations into proximity components: two chosen sites join whenever their circular distance is ≤4B h. Connected components of this proximity graph are called clusters; let their number be c and sizes p_1,...,p_c, sum v. For all sufficiently small h (r,B fixed), each cluster admits a local cyclic lift of diameter O_{r,B}(h), with its chosen representative location and all remaining cluster locations within that lifted distance. Distinct clusters have separation >4B h between any of their chosen sites.

Every chosen point belongs to some short window and thus has both actual adjacent gaps ≤2B h. In each cluster take the leftmost and rightmost chosen sites in a local lift of that small component. The actual nearest site to the left of the leftmost chosen and to the right of the rightmost chosen must be two distinct **other** Poisson sites within distance 2B h of their respective cluster extrema. Neither can be a chosen site of the cluster (by extremality within its small lift), nor a chosen site of a different cluster (distance would be ≤2B h). They are distinct even modulo one because the cluster and these two side neighborhoods fit in a proper short arc for small h. Two different clusters cannot share one of these witness points: that would place chosen endpoints from the two clusters within 4B h, contrary to their separation. Thus there are at least two distinct additional actual Poisson witnesses per cluster, outside the v chosen vertices. No requirement is made that every interior chosen site have two additional independent neighbors; this avoids overcounting highly overlapped small cells.

After Mecke integration over the v chosen locations, the conditional probability of this necessary witness event is at most the expected number of ordered 2c distinct witness tuples lying in their prescribed side neighborhoods, each of length O(h). By the factorial moment formula for the *independent remaining Poisson process*, this is ≤C(n h)^(2c). We may ignore all nearest-neighbor exactness of these witnesses for the upper bound; additional constraints only shrink the event. Their neighborhoods depend on the chosen locations, but their total product Lebesgue measure remains O(h^(2c)) uniformly. This remains valid if any neighborhood overlaps are possible; distinct witness tuple integration is an upper bound.

For the selected site integrals, after choosing one representative angle X_j for each cluster, the remaining v−c angles lie within O_{r,B}(h) of their respective representative. This costs at most C h^(v−c) in volume. Furthermore every target pair has its scaled start in [0,L] and length≤B, so its endpoint sum is within circular O(h) of seam 0 (because its left half-gap offset is≤B h). Replacing each endpoint by its cluster representative changes its sum by only O_{r,B}(h). The r pair edges therefore impose conditions of the form

    X_i+X_j mod1 lies in an interval of length O_{r,B,L}(h),

with 2X_i when both endpoints belong to the same cluster, i.e. a loop. The targets may wrap, but they are still arcs of the specified total Lebesgue length on the torus. This upper restriction depends only on cluster representative angles, not on the small position differences, so it multiplies the previous volume bound.

Form the graph on the c clusters induced by the r pair edges (loops and repeated cluster edges allowed). Let d be the rank over R of the associated matrix of sum equations, whose rows contain two ones or a two in a loop coordinate. For its representative integral the above restrictions have measure O(h^d): choose d independent rows and d independent columns with nonzero integer minor. Conditional on the other c−d coordinates, the induced full-rank integer map T^d→T^d sends Haar probability to Haar probability (surjective torus homomorphism). Thus the d selected restricted sums lie in a product of arcs of O(h) length with probability O(h^d). The remaining dependent constraints can only reduce measure. This handles exact modular wrap without a real-linear independence assumption on arbitrary lifts.

Putting together the Mecke n^v prefactor, the 2c outsider witness bound, the selected-location volume h^(v−c) and the sum-rank volume h^d, the contribution of any such selected graph and cluster pattern is at most

    C n^(v+2c) h^(v+c+d)
      = C h^[ d+(v−4c)/6 ],

since n=h^(-5/6). Constants depend on r,B,L only; there are finitely many graph/cluster partitions.

We show the exponent is strictly positive outside the matching separated case, component by component in the induced cluster graph. For a connected component with c_0≥2 cluster vertices and v_0 selected sites, its incidence-sum rank is at least c_0−1: take edges of any spanning tree, whose sum rows are independent by successively removing leaf vertices. Also v_0≥c_0. Its contribution to the exponent is thus at least

    (c_0−1)+(v_0−4c_0)/6=(2c_0+v_0−6)/6.

For c_0≥3 this is strictly positive. For c_0=2 it is nonnegative and zero possible only at v_0=2, i.e. two singleton clusters. Then there are only the two original selected vertices and, since no original pair repeated or looped, exactly one edge: the matching component. A connected component with c_0=1 must contain a loop because every selected vertex occurs in some edge; its one original pair uses two distinct chosen sites so v_0≥2, and its sum row 2X has rank one. The exponent is at least 1+(2−4)/6=2/3>0. These exhaust all possibilities. Thus the only global zero-exponent pattern is a union of single edges between singleton clusters, exactly the separated matching leading case. Any other pattern contributes O(h^(1/6)) or smaller, and there are only finitely many patterns for fixed r.

This argument covers simultaneously repeated endpoints of different pair windows, close but distinct selected sites, overlapping neighbor clusters, loops at cluster level, even-cycle rank loss and modulo-one sum relations. It also bounds nonadjacency-excluded pairs from above by allowing extra pairs in negligible overlapping cases. In the leading case nonadjacency was already verified. No Gaussian approximation to gap dependencies is used.

## 4. Rigorous local point-process and packing convergence

Combining §§2–3 gives convergence of every joint mixed falling-factorial moment for counts in disjoint bounded continuity test rectangles of scaled starts and lengths to those of independent Poisson counts with intensities Λ(D_j). Ordinary moments then also converge (finite sums of falling-factorial moments). For clarity this implies count-vector convergence: first moments give tightness; bounded higher moments ensure uniform integrability of every fixed lower moment; every subsequential limit is supported on nonnegative integer vectors and has all the stated mixed factorial moments. These determine the independent Poisson law: by nonnegative expansion of the product (1+t_j)^(Z_j) for t_j≥0 its generating function must be exp(Σ Λ(D_j)t_j), finite, which uniquely specifies that distribution. Thus no extra moment-determinacy assumption is required.

On any fixed compact rectangle of start-length coordinates, finite grid partitions into continuity rectangles now give weak convergence of the point measures to the corresponding Poisson point process. One may justify the point-measure step by refining rectangular grids: total counts are tight by the first moment; for continuous functions the difference between their integrals and grid-value sums is bounded by count times the modulus of continuity of the function. Joint grid count convergence therefore gives the desired weak finite-measure convergence on compact rectangles. There is no limiting mass on ℓ=0 or on fixed rectangle boundaries because the intensity is continuous. Actual distinct pair identities count multiplicity, but the limit is simple a.s. and the packing functional below is unchanged by duplicate intervals.

For any fixed L>0, let Z_(n,L) be the maximum number of disjoint actual physical intervals wholly contained in the angular block [0,Lh] (use Lh<1). Such arcs have starts in [0,L] and lengths≤L in the scaled coordinates, and satisfy s+ℓ≤L. They are precisely the local process points corresponding to intervals contained in that scaled block, not intervals merely crossing it. By the established local weak convergence,

    Z_(n,L) →_d Z_L,

where Z_L is the maximum packing of intervals wholly contained in [0,L] in the Poisson interval process of intensity (4/3)ℓ³ ds dℓ on positive lengths. The functional is continuous at almost every limiting finite point measure on the rectangle: its atoms are distinct and none of the relevant endpoints coincide with other endpoints or block boundaries (continuous intensity and independent points), so sufficiently small perturbations preserve every strict containment and crossing/disjointness comparison. Equivalently match atoms in small disjoint neighborhoods and check the finite endpoint order comparisons. This handles the open physical intervals; equal endpoints create no a.s. ambiguity in the limit.

Moreover 0≤Z_(n,L)≤total number of local intervals with starts∈[0,L], lengths≤L. Its second moment is bounded uniformly in n by the already proved first and second factorial moment estimates. Thus Z_(n,L) are uniformly integrable, and

    E Z_(n,L) → E Z_L.

This statement is for every fixed L, with no uniform-in-L convergence assumption.

## 5. Global circle packing from local blocks: no unproved long-arc tail assumption

Partition the scaled circle of length M into K=floor(M/L) full blocks of length L plus a last remainder of length <L (omit it if empty). For any finite stock, packings of arcs wholly contained in different blocks form one disjoint physical packing when combined: arcs are open, so endpoints at shared boundaries do not create an intersection. Conversely take a maximum global packing. Every packed arc not wholly contained in some block must contain at least one cut boundary in its **interior** (an arc ending exactly at the boundary and lying in one block is wholly contained there). Distinct packed open arcs cannot contain the same boundary, so the number of cross-block packed arcs is at most K+1. This includes arbitrarily long arcs; an arc crossing many cuts only uses up more boundaries and cannot invalidate the bound. Thus there is no need for a guessed tail law of long intervals, and no contribution from arcs longer than Lh is silently dropped.

By angular stationarity, the full blocks' optimal contained-arc packing expectations are all E Z_(n,L); they need not be statistically independent. The remainder block's expectation is at most O_L(1), because every contained interval has length≤L and start in a window of scaled length≤L, whose expected local count is bounded by the first factorial moment estimate (use stationarity). Therefore

    K E Z_(n,L) ≤ E ν(P_(Pois n))
        ≤ K E Z_(n,L)+O_L(1)+(K+1).

Divide by M, let n→∞ at fixed L, use K/M→1/L and §4:

    (E Z_L)/L ≤ liminf E ν(P_(Pois n))/M
       ≤ limsup E ν(P_(Pois n))/M ≤ (E Z_L)/L + 1/L.

This isolates the only boundary error, which tends to zero as L→∞ **after** n→∞. It neither swaps these limits nor requires a global point-process convergence on a growing window.

## 6. Exact greedy renewal in the limiting interval process

Consider the limiting homogeneous Poisson process of intervals on starts s≥0 with positive lengths ℓ, intensity (4/3)ℓ³ ds dℓ. It is locally finite on bounded start-length rectangles; total mark intensity over unbounded lengths is infinite but σ-finite, so it is a standard marked Poisson random measure. Every triangle {s≥0, s+ℓ≤t} has finite measure.

Starting at endpoint S_0=0, greedily choose the interval of minimum right endpoint among those with start≥S_j and let S_(j+1) be that endpoint. Such a minimum exists and is attained uniquely almost surely, because bounded-end triangles contain finite counts, the expected count grows without bound as t→∞, and the continuous intensity makes ties probability zero. After each choice the chosen open intervals are disjoint, including equality of endpoints. On the line, earliest-finish greedy maximizes disjoint interval count for intervals wholly contained in a finite block: replace the first interval of an optimal temporal-order packing by the earliest-finish interval, whose right endpoint is no later; all later intervals remain disjoint, and iterate.

For the first increment T=S_1−S_0, the event T>t means the Poisson process has no interval with start≥0 and endpoint≤t. Its intensity is

    ∫_(ℓ=0)^t (4/3)(t−ℓ) ℓ³ dℓ
        = (4/3) [t·t^4/4−t^5/5]
        = t^5/15.

Hence exactly

    Pr(T>t)=exp(−t^5/15),  t≥0.

The successive increments are iid copies of T. To justify this despite looking at interval *endpoints*, use the filtration by **start coordinates** of the marked Poisson process. An event that the earliest eligible right endpoint is ≤t is determined by intervals with starts≤t (because positive lengths force start<endpoint). Thus S_1 is a stopping time for this filtration. More generally S_j are stopping times inductively: from the full process of starts≤t compute the finite greedy packing among the intervals with right endpoints≤t; the event that it contains at least j intervals is exactly S_j≤t. Only bounded-end triangles are used, so the infinite number of long marks at bounded starts does not affect this measurability.

The independent-increment strong Markov property of the marked Poisson process at start-coordinate stopping times says its shifted future starts strictly greater than S_j have a fresh independent Poisson law. This statement also holds for the σ-finite mark dimension, by taking countably many finite-intensity length bands. It can be checked directly by rounding S_j upward to a dyadic grid, conditioning on each value of that discrete stopping time, invoking independent increments, then letting grid size tend to zero on bounded future start-length rectangles. No interval start equals a chosen endpoint S_j almost surely: S_j is the end of some actual interval, and equality of any two respective starts/ends has probability zero by the continuous intensity on bounded rectangles and a countable exhaustion (self equality impossible for positive length). The same argument controls fixed rectangle-boundary start offsets in the stopping-time approximation. Thus including starts≥S_j instead of strictly greater makes no difference. No information about future starts is used to choose S_j, because any interval with start after its endpoint cannot improve that earliest chosen endpoint. This proves the renewal assertion.

The mean increment is

    E T = ∫_0^∞ exp(−t^5/15)dt
        = 15^(1/5) Γ(1+1/5).

The number Z_L of greedy packing intervals wholly contained in [0,L] equals the renewal count max{j: S_j≤L}, by the earliest-finish optimality on a finite block (longer intervals whose end exceeds L cannot alter a preceding earliest finish). The iid strong law yields Z_L/L→1/E T almost surely as L→∞. To obtain expectation convergence without an unjustified exchange, choose a_0>0 with p_0=Pr(T≥a_0)>0. If Z_L≥m then among the first m increments at most L/a_0 can be ≥a_0, since their sum≤L. For m≥C L with sufficiently large fixed C the corresponding Binomial(m,p_0) lower-tail is ≤exp(−c m). Therefore (Z_L/L)^2 has uniformly bounded expectation for L≥1 (sum the exponential tail of the integer count after the deterministic order-L threshold), so Z_L/L are uniformly integrable. We conclude

    (E Z_L)/L → 1/[15^(1/5) Γ(6/5)] = c_*.

Taking L→∞ in the bounds of §5 proves

    E ν(P_(Pois n)) ∼ c_* n^(6/5).

The exact E≤ν+1 relation transfers the same Poisson mean constant to E.

## 7. De-Poissonization and normalized moment limits in the actual fixed stock

Let n be an integer and fix ε∈(0,1). Couple iid angular observations to independent Poisson counts N_- of mean (1−ε)n and N_+ of mean (1+ε)n. On N_-≤n≤N_+ (or separately each event) inclusion monotonicity gives the corresponding inequalities for ν and E. The deterministic upper envelope E(P_m)≤1+binom(m,2) makes the expectation contributions on the opposite Poisson tail events exponentially negligible: for the upper use the fixed n envelope on N_+<n; for the lower use E(P_N-)≤1+N_-² and E[N_-² 1{N_->n}]=O(n² e^(−c_ε n)) by Poisson exponential tails/moments. Hence

    c_*(1−ε)^(6/5) ≤ liminf E E_n / n^(6/5)
       ≤ limsup E E_n / n^(6/5) ≤ c_*(1+ε)^(6/5).

Let ε↓0. Same conclusion for ν_n.

Finally use the proved distribution-free self-bounding theorem for physical circular palettes (dependency C): Var(ν_n)≤18 n Eν_n, and E[E_n^p]≈(E E_n)^p for each fixed positive real p. Since the mean has the exact superlinear leading order, relative variance tends to zero. Chebyshev and E_n−ν_n∈[0,1] give E_n/n^(6/5)→c_* in probability. For each fixed q>0 choose p>q; the distribution-free p-moment bound gives uniform boundedness of E[(E_n/n^(6/5))^p], hence uniform integrability of the q-th powers. Therefore their expectations converge to c_*^q. The identical conclusions hold for ν_n.

Dependencies:
- c4_palette_circle_rotation_final/proof.md: exact actual circular Voronoi-sum window criterion and open-arc packing relation.
- c4_uniform_circle_all_moments_final/proof.md: previous uniform 6/5 exponent/all-moment order, not a source of the new constant.
- c4_circle_distribution_free_self_bounding_final/proof.md: inclusion monotonicity, physical cover-packing difference≤1, and distribution-free variance and moment comparisons.

The Poisson factorial-moment argument, matching intensity constant, block transition and greedy renewal computation are supplied here. The standard multivariate Mecke equation and independent-increment/renewal facts are used in their usual meanings. We make no claim that a generic noncircular ellipse palette has this leading constant or the same renewal process.
