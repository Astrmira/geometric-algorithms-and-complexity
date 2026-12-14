# Exact statistical limit for B3 critical common-pair erasure at every c ≥ 4

In the previously specified fixed-count B3 planted model with color prior p=13/25, m/n→c≥4 fixed and n ε²→λ∈(0,∞), the optimum probability of **recovering the unlabeled incidence multiset** tends to
```
exp(−3c λ − (9/2)c² λ (1−κ*(c))).
```
Here κ*(c) is an explicitly computable Poisson-tree limit with a uniform geometric error bound. This is a statistical information limit; it does not produce an efficient fitted-label algorithm, a detection threshold, or a result at c<4.

## Finite-depth upper and lower are for the true experiment

The [common-pair erasure extraction](../b3-critical-pair-erasure/README.md) gives independent Poisson singleton and isolated four-star means 3cλ and (9/2)c²λ after o(1) coupling error. The singleton event prevents full recovery w.h.p. For each fixed d, condition on a bounded number of marked stars, their geometry and given true root colors. Expose the intact factor neighborhoods of all marked vertices to depth d, expanding only vertices at distance <d. They are disjoint finite trees with probability 1−o(1), by finite exploration with collision probability O(1/n) per possible repeated identity followed by tightness. Given the complete original labels and this exposure, all unexposed intact slots are independent weighted slots conditioned to avoid the revealed interior, by successive product restriction. Their distribution depends on the interior set and labels, not on named boundary-port identities.

For the achievable lower, use [leave-radius-out fitting and validation](../b3-critical-erasure-leave-radius/README.md) on these untouched slots. At c>4 take an independent uniform subcollection of training slots at density 4+o(1), keeping n^(2/3) separate validation slots; at c=4 the same density holds after excluding validation. Permuting untouched vertices within each true color preserves their conditional likelihood, so labeled boundary ports are sampled uniformly without replacement within each color even conditional on the fitted field (which did not see their identities as ports). Their fitted reports converge to conditionally independent copies of the calibrated r=.954 channel E₀=(.02392,.97792). No fitted bits are used inside the explored trees. The genuine per-root experiment therefore attains T_c^d(E₀), where T_c is one factor-tree update using Pois(3c) factors. No downsampling is applied inside those neighborhoods.

For the upper, use the [true-boundary genie of the prior proof](../b3-critical-asymmetric-erasure/README.md): besides graph structure reveal all true labels on and outside the depth-d boundary. With a finite explored interior and the boundary known, this exterior adds no limiting information, because outside factors have fixed numerators and changing boundedly many interior labels perturbs the fixed-count log normalizer by o(1) on typical color margins (the cubic-degenerate model). Thus the more informative finite asymptotic experiment is T_c^d(E_truth). Both apply jointly after conditioning on the displayed stars and the true root labels: the tree likelihoods are independent under the untilted baseline before applying the known star grouping weights. Use the earlier exact star reward for any such binary experiment,
```
κ(E)=1/3 + (1/2) E[X_+] (E|X−X'|)^2,
X=(Pr(U=1|report)−p)/p.
```
Then use the independent Poisson star count, and remove the fixed count bound by tightness. These are respectively liminf and limsup bounds **for every fixed d after n tends to infinity**. No growing-depth neighborhood independence is claimed.

## Hellinger gap contracts above the fitted channel

Set q=1−p and define H(a,b)=sqrt(ab). For binary experiment E its affinity h(E) is the sum of H over its two conditional output columns. If E⁺ Blackwell-dominates E⁻ by a stochastic garbling, δ=h(E⁻)−h(E⁺)≥0. By homogeneity, δ is a sum of Jensen gaps across coarse output cohorts, with nonnegative vectors weighted by garbling probabilities.

For a nonnegative 2×2 matrix L and x=(a,b)>0, for any direction v,
```
−D²H(x)[v,v] = det(x,v)^2 / (4 (ab)^(3/2)),
(Lx)₀ (Lx)₁ ≥ |det L| ab.
```
The second inequality follows by expanding and retaining the two nonnegative mixed terms. Hence the curvature of H∘L is at most sqrt(|det L|) times the curvature of H; the difference sqrt(|det L|)H−H∘L is concave. For singular/zero rows or boundary points use continuity (rank-one images make H∘L linear). Thus applying L to a cohort amplifies its affinity Jensen gap by at most sqrt(|det L|).

In a factor, fix the other child's report y. Write w_y for its prior probability and x_y for its centered score. Output masses of the child being refined are mapped to parent masses by
```
L_y(u,v) = p_v w_y (1+z_u z_v x_y),   z_v=(v−p)/p.
det L_y = (q/p) w_y² x_y.
```
All entries are nonnegative. Summing the cohort inequality in y gives a multiplier ≤sqrt(q/p) since |x_y|≤1. Replace the two child reports successively, obtaining factor gap ≤2 sqrt(q/p) δ. These statements apply to countably many outcomes by finite truncation and continuity of the affinities; ordering (or collecting equal likelihood-ratio classes) does not change the affinity. The Poisson root has affinity exp[μ(h_f−1)] with μ=3c; obtain this by conditioning on the common Poisson count and multiplying factor affinities, or by Poisson splitting. If h_f(E⁻)≤h₀ then the root gap contracts by at most
```
2 sqrt(q/p) μ exp[−μ(1−h₀)] .
```

The prior exact thresholding and stochastic degradation certificates show T₄(E₀) dominates E₀, and T₄²(E₀) dominates the channel with (.00021651,.99994281) (check the prior [asymmetric-channel verifier](../b3-critical-asymmetric-erasure/check.py)). For completeness, a binary output with false/high probabilities a≤a' and b≥b' can be garbled to (a',b') whenever b'≥a'; use slope (b'−a')/(b−a) and intercept a'−slope·a. Smaller density T₄ can be simulated from T_c by independent factor thinning, so the same bootstrap holds for every c≥4. Lower levels are increasing in information, and true-boundary upper levels are decreasing. The rational checker below verifies factor-affinity ceilings h₀=.583 initially and .411 after two levels. The displayed multiplier decreases for μ≥12 at both ceilings; conservative bounds are .16 initially and .02 thereafter. Thus the nested upper/lower affinity gap at depth d≥2 is at most
```
δ_d ≤ .16² (.02)^(d−2).
```

## Same κ limit and effective approximation

Within a nested pair let π⁺,π⁻ be the posteriors coupled by garbling. Then E[π⁺|π⁻]=π⁻ and h(E)=E sqrt(π(1−π))/sqrt(pq). The second derivative of sqrt(z(1−z)) is at most −2 on (0,1), giving E(π⁺−π⁻)²≤sqrt(pq) δ. Write U=E X_+, G=E|X−X'|; U≤q and G≤2q by convexity over the interval [−1,q/p] and mean zero. Under the coupled reports, |ΔU|≤E|Δπ|/p and |ΔG|≤2E|Δπ|/p. Therefore the κ gap is at most (6q²/p)E|Δπ|<2 sqrt(δ). Monotonic κ under Blackwell comparison follows from convexity of x_+ and applying convex order successively to both independent copies in G. Consequently upper and lower approach the same κ*(c); finite-depth evaluation using Poisson tails and the geometric certificate yields arbitrary accuracy. The stated success limit follows by taking d→∞ *after* the two finite-depth n→∞ bounds. For λ=0 the same extraction gives success tending to one; divergent λ and computational efficiency are outside this theorem.

Replay `python -B check.py | diff - CHECK.txt` for rational affinity ceilings/bootstrapped constants and compare the referenced prior threshold receipts. No truth labels are given to the lower algorithm.
