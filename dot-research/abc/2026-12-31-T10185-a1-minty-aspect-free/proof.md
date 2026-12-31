# Intrinsic nonlinear query-chart ANN degree via a Minty monotone rotation

At a source translated to 0 in Euclidean R^d, let an arbitrary set of allowed unit query directions be contained in the image of a provided C² map u:D→S^{d−1}, where D is a nonempty bounded convex parameter domain in R^k and u is C² on a neighborhood of D (bounds may instead be understood along its convex segments). Let L=diam(D), and assume

    ||Du(x)||_op ≤ M,
    ||D²u(x)[h,h]|| ≤ K ||h||²

throughout D. The allowed parameter subset A⊂D need not be convex, closed, full-dimensional or finite; queries can use all nonnegative radii on its directions, or any subfamily. Repeated parameter representations cause no issue. Set κ=λ⁻¹∈(0,1), δ=1−κ². Nonzero original sites p are inverted to w=p/||p||². Let B be the number of occupied dyadic inverse-radius shells R≤||w||<2R, at most 1+floor(log₂(aspect)) when the stock is nonempty. An empty stock of available outgoing neighbors requires zero degree.

## Theorem 1. Bounded-radius chart law, including arbitrary allowed parameter subset

There exists a subset of actual original outgoing sites whose external λ-sink property is valid for every allowed query, with

    degree ≤ B (1+8 sqrt[L(M+KL)/δ])^k.

In particular for a fixed k-dimensional nonlinear chart and bounded source-local radius aspect, the dependence on accuracy is O(δ^(−k/2)), independent of the ambient dimension d or linear span of the chart. A constant chart or L=0 admits one actual maximal-support site on its single direction when there are sites; no-site case is zero.

### 1. Exact geometric slack, not approximate distance ranking

For an actual query q=ℓ u(x), ℓ>0, define h=1/(2ℓ). An inverted target w of norm r, score s=u(x)·w, makes the source truly bad iff δr²−4hs+4h²<0. It implies c=s/r>sqrtδ and

    h<g_w(x)=(s+sqrt(s²−δr²))/2
       = s − δr/[2(c+sqrt(c²−δ))]
       ≤ s−δr/(4c) ≤ s−δr/4.

Thus on a ring R≤r<2R it suffices to preserve its score maximum to additive error η=δR/4. Any such actual selected support has score at least s−η≥g_w>h at this query, so it strictly improves actual Euclidean distance (by the inversion identity 2q·w>1). The strictness holds at equality of the additive approximation error because badness is itself open. Query radius zero is never bad.

### 2. Convexification and bounded gradients

Fix a nonempty ring and choose x₀∈D. Add a common quadratic to its supports:

    F_w(x)=u(x)·w + RK ||x−x₀||²,
    H(x)=max_{w in ring} F_w(x).

Each F_w is convex on the convex D, since its second directional derivative is bounded below by −2RK||h||²+2RK||h||²=0. The convex tangent inequality holds on every segment in D, including boundary points. The same chart derivative bound gives

    ||∇F_w(x)|| ≤ 2R(M+K L) = G.

A gradient of any F_w active at x is a subgradient of H on D: for y∈D, H(y)≥F_w(y)≥F_w(x)+∇F_w(x)·(y−x)=H(x)+∇F_w(x)·(y−x).

If L=0 or M=0 then u is constant on D (for M=0 integrate along each parameter chord). Use the single-ray construction. If G=0, this is also a constant-support case. Otherwise G,L>0.

### 3. Greedy actual active supports and a quantitative Minty transform

If A is empty the query problem is empty. Otherwise start at any x₁∈A and choose an original w₁ attaining H(x₁). At every later step, if some allowed parameter x_i has

    H(x_i)−max_{previous selected w}F_w(x_i)>η,

