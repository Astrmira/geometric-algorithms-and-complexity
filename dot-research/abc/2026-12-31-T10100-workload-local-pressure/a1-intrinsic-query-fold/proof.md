# Intrinsic query dimension, not data dimension, controls uniform external ANN degree

## Theorems and practical scope

Fix an arbitrary finite stock of distinct sites in Euclidean dimension d and one source s. We take k≥1; a zero-dimensional query subspace through the source contains no bad queries, and its relative tube with ε<1 similarly contains only the source. Translate s to 0. Write D_k(λ) for the worst minimum external λ-sink degree in ordinary Euclidean dimension k, as in the previous all-dimensional packing-rate theorem. The following results hold without requiring the stored data to lie near a lower-dimensional flat, without an aspect-ratio bound, and with no assumptions on density or distance ties.

1. **Exact subspace:** if the queries to be supported lie in a k-dimensional linear subspace U through the source, there is a subset of actual original neighbors of size ≤D_k(λ) that guarantees the original external λ-sink condition for every such query.
2. **Relative angular tube:** write q=u+h with u=proj_U q and h perpendicular to U. If the query family satisfies ||h||≤ε||q|| for ε>0, and κ=1/λ with κ+2ε<1, then there exists a subset of actual original neighbors of size

       ≤ D_{k+1}(λ_eff),       λ_eff = 1/(κ+2ε) >1,

   that guarantees the original external λ-sink condition for every such query, in any ambient d. If k+1≥d one may of course also use the ordinary ambient bound and take the better.
3. **Global affine query workloads:** if all queries lie on a known affine k-flat F, then for any source s, choose U_s=span(F−s), dimension ≤k+1. Every such query translated to s lies in U_s, so graph construction at all sources requires per-source degree ≤D_{k+1}(λ), and ≤D_k(λ) for sources in F. Relative tubes and finite unions of workload flats combine by applying the second theorem to each source-relative span and taking the union of the selected subsets.

In particular by the earlier exact plane theorem, D₂(λ)=ceil[2π/acos((1+λ⁻¹)/2)]−1, so for exact query lines not containing an arbitrary source the bound is explicitly independent of arbitrarily large ambient embedding dimension. Flat exact query dimensions k≥3 inherit the strict spherical packing lower/upper rate in k (only the upper is used in this transfer). These are real geometric graph-existence results; they are not an empirical HNSW recall/latency theorem. The guarantee is local strict progress and hence eventual λ-approximate sink along any finite greedy descent using these neighbors; it supplies no logarithmic hop bound.

## Exact subspace: a radial fictitious-site transformation

Let p be a nonzero physical displacement from the translated source, v=proj_U p, r²=||p||². If v=0, then for all q∈U, ||q−p||²=||q||²+r², so p cannot improve the source and cannot make it λ-bad. Such targets may be discarded for this workload.

For v≠0, define a fictitious site inside U by

    t = r²/||v||² ≥1,
    p' = t v.

Its inverted vector is p'/||p'||²=v/r². For every real q∈U the improving condition

    ||q−p||² < ||q||²
    iff 2 q·v > r²
    iff ||q−p'||² < ||q||²

is exact. Write δ=1−λ⁻². If the actual p makes the source bad, then

    δ||q||²−2q·v+r² <0.

The analogous fictitious bad inequality, divided by t, is

    (δ/t)||q||²−2q·v+r² <0,

which follows because t≥1. Thus every actual bad query relative to this workload is also bad in the reduced fictitious stock. Distinct physical sites may map to the same p'; retain only one physical representative of each duplicate, since their improving predicates on U coincide. The source 0 remains distinct from the fictitious nonzero sites.

By the definition of D_k(λ), select a subset of fictitious neighbors guarding every real query in the reduced k-dimensional space. Return their corresponding original physical sites. At every actual workload bad query the reduced theorem supplies a strict improving neighbor, whose predicate is exactly the original. This proves the first claim. The reduced bad family may be larger than the original, so the chosen set need not be the original minimum cardinality; only the rigorous upper is asserted. With heterogeneous read costs or candidate restrictions one can retain cost/label mapping (e.g. choose cheapest allowed duplicate), but no unproved optimal weighted transfer is claimed.

