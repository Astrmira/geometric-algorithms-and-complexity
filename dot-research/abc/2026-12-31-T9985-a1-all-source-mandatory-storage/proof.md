# All-source quadratic storage obstruction for true uniform external λ-sink graphs

## Statement

For every ambient dimension d≥1, every finite λ>1 and every n≥2, some n-site Euclidean stock requires at least

    c n min{n, exp(d/(72 λ²))}

directed edges in any graph satisfying the true external λ-sink rule at every source; c>0 is an absolute constant. In particular, for fixed λ there are arbitrarily growing dimensions with exp(Ω_λ(d)) sites such that the **complete directed graph** is the unique admissible edge set: every individual directed edge is genuinely mandatory. This contrasts with the earlier plane's O(n) total edge theorem. It is not an impossibility of sublinear approximate nearest-neighbor data structures generally, nor a lower bound on HNSW average workload, multi-start or beam search, or graphs with auxiliary sites. The hypothesis here is all physical source sites, every external query, one strictly improving outgoing physical neighbor unless that source is already a λ-approximate nearest neighbor.

## A complete mandatory criterion

Let x_1,...,x_m be distinct unit vectors with |x_i·x_j|≤ε for i≠j, where

    0< ε < k/(2+k) = 1/(2λ+1),  k=λ⁻¹,  ρ=(1+k)/2.

Translate any source x_s to 0 and set p_i=x_i−x_s for i≠s. For distinct s,i,j, exact algebra gives

    [p_i·p_j]/||p_j||²
      = (1+x_i·x_j−x_s·x_i−x_s·x_j)/[2(1−x_s·x_j)]
      = 1/2 + (x_i·x_j−x_s·x_i)/[2(1−x_s·x_j)]
      ≤ 1/2 + ε/(1−ε) < ρ.

(The inequality is a sufficient condition, not a necessary classification.) By finiteness, choose t>1/(1+k) sufficiently close to the lower endpoint so that t<1/(1−k) and

    1/(2t)> max_{j≠s,i} [p_i·p_j]/||p_j||².

The actual query x_s+t p_i is strictly in the bad Apollonius ball of target x_i: ||t p_i||>λ||t p_i−p_i||, since the exact radial bad interval is (1/(1+k),1/(1−k)). The target x_i improves since t>1/2. But each distinct other site fails to improve strictly, because 2t p_i·p_j<||p_j||². Thus removing arc s→i creates a genuinely bad sink at this q, even if every other arc remains. The proof holds for every ordered pair s≠i. For a two-site stock the same radial interval argument is immediate without a correlation condition. The unit norm can be replaced by any common nonzero norm by homogeneity.

## Exponential size near-equidistant unit code

Use normalized sign vectors in R^d. For a fixed sign word, the fraction of all sign words having absolute dot product with it greater than ε (when normalized) is at most 2 exp(−d ε²/2). Indeed the dot is the mean of d independent signs; E exp(t Z)=(cosh t)^d≤exp(dt²/2), and Markov with t=ε gives the two-sided bound. The identical word is in the excluded set. Greedily pick a word and remove all words whose normalized absolute dot with it exceeds ε. The removed count per step is at most 2^d · 2 exp(−d ε²/2), and chosen words have |dot|≤ε. At exhaustion there are at least (1/2)exp(d ε²/2) chosen words.

Take ε=1/(4λ+2), strictly below 1/(2λ+1). Since λ>1, ε≥1/(6λ), so the achieved code has m≥(1/2)exp(d/(72λ²)) words. If this does not give at least two, a two-site stock is available directly. Every substock of this code still satisfies the strict radial witness condition. This yields the claimed complete mandatory graph for every size up to m (and for fixed λ size exponential in d).

## Arbitrary n via separated copies, without a new ambient dimension

When n≤m, use a substock of the complete example. Otherwise place floor(n/m) copies of the full m-site stock plus any remaining substock of size <m. Translate each copy at spacing G along the first coordinate axis (in the same R^d), with G>6 in the unit-code case. Each stock sits in a radius-one ball around its copy center; between-copy distances are ≥G−2 and within-copy distances ≤2. For every source s and target i in its own copy, and any outside site j, Cauchy–Schwarz gives

    [p_i·p_j]/||p_j||² ≤ ||p_i||/||p_j|| ≤ 2/(G−2)<1/2<ρ.

Therefore the same radial witness can be chosen for every within-copy directed edge without interference from outside copies. This applies also to the fallback two-site stock. The required arc count is at least floor(n/m)m(m−1). For n≥m≥2, floor(n/m)≥n/(2m) and m−1≥m/2, giving ≥nm/4. Combined with m≥(1/2)exp(d/(72λ²)), and the complete case n≤m, this proves the uniform lower bound with e.g. c=1/8. There are no extra virtual vertices, no query distribution assumptions, and all witness inequalities are strict.

## Interpretation

The earlier single-source packing theorem alone does not imply a large **total** arc count: in the plane, worst local degree can grow while total Delaunay edges remain linear. This separate all-source near-equidistant construction rules out such a universal linear-in-n total bound with a dimension-polynomial factor for fixed λ when d grows. It uses a simple spherical code with controlled absolute correlations rather than one source surrounded by a general spherical packing. The upper storage bound n min{n−1,C P(d,α) log²(2P(d,α))} follows from the separate collective packing-rate theorem by selecting an admissible set at each source. These exponential scales do not match in general; the best global edge exponent is a distinct open geometric problem.
