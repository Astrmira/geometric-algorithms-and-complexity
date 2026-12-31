# A1: actual-query quantitative progress from radial-shell ANN sparsification

## 1. Setting and conclusion

Let P be an arbitrary finite stock of distinct Euclidean sites in fixed dimension d≥2. Write D for its diameter, Δ for its minimum pair distance, A=D/Δ (n≥2; n=1 is trivial). A directed row at x consists only of original distinct sites other than x. Fix λ>1 and put α=1−λ^{-2}. Choose constants 0<c<1, κ>1, let α_0=(1−c)α, λ_0=(1−α_0)^{-1/2}, and γ=c/κ².

There is a directed graph of maximum outdegree
    O_d(α_0^{−(d−1)/2} (1+log_κ A))
with the following quantitative property for **every actual external query q**, at **every** vertex x with d_x=||q−x||>λ r, where r=min_{p∈P}||q−p||:
    max_{v in the outgoing row} (d_x²−||q−v||²) > γ(d_x²−r²).        (1)
One may moreover restrict the search to only
    O_d(α_0^{−(d−1)/2} min{1+log_κ A, 2+log_κ((λ+1)/(λ−1))})
outgoing distance evaluations per step, based on the current query distance alone. When λ and dimension are fixed, this count is independent of aspect. Best-improving-neighbor descent, not an arbitrary first improving edge, reaches a λ-approximate answer from any start in
    T = 1+ceil( log(max{16A²/(λ−1)², 3A²}) / (−log(1−γ)) )
steps. The actual implementation need not know r: it may stop earlier at a sink of the restricted row, or simply at the stated hop horizon (using known global A). Subsequent strict improvements never spoil an already good label. No probabilistic or empirical claim is needed.

This complements the aspect-free **sink-only** degree theorem already proved in the independently audited archive
    dot-research/abc/2026-12-30-T4610-a1-sharp-all-dim-ann-degree/proof.md
which gives an O_d(α_0^{−(d−1)/2}) row for every actual query, on any finite stock, so that a strict sink has approximation factor λ_0. The latter does not guarantee a fixed fractional improvement of true squared excess at an individual bad vertex. Here the aspect factor buys quantitative progress. We prove a matching logarithmic aspect dependence for fixed λ, and an independent product-type degree lower for γ-progress as λ approaches one (with a remaining logarithmic gap). There is no claim about practical ANN runtime, HNSW comparisons, candidate generation time, or general non-Euclidean metrics.

## 2. Construction and rescaled-query transfer

At each x let a_x=min_{p≠x}||p−x||, and split all actual candidate sites into half-open shells
    P_j={v∈P\{x}: a_x κ^j≤||v−x||<a_x κ^{j+1}}, j=0,1,...
Only nonempty shells are stored. There are at most 1+floor(log_κ(D/a_x))≤1+floor(log_κ A) shells. Apply the T4610 sink-degree theorem with λ_0 to each finite stock {x}∪P_j, retaining only its outgoing row at x. Union these rows.

Fix any actual query q and bad x, and choose any nearest p in P. Then p≠x; define
    L=||p−x||>0, G=d_x²−r²>α d_x²>0, ρ=G/L²,
    a=(1+cρ)^{-1}, q'=x+a(q−x).
Expansion of squared Euclidean distances gives
    2(q−x)·(p−x)=(1+ρ)L²,
    ||q'−x||²−||q'−p||²
        =a(1+ρ)L²−L²=a(1−c)G
        >(1−c)α a² d_x²=α_0||q'−x||².
(The stronger a rather than a² is harmless because 0<a≤1.) Therefore x is a strictly λ_0-bad station for this actual q' in the stock {x}∪P_j containing p: its distance is strictly greater than λ_0 times the true nearest distance within that stock. The T4610 certificate guarantees a retained v in that same shell that is strictly closer to q' than x. Put w=v−x. Expanding again,
    2a(q−x)·w > ||w||²,
    d_x²−||q−v||²=2(q−x)·w−||w||²
        >(a^{-1}−1)||w||²=cρ||w||².
Since p and v lie in the same shell, ||w||>L/κ (weak ≥ would suffice). Thus the last expression is >γG. The best-improving outgoing edge consequently satisfies (1). This transfer works for all ties in nearest label, all collinear/lower-dimensional layouts, and paths with previously visited sites; all chosen transitions are strictly descending. It uses strict comparison of the source with its outgoing actual neighbors, not a Cartesian model of independently corrupted distances.

## 3. Query-local shell scan

At a bad x with d_x>λr, any nearest p satisfies
    d_x(1−1/λ) < ||p−x|| < d_x(1+1/λ)
