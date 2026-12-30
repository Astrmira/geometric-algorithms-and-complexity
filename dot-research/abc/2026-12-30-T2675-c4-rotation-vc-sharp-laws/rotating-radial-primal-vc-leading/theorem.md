# Asymptotically sharp leading constant in primal radial VC oscillation budget

Define m_min(d) as the least integer m for which a planar strictly convex real-analytic body with at most m connected components in every circular radial superlevel can shatter d actual planar points by fixed-center rotations. Then

    m_min(d) = (1+O(log d/d)) · 2^(d−1)/d    as d→∞,

in particular m_min(d) ~ 2^(d−1)/d. The lower bound has leading coefficient 1 without an asymptotic error. The construction admits arbitrarily small prescribed positive angle intervals and bodies arbitrarily C²-close to circles. This sharp leading constant refines the already verified primal VC formula log₂m+log₂log₂m+O(1). Both open and closed bodies work, with strict sample comparisons in the construction. We do not claim the exact minimal integer budget for each small d.

## 1. Necessary budget

For d actual data labels, each circular membership set consists of at most m closed arcs/singletons, or open arcs for the strict interior case. Include both endpoint-singleton and open-cell states in a circular sweep; the total symmetric-difference cost around the full cycle is at most 2md, since each label changes at most 2m times. If d≥1 is shattered there are at least two distinct states. Every distinct state in a nonconstant cyclic sequence of traces is entered by some nonzero transition (remove all repetitions); each such transition has symmetric-difference cost at least one. Thus the number of distinct states is at most the **cyclic** total cost, not one plus the cost. Consequently

    2^d ≤ 2md,   i.e. m_min(d)≥ceil(2^(d−1)/d).

The strict component bound follows by approaching from weak higher levels as in the primal theorem.

## 2. Almost-balanced Gray path by many coordinate-permuted blocks

For d large (d≥32 suffices), put ℓ=ceil(2log₂ d), k=d−ℓ, B=2^ℓ≥d², with B<2d² and k≥d/2. Traverse the ℓ control bits in reflected Gray order. For each control word traverse a complete k-bit reflected Gray path whose main coordinates have been cyclically permuted by the block index modulo k, and XOR translate its first word to the previous block's last main word. As established in the two-term Gray theorem, this gives a true Hamilton path through all 2^d words, changing only one bit per step. The unpermuted main flip counts across a block are 2^(k−1),2^(k−2),…,1, adding to 2^k−1. Thus every main bit's flip count is bounded above by

    ceil(B/k)(2^k−1)
       ≤ (B/k+1) 2^k
       = (2^d/d) · (d/k) · (1+k/B)
       = (2^d/d) · (1+O(log d/d)).

Every control bit flips less than B<2d², negligible in this upper budget. Each bit's number of ordinary linear one-runs is at most half its flip count plus one, so their maximum b satisfies

    b+1 ≤ (2^(d−1)/d) · (1+O(log d/d)) + 2.

For physical finite control examples at small d one may instead choose ℓ=min(floor(d/2),ceil(2log₂d)) (or ordinary Gray paths); the asymptotic estimate only uses d≥32.

## 3. Direct circular profile encoding costs b+1 components, not 2b+1

This is the same disjoint-height-window mechanism as the analytic dual VC theorem, without the earlier symmetric cosine/Bernstein doubling. Let w_t, 0≤t<T=2^d, be the Gray path words. Choose a tiny positive rational grid step Δ in normalized turns and common θ0 such that the actual query rotations θ_t=θ0−tΔ all lie in the prescribed positive-length interval. For each label j reserve a disjoint short angular patch in the rising arc of a circular profile, coding sample positions x_j+tΔ. Give that data label direction φ_j=θ0+x_j. Then in rotation θ_t its actual relative direction is x_j+tΔ. These dT real angular samples are disjoint by the patch spacing; rational turns may be used throughout.

On the rising arc construct a continuous PL periodic profile f as follows. Patch j has entry height H_j=1+5j, exit H_j+4. Its consecutive sample values are H_j+1+t/(8T) if bit j of w_t is zero, and H_j+3+t/(8T) if it is one. Before its first sample put an extra low value H_j+3/4 and after its last sample another low H_j+3/2. Both high values within a one-run and successive low values increase, and any run of ones creates exactly one internal local maximum followed by one local minimum. The coding signs relative to H_j+2 have strict margin ≥1/2. Join patches by monotone increasing segments; start at a global minimum of value zero, finish at global maximum H_(d−1)+5 beyond the last patch, and make the remaining circular arc strictly decreasing to the minimum. Thus one coding patch contributes exactly b_j maxima and b_j minima in its own height window, plus a single global max/min outside all patches.

Apply the explicit compact-kernel smoothing from the dual VC theorem: convolve this periodic PL function with χ_r=15/(16r)(1−(t/r)^2)^2 on [−r,r], zero elsewhere, with r below one quarter the least node spacing and L_f r<1/32. In each isolated corner neighborhood the derivative interpolates monotonically between the two PL slopes, so same-sign corners have no root, sign-flip corners have exactly one simple critical point. Preserve the disjoint expanded critical height windows and all coding signs. A sufficiently close C² real trigonometric polynomial approximation P (e.g. Fejér convolution with the explicit degree bounds from the dual theorem) then preserves exactly these critical points, height windows and strict coding comparisons. This approximation is not allowed to add new oscillatory critical points.

Every noncritical angular superlevel of P has one main component containing the global maximum. At a level crossing a patch's height window, all earlier patch extrema are below it, later patch extrema above it, and the descending arc is monotone; only this one active patch can create additional components, and each additional component contains a distinct local maximum of that patch. There are at most b additional components. Between windows there is just one, and near the global extrema the bound persists. Critical weak levels follow by choosing separators among distinct components and a sufficiently close lower noncritical level; strict levels by increasing unions of weak higher levels. Consequently every radial superlevel component budget is at most b+1, not 2b+1.

Scale to actual radial profile ρ(φ)=1+λP(φ/(2π)), λ>0 arbitrarily small, so the polar curvature numerator is positive and the curve strictly convex by the previously verified tangent-turn argument. The data label j has radius 1+λ(H_j+2) and angle φ_j, all labels distinct because heights differ. Its actual membership in rotation θ_t is the code comparison P(x_j+tΔ)≥H_j+2, with strict signs for both body conventions. All 2^d bit words are therefore realized by genuine rotations and shatter the actual d points.

Combining §2 with this exact geometric budget gives

    m_min(d) ≤ b+1 ≤ (1+O(log d/d)) 2^(d−1)/d,

absorbing the additive two in the asymptotics. Together with the necessary cyclic sweep inequality this proves the claimed leading constant.

## 4. Exact controls

The independent replay computes actual Gray paths at small/moderate dimensions, checks every word, every edge and the per-coordinate counts. It independently computes exact block-accumulated flip counts for much larger d without materializing the exponentially long path, comparing them to the sharp normalized necessary budget. For small physical banks it constructs the actual rational-turn query angles and planar data directions of §3, evaluates the exact PL/compact-kernel smoothed sample heights and preserves all strict code signs by explicit rational margins, checks every circular PL superlevel height by grouped activation, brackets every smoothed critical point and gives an explicit Fejér approximation-degree bound. No symmetric cosine map or synthetic membership table is used in these direct-circular banks.
