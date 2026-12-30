# A4: exact equality of the Euclidean and hyperbolic three-choice LP gap constants

## 1. Result and scope

Keep the original A4 same-stock model: a finite set of distinct non-source sites, each simultaneously a candidate and target, unit price per outgoing neighbor from the distinguished source, strict decreasing-distance coverage, integer minimum K and fractional LP minimum W. Write G_3^E and G_3^H for sup 3/W over stocks with K EXACTLY 3 in Euclidean R³ and hyperbolic H³ respectively. Let δ_down be the finite weighted downward point-pair depth constant in the preceding original A4 equivalence theorem (same unrestricted weighted support and downward orientation; infimum over supports, maximum over distinct pairs).

**Theorem.**
    G_3^H = G_3^E = 3(1−δ_down).

This closes the fixed-three-choice curvature comparison at the very same still-open geometric constant. It does not assert the numerical value of δ_down, equality of general all-K Euclidean/hyperbolic LP gaps, or that every hyperbolic incidence table is exactly realizable in Euclidean 3-space.

The proof uses the earlier Euclidean equivalence and a new shifted-quadratic small-W origin-separation theorem that works in all dimensions and supplies the missing hyperbolic upper direction. Euclidean-to-hyperbolic finite strict-table transfer was already known in the monograph; this argument closes the reverse gap bound, not merely another lower construction.

## 2. Exact hyperbolic inversion

By a hyperbolic isometry take the source to the origin of the Poincaré ball. Write p,t for distinct or equal nonzero actual Poincaré coordinate sites (norm <1). Their hyperboloid coordinates are
    p0=(1+||p||²)/(1−||p||²), P=2p/(1−||p||²)
and similarly t0,T. Hyperbolic distance decreases from source through candidate p iff
    p0 t0−P·T < t0,
or P·T>(p0−1)t0. Expanding the actual coordinates gives precisely
    2 p·t > ||p||²(1+||t||²).
Invert each actual nonzero coordinate p to u=p/||p||² and t to v=t/||t||². All inverted sites lie OUTSIDE the closed unit ball, and the same strict test becomes
    2 u·v > ||v||²+1.                                (1)
Thus hyperbolic covering is the Euclidean inverted halfspace model with a positive additive shift of one in the target's squared norm. Every target is covered by itself (norm²>1). All labels remain shared.

For ordinary Euclidean sites, the same inversion gives 2u·v>||v||², i.e. shift zero.

## 3. General shifted small-W origin-separation theorem

Let V be any finite set of distinct nonzero points in R^d for d≥2, and fix c≥0. The target v cover halfspace consists of candidates p∈V satisfying
    2 p·v > φ(v):=||v||²+c.
Assume the unit-price fractional cover is feasible at total W. If W<d/(d−1), then 0 lies OUTSIDE conv(V).

To prove this, normalize the feasible fractional weights by W. Each target halfspace then has probability mass≥1/W>1−1/d. The union bound on at most d complement halfspaces shows their at most d targets have a common actual covering candidate (in fact among positive weight labels). Hence the convex hull of ANY at most d target sites excludes 0: their candidate has strictly positive dot product with every such target because φ(v)>0.

Suppose 0∈conv(V). Over all probability distributions λ on V with zero barycenter, maximize the quadratic moment
    R=Σ λ_i φ(u_i)=Σ λ_i ||u_i||²+c.
It is a finite-dimensional compact linear program and has an optimal distribution supported on at most d+1 sites. For example, pick an optimal distribution with the smallest support; any affine dependence of its support allows varying the weights in either direction while preserving mass and barycenter, and either improves R or removes one site without decreasing it. By the just-proved exclusion for at most d sites, this support consists of exactly d+1 affinely independent u_i, with λ_i>0 and Σλ_i u_i=0. They span R^d.

For each i choose y_i∈V covering all u_j, j≠i, by the common-candidate property for d targets. All these strict comparisons are finite and φ>0, so choose a common ρ>1 with
    2 y_i·u_j > ρ φ(u_j) when j≠i.
Define an affine coordinate map b:R^d→R^{d+1} by
    b_j(z)=λ_j(ρ φ(u_j)−2 u_j·z).
