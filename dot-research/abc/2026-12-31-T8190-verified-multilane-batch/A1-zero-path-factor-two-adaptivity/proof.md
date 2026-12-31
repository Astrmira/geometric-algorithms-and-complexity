# A1: zero-transcript nonadaptive 2τ conversion, sharp unbounded adaptivity separation

## Model and theorem

Consider a finite eligible set of centered score vectors b_i in the real residual score-difference space R of dimension d. Previous exact anchor probes are fixed. All known score offsets are equal (a common offset can be subtracted), and the remaining physical query is a unit query with effective residual norm at most η. For each direction of R the extreme compatible residual of norm η is physically realizable, as in the preceding true secant rank-one/rank-two packets. Additional allowed exact linear probes, after subtracting their known anchor contributions, have residual directions in R and fixed positive tariffs. A policy must output a single eligible item with additive score regret at most τ for **every** compatible query. This is a robust deterministic worst-cost theorem, not an average-case accuracy or latency claim.

Then:

1. If any deterministic adaptive policy guarantees τ at worst-case probe tariff C, there is a **nonadaptive fixed set** of allowed probes with total tariff at most C that guarantees robust regret at most 2τ. It is obtained simply by following the adaptive policy on the all-zero residual-projection history until that history stops or its directions span R. No exponential adaptive decision tree needs to be optimized for this conversion.
2. If the minimum width of the residual stock on unit directions, times η, exceeds 2τ, any guaranteeing adaptive policy must in the worst case purchase a spanning set of residual probes. If the available directions span R, its optimal deterministic minimax tariff is exactly the tariff of a cheapest linear basis; standard vector-matroid greedy sorting finds it. If the directions do not span, no guaranteeing policy exists under this width condition. In particular for τ=0 and a true full residual secant dimension d this applies (assuming η>0).
3. The factor 2 in part 1 is sharp: for every fixed 0≤β<2 there are actual unit-vector cosine residual stocks and fixed unit-price allowed coordinate probes in which adaptive τ-certification costs at most 3, whereas any nonadaptive robust βτ certification requires arbitrarily many probes. This is a growing-rank physical construction. It also shows that the cost advantage of adaptation at τ itself can be unbounded even when the query and candidates are genuine unit vectors.

A known nonconstant score offset, noisy projections, query-inconsistent residual domains, stochastic coverage, changing page tariffs, or floating-point semantics without a sound comparison adapter are outside this exact claim. In particular no production HNSW/QuIVer change, actual I/O speedup, or arbitrary free-direction lower bound is inferred.

## 1. The all-zero path

Let a deterministic adaptive τ-guaranteeing policy be given. At any partial measurement history with all residual projections zero, let S be the span of measured residual directions and W=R∩S-perpendicular. If W is nonzero, at least the compatible residual queries ±ηw for w a unit direction in W are physically realizable. Thus the all-zero path is a genuine possible history until span R is reached; any accumulated tariff is ≤C.

If the policy purchases a final independent direction making S=R, include that direction and stop the simulated path, without requiring the zero value of this final measurement to be realizable. The prior history has a physical compatible query, and the policy commits to the measurement before receiving its result, so the accumulated tariff is still ≤C. This span determines every score difference, giving exact ranking nonadaptively.

Otherwise the policy eventually stops on a physically possible all-zero history with W nonzero. Its output i must be robust for all compatible queries. Testing the extremal residual in the direction of each individual pair difference gives the necessary zero-history robust certificate

    η ||P_W(b_j−b_i)|| ≤ τ   for every j.

By triangle inequality this forces

    η ||P_W(b_j−b_l)|| ≤ 2τ   for every pair j,l.

Now read the same fixed directions S on any actual compatible query, not necessarily all-zero. Choose the item l maximizing the known projected score on S (plus common known offset). The unknown residual norm in W is at most η. For every competitor j,

    score(j)−score(l)
       ≤ known projected difference + η||P_W(b_j−b_l)||
       ≤ 2τ.

Thus the fixed set guarantees 2τ, as claimed. If η=0 (or d=0), all scores were already known and zero additional probes suffice. Repeated/dependent measurements can be omitted when converting to the fixed set; this only reduces its tariff. The proof allows arbitrary exact allowed directions and heterogenous fixed tariffs.

## 2. Exact full-rank width regime

For a unit w∈R define width(w)=max_j w·b_j−min_j w·b_j. Suppose η min_{||w||=1} width(w)>2τ. If a zero-projection path stopped with any W nonzero, choose a unit w∈W and labels at the maximum/minimum w-projection. Their difference has projected norm ≥width(w), contradicting the just-derived pair bound. Thus along the all-zero path until full span the policy must purchase directions of rank d. Its realized worst-case tariff is at least minimum spanning-set tariff. Positive tariffs imply a cheapest spanning set is a basis. Conversely a cheapest basis gives exact ranking for every query. If directions do not span R, the zero history and its incompatible extreme queries cannot be resolved at all.