choose such a point, a stock w_i attaining H(x_i), and record g_i=∇F_{w_i}(x_i). Otherwise stop. The new chosen site cannot already have been selected. There is no need to select a gradient off the true active support or introduce a new physical site. Even when A is noncompact there is a point to choose whenever the strict violation exists.

For each i>j, the tangent inequality of F_{w_j} and actual strict gap give

    H(x_i)−H(x_j)−g_j·(x_i−x_j)>η.

The reverse expression H(x_j)−H(x_i)−g_i·(x_j−x_i) is nonnegative by the subgradient property. Adding these two Bregman-type inequalities yields the strong pairwise monotonicity

    (g_i−g_j)·(x_i−x_j)>η.

Let a=L/G and perform the Minty monotone rotation (up to scaling) in parameter gradient space:

    z_i = (x_i−x₀)+a g_i ∈ R^k.

All z_i have norm at most 2L. Their squared pairwise distances satisfy

    ||z_i−z_j||²
      = ||x_i−x_j||² + a²||g_i−g_j||²
        +2a(g_i−g_j)·(x_i−x_j)
      >2aη.

Place open k-balls of radius r=sqrt(aη/2) around these z_i. They are disjoint and contained in the concentric ball of radius 2L+r. Ordinary volume comparison in parameter dimension k gives

    number chosen ≤ (1+2L/r)^k
                  = [1+2 sqrt(2 L G/η)]^k.

This is a finite bound for EVERY intermediate greedy sequence; therefore the process must stop after at most its integer floor (or earlier when all stock sites have been chosen). At termination it approximates H to additive error η everywhere on A. The common quadratic cancels, giving the same error for the original score envelope. Substituting η=δR/4 and G gives [1+8 sqrt(L(M+KL)/δ)]^k per ring. The union over rings preserves strict physical query coverage by Section 1. The proof also permits an arbitrary positive ring-specific η, a useful form retained for subsequent grazing-band analysis.

If the allowed parameters are a given finite workload, the greedy violation search is a direct finite scan of the precomputed support scores, with exact operations; computing a continuous violation oracle for a general black-box chart is not asserted. This is an existential constructive scheme in the latter case, not a claimed polynomial analytic global maximization algorithm. Ordinary vector arithmetic still depends on ambient d; the bound on chosen sites and the packing dimension do not.

### 4. Matching accuracy exponent on a full-rank regular patch

Suppose A contains a small parameter ball around x*∈D on which the map is C¹ and Du(x*) has rank k. Choose a linear left inverse T of Du(x*), so T Du(x*)=I in R^k. By continuity shrink the ball such that ||T Du(x)−I||≤1/2 throughout. For x,y in the ball, integrate the derivative of T(u(x)−u(y)) along its parameter segment: its difference from x−y has norm at most ||x−y||/2. Hence

    ||u(x)−u(y)|| ≥ ||x−y||/(2||T||).

Angular separation is at least chord separation. A small k-dimensional parameter grid with parameter spacing a suitable constant times α, where α=acos[(1+κ)/2], gives Ω(α^(−k)) strictly angularly >α-separated chart directions as δ↓0. Make the UNIT directions themselves actual original physical outgoing sites. They occupy one radius ring. Their private radial queries, near the exact own upper bad threshold, make every site individually mandatory because every other unit score is strictly below (1+κ)/2. (All radii on these directions must be allowed for this lower.) Thus worst degree on a fixed full-rank chart with bounded B is Ω(δ^(−k/2)), since α=Θ(sqrtδ). The upper has the matching exponent. This does not claim a sharp leading constant, behavior for singular lower-dimensional A, or any asymptotic lower for a finite empirical sample held fixed.

The key structural transfer is convex support approximation through a monotone-map rotation into intrinsic parameter dimension k. Its pairwise inequalities are actual stock supports; it does not substitute arbitrary tangent lines for selectable physical neighbors. The theorem does not imply exact greedy/beam transcript preservation or unrestricted ANN graph guarantees.