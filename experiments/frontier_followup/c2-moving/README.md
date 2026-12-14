# C2: the inversion pole may change at every vertical address

For the original depth-d even-block table on three-dimensional open balls, suppose that for **each** t there is a real pole p_t off the sample such that

    rank { (c_{s,t}−p_t, |c_{s,t}−p_t|²−R_{s,t}²) : all s } ≤ 2,
    max_x |x−p_t| / min_x |x−p_t| ≤ exp(K√d),

where x runs over the data and K is any fixed constant. Then the **data alone** require Ω_K(d^{3/2}) rational bits. Neither query parameters nor poles are charged; no shared pole, smooth variation, or finite list of poles is assumed. The first condition includes independent parabolas or other planar centre curves in planes through p_t with squared radius |c−p_t|²+L_t·(c−p_t) for any L_t, including zero. In particular the planes can be unrelated and the circles example of [the common-pole theorem](../c2-signed/README.md) can use different poles per circle. This does **not** cover arbitrary radii on parabolas or arbitrarily ill-conditioned poles. For a common pole the earlier theorem needs no distance condition and gives the stronger [logarithmic-window bound](../c2-signed/LOG.md).

A new step is needed even if all the poles are far away. A quotient through two data anchors still has dimension three in homogeneous coordinates, but its quadratic coefficient depends on t. And the horizontal coordinate is no longer a common linear projection. We freeze a chart at a vertical prefix **before** seeing two later levels. An online determinant argument transports bracketing into that chart.

## Individual charts and finite precision

Take the q-ary subtable of depth m=Θ(d) as in [the rotating-line proof](../c2-rotating/README.md). Set b=o(m^{3/2}) for a contradiction; b=Ω(m) by the distinct anchors. Use lifted feature X(x)=(1,x,|x|²). Translating and inverting about p_t gives y=(x−p_t)/|x−p_t|². Membership is

    (|c−p_t|²−R²)|y|² − 2(c−p_t)·y + 1 < 0.

At each t the nonconstant coefficients lie in a space of dimension ≤2. Choose a nonzero purely linear form a=u·y in a containing two-space and an independent form F of the type μ|y|²+v·y. Purely linear tests through the inversion chart cause no problem. Retain at least half the horizontal addresses on which the F coefficient has one weak sign; choose its orientation accordingly. Zero coefficients can be handled by first increasing the constant terms infinitesimally so all decisions are strict, then adding a sufficiently small positive multiple of F. Divide by the positive coefficient. Thus on the remaining cells

    F(y) < L_s(a),           L_s affine.

Only this signed comparison is needed; there is no replacement of actual incidences by approximate tangent lines.

All these parameters can be taken short. For a fixed t, retain the chosen subset and strict signs. Impose a strict distance ratio bound with twice the allowed factor rounded up to an integer, which costs O(b) bits; require every sample denominator positive. Vary the pole and the two forms freely, with u nonzero. Eliminate the two coefficients of each L_s by strict linear comparisons separately for each s. The remaining fixed-dimensional open feasible set has bounded-degree polynomial sign tests of O(b) coefficient bits after clearing denominators; openness follows directly from strict feasibility before projection. The open-sector selection argument at the end of [the dense proof](../c2-signed/README.md) applies without any common variables across t. In particular no original query bit bound is needed. Normalize u to unit length and rescale the inversion to

    y_t(x) = D_t (x−p_t)/|x−p_t|²,   w_t(x)=|x−p_t|² / D_t,

