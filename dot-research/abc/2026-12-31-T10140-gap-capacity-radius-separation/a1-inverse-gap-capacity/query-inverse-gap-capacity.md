# Exact order law for arbitrary planar directional support, including noninteger-dimensional support

Let Ω be an arbitrary subset of S¹. All nonnegative query radii in each supplied direction are allowed. At a source translated to 0, let D_Ω(λ) be the supremum over all finite distinct physical stocks of the smallest number of actual outgoing neighbors with the external λ-sink property on these rays (strict improvement required whenever the query distance to source exceeds λ times its true nearest-site distance). The upper bound below also holds if only a subfamily of radii is allowed; the lower need not.

Put κ=1/λ∈(0,1) and δ=1−κ². Define the inverse-gap capacity H_δ(Ω) as follows. Consider any finite ordered subset of distinct directions that lies inside one circular arc of length ≤π/4, lift its angles in that arc to φ₁<⋯<φ_m, and require

    Σ_{i=1}^{m−1} 1/(φ_{i+1}−φ_i) ≤ 1/δ.             (C)

The capacity is the maximum possible m. Empty Ω has capacity 0, and a single direction always has capacity ≥1. This maximum exists as a finite integer because Cauchy gives (m−1)²≤(π/4)/δ. No packing regularity, closedness, finite cardinality, or uniform distribution of Ω is assumed.

## Theorem

For absolute positive constants, uniformly in Ω and λ,

    (1/8) H_δ(Ω) ≤ D_Ω(λ) ≤ 1536 H_δ(Ω).

For empty Ω the exact value is 0. This is an order characterization of the collective minimum actual degree, not merely individually mandatory targets or a cover of the direction set at a prescribed angular scale. It sharpens the interval law Θ(1+sqrt(L/δ)) from query-direction-arc-law.md; the constants are deliberately loose. 

### A. Reciprocal-gap cost of an arbitrary mutual-failure clique

Use the notation and actual bad-query threshold algebra in query-direction-arc-law.md: invert original sites p to w=p/||p||², labels carry actual bad queries q_i and own bad targets w_i, and join distinct labels if neither accepts the other's target. The planar proof gives, for any clique whose distinct normal directions lie in an arc of length L≤π/4, one ordering by lifted angles, with at most one skipped adjacent pair (origin vertex interrupts, or a supporting edge has height 0). All retained pairs have angular gaps θ_i>0 and normalized edge lengths e_i satisfying

    θ_i e_i > δ/4,      Σ e_i ≤ 4π+2L.

These statements apply to the subpolygon of that clique and the origin, regardless of other physical sites in the stock. If the polygon is collinear it has at most two distinct strict nonzero exposed vertices, which can be treated as two singleton chains. In the ordinary case split the ordered clique at the one skipped gap if present. Within the resulting at most two contiguous chains,

    Σ 1/θ_i < (4/δ) Σ e_i ≤ (16π+8L)/δ ≤ 18π/δ.

An input chain with m labels can be thinned by retaining its first label and then every eighth label, with ceil(m/8) survivors. For each new gap the old contributing eight gaps are disjoint from the blocks of other new gaps; Cauchy gives

    1/(θ_1+⋯+θ_8) ≤ (1/64)Σ_{j=1}^8 1/θ_j.

Consequently each thinned chain lies in the same short arc and has total reciprocal-gap cost ≤18π/(64δ)<1/δ. Thus each original chain has at most 8H_δ(Ω) labels and each short-arc clique at most 16H_δ(Ω). This explicitly preserves the endpoints of all gaps that are used; no claim about a deleted origin gap is made.

Now partition the full circle into eight angular cells of width π/4 (assign each boundary direction to one cell only). Divide the labels of any complete mutual-failure clique among these cells. Each cell is still a complete clique on its labels, with the same actual original queries and targets. It follows that every mutual-failure clique has size ≤128H_δ(Ω). 

For an arbitrary finite stock and its finite set of distinct actual bad traces, the weighted graph-dual argument in query-direction-arc-law.md gives fractional hit cost ≤2 times the clique bound. Exact Carathéodory copying of weights to actual inverted hull vertices followed by the cyclic scan gives integer hit cost at most six times fractional cost, with the same physical site identities and strict trace semantics. Hence the desired upper bound ≤1536H_δ(Ω). It is not necessary to enumerate the finite trace family or solve the LP efficiently to obtain this existential bound.

### B. Explicit inverse-gap chain construction for the lower

Suppose δ≤1/4. Take a capacity-attaining finite subset and thin every eighth label as above. This yields at least H_δ/8 surviving directions, in one short arc, satisfying Σ 1/θ_i≤1/(64δ). Rotate the arc around the origin so that its lifted angles lie in [−π/8,π/8]. Let u_i denote the resulting actual unit directions, increasing counterclockwise. Write J(x,y)=(−y,x). Let U=(1,0), set inverted w₁=U, and construct each edge exactly by

    w_{i+1}−w_i = [2δ/cross(u_i,u_{i+1})] J(u_i+u_{i+1}).             (E)

