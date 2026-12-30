# Two-term sharp VC dimension for fixed-center rotations with at most m radial components

Let D(m) be the largest achievable primal VC dimension, among strictly convex planar real-analytic bodies whose circular weak radial superlevels each have at most m connected components (full/empty counted as 1/0), using only rotations about the fixed center. Then as m→∞,

    D(m) = log₂ m + log₂ log₂ m + O(1).

The upper holds already for arbitrary continuous radial profiles with this component condition. The lower uses genuine convex real-analytic bodies arbitrarily C²-close to a circle and all shattering rotations in any prescribed angular interval of positive length. It is not an assertion that every body or every m attains these exact rounded terms. The earlier Θ(log(m+1)/ε) primal strong-net law remains unchanged; this refines its distinct VC-parameter interpretation and exhibits a constructive Gray-code mechanism. Open or closed body conventions give the same asymptotic VC law.

## 1. Upper: one label has at most 2m membership changes

The verified angle-sweep proof applies directly to any d labels. Each parametric membership set is a union of at most m circular arcs/singletons. Count both open angle cells and endpoint singleton states, and start a linear sweep away from endpoints. Each label changes membership at most 2m times. The total symmetric-difference cost is ≤2md, so there are at most 1+2md distinct trace states (even if changes are simultaneous, repeated states only decrease this upper count). If the d labels are shattered then

    2^d ≤ 1+2md.

For d≥4, using log₂ d≤d/2 gives d≤log₂ m+log₂ d+2≤2log₂ m+4. Substitute this upper bound on d into the first inequality to obtain d≤log₂ m+log₂log₂ m+O(1). The strict-open component bound follows from the earlier increasing-union argument.

## 2. Explicit balanced noncyclic Gray path with O(2^d/d) per-bit transitions

For d≥8 put ℓ=ceil(log₂ d) and k=d−ℓ. Then k≥d/2 and B=2^ℓ≥d≥k. The usual reflected Gray path on k bits, G_t=t xor floor(t/2) for 0≤t<2^k, visits all main bit words exactly once, changing one bit per step. Its per-coordinate flip counts are 2^(k−1),2^(k−2),…,1, and its weights sum to 2^k−1. Traverse the B control-bit words of an ℓ-bit reflected Gray path. In each control block b, list a complete k-bit reflected Gray path, first permuting its k coordinate positions by a cyclic shift of b modulo k, and then XOR-translating the whole main word path so its first main word equals the previous block's last main word. (Start first block with main word zero.) Concatenate the control word and current main word. Between blocks only a control bit changes, within blocks only a main bit changes. Every d-bit word occurs exactly once.

Over the B blocks each main coordinate sees each of the k flip counts at most ceil(B/k) times. Therefore its total flips are at most

    ceil(B/k)(2^k−1) ≤ (B/k+1)2^k ≤ 2B·2^k/k ≤ 4·2^d/d.

A control coordinate flips fewer than B<2d times, no more than 2^d/d for d≥8 (2d²≤2^d). A bit's ordinary linear sequence of ones has at most half its flip count plus one maximal one-runs. Hence every bit has at most 2·2^d/d+1 one-runs. Small d are harmless and can simply use any complete Gray path; the asymptotic construction and estimate above only use d≥8.

## 3. Encode each bit in its own angular patch and height window

Let the full path have T=2^d words w_t, t=0,…,T−1. Choose a tiny angular grid Δ, a projective interval center θ0, and actual query rotations θ_t=θ0+tΔ all inside the given interval. For label j=0,…,d−1 take its eventual data point direction φ_j=θ0+π/2−jDΔ for integer D≥T+3, so the relative arguments tile disjoint code patches in a small nonwrapping arc. As in the dual Bernstein construction put

    x_{j,t}=(1+cos(φ_j−θ_t))/2=(1+sin((jD+t)Δ))/2.

Choose Δ small enough that the sample blocks and entry/exit positions all lie strictly in increasing order in (0,1), with no aliases. Rational unit-grid angles give rational x. Equivalently any sufficiently small actual rational stereographic grid of query angles with the patch offsets chosen more widely works; uniform spacing is not required.

