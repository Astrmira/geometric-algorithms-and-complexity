# C1: sharp local price dictionary interpolation

Use the monic relative-power payment definition and distinct note 49 chart labels of [the off-grid theorem](../c1-offgrid-price/README.md). For 1≤m≤d let W(d,K,m) be the maximum number of distinct hits of **one** grid witness B paid by m arbitrary outsider references, maximizing over B and references. An outsider at a paid label means only that this label is outside its open reference ball. The lower construction uses heavy B (at least floor(d/16) hits). Uniformly in concentration K≥1,

    (m/4) log₂(2d/m) ≤ W(d,K,m) ≤ 24m + 168m ln(1+d/(3m)).

In particular W=Θ(m log(2d/m)), sharpening the previous square-root upper bound in the sparse regime. The upper estimate holds for every B, not just the worst one. This is a local statement for this specific realization, not a general arbitrary-ball net theorem.

## Exponential overlap of extended digit gaps

By [off-grid §§1–2](../c1-offgrid-price/README.md), after charging at most 24m exceptional levels, every paid level i lies in a gap I=[a,j) of the one-bit positions of t, with j the next one position, and

    |2i−j−u|≤3

for one of at most m real centers u. We may replace u by its floor: the test interval for u has integer endpoints. Denote by A the union of half-open unit intervals [floor(u),floor(u)+1) over distinct floors, of total length ≤m. With ℓ=j−a define E_I=[a−4ℓ,j+2ℓ). If a rounded center works anywhere in I, its whole unit interval lies in E_I, since the floor is between a−ℓ−3 and j+1. It pays at most four levels of I. Thus the nonexceptional count is at most 4 times the integral over A of f=Σ_I 1_{E_I}.

The original gaps are disjoint and their lengths sum to at most d. Consequently for every integer r≥1,

    ∫ f^r ≤ r! · 7d · 21^(r−1).

Indeed expand the power into ordered tuples, repetitions allowed. Sort each tuple in nonincreasing interval length at cost at most r!. For nonempty intersection each next interval meets its predecessor and is no longer. Bound the intersection length by the last length. For any preceding interval E, the possible next intervals are contained in its concentric triple. Their **original** gaps are disjoint there, so the sum of the possible next lengths is at most 7·3|E|. Summing from last to first proves the estimate. In particular ∫(exp(f/42)−1)≤d/3 on the real line. Jensen on A gives

    ∫_A f ≤ 42 |A| ln(1+d/(3|A|)) ≤ 42m ln(1+d/(3m)),

using monotonicity in |A| (zero if empty). This proves the upper bound.

## Matching tilted family

When d<4m use s=t=0, which hits all levels, and choose m balls whose boundaries each pass through a different requested hit; zero power is allowed. Otherwise select s=0 and t with one bits exactly at j=4m·2^l≤d for l≥0. At each such j and each k=1,…,m use i=j/2+k. These levels are distinct across all choices, have t_i=0 and next one bit j. The witness is heavy because only one-bit positions can lose a hit.

Choose the m references of [off-grid §4](../c1-offgrid-price/README.md) with transverse tilts e_k=8^(−2k)/K. In that notation the reference has center (0,R(v_t+e_k Jv_t)) and radius R√(1+e_k²) with J counterclockwise rotation by 90 degrees. The normalized difference of powers is e_k sin φ_i, between h_i² and 3h_i² since e_k K 8^(2i−j)=1. The inside normalized gain lies in (h_i²/3,h_i²], so the requested payment holds. This gives m(1+floor(log₂(d/(4m)))) distinct payments. With q=floor(log₂(d/(4m)))≥0 we have log₂(2d/m)<4+q≤4(1+q), as required.

The [replay](check.py) checks the tilted powers using both endpoints of the normalizing loss, and exact overlap integrals and rounding through depth ten. It is a finite control, not used as a proof of the asymptotic claim.