The sum of its coordinates is ρR, and b_j(y_i)<0 for j≠i. The convex hull of the b(y_i) contains every simplex vertex ρR e_i: for any linear functional with coefficients a_j, choose k attaining the largest a_k. Then
    Σ_j a_j b_j(y_k)
      =ρR a_k+Σ_{j≠k}(a_j−a_k)b_j(y_k)
      ≥ρR max a_j,
which is at least the maximum over the simplex. Finite-dimensional separation gives the containment. Since the u_j span R^d, b is injective. Hence choose z_i∈conv{y_j} with b(z_i)=ρR e_i.

Put β_i=λ_i φ(u_i)/R, positive and summing to one. The weighted b(z_i) sum is b(0), so by injectivity and affinity Σβ_i z_i=0. Now apply the scalar Cauchy inequality in a form retaining the shifted quadratic:
    2||u_i||||z_i||
       ≤ [φ(u_i)/R]||z_i||² + R ||u_i||²/φ(u_i).
Therefore
    β_i ||z_i||²
       ≥ −2 λ_i u_i·z_i − λ_i R ||u_i||²/φ(u_i)
        = ρR − ρ λ_i φ(u_i) − λ_i R ||u_i||²/φ(u_i).
Since c≥0 implies ||u_i||²/φ(u_i)≤1, summing the d+1 inequalities gives
    Σ β_i ||z_i||² ≥ (dρ−1)R > R,
where d≥2 and ρ>1. This is already greater than the maximal achievable zero-barycenter squared moment R−c. Replacing each z_i by its convex combination of the actual y_j preserves the barycenter and cannot decrease the squared moment by convexity. It yields an actual probability distribution on V of zero barycenter with larger moment than the chosen maximum. Contradiction.

This proves the shifted theorem. Nonnegative c, strict cover tests, and the strict W<d/(d−1) are used explicitly. We do not infer origin separation at equality W=d/(d−1). For Euclidean c=0,d=3 this recovers the monograph's small-value theorem; for hyperbolic c=1,d=3 it supplies the needed additional upper step.

## 4. The hyperbolic upper bound at K=3

Consider any actual H³ stock with K=3 and W<3/2. Invert as in (1), and use the shifted theorem c=1,d=3. Strictly separate 0 from conv(V); choose the vertical direction so all actual inverted target vectors have positive vertical component. Rotate into this frame.

Normalize the optimal fractional weights to a probability measure μ on their positive-weight support. Its support has at least two distinct labels, since a single positive-weight candidate would cover all targets (K=1). For every distinct pair of positive-weight candidates, K=3 implies some actual target v is NOT covered by either. Its miss halfspace
    {p:2p·v≤||v||²+1}
is CLOSED and downward in the chosen vertical direction, since v has positive vertical component. The μ mass of this cap is≤1−1/W, by fractional feasibility of the corresponding strict cover target. Therefore for this actual weighted support
    δ_down ≤ D_down(μ) ≤ 1−1/W,
giving 3/W≤3(1−δ_down).

If W≥3/2 (including the equality case), directly 3/W≤2. The earlier Euclidean depth-equivalence argument already proved δ_down≤3/14 from the existing genuine K=3 family W_m=28m/(22m−1); in particular 3(1−δ_down)>2. This handles the other W regime without an origin-separation assertion at the endpoint. Consequently
    G_3^H ≤ 3(1−δ_down).

No property of general K>3 stocks is needed. Inward radial shifts of the inverted target halfspaces are not treated as retaining Euclidean same-stock labels; this proof uses their direct compatible downward cap masses instead.

## 5. Exact Euclidean-to-hyperbolic lower transfer, including ties

For any finite genuine Euclidean source-zero stock with sites u_i, put the hyperbolic Poincaré coordinates p_i=εu_i with a common sufficiently small positive ε. They remain distinct and nonzero and lie in the open ball. The hyperbolic comparison becomes, after cancellation of ε²,
    2u_i·u_j > ||u_i||²(1+ε²||u_j||²).
Every Euclidean strict cover has a positive margin; because there are finitely many comparisons, choose ε small enough to preserve all of them. Every Euclidean miss, INCLUDING an equality comparison, remains a miss because the new right-hand side is strictly greater. Thus the ENTIRE original directed cover table is identical. In particular K and W are exactly preserved, not only bounded.

