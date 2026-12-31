# A1: exact optimal first-probe selection at residual secant rank two

This extends the rank-one residual robust-stop index in a new dimension. It is an exact adaptive information theorem and an explicit low-dimensional algorithm, not a claim about current production ANN performance.

## Model

A finite eligible cosine (unit normalized) or maximum-inner-product stock x_i is given. Query q is unit and previous exact anchor probes determine u=P_V q. Let H=span{x_i−x_j} be the score-difference space, and let R=P_{V⊥}H have dimension exactly two. All additional allowed probe directions have their unknown residual part in R (centered secant directions suffice); their positive tariffs c_d are given. A nonzero residual part of d determines one scalar projection onto its unit direction after subtracting the known u contribution. Directions with zero residual are uninformative and may be ignored. No claim is made for raw probes carrying extra unknown offsets orthogonal to R.

Subtract a common database vector from every candidate, decomposing centered candidates as a_i∈V and b_i∈R. Let η=sqrt(1−||u||²). The effective unknown query disk in R has radius ≤η, and every point on its circle is physically realized by a unit query. If ambient residual space equals R, only the circle is physically relevant; the same extrema below hold. A required deterministic answer is some eligible item whose additive score regret is at most τ for **every** compatible true query.

Before buying another probe, the exact best robust regret is min_i max_j[u·(a_j−a_i)+η||b_j−b_i||]. If it is ≤τ, stop at zero further cost.

## After one probe: exact bad-read intervals

For any allowed informative direction g in R choose its perpendicular g′. Write B_i=<b_i,g>, C_i=<b_i,g′>. If the projection read is y=<q,g>, then y∈[-η,η]. The remaining score uncertainty is one-dimensional, and the two residual extremes ±sqrt(η²−y²)g′ are both realized by unit queries. Hence candidate i is robustly τ-acceptable at this read iff for every competitor j,

    u·(a_j−a_i)+y(B_j−B_i)
           +sqrt(η²−y²)|C_j−C_i| ≤ τ.

For each pair let A=u·(a_j−a_i), B=B_j−B_i, C=|C_j−C_i|≥0. The violation f(y)=A+B y+C sqrt(η²−y²)>τ is a strict superlevel set of a concave function on a closed interval. It is therefore one relative interval (possibly empty or the whole domain), with open algebraic root endpoints and endpoint inclusion only if strict violation holds at ±η.

Its endpoints are explicitly computable. If C=0 use the linear inequality. Otherwise set D=τ−A and T=B²+C². If D≥η sqrt(T), there is no violation. Candidate roots are

    y=(D B ± C sqrt(T η²−D²))/T,

retaining only real candidates within the domain satisfying D−By≥0 (the upper semicircle condition). Evaluate the two domain endpoints to determine whether each is strictly included or the adjacent root is the boundary. This is a basic exact quadratic operation. With rational coefficients (and rational η²), roots are quadratic radicals; their ordering can be decided by comparing signed one- or two-radical expressions with exact squaring. Under floating score semantics a proper conservative arithmetic adapter is still necessary.

For each i take the union of its pair-violation intervals. The **bad-read set** B_g for a direction g is the intersection of these n unions over all i: no candidate then certifies. Sweep the sorted interval endpoints, retaining strict endpoint membership, the count of active violating competitors for each i, and the count of candidates with zero violations. This computes B_g as an exact union of relative intervals in O(n² log n) algebraic comparisons and O(n²) space. It gives both an exact decision of whether a single probe always suffices and the exact set of its noncertifying outcomes.

For a particular observed y, a robust output may be found by the earlier rank-one residual range-support index rather than scanning all pairs. The O(n²) first-direction audit is a precomputation conditional on observed u; it is not claimed sublinear as a universal query-time process. Caching/compressing it over a low-dimensional anchor workload is a separate engineering choice.

## Optimal weighted adaptive decision

If the initial robust stop failed, any guaranteeing deterministic policy must buy at least one informative probe. For each possible first direction g, let c_g be its cheapest available tariff and let c_⊥(g) be the cheapest available informative probe whose residual direction is not collinear with g (∞ if absent).

After the first read y, if y∉B_g, the rank-one robust index gives a certified answer with zero further reads. If y∈B_g, **no** eligible label is acceptable for all compatible true queries. A collinear additional probe would reveal no new information, and one noncollinear probe suffices to determine the full relevant rank-two score-difference coordinates. Exact ranking then returns a valid answer. Thus the optimal additional tariff is exactly c_⊥(g) on B_g. Every y in the domain is a possible actual read, so the exact deterministic minimax weighted cost after the initial failed stop is

    min_g { c_g + 1[B_g≠∅] c_⊥(g) }.

For a fixed actual query distribution compatible with u, the exact minimum expected cost is instead

    min_g { c_g + Pr_g[y∈B_g] c_⊥(g) },

with the usual convention that an impossible-to-resolve event of positive probability has infinite expected cost. The direction-specific marginal distribution of y must be supplied; it cannot be inferred merely from a covariance fit. Randomizing the first direction cannot improve the expected-cost minimum for a known fixed query distribution (a mixture of costs cannot beat its minimum). The minimax formula is the worst-case realized cost of a deterministic adaptive policy; no corresponding worst-case expected-cost theorem for randomized policies is claimed.

## Physical small example and scope

Four real unit vectors (±63,±16)/65 in the plane, τ=32/65 and no initial anchor: reading e₁ always suffices, since the remaining regret within the matching e₁ sign is at most 32/65. Reading e₂ alone does not always suffice: at reading zero, q can be ±e₁ and any fixed output has worst regret 126/65. Thus if price(e₂)=1 and price(e₁)=5, the cheapest-first strategy spends 6 in the worst case, but the optimal minimax strategy spends 5 on the more expensive first probe and stops. For a workload distribution placing probability .9 on ±e₂ and .1 on ±e₁ (arbitrary fixed signs within these two groups), the cheap-first strategy has expected cost 1+.1·5=1.5, so the expected-cost policy differs from the worst-case policy. This uses two actual residual directions and a true noncollinear stock, not a score-space artifact.

Near-rank-two tails can be bounded by a trustworthy omitted secant diameter Δ as in the rank-one packet: exact full regret lies between reduced regret and reduced regret+ηΔ. One can run the reduced tests at tolerance τ−ηΔ to obtain a safe upper certificate, but their exact optimality statement does not extend to nonzero omitted tails. Weighted probe tariffs are not implicitly physical disk pages or measured latency, and no production implementation has been changed.

## Independent verification

The executable control constructs exact rational roots for integer coefficient semicircle inequalities, comparing two distinct radicals by sign tests and exact squared expressions. It tests domain endpoints and every interval between algebraic events. On 450 stocks of genuine integer unit-circle points (normalized by radius 65), for both residual axis directions, it constructs 32,152 strict-violation intervals, checks 39,711 algebraic endpoints and 38,809 intervening open segments, and separately checks 4,996,096 exact Pythagorean query-pair score inequalities. The expensive-first example is included. The proof of the exact minimax tariff is information-theoretic; these controls replay the bad-read interval construction independently.
