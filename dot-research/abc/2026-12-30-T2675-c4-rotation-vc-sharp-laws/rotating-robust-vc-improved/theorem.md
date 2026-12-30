# Improved robust fixed-center classification bound by support sine interpolation

Let K be any compact convex planar body containing its fixed rotation center in its interior. Fix shrink margin η∈(0,1) and an angular interval of length β≤2π. A **robustly classified mask** on d fixed stock points means every label is either in the inner rotated body (1−η)R_θ K (positive) or outside the outer rotated body R_θ K (negative); labels in the intervening uncertain region are not permitted in such a mask. There are at most

    1+10d+β sqrt(2d/η)

distinct robustly classified masks realized in that interval (and at most 2^d trivially). The constant 10 on exceptions is conservative; it can be reduced for β<π/2. This is different from counting arbitrary heavy inner/outer robust-net ranges, which can have gray-region labels.

It follows that at fixed β>0 the robust primal VC dimension is bounded by

    (1/2)log₂(1/η) + (1/2)log₂log₂(1/η) + O_β(1)      as η↓0.

This improves the previous effective-component sweep upper at its second logarithmic term. The first term is sharp, by the existing near-circular chord-bump de Bruijn code with a single cluster, which gives d≥(1/2)log₂(1/η)−O_β(1). We do **not** claim matching of the half-loglog term. There is no dependence on aspect ratio, smoothness or original radial oscillation. The inequality also holds with strict inner/open outer conventions, by the non-strict separation comparisons used below.

## 1. Interpolation between two actual deep points

Use the polar K° and write H(φ)=h_{K°}(u_φ); a label of radius r has deep condition H≤(1−η)t and high/outside condition H≥t, with t=1/r (outer closed negative is strictly >t, which only strengthens the comparisons). A label at the center cannot flip, so can be ignored. For any angular interval from a to b with length ℓ=b−a∈(0,π), every intermediate unit direction has the actual positive vector decomposition

    u_(a+s) = [sin(ℓ−s) u_a + sin(s) u_b]/sin ℓ,   0≤s≤ℓ.

By sublinearity of the true support function, if both endpoints are deep then

    H(a+s) ≤ (1−η)t · [sin(ℓ−s)+sin(s)]/sin ℓ
           = (1−η)t · cos(ℓ/2−s)/cos(ℓ/2).

Consequently any high sample at gap g from either deep endpoint must satisfy

    1/(1−η) ≤ cos g + tan(ℓ/2) sin g.

When ℓ≤π/2, tan(ℓ/2)≤ℓ (integrate sec²≤2 on [0,π/4]), and sin g≤g, cos g≤1. Hence

    ℓ g ≥ η/(1−η) ≥ η.                              (★)

This detects not only separated deep components but a trade-off between the duration of a high excursion and each of its rise/fall transition gaps. It requires no differentiability or estimates of a radial derivative. The formula is unchanged if the relative angle of a physical stock label decreases instead of increases with θ (reverse the order of the two endpoints).

## 2. Charge adjacent pattern changes to actual high runs

Select one actual rotation angle per distinct robustly classified mask, and order those T angles as θ_1<…<θ_T in the allowed lifted interval. They are distinct since a genuine deep point cannot simultaneously be outside the outer body. Let g_i=θ_(i+1)−θ_i>0. Every pair of consecutive masks differs; assign each transition to any one changed label.

For a fixed label, consider its maximal consecutive runs of high states amongst these selected rotation angles. A high run with neighbors on both sides is bounded by immediately preceding and following deep states. Its span ℓ is the angular length between these two deep neighbors, and its two boundary transitions have respective gaps g from the deep endpoints to first and last high samples. This definition also applies to a one-sample high run (the two gaps may differ). For a fixed label the intervals of these internal spans have disjoint interiors, because consecutive high runs are separated by at least one deep sample; spans can share only a deep endpoint. Their summed lengths therefore do not exceed β.

Exceptions: at most two boundary high runs per label have no deep neighbor at one end, and together contribute at most two boundary transitions. Further, the number of internal long spans with ℓ>π/2 is at most 4 per label since total span length ≤β≤2π; each contributes at most two transitions. Thus at most 10d assigned transitions are exceptional. Every other assigned transition obeys (★) for its short internal high run.

Let E be the nonexceptional assigned transition indices. Each label's internal run is charged at most twice, once at entry and once at exit, so

    sum_{i∈E} 1/g_i ≤ (1/η) sum_{charged runs} ℓ_i ≤ 2d β/η,
    sum_{i∈E} g_i ≤ β.

Cauchy-Schwarz gives |E|² ≤ (sum g_i)(sum 1/g_i) ≤ 2d β²/η. Adding the exceptions proves T≤1+10d+β√(2d/η). If no nonexceptional transitions exist, the same bound is immediate. No bound is made on the number of gray-region transitions along the original unthinned rotation sweep.

## 3. VC consequence and scope

If d labels are robustly shattered, T=2^d. For sufficiently large d, 2^d−1−10d≥2^(d−1), so

    2^(d−1) ≤ β sqrt(2d/η).

Taking logarithms yields d≤(1/2)log₂(1/η)+(1/2)log₂ d+O_β(1). First this gives d=O_β(log(1/η)); substituting gives the displayed upper. The actual fixed-center chord-bump code already constructs all d-bit masks with one cluster, positive inner and negative outside even for strictly convex near-circular bodies, at d=floor(log₂(cβ/√η)) for sufficiently small η. It supplies the matching first logarithmic term, but doesn't close the half-loglog second term. This theorem makes no claim about translations, resizings, dual masks or the exact joint ε,η robust-net bound.

## 4. Exact physical controls

The independent replay uses genuine support functions of rational polygons, actual rational rotations with some gray states removed, and retains distinct fully classified masks. For each label it finds true high runs, assigns actual changing labels, verifies positive support sine interpolation using the actual endpoint and intermediate rational unit directions, and verifies the stronger ratio in (★) without taking irrational angular inverse-trigonometric values. Rational upper bounds for the rotation step then give exact span/gap product and Cauchy-count comparisons. It also tests actual near-circular robust chord-bump de Bruijn masks (strict inner or strict outer exclusion) with their true polar radial values H=1/ρ, including shattering banks realizing all masks. True long-span boundary exceptions are recorded separately. These are controls for the geometry/charging estimate; no result from a long-run Gray code or unproved matching lower is used.