Now construct a rational PL profile f on [0,1] increasing from endpoint minimum to endpoint maximum except for finitely many coding excursions. Patch j is between rational entry and exit coordinates around its data x-block, with entry height H_j=1+5j and exit height H_j+4. At coding sample t give a low height H_j+1+t/(8T) when bit j of word w_t is zero, or a high height H_j+3+t/(8T) when it is one. Give an additional low node before the first sample and after the last sample inside the patch, of heights H_j+3/4 and H_j+3/2 respectively. The low heights are strictly increasing in angular order; the high heights are strictly increasing along each one-run. Thus every run of ones produces exactly one local maximum (at its last sample) followed by one local minimum at the subsequent low node, and no other slope sign changes. There is exactly twice the run count of bit j in this patch. Join patches monotonically with their disjoint height windows, and start at x=0 height zero, finish at x=1 height H_(d−1)+5. All sample signs about the threshold H_j+2 are strict with margin at least 1/2.

Use the already verified explicit Bernstein construction: if M bounds f, L_f is its rational Lipschitz bound, and g_min its minimum adjacent PL node separation, choose integer n>16 L_f² with 1/n<g_min/2. Define

    P(x)=sum_t f(t/n) binom(n,t) x^t (1−x)^(n−t).

Its uniform distance from f is <1/8 by the binomial variance bound. Its derivative Bernstein coefficients have sign variations at most the PL slope variations (each mesh interval crosses at most one PL corner), so Descartes' rule after x=t/(1+t) bounds the number of derivative zeros in (0,1), counting multiplicities, by twice the total bits' one-run count. Alternating high/low sample comparisons at each run (and increasing exit) force at least that many distinct derivative zeros in the respective patches by the mean value theorem. Therefore all zeros are simple, precisely one maximum and ensuing minimum per one-run, within the corresponding patch, with no others. Their critical heights lie in the disjoint expanded windows [H_j−1/8,H_j+4+1/8], and the global min/max are still endpoints.

Let b_j be the one-run count of bit j and b=max b_j. Each intermediate superlevel on [0,1] has one component containing endpoint 1 and at most b other components, because any other component is separated by a subsequent local minimum in the same patch as its local maximum and the level can intersect at most one height window. This remains true of equality singleton components. Mapping x back to the circle by (1+cos φ)/2 lifts any extra component to at most two and the end-tail component to one, so the total circular superlevel component bound is 2b+1. Define the actual analytic positive radial profile ρ(φ)=1+λP((1+cosφ)/2); rational λ≤1/(100 M n²) suffices for positive polar curvature by the explicit bound |(P((1+cosφ)/2))''|≤2Mn², and one can choose λ still smaller for any desired C² closeness to the circle. Thus the body is strictly convex by the polar tangent-turn argument.

Give data label j the radius r_j=1+λ(H_j+2) and direction φ_j. All labels are distinct because their radii differ. In rotation θ_t, actual membership is exactly the sign comparison P(x_{j,t})≥H_j+2; these signs were preserved strictly. Consequently the T actual rotations realize precisely all binary words w_t and shatter the d planar labels (with open or closed body conventions). This is a physical analytic body, not just an abstract codebook.

For the balanced path of §2 its component budget satisfies

    2b+1 ≤ 4·2^d/d+3 ≤ 5·2^d/d,   d≥8.

Given large m, choose d=floor(log₂ m+log₂log₂ m−4), which eventually is ≥8 and ≥(log₂ m)/2. Then 5·2^d/d≤(10/16)m<m. This yields the required lower d≥log₂m+log₂log₂m−5, closing the asymptotic formula.

## 4. Actual exact controls

The independent replay constructs the Gray paths by explicit control/main permutations and XOR continuity, checks every word, adjacent single-bit change, per-bit transition/run counts and the bound for a range of d including the small controls. For selected d it computes actual rational unit query rotations and actual rational directions of the data points, verifies every physical x_{j,t} by dot product, builds the finite PL profile and integer Bernstein degree n, certifies all actual radial sample comparisons via the rational uniform error bound, and independently tests the derivative coefficient sign pattern from actual PL slopes and mesh corner positions. Every actual trace is one of the 2^d intended masks. The large rational Bernstein polynomials are specified analytically with finite reproducible degree/coefficients; their entire huge coefficient lists need not be expanded. The separate preceding dual replay directly expanded a small analogue as well.