by both triangle inequalities. (If r=0 the same strict inequalities hold since d_x>0.) Hence retain for this step only shells whose radial ranges intersect the closed interval
    [d_x(1−1/λ), d_x(1+1/λ)].
This requires only the current source distance and λ, not the unknown true nearest distance. It includes the shell containing p and therefore the proof of (1) is unchanged. One can skip a shell even when its theoretical bin intersects, if the min-to-max range of its actual original radii misses the interval. A source with d_x=0 can return immediately.

The number of theoretical bins meeting that positive interval is at most 2+ceil(log_κ((λ+1)/(λ−1))); the first and last bins account for endpoint boundaries. Only nonempty original bins are kept, and sorting their integer exponents permits binary search and traversal over the occupied range. The degree per selected bin is O_d(α_0^{−(d−1)/2}). This proves the query-local scan count in §1. It does not claim that query-to-site distance computation is the only cost: locating the range in a sorted shell list, metadata, the arithmetic of the coordinates, and heap/row management would all be accounted for in an implementation. If no scanned neighbor strictly improves, a bad station would contradict (1); it is thus safe to stop at this **query-dependent** sink. When λ is close to one, the number of scanned bins grows only like log(1/(λ−1)), rather than the global aspect.

## 4. Exact uniform hop bound without knowing the true optimum

Until the first good label, every step gives strict contraction of squared excess G by factor 1−γ. If the start is bad, d_0≤D+r and λr<d_0, implying (λ−1)r<D. Therefore G_0≤D²+2rD <D²(λ+1)/(λ−1).

If r≥Δ/4 then good means G≤(λ²−1)r² and
    G_0/((λ²−1)r²)≤16A²/(λ−1)².
If r<Δ/4 (including r=0), the nearest label is unique, and every other y satisfies ||q−y||≥Δ−r, so its G is at least Δ²−2Δr>Δ²/2. In this case G_0≤D²+2rD≤(3/2)D². As soon as it contracts below Δ²/2, the actual nearest label is reached, sufficient for all λ. The uniform integer T in §1 is strictly beyond both contraction thresholds. If a node becomes good before T, later strict descent remains good. Stopping at a restricted sink also returns a good node, as just proved. The finite graph also gives the separate cap n−1 on the number of strictly descending moves (no vertex can repeat). These claims are for all fixed queries uniformly, not average cases or data-dependent randomized queries.

For fixed λ, c,κ,d, graph storage O(n log A), worst strict-descent hops O(log A) and per-hop actual neighbor distance evaluations O(1) follow. These are mathematical bounds with constants depending on d and λ, not a claim of practical performance in large dimensions. The bound on exact tests of the query band is separate from arithmetic bit complexity.

## 5. A real geometric lower: individual mandatory neighbors across scales

Consider a graph required to guarantee an improvement at least γG at every λ-bad x. This is a stronger obligation than merely having some improving edge. The logarithmic aspect dependence cannot be removed at fixed λ, even for one source in dimension two.