where D_t is the squared distance from p_t to one fixed sample point; absorb this scale into F,L_s. For convenience put h=⌈C√m⌉ where C is sufficiently large depending on K and all fixed constants below. With E=exp(h/1000),

    1/E ≤ w_t(x) ≤ E,
    |y_t(x)−y_t(x')|=|x−x'| / √(w_t(x) w_t(x')).

Both statements hold on the whole sample. Affine forms and squared norms in y_t, multiplied by w_t, are linear in X. All constant-size algebraic expressions below have O(b) log range when nonzero.

## The scales inherited from the dense argument

Apply the path and representative selection of [the dense proof](../c2-signed/README.md), through its heading on applying the metric contradiction. We spell out what is being used. At fixed t the retained anchors form a strictly convex chain in (a,F), and restricted blocks are contiguous, solely by the signed comparison above. The true span L is the a-span and S is the slope span of L_s, U=LS. Proxies L̂,Ŝ use one common sampled representative in each child and secant slopes as in [the log proof](../c2-rotating/LOG.md). The density martingale, two-step span bounds and sampling probabilities there do not use a common chart. The proxy orders and bins still have polynomially many outcomes, since now they are bounded-degree tests after clearing denominators in the fixed-dimensional chart parameters; log ranges are still O(b).

Thus there is a fixed path of horizontal blocks I_v, and Θ(m/h) retained windows, each with start f and sites i,b₀,j,l at offsets h,2h,3h,4h. A vertical group T has relative mass ≥exp(−D m/h)/poly(m) for an absolute D independent of C. Take C large enough also that this is ≥exp(−h/10). At each start take the local chord A,B from alternating sampled children in I_f, close enough that its length is ≤1/4 of the diameter of those sampled representatives **in original Euclidean coordinates**. Use the intervening child to separate their a-values in every t-chart. With t₀ a representative of T and W_v,g_v as in the dense proof, at every tested site v of that window,

    W_v/g_v ≤ exp(o(h)),     g_v/W_f ≥ exp(h−o(h)),     g_l/W_j ≥ exp(h−o(h)).
    |a_t(B)−a_t(A)| ≥ exp(−o(m)) L_f(t₀),
    |a_t(x_v)−a_t(A)| ≤ 2 L_{v+1}(t₀)   on a match,
    L_{v+1}(t₀)/L_f(t₀) ≤ exp(o(m)).

Here x_v denotes the data row for I_v and the tested vertical prefix, a_t(x)=u_t·y_t(x). The horizontal bound is by bracketing between exterior representatives; U comparisons control L by monotonicity of S. Let Φ_t be the secant through A and B in (a,F). The residual

    N_t(x)=w_t(x) [Φ_t(a_t(x))−F_t(y_t(x))]

is a linear form in X, vanishes at A,B and satisfies

    g_v/E ≤ N_t(x_v) ≤ E W_v     on a match,
    N_t(x_v) ≤ E W_f             on a miss,
    |N_t(x)| ≤ E W_v             on the common available I_v anchors.

These follow exactly from the signed secant estimates in LOG of the rotating proof. The sharper W_f miss estimate, not just g_v/4, matters.

## A scale lemma in any one common chart

Use either the original chart y=x, w=1, or any one of the y_t charts, w=w_t, fixed on a population under consideration. Write O=(y(A)+y(B))/2, ℓ=|y(A)−y(B)|/2, e the unit AB direction in this chart, Z the projection of y(x)−O on e⊥, r=|y(x)−O|. Since X transforms linearly up to division by w and the two reference values vanish,

    N_t(x)/w(x) = 2P_t·Z + c_t(r²−ℓ²),      P_t∈e⊥.

Partition the population into O(1+b) bins of sign and dyadic magnitude c≤|c_t|<2c, with a separate zero bin. In nonzero bins divide by |c_t|, renaming P_t after division, and denote the sign by σ. Thus the match bounds are G_v=g_v/(2cE²) and M_v=E²W_v/c, the miss bound is E²W_f/c=o(G_v), and the absolute common-anchor bound is M_v. In particular

    M_v/G_v ≤ exp(h/100),      G_l/M_j ≥ exp(0.9 h)

eventually. For the zero bin the same bounds with c=1 are valid, with σ=0.

Two elementary counts from the rotating proof will be useful. Each prefix here refers only to leaves of the current bin.

* If σ=0, or if r²+ℓ²≤C₁M_v with fixed C₁, there are at most O((1+b)M_v/G_v) such v-prefixes. Indeed one representative per prefix has projection advantage at least G_v/2 on its own Z over outsiders, with its own |2P_t·Z|=O(M_v). Group by dominant signed coordinate and bin its magnitude at relative scale c' G_v/M_v. Three in a bin contradict the middle-slope comparison of the rotating proof.
* In the original chart put R_v=max |x−O| over the common available I_v anchors; ℓ≤R_v/4. At most O((1+b)exp(2κm)M_v/G_v) prefixes have r≤exp(κm) max(R_v,√M_v), for κ=0.01. When R_v²≤16M_v use the preceding argument with the larger projection bound. Otherwise normalize by −2σP_t·Z(anchor) for an anchor at R_v. This lies between (3/4−1/16)R_v² and (1+1/16)R_v² with span ≤2M_v. In the other planar coordinate divide by that same number. Comparing two representatives with the same sign on that coordinate in the unfavourable order forces their reciprocal normalizers to differ by Ω(G_v exp(−2κm)/R_v⁴), whereas the span of those reciprocals is O(M_v/R_v⁴). This is precisely the two-coordinate count and uses no relation between the charts.

Apply the original-chart count per window at j,l over T. The exceptional probability for a uniform vertical leaf of T is negligible: each prefix costs at most exp(h/10)q^(−v) and v≥m/2. Thus except on a negligible set of leaves,

    |x_v−O| > exp(κm) R_v,             v=j,l.                     (1)

Consequently in **every** permitted chart the distance from y(x_v) to y(A) exceeds exp(κm) R_v/(2E), and the chord has length at most 2E R_v.

## Transporting a horizontal inequality to a different fibre

Order the retained windows by **increasing** f, not in the order used to reveal the random horizontal path. The horizontal index is height: I_v has q^v leaves while a vertical prefix at v has length v. Hence for f₁=min f we have I_{f₁} ⊆ I_f ⊂ I_v ⊂ I_{v+1} for every retained window and v=j,l. Choose one sampled representative s₀ of a child of I_{f₁} and put x₀=p_{s₀}, the height-zero anchor (not the point paired to I_{f₁}). Its horizontal cell is retained at every t∈T by the common sampling event. It need not be sampled anew at later sites. Its membership in each later I_v is a statement about labels, not about projected orders. On a vertical path, for each retained window and its two sites v=j,l use vectors in ℝ⁵

    B_v = (X(x_v)−X(x₀)) / L_{v+1}(t₀).

For a match, both a_t(x_v) and a_t(x₀) lie between representatives in siblings to either side of I_v. Indeed x₀ is an available anchor inside I_v; for x_v compare its hit lines at the first and last available anchors of I_v with the adjacent nonhit lines outside. The relevant line differences have strictly ordered slopes, so the hit is between the adjacent outsider anchors, hence also between representatives chosen one sibling farther out on either side. Thus their difference is bounded by L̂_{v+1}(t) ≤ 2 L̂_{v+1}(t₀) ≤ 2 L_{v+1}(t₀). This does not require comparing true spans across charts.

Call a site exceptional if B_v is outside exp(κm/4) times the absolute convex hull of the preceding vectors (the origin when none). Along any path there are O(1+b/m) such events. Indeed at most four raise rank. At a fixed positive rank choose a previously maximal-volume basis of that span among the preceding vectors. If the absolute coefficients summed to at most exp(κm/4), the site would not be exceptional. Thus a basis replacement increases the record volume by at least exp(κm/4)/4. Here is the volume bound explicitly. Each true L_{v+1}(t₀) and each proxy L̂_{v+1}(t₀) is the positive difference of **two** projected anchor values, no matter how many labels compete for its endpoints. With u₀ the short unnormalized direction at t₀, each such span equals a rational of O(b) bits divided by |u₀|: use the short rational pole, D and rational samples in the displayed inversion formula. Thus each B_v has entries |u₀| times O(b)-bit rationals. For rank k≤4 the squared volume is |u₀|^{2k} times a sum of squares of at most binom(5,k) rational k-minors, each of O(b) bits. Every positive volume therefore lies in exp(±O(b)), independently of v and path length. This proves the count, which is o(m/h). Discard windows with such events. If l uses j of the same window, substitute its representation as well: both vectors are in exp(κm/2) times the absolute hull from **earlier windows**.

Before examining j,l, choose t* by a deterministic rule among the T leaves of the b₀-prefix of this window. The functional

    x ↦ w_{t*}(x) [a_{t*}(x)−a_{t*}(x₀)]

is linear in X and vanishes at x₀. On each earlier-window vector its absolute value is ≤2E since t* matches all earlier prefixes of this path, whether or not those earlier windows have been discarded. Hence in this prefix's one frozen chart y=y_{t*},

    |a_{t*}(x_v)−a_{t*}(x₀)| ≤ 2E² exp(κm/2) L_{v+1}(t₀),    v=j,l.

For O in this chart the same estimate with an absolute constant holds for |u_{t*}·(y(x_v)−O)| by bracketing the two reference endpoints in the anchor span. Since |u_{t*}·e|=|a_{t*}(B)−a_{t*}(A)|/|y(B)−y(A)|, the chord separation, (1) and the window span bound imply

    |u_{t*}·(y(x_v)−O)| / |u_{t*}·e| = o(r).

Now project onto the plane u_{t*}⊥ **along e**: the projected vector has norm (1+o(1))r. This projection kills e and is an invertible linear map on e⊥ onto u_{t*}⊥. Call it B and replace Z by BZ, P by its inverse-transpose image. We have obtained |BZ_v|=(1+o(1))r_v at both sites using the same map. No unknown classifier has been linearized.

## The two last levels contradict each other

For every b₀-prefix fix the chart and projection just described and bin its leaves by c_t in that chart. The first scale count at j,l with C₁=100, after excluding the zero bin, gives r_v²>40 M_v for leaves satisfying (1) outside the additional exceptions (ℓ=o(r_v)). For those leaves the support of the transformed P's at n_v=BZ_v/|BZ_v| has sign −σ and magnitude comparable to r_v²/|BZ_v|. All maximizers belong to the matching prefix, by the miss gap.

Mark normal arcs in this bin at j by the positive or negative dyadic rule of the dense proof, costing O(1+b) j-prefixes. If there are ≤2 occupied j-prefixes simply discard both. Otherwise the polygon is two dimensional by the strict projection gaps. Consequently the two supports have comparable absolute values since the l-prefix lies below the j-prefix. Thus r_l≍r_j. But discarding at most two l-prefixes per j-prefix by the perpendicular extremes as in the rotating proof gives

    |BZ_l|/|BZ_j| ≥ G_l/(4M_j) → ∞,

a contradiction. All the additional exclusions are negligible: per b₀-prefix there are only O(1+b) bins and at most poly(m)exp(h/100) excluded j-prefixes per bin. The same small-radius count at l is no larger, and there are at most two further l-prefixes per j-prefix per bin. Each such cost after summing parent prefixes is bounded by poly(m)exp(h/10+h/100)q^(−h). The maps, bins and forbidden prefixes were fixed before sampling the leaf. Some leaf therefore avoids all these exclusions and still retains a window by the determinant count.
