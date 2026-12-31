# A1: certified approximate stopping and the price of returning a real candidate

## Correct early exit for a final result

Work with a finite eligible stock of unit candidates x_1,…,x_n and exact real cosine. Conditional on precise anchor-score readings, let u be the known projection of the unit query q onto their span V and η=√(1−‖u‖²). The exact worst **additive cosine regret** when returning item i now, relative to the best eligible item, is

    R(i)= max_j [⟨u,x_j−x_i⟩ + η ‖P_{V⊥}(x_j−x_i)‖].

For V filling the ambient space take η=0. This is a worst-case score difference, not empirical Recall@k and not a cost bound. A threshold R(i)≤τ is a sound stopping rule without insisting on preservation of the winner's ID. The equation follows by interchanging the finite maximum over competitors with the supremum over feasible q; for each pair the adverse residual is aligned with that pair's projected difference. Computing a conservative upper bound on *all relevant competitors* suffices for safety. A shortlist certificate is relative to that shortlist, not the global database unless outsiders have also been excluded. Native score errors add outward item-wise allowances.

## Mixtures and deterministic fallback

Consider an optional distribution π on eligible returned items, drawn independently after seeing the anchors, and let y=Σπ_i x_i. Its worst **expected** regret is R(π)=max_j [⟨u,x_j−y⟩+η‖P⊥(x_j−y)‖], the same formula with a barycenter in place of a real return value. Optimizing π is a convex minimax problem over the probability simplex, not a guarantee that each random draw is good.

Nevertheless a deterministic item in the support always has at most twice this worst expected regret. Let b_j=⟨u,x_j⟩, b_y=⟨u,y⟩, and d(i,y)=η‖P⊥(x_i−y)‖. The inequalities b_j−b_y+d(j,y)≤R(π) hold for every candidate. Averaging with weights π gives Σπ_i d(i,y)≤R(π). Choose a support index i minimizing b_y−b_i+d(i,y); this overhead is at most R(π) since its average also equals Σπ_i d(i,y). For every j, the triangle inequality gives b_j−b_i+d(j,i)≤R(π)+overhead≤2R(π). This yields a reproducible deterministic rule without returning a synthetic vector. The factor two is sharp with candidates ±e₁ and compatible queries ±e₁: a deterministic choice has worst regret 2, the symmetric mixture has worst expected regret 1.

## More general asymmetric information

Let Q be any nonempty compact feasible family of true queries, u a center in conv(Q), and K=conv(Q)−u. Suppose −K ⊆ λK for some λ≥1. For the support function h_K, h_K(−w)≤λh_K(w). The same regret formula becomes max_j [⟨u,x_j−y⟩+h_K(x_j−y)]. Its average bounds Σπ_i h_K(x_i−y)≤R(π). The support candidate minimizing b_y−b_i+h_K(y−x_i) therefore incurs at most λR(π) extra; subadditivity of h_K gives R(i)≤(1+λ)R(π). Exact anchor observations leave a centrally symmetric residual sphere (or its convex hull), hence λ=1. With quantized intervals, central symmetry must not be assumed.

The dependence can genuinely be n instead of 2, even for actual unit cosine queries. Take the n eligible candidates e_i. Suppose each coordinate reading is in [−1,0], and one synthetic anchor (1,…,1)/√n has exact score −1/√n. The latter is a measurement direction, not an eligible answer. Unit norm, nonpositivity and Σq_i=−1 imply q=−e_j for some j: nonnegative coordinates −q_i have equal squared ℓ₁ and ℓ₂ norms so all cross products vanish. A true deterministic answer i has worst regret 1, while a mixture has worst expected regret max_j π_j, minimized by the uniform mixture at 1/n. This achieves ratio n. The centered feasible simplex indeed has λ=n−1: each negative centered vertex is the sum of the other n−1 centered vertices, giving the upper containment, and comparison in that vertex's coordinate gives the matching lower. Thus the general (1+λ) price can be sharp. The example is a boundary warning for *conditional* ambiguity, not evidence that typical data have this loss.

## Why a local approximate graph action is different

The stopping formula does not justify using an additive τ approximation for each step of greedy graph traversal. Let q=e₁, with unit stock having cosine scores 0 at the entry s, 1/2+ε at a, 1/2 at b and 1 at h. For 0<ε<1/4 these can be distinct real unit vectors in the plane, e.g. assign opposite signs of the second coordinate to a and b. Use undirected edges sa,sb,ah. Exact greedy moves to a then h; a rule losing only ε on the first comparison may move to b and terminate, losing 1/2 at the final result. One must either preserve the route, prove a global tolerance certificate on all possible competitors, or establish additional graph-specific guarantees. A local small score error does not telescope automatically.

## Independent checks

Thirty physical equal-norm integer 4D stocks were paired with true radius-five integer query fibers under one or two exact coordinates. Each finite fiber is centrally symmetric about its observed projection; the checker does not mistake it for the whole continuous sphere. It computes each finite-fiber regret directly over all eligible scores and separately by pair support. Across 900 conditional fibers, 5,400 nonuniform mixtures and 27,961 candidate-rounding costs, every realized deterministic factor-two bound holds with exact integer arithmetic. The asymmetric actual simplex and local trap are independently checked through finite size and gap banks. Latency, index overhead, score stability and distribution-specific utility remain unmeasured.