Choose λ'>λ, t=λ'/(λ'+1), s=2t−1=(λ'−1)/(λ'+1)>0. Choose K>max{1+s,(1+s)/(γs)}. At x=0 take a set U of actual unit directions with pairwise chord separation strictly greater than
    sqrt(2(1−γ)s/(1+s)).
Place all stations L_j u for u∈U and L_j=K^j, j=0,...,h−1 (include 0 itself). For any such station p=L_j u use the actual query q=t p. Its improvement over 0 is
    g=||q||²−||q−p||²=s L_j²;
its distance ratio to 0 is exactly λ'>λ.

For a different v at the same radius, the chord separation gives
    ||q||²−||q−v||² = (2t u·v/L_j−1)L_j²
                       < γs L_j².
For a smaller radius R≤L_j/K, its improvement is at most
    2tL_j R−R²≤(1+s)L_j²/K<γs L_j².
For a larger radius R≥K L_j, it is at most
    (1+s)L_j R−R²<0.
Thus every other station gives less improvement than p, so p is the unique true nearest, G=g, and p is **individually mandatory** for property (1), even relaxed to weak ≥. This holds for every layer and direction. The origin needs all h |U| neighbors.

For fixed λ and γ, choose λ' accordingly; any fixed nonempty U and K give Ω(log A) required degree as h grows. As λ↓1, take λ=1+ε, λ'=1+2ε, 0<ε≤1/4. Then s=ε/(1+ε)=Θ(α). A chord-separated packing on the true unit sphere with separation greater than the displayed threshold and packing radius O(√s) yields |U|=Ω_d(α^{−(d−1)/2}). For sufficiently small ε, this can also be realized by rational unit vectors via rational stereographic grid in one fixed small patch; separation is unchanged under sufficiently fine rational choices. Take K=Θ_γ(1/α). The source radial aspect is A_x=K^{h−1}; hence required degree
    Ω_{d,γ}(α^{−(d−1)/2}(1+log A_x/log(2+1/α)))
along this family. For the **global** aspect, distinct same-radius stations are separated by at least a constant times √α, and different radii differ by at least K−1>0. D≤2K^{h−1}; consequently A≤C_γ A_x/√α, while A≥A_x because all distances to 0 are in the stock. The lower equivalently supplies an explicit global-aspect family with this relation, and the same product order if log A is sufficiently larger than log(1/α). In particular it matches the upper's logarithmic aspect scale at fixed λ. The joint λ/aspect dependence still has a possible log(1/α) gap; we do **not** claim a sharp two-parameter lower without that denominator. The original aspect-free angular lower for sink graphs also applies, since this stronger progress property implies no λ-bad sink.

## 6. Independent real-query and all-query local certificates

The replay is exact JavaScript BigInt rational arithmetic, independently certifying every selected shell row against all real planar queries by Apollonius geometry (not a simulation of approximate convex optimization in T4610). For local displacements U and selected labels S, the sink polyhedron is the closed intersection C={q:2q·s≤||s||² for every s∈S}. A forbidden λ_0-bad region for displacement p is the **open** ball centered at p/α_0 with squared radius (1−α_0)||p||²/α_0². Their intersection must be empty for every original p. The exact squared distance from its center to C is found by checking the center, projections to every bounding line that satisfy all halfspaces, and all feasible pair-line intersections. That exhausts closest-point possibilities in a closed plane polyhedron, including unbounded strips/wedges. C always contains a neighborhood of 0 since all selected displacements are nonzero. Ties at distance equal to radius are permitted. Repeated pruning of full small shell rows uses this exact check, and emits independently recertified reduced physical rows.

On these shell rows we test the actual q' and true nearest label for every tested bad transition; we check strict λ_0-badness at q', existence of the shell witness, its strict progress, and the chosen restricted-row best edge. Query-local radial band intersections are checked by rational squaring; the inequality |sqrt(X/D_q)−1|≤1/λ is equivalent to (X/D_q+1−1/λ²)²≤4X/D_q, where D_q=d_x²>0 and the unsquared left quantity is positive. The appropriate one-sided in-band comparisons are automatic when the interval endpoint is below/above D_q respectively. The actual shell minimum and maximum squared radii are used. All-zero-distance queries and early band sinks are checked as well. Banks include collinear, near-collinear, two-scale angular rings, asymmetrically scattered rational points, exact sites, oblique perturbations, pair-ray queries, extreme far queries, λ²=1000001/1000000, and all starting labels.

Separately, the lower bank takes rational λ=1+1/m², λ'=1+2/m², γ=1/8, K=64m², m∈{4,8,16} and 2,3,4 layers of exact stereographic rational directions. For each actual p, every other true candidate is tested at q=t p for failure of ≥γG; p is thus actually unique nearest and mandatory. This is independent of the general sphere packing estimate. Both the construction and theorem remain valid for dimensions that contain these planar controls, but the all-d proof uses T4610 and d-dimensional spherical packing, rather than a numerical high-dimensional experiment.

Replay statistics:
{
  "banks": 7,
  "rows": 80,
  "shells": 271,
  "certificates": 1306,
  "apolloniusChecks": 4781,
  "feasibilityChecks": 34144,
  "arcsBefore": 862,
  "arcsAfter": 559,
  "queries": 454,
  "paths": 5388,
  "badSteps": 5897,
  "neighborChecks": 26132,
  "asserts": 54939,
  "lowerControls": 9,
  "lowerComparisons": 11176,
  "bandChecks": 37720,
  "bandArcs": 32029,
  "fullScanArcs": 43036,
  "bandBadSteps": 5897,
  "bandEarlySinks": 641
}
The 7 actual upper banks span 80 source rows; 862 full directed arcs reduce to 559 in these independent small exact certificates. On the 5,897 bad moves, restricted scans over 32,029 arcs replace 43,036 full-row scans (count includes the initial candidate; these are finite-control counts, **not a benchmark**). All 641 tested early restricted sinks are good. Across 9 lower controls, all 11,176 foreign-label comparisons strictly fail the required progress. The largest tested bank has 68 mandatory original labels at one source. All frozen results are in replay.js and data.json.
