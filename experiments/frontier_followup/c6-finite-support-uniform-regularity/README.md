# C6: finite sign compression cannot retain both uniform regularity and margin

Let c,s≥1 and use q=2s+1 fixed distinct base sites. The [continuous support theorem](../c6-shared-support-scalarization/README.md) requires d≥(c+2)(s+1)−1, but arbitrary finite rational panels can be encoded in 3s+2 dimensions. The apparent conflict has a stability consequence: below the continuous threshold one cannot achieve both a uniform modulus for the feature maps and a uniform **off-graph separation margin at every fixed source distance**, even if all constraints on each finite panel are allows errors tending to zero.

## Stable closure of the continuous class

Fix compact coordinate boxes K_i⊂R^c, and a nonempty bounded open coefficient region U whose evaluations p(x_i) are inside those boxes. For each j, let X_ij⊂K_i be finite nets of mesh tending to zero, and let P_j be a finite roster in U of mesh tending to zero (it is enough that every point of U is approached by one element of P_j for all large j). Let F_ij:X_ij→R^d have all images bounded by R, and suppose a common modulus of continuity holds:
```
||F_ij(y)−F_ij(z)|| ≤ ω(||y−z||),     ω(t)→0 as t→0.
```
For each p∈P_j use one affine score ℓ_jp in the shared space, with its normal normalized to norm 1. Suppose on all the finite sites the score is ≥−ε_j, ε_j→0, and for each fiber there is one site within ε_j of p(x_i) with |score|≤ε_j. Suppose also that for every fixed distance ρ>0, there is a number g(ρ)>0 independent of i,j,p such that the score is ≥g(ρ) whenever ||y−p(x_i)||≥ρ, for all sufficiently large j. Then necessarily
```
d ≥ (c+2)(s+1)−1 .
```

To prove it, for each fiber take a countable dense subset of K_i. Select one nearest mesh site for each point and use boundedness and diagonal extraction to get feature limits at all these dense points along one common subsequence. The uniform modulus shows they extend to a continuous F_i on K_i. It also implies F_ij(y_j)→F_i(y) along the same subsequence for *any* convergent sequence of sites y_j→y: first choose a dense point within a small fixed distance, compare both sequences of site values to its approximants, and then let that fixed distance tend to zero. In particular this extraction precedes choosing any coefficient p or support score.

Now fix arbitrary p∈U and p_j→p from the coefficient nets. The score offsets stay bounded by R+ε_j by the approximate contact on just one fiber. Take a further subsequence (allowed to depend on p) with convergent normalized score coefficients, yielding an affine ℓ_p. The limiting score is nonnegative on all F_i(K_i); by the assumed approximate contacts it vanishes at all F_i(p(x_i)). At any other y on a fiber, use its nearest mesh approximants and take ρ strictly smaller than (say half of) the actual distance to p(x_i), so the limit score is at least g(ρ)>0. This gives all the hypotheses of the continuous supporting-simplex injection theorem for these same F_i, simultaneously for each p through existence of its own support. Its dimension lower bound yields the assertion. The conclusion does not assume continuous dependence of the scores on p, exact incidence at finite j, or a margin for points vanishingly close to an incidence.

Consequently if d is smaller and the bounded finite maps have a common modulus, then a sequence of off-graph sites at a **fixed positive source distance** must have normalized scores tending to zero, or the approximate-contact/nonnegative hypotheses themselves fail. Without boundedness or regularity this does not prevent valid finite sign-only systems.

## How radix packing loses such a margin

For c≥2, the finite scalarization from the companion theorem can be normalized to the common bounded scalar coordinates
```
E_M(y)=Σ_{j=0}^{c−1} M^(j−c+1) y_j
```
with M growing through integers larger than twice the cleared residual bound. This scaling does not change which exact finite residuals are zero. On every fixed bounded box, these maps stay uniformly Lipschitz because all coefficients have magnitude ≤1; the unshifted rational stereographic scalar pencil on the bounded encoded boxes is uniformly Lipschitz too. At a fixed base fiber, take two legal sites differing by a nonzero *fixed* amount δ in only the first channel. Their encoded scalar difference is δ/M^(c−1). Let one be a graph site (the constant graph suffices) and one off it, and normalize the affine score normal to unit norm. Since the graph score is zero, the off-graph score is at most the Euclidean feature distance, O(|δ|/M^(c−1)), though the source separation is fixed. Thus this exact finite compression does not contradict the stable closure theorem; it does not give a uniform numerical robustness guarantee. The same illustrative conclusion is for the unshifted support family, not a new independence fraction or exponent for C6.

Run `python -B check.py | diff - CHECK.txt` for exact finite radix cancellation, source distance and scalar Lipschitz controls. The continuous feature-limit argument above, not the sample counts, supplies the dimension lower bound.
