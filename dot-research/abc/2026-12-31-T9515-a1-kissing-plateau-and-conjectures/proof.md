# High-dimensional external ANN degree equals kissing number for sufficiently loose λ

## Exact origin-tangent ball formulation
For d≥1, fix source 0 and inverted stock W, w=p/||p||². For a nonzero original query q, invert it as x=q/||q||². Two original conditions simplify:
    ||q||>λ||q-p||  iff  ||x-w||<k||w||,
    ||q-p||<||q||   iff  ||x-w||<||w||,
where k=1/λ. Both are open balls, and x=0 lies in none of the shrunken balls when k<1. Therefore the true external λ-sink admissibility problem is exactly:
    select S⊂W such that ∪_{w∈W} B(w,k||w||) ⊂ ∪_{s∈S} B(s,||s||).
This is a geometric covering of a union of concentric shrunken origin-tangent balls by their original larger balls, not a proxy similarity criterion or a query-distribution assumption.

Define D_d(λ) as worst minimum selected cardinality. For k∈(0,1) put
    α(k)=acos((1+k)/2),
    β(k)=acos((1+2k−k²)/2).
Then for every dimension and parameter,
    Pack_{S^{d−1}}(α(k)) ≤ D_d(λ) ≤ Pack_{S^{d−1}}(β(k)).
The lower is the exact strict shell packing theorem (all members individually mandatory). To prove the upper, process W in nonincreasing norm, retain a point w_j iff its shrunken open ball is not contained in a single previously retained larger ball. This is enough for union coverage: every omitted ball lies in a permanently retained one.

## Angular separation of all retained centers
Let two retained centers w_i,w_j have R_i=||w_i||≥R_j=||w_j|| and i precede j (break ties arbitrarily). Containment of the smaller ball in bigger ball is equivalent to
    ||w_i−w_j||+k R_j ≤ R_i.
Sufficiency is strict for each point in the open smaller ball even at equality by triangle inequality. Necessity follows by approaching the farthest point on the line through the centers (coincident center trivial). Since both centers were retained, containment failed strictly. Because R_i−kR_j>0, squaring gives
    R_i²+R_j²−2R_iR_j cos θ > (R_i−kR_j)²,
    cos θ < k + (1−k²)R_j/(2R_i) ≤ k+(1−k²)/2.
Hence every pair of retained radial directions has strict angle >β(k), proving their cardinality at most Pack(β(k)). This upper may be much weaker than the sharp order near k=1; it is intentionally used at the other end.

## Exact kissing-number plateau
For fixed d, let K_d be the classical kissing number, equivalently the maximum number of unit vectors with pairwise angular distances **at least** π/3. Since the sphere is compact and K_d finite, there is τ_d>0 such that no K_d+1 unit vectors have pairwise angular separation all >π/3−τ_d. Otherwise take a sequence τ→0 of configurations of K_d+1 labeled vectors; a convergent subsequence in the compact product sphere would give K_d+1 vectors pairwise arranged at angular distance at least π/3, contradiction. Conversely a K_d classical configuration is a strict packing at every angle below π/3. Thus
    Pack_{S^{d−1}}(γ)=K_d
for all γ in a left neighborhood of π/3. Both α(k),β(k) are strictly below π/3 and converge to π/3 as k↓0. Hence for all sufficiently small positive k (equivalently λ sufficiently large, depending only on d),
    D_d(λ)=K_d .
This is exact eventual equality for genuine finite λ, not the degenerate λ=∞ condition (which would give no bad queries). More generally, for any finite k for which the two displayed strict packing numbers coincide, D_d equals that number exactly. The proof does not identify the sharp λ threshold of the plateau in every dimension, and uses no unsettled numerical spherical-code values.

## Relation to the exact plane and to the high-dimensional conjecture
The plane theorem already gives D₂=Pack(α) for all λ. The midpoint theorem gives equality of the worst individually mandatory count and Pack(α) in every dimension. The present upper is different from the collective greedy rules near λ=1: it only uses single-ball containment and exact angular separation of retained centers. Combining them gives two proven endpoints and a geometric formulation for the remaining high-dimensional collective problem. Collective cycles can exist, so one cannot infer the full formula from the individually mandatory count alone.