For rational actual sites one can make this quantitative. Write each coordinate vector u_i=a_i/d_i with common positive integer denominator per point, N_i=||a_i||². Its Euclidean integer margin against u_j is M_ij=2d_i a_i·a_j−N_i d_j. Set Q=2 max{1,max_i N_i} and ε=1/Q. These Poincaré points are inside the open unit ball because Q²d_i²>N_i. The hyperbolic margin sign is the sign of Q² d_j M_ij−N_i N_j. For each M_ij>0, it is positive since M_ij,d_j are positive integers and Q²> N_i N_j. If M_ij≤0 it is negative. This gives an exact finite rational transfer, with strict misses even for previously tied noncover comparisons. It is valid at all K, but we only need K=3 here.

As the earlier original theorem proved G_3^E=3(1−δ_down), this transfer establishes G_3^H≥G_3^E. Combined with §4, the desired exact equality follows.

## 6. Independent concrete controls

Two native replay programs are included.

**Physical low-W same-stock bank.** The first reconstructs the established 56-support weighted shallow-cap stock with 698 actual probe targets (the input reconstruction is the earlier Euclidean equivalence bank, itself based on the repository's EGSW28 rational disk witnesses and not a newly claimed planar stock). Its Euclidean shared stock has 754 actual sites, K exactly 3, and explicit W≤56/43, so gap≥129/56>2. The new checker applies a single positive rational scaling to all of these actual Euclidean sites, creates their exact homogeneous integer hyperboloid coordinates, verifies their Lorentz unit identity and open hemisphere, and compares ALL 568,516 ordered hyperbolic distance tests directly with the previous Euclidean strict tests. Every comparison agrees. It independently rejects all 283,881 actual two-candidate choices and checks the explicit three-candidate union, retaining the same fractional weights. The prior Euclidean site digest and new hyperboloid digest are included to permit exact regeneration. This is an actual hyperbolic 3-space K=3 configuration, not just an abstract shifted row table. The proof of the equality is not inferred from this one bank.

**Shifted moment and independent small LP banks.** The second replay constructs, in dimensions 2 through 6 and shifts c=0,1,4,11, concrete centered rational simplices and actual y_i that cover the other d sites with strict excess. It explicitly solves the affine-simplex convex-combination equations for z_i, computes the actual zero barycenter, and verifies the strict moment increase when replacing z_i with true y_i mixtures. This exercises the shifted moment proof rather than assuming its inequalities. Eighteen independent small actual shifted stocks have their fractional LP value solved twice, by exact primal and dual support/active-row enumeration; nine centered stocks satisfy W≥d/(d−1) and nine low-W stocks have an exact strict open-halfspace separator. Lastly, four separate true Poincaré/hyperboloid controls in dimensions 2–5 include real Euclidean tied noncover comparisons, all of which become actual strict hyperbolic misses without changing any cover label. The shifted inverted halfspace equation is independently checked against the actual hyperboloid equation in those controls.

These exact controls are not a claim of sharpness of the W origin-separation threshold at equality or any numerical value of δ_down. The analytic theorem resolves the Euclidean-versus-hyperbolic fixed-K=3 extremal comparison.


Exact physical replay stats: {"asserts":2549937,"hyperbolicStocks":1,"hyperboloidRows":754,"hyperbolicComparisons":568516,"hyperbolicStrictCover":178574,"hyperbolicMiss":389942,"euclideanTies":0,"hyperbolicPairRejects":283881}. Exact moment/LP/scale replay stats: {"asserts":657164,"centeredMomentBanks":20,"centeredWitnesses":440,"centeredCombinationChecks":100,"exactLPBanks":18,"lpPrimalSystems":14436,"lpDualSystems":14436,"originContained":9,"openHalfspace":9,"scaleBanks":4,"scaleComparisons":126,"trueTies":4}. Both native programs are independently executable with the accompanying exact data. Prior Euclidean equivalence dependency: same evidence archive `A4-downward-depth-exact-K3-equivalence.md` / main docs/advances/navigation.md A4/A0910; original small-value Euclidean proof in main paper/geometric-transversals/chapters/17-depth.tex.