For τ=0, a genuine residual score-difference span R has strictly positive minimum width on the compact unit sphere: width(w)=0 would make w perpendicular to every pair difference and hence to R itself. This is an exact information-and-tariff lower bound, not a general running-time lower bound for ANN.

## 3. True physical unbounded separation, unit-vector construction

Fix an even m≥4. Choose m distinct planar unit selector vectors v_j in a two-dimensional subspace E, including opposite pairs (e.g. a rational unit-circle stock and its negatives). Let e_1,...,e_m be mutually orthogonal hidden axes orthogonal to E, and e_0 an additional anchor axis orthogonal to all of them. Use genuine unit stock

    x_0=e_0,
    x_{j,+}=a v_j+r e_j,
    x_{j,−}=a v_j−r e_j,

where a²+r²=1, a,r>0, τ=r. The anchor query coordinate along e_0 has already been read as zero. Thus q is a true unit residual query in E⊕span{e_1,...,e_m}, η=1 and all known score offsets zero. The centered score-difference rank is m+2: the ± differences span all hidden axes, and the sums relative to x_0 projected to residual span E.

Additional **allowed** probes are the two fixed orthonormal coordinate directions of E and all m hidden axes, unit tariff each. This restriction is part of the model.

### Adaptive policy, tariff ≤3 at τ

Read both selector axes. If their projection is zero, output x_0; every branch's score magnitude is at most r. Otherwise select any branch J maximizing the known base score b_j=a v_j·q_E. The selector directions include opposites, hence the maximum base is nonnegative. Read the single hidden coordinate q_J and output x_{J,+} or x_{J,−} matching its sign. The chosen score is b_J+r|q_J|≥b_J≥0, while any other branch's score is at most b_j+r|q_j|≤b_J+r. The center score is zero. Thus the actual and the robust regret at that observation are at most r on every compatible query. Worst realized additional tariff is at most three.

### Any nonadaptive fixed set missing branch j

Define

    g=min(1, min_{j≠l}(1−v_j·v_l)) >0.

Choose r sufficiently small that y=r/(a g)<1; e.g. take a rational Pythagorean parameter with r tending to zero much faster than g. For a missing hidden axis e_j consider the two actual unit queries

    q_{±}=y v_j ± sqrt(1−y²) e_j.

They agree in every allowed coordinate other than e_j, so are indistinguishable to the fixed probe set, even if it reads every other axis. At either query a true best item is the matching j label, of score a y+r sqrt(1−y²). The opposite j label has regret exactly 2r sqrt(1−y²), so a fixed chosen j label incurs that regret on one of the two queries. For a different branch l both of its hidden contributions vanish and its base is a y v_l·v_j. The regret on either query is at least

    a y(1−v_l·v_j)+r sqrt(1−y²)
       ≥ r+r sqrt(1−y²) ≥ 2r sqrt(1−y²).

For x_0 the same holds because a y=r/g≥r. Therefore every fixed answer at this common observation has robust regret at least 2r sqrt(1−y²).

For any prescribed β<2, choose r (and a) with y so small that 2sqrt(1−y²)>β. Then every nonadaptive βτ-guaranteeing probe set must read **all m hidden axes**; its tariff is at least m, regardless of selector observations. Since m is arbitrary, the adaptive ≤3 vs fixed ≥m separation is unbounded. Rational a,r and rational selector stocks can be chosen: the usual rational unit-circle parametrization gives arbitrarily small positive r, and each finite selector stock has positive rational g. Actual queries may have square-root coordinates, which are permitted true Euclidean queries.

This proves sharpness of the factor-two conversion even on real unit stocks with an already measured orthogonal anchor. The lower bound is specifically for a fixed finite allowed axis family; one must not extrapolate it to arbitrary user-designed linear mixtures of measurements.

## 4. Consequence and independent control

The theorem provides an engineering choice under the modeled reliable linear residuals: if a twofold additive tolerance is acceptable, a single deterministic policy zero path supplies a fixed low-dimensional read plan with no higher worst tariff. At an exact target tolerance adaptation can genuinely be essential; candidate clusters with orthogonal uncertain directions give the above unavoidable separation. This is not a claim that actual ANN nearest neighbors possess these adversarial conditions, nor that a product-quantized page equals a linear measurement.

The included verifier uses rational unit-circle selector stocks and rational Pythagorean a,r, checks exact unit norms and all missing-axis branch score-gap inequalities, and tests the adaptive policy on actual normalized integer query directions using exact squared rational comparisons. It also independently tests the zero-path radius-to-diameter and fixed projected-winner 2τ inequalities on random finite residual coordinate banks. The analytical proofs of the full directional theorem and growing-rank constructions are independent of these controls.

Native controls: 8 actual selector banks through m=80, 432 unit vectors, 212 missing-hidden-axis query pairs, 10,372 other-branch score checks, 3,200 actual normalized queries; 1,000 independent residual coordinate banks, 110,752 pair-diameter checks and 20,000 fixed projected-output queries. Total 144,772 exact assertions.