## Relative angular tube: one-extra-coordinate opposite folding

For a physical displacement p=v+w, v=proj_U p, w perpendicular to U, fold it to

    p'=(v,−||w||) ∈ U×R.

For a query displacement q=u+h fold oppositely:

    Q=(u,+||h||).

The source is still 0, and ||Q||=||q||. Let a=||u−v||, H=||h||, W=||w||. The original orthogonal residual distance B=||h−w|| satisfies |H−W|≤B≤H+W. The folded distance has the exact formula

    ||Q−p'||=sqrt(a²+(H+W)²),
    ||q−p||=sqrt(a²+B²).

Consequently

    ||q−p|| ≤ ||Q−p'|| ≤ ||q−p||+2H.            (1)

For the upper inequality, t↦sqrt(a²+t²) on t≥0 is 1-Lipschitz, and (H+W)−B≤2 min(H,W)≤2H. The distance overestimate is in the correct direction for the guarantee: every strict reduced improving neighbor is also strictly improving in the original geometry.

If some actual target p makes the source bad, ||q−p||<κ||q||. Then by (1) and the restriction on query residual,

    ||Q−p'|| < (κ+2ε)||q|| = ||Q||/λ_eff.

Thus the folded source is bad at factor λ_eff>1. Select an admissible neighbor set for that ordinary reduced stock in k+1 dimensions. Again identical folded sites may be merged with one actual representative: their folded improving predicate is the same, and every original site's distance is upper-bounded by its folded distance. Also p'≠0 for any nonzero p. For every actual bad query in the tube the reduced theorem supplies a strict improving folded neighbor, which remains strictly improving physically by (1). The proof never assumes ||p_perp|| small or only a few residual directions in the original stock.

The factor 2ε is sharp for this particular uniform opposite-fold distance estimate: with q of unit norm and orthogonal residual h of length ε, choose p with the same projection u and a residual aligned with h of length ε+κ' (κ'<κ). Then original distance is κ', folded distance κ'+2ε, and κ'↑κ approaches the bound. This does not assert that the global degree bound cannot be improved by another representation.

## Affine workload flats, relative and absolute thickness

For queries in an affine flat F, the translated flat F−s is contained in U_s=span(F−s) of dimension at most k+1 (dimension k if s∈F). Thus exact queries use the first theorem with this source-local span. A union of finitely many such workload families can use a union of the independently certified neighbor lists; all source decisions retain their actual strict external progress condition. The cardinalities add, with common neighbors counted only once in the union.

For an absolute tube of thickness B about F, dist(q−s,U_s)≤dist(q,F)≤B. At a genuinely bad source, a nearest target p has length r=||p−s||≤(1+κ)||q−s||, by triangle inequality. If ℓ_s is the source's minimum distinct site distance, then ||q−s||≥ℓ_s/(1+κ). Consequently a sufficient source-relative tube parameter on bad queries is ε_s=B(1+κ)/ℓ_s. If κ+2ε_s<1, apply the folding theorem with that parameter; sources already approximate need no improvement. For genuinely relative angular tubes no minimum separation bound is needed.

This yields a theoretical workload-aware alternative to reserving exponential worst-case full-dimension outdegree everywhere. It is robust to arbitrary off-workload data geometry, but graph construction cost, local loss of λ_eff, and query latency remain separate engineering questions. Strict projected improvement is only a local descent guarantee and does not generally preserve the original exact search trajectory/transcript. No empirical workload dimension or measured recall/latency is inferred.

## Sharp worst degree in the exact subspace model

For d≥k, choose a worst k-dimensional stock for D_k(λ) and embed it isometrically into U⊂R^d. All possible k-dimensional real queries are allowed in that exact workload subspace, and every admissible original-neighbor choice is precisely a choice in the same stock. Its minimum degree is D_k(λ). Together with the upper transfer, the maximum over **unrestricted ambient stocks** of the minimum external degree for all q∈U is exactly D_k(λ). In the folded tube case the pointwise distance overestimate factor is sharp as shown above, while a universally sharp degree formula is not claimed; the subsequent direction-geometry supplement improves special workload classes (notably thin lines and planar arcs).
