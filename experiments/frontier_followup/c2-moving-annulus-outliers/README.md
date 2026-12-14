# Moving-pole C2: exponentially many arbitrary outliers per fibre

Use the [moving-pole theorem](../c2-moving/README.md) on its full q-ary depth-m subtable with q=2^20. The **rank condition** still applies at every horizontal cell of a given vertical leaf t,

    rank { (c_{s,t}−p_t, |c_{s,t}−p_t|²−R²_{s,t}) : s } ≤ 2.

But the distance condition can be relaxed as follows. Write n=q^m and let k≤m be a positive integer tending to infinity. For every t there is a good set of data rows, all but at most n q^(−k), where the distances to p_t are positive and their maximum/minimum is ≤exp(K√k), K fixed. Neither their scale nor the excluded rows need agree across t. On the excluded rows there is **no** restriction on these distances: both tails are free and the pole may even coincide with a sample. Then

    data bits ≥ Ω_K(max{m, k^{3/2}}).

In particular for k=⌈δm⌉ with any fixed 0<δ<1 we retain the full Ω_{K,δ}(m^{3/2}) lower bound with ⌊n q^(−k)⌋ outliers allowed per t. Even k=⌈m^{3/4}⌉ excludes logarithmic cost, with exponent 9/8. This is a condition on the q-ary subtable, not an automatic density assertion about transferring a good fraction of an arbitrary larger table. Nor does it eliminate conditioning entirely.

## Coincident poles and short charts

The n distinct anchor labels already give Ω(m) data bits. Suppose b=o(k^{3/2}); then m is polynomial in k. Fix t before choosing any path. Write H_s=c_{s,t}−p_t and D_s=|H_s|²−R²_{s,t}. The original strict predicate is

    D_s − 2 H_s·(x−p_t) + |x−p_t|² < 0.

If x=p_t is a data row, first increase the coefficient of |x−p_t|² infinitesimally. This makes every comparison at every other row strict; at x=p_t the decision is still D_s<0. The vectors H_s span at most a plane by the rank bound. Choose a sufficiently small nonzero translation of the pole perpendicular to all H_s, keeping H_s,D_s unchanged in this displayed predicate and the increased coefficient in place. At the old pole the left side is now D_s plus a common strictly positive infinitesimal: even a former boundary miss stays a miss, and hits stay hits. All other strict signs persist, and we may avoid every data point with the translated pole. The nonconstant coefficients in the inverted chart still have rank at most two. This changes only an auxiliary comparison, not the asserted geometry. Good-set distances still have ratio at most twice the original bound.

Now use the short-chart selection in the moving-pole proof with the ratio constraint imposed only on the allotted good set, allowing strict slack, say integer upper bound ⌈4 exp(K√k)⌉. Pick D_t there as the squared distance to a good sample. Retain at least half the horizontal cells using the same sign choice. The signed comparisons remain exact on **all rows** of retained cells, even the outliers, so convexity, contiguity and the two-step span estimates remain available everywhere. All coordinates, denominators and constant-size computations still have O(b) nonzero log range everywhere, since we enforce nonzero denominators everywhere, and the open projection proof has fixed dimension. But the sharper estimate

    1/E ≤ w_t(x) ≤ E,   E=exp(h/1000),    h=⌈C√k⌉

is needed and asserted only for good rows, taking C sufficiently large depending on K.

## Why the conditioning can be local

Use disjoint moving-pole windows of step h in [k/8,k/4], spaced 6h, with the same random offset. There are Θ(k/h) windows. Use the original uniform path of depth m. For fixed t and height v in that interval, I_v is uniform among q^(m−v) horizontal blocks. Thus

    Pr{some J of length v has row (I_v,J) bad for t}
       ≤ n q^(−k) / q^(m−v) = q^(v−k).

Indeed project the bad rows at that height onto their horizontal blocks. This union already covers **every** vertical prefix, not just those matching t. The failure probability over all heights is o(1). Every child of every visited I_f at a start should also have a sampled representative that is a good height-zero anchor. One can simply demand that I_f contain no bad height-zero anchor; again at most n q^(−k) of the q^(m−f) blocks can contain one. Impose this at every possible start height, also with o(1) loss. These bounds are unconditional, before path or representative conditioning.

The path selection of [the dense proof](../c2-signed/README.md) goes through with k in place of m as the size parameter, but the actual tree still has depth m. Indeed the density martingale costs O_q(1) over the whole tree; both clipped log spans cost O(b); the two relevant failed fractions are O_q((b+1)/(kρh)) and O((b+1)h/(ρ k²)), still o(1) for slowly vanishing ρ. The density event still has fixed positive probability. Child-sum and sibling probabilities depend only on window separations and counts. Intersect with the two new high-probability requirements **before** sampling representatives. Thus, after the same sampling, averaging and polynomial grouping, we have T of mass at least exp(−h/10), Θ(k/h) windows, and all the moving-pole estimates with k as size parameter. Polynomial grouping is still polynomial in k. None of the outlier sets needs to be recorded.

## Exact uses of the bounds

* At j,l every tested row is good for **every** t∈T by the all-prefix estimate. This covers misses, matches, substitution of t* and every earlier vector in the determinant argument.
* In the original-chart count take R_v only over the sampled representatives from I_f used to choose the chord. These are common good anchors for all t∈T. Their diameter is at least four times |A−B| by construction, hence ℓ≤R_v/4. They suffice both to normalize by a maximizing anchor and to upper bound the chord. No uniform bound on the other anchors is needed: bracketing and the residual estimates **before** multiplying by w_t use exact signed comparisons alone. The fixed height-zero anchor x₀ from the smallest retained f is good as well.
* Use exp(κk) in the global magnitude count with κ=0.01. The cost per site as a fraction of T is at most poly(k) exp(2κk+h/100+h/10) q^(−k/8)=o(1), even after summing windows. The volume test with exp(κk/4) has O(1+b/k)=o(k/h) exceptions. On the remaining sites both the distance identity and the linear projection transport use only rows just listed. The window log span variation is o(k) as required.
* The local chart step, normal arcs and perpendicular exclusions have exactly the same ratios and cost poly(k) exp(h/10+h/100) q^(−h) per window. Therefore some path retains the two-site contradiction of the moving-pole theorem.

The crucial distinction is between using the signed inequalities everywhere and needing a well-conditioned change of metric everywhere. Only the former is essential.