All denominators are strictly positive: gaps are positive and ≤π/4. Edge length is 2δ/sin(θ_i/2)≤2πδ/θ_i. Thus total edge length is ≤π/32<1/8, so all w_i lie within 1/8 of U and are nonzero. Their consecutive u_i-tangent projections have strictly increasing coordinates perpendicular to U, so they are distinct. Concretely J(u_i+u_{i+1}) has positive y coordinate because both u_i have positive x coordinate.

For every edge, exact endpoint support differences are

    u_i·(w_{i+1}−w_i)=−2δ,
    u_{i+1}·(w_{i+1}−w_i)=+2δ,

using u·Jv=−cross(u,v). More generally for any label j earlier than the midpoint of an edge, its dot product with that edge is negative, and any label later has positive dot product: all relevant angle differences are less than π/4 and sign comes from the sine of the difference with the mid-angle. Therefore, summing along the consecutive chain, every own w_i strictly exposes itself at u_i with a support gap at least 2δ to every other w_j. The nearest adjacent edge contributes exactly 2δ and all further edges contribute strictly in the same direction.

Let R_i=||w_i||≤9/8 and s_i=u_i·w_i≥cos(π/8)−1/8≥3/4. (The loose cosine bound cos(π/8)≥7/8 follows directly from cos x≥1−x²/2.) Define the actual original sites p_i=w_i/R_i² and the actual query q_i=u_i/[2h_i], with h_i=s_i−δ≥1/2. Then squared distances give the exact equivalence

    ||q_i−p_i||² < κ² ||q_i||²
    iff δ R_i² −4 h_i s_i +4 h_i² < 0
    iff δ (R_i²−4h_i) < 0.

Here R_i²≤81/64<2≤4h_i, so the site p_i makes q_i truly bad at the source. Conversely for any j≠i, the exact support gap ≥2δ gives u_i·w_j≤s_i−2δ<h_i; hence p_j is strictly farther from q_i than the source. Every site is therefore individually mandatory at its own real query, and all the queries use precisely the chosen directions in Ω (rotate both sites and queries back). No artificial non-stock representative or approximate badness is used. Formula (E) is rational whenever the chosen unit directions and δ are rational, which makes exact reproducible controls possible.

If δ>1/4, the capacity bound (m−1)²≤(π/4)/δ<π gives H_δ≤2; a single actual site on any supplied ray with query at that site proves degree≥1. This completes the uniform lower.

### C. Fractal-dimension interpolation

Suppose Ω is nonempty and its angular packing profile satisfies, for some fixed 0<s≤1 and positive constants c₀,C₀,t₀, 

    c₀ t^(−s) ≤ Pack_Ω(t) ≤ C₀ t^(−s),       0<t<t₀,

where packs have pairwise circular angular distance strictly greater than t (decreasing lower separation constants is harmless). This assumption, for example, follows from Ahlfors s-regularity of a compact angular support, by the disjoint-small-ball and maximal-packing-cover arguments in its defining measure. It is stronger than merely naming a Hausdorff dimension.

Then, as δ↓0,

    D_Ω(λ) = Θ_{Ω,s}(δ^(−s/(1+s))).

Upper: any capacity-feasible set of m≥4 labels has at most m/4 of its gaps strictly below t=mδ/4 (each such gap costs >1/t and total cost≤1/δ). Thus at least m/2 of its gaps are at least t. Take the left endpoints of these large gaps: successive chosen endpoints in the given short arc have angular gap at least t, hence they are a strict (t/2)-packing. The small-scale condition applies as δ↓0 uniformly in all feasible m, since m≤1+sqrt(π/(4δ)). It follows that m/2 ≤ C₀(t/2)^(−s) and hence m^(1+s)≤2C₀ 8^s δ^(−s). Bounded m causes no issue.

Lower: choose t=(C₀ δ)^(1/(s+1)) for δ sufficiently small. A maximum strict t-packing of Ω has m between c₀ t^(−s) and C₀ t^(−s). Such finite maximal cardinality is attained whenever the packing number is finite, even if Ω is not compact, because the feasible cardinalities are integers. On partitioning into eight short arcs, at least m/8 points lie inside one arc still with all adjacent gaps >t. Their reciprocal-gap sum is bounded above by m/t≤ C₀ t^(−s−1)=1/δ. Thus H_δ≥(c₀/8)t^(−s) and the degree lower follows from the actual physical chain construction.

For s=1 this recovers the δ^(−1/2) planar full-direction order. For a finite nonempty support the capacity eventually equals the maximum count lying in a short arc. More sharply, D_Ω(λ) eventually equals the entire finite cardinality of Ω as λ↓1: one actual site per supplied ray suffices by the directional cover, while taking the unit directions themselves as physical sites gives individually mandatory targets whenever α=acos((1+κ)/2) is smaller than the minimum positive angular separation. This also handles isolated angular directions; no regularity is needed for the capacity theorem. For a regular fractal with s strictly between 0 and 1, the exponent s/(s+1) is genuinely intermediate. It is not an empirical scaling estimate, a latency/recall statement, or a proof about a finite sample of unknown population support. 
