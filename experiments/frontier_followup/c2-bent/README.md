# C2: bent stacks, independently varying through tangency

On the full depth-m product table of [the rotating proof](../c2-rotating/README.md), q=2^20, let all centres for vertical leaf t lie on a circle of radius r_t about o(z_t), in the plane perpendicular to n(z_t)=o'(z_t). Query radius R_t is constant only within that fibre. Suppose, in units of some arbitrary positive length,

* o is a unit-speed curve on an interval of length ≤10, with tangent n Lipschitz of constant ≤10^−5;
* 1≤r_t≤2 and |λ_t|≤1/10, where λ_t is the signed square root of R_t²−r_t², i.e. R_t²=r_t²+λ_t|λ_t|;
* r_t and λ_t are each 10^−4-Lipschitz in z_t on the sampled parameters.

Then the **data alone** require Ω(m^{3/2}) rational bits in their original coordinates. In particular the axes may change direction and the aspect ratios may vary independently and cross tangency arbitrarily often. There is no hypothesis on centre angles, no common angular order, and no lower bound on the nonzero |λ_t|. This is not the arbitrary-axis or free-radius case.

We use [the coaxial proof](../c2-coaxial/README.md) for the depth conventions and re-anchoring idea, and [the projective denominator proof](../c2-polar/README.md) for the three-site metric argument. The difficulty is that a singleton anchor no longer has a fixed transverse direction. Instead we use **three coarser rows** that remain matched at the comparison leaf. Their moving directions trap at least one centre angle, with no need to preserve the identity of that angle.

## Geometry and narrow arcs

Suppose b=o(m^{3/2}) rational coordinate bits suffice. For geometry only, use the stipulated length unit. Two distances between distinct pairs of data have ratio at most exp(O(b)) even after scaling. All row positions are distinct because the traces are distinct. Write for a fixed row x

    h(z)=(x−o(z))·n(z),    p(z)=x−o(z)−h(z)n(z),    ρ(z)=|p(z)|.
    D_t=2r_tρ_t−ρ_t²+λ_t|λ_t|,     ρ_t=ρ(z_t).

The exact hit test at centre direction ψ (a unit vector in the normal plane) is

    D_t − h_t² − r_tρ_t |θ_t−ψ|² > 0,     θ_t=p(z_t)/ρ_t.

Rows selecting a proper nonempty block necessarily have ρ_t>0. Thus each horizontal block appears consecutively in the cyclic order of centre directions at t, since the hit set is an arc; no two centre directions coincide by the singleton anchors.

For random s,t consider heights m/5≤v≤7m/10. Write x_v for the row at horizontal block I_v containing s and the vertical prefix t|v. At t discard paths where the centre directions of I_g, g=⌊0.9m⌋, with two flanking labels on each side span more than ε=exp(−m) radians. For fixed t their total extended span over blocks is O(1), and there are q^(m−g) blocks, so the loss is o(1). For these typical paths every such row, including ones for other subblocks of I_g matched at t, has its hit arc between the flanking outsiders. Its central direction is in this same narrow sector. In particular

    0 < D_t−h_t² ≤ 2ρ_t ε².

An axial match means

    2λ_t²/r_t ≤ ρ_t ≤ r_t.

At such a match d=√D_t satisfies

    ρ_t/2 ≤ r_tρ_t/2 ≤ d² ≤ 5ρ_t,    ρ_t≤√2 d,   |λ_t|≤d,
    0.99d≤|h_t|≤d,     |x−o(z_t)|≤2d.

The first inequalities follow by substitution, using r_t≥ρ_t. Write d_v for the scale of x_v at t when axial.

## Same-side clusters

All derivatives below may be taken almost everywhere and integrated, since n is Lipschitz. On the whole arc for a row with at least one hit, |x−o|≤15, and

    |h'+1|≤10^−5 |x−o|,       |p'|≤2·10^−5 |x−o|.

If t is axial and e=|z_u−z_t|≤2d, then along this subarc |x−o|≤4d. Hence |ρ_u−ρ_t|≤8·10^−5 d e and, using the Lipschitz bounds,

    |D_u−D_t| ≤ 0.002 d e.

Indeed for the radial terms use 2ρ_t|r_u−r_t|+|2r_u−ρ_u−ρ_t| |ρ_u−ρ_t| with |2r_u−ρ_u−ρ_t|≤5, since ρ_t≤2 and d²≤6. The last term varies by at most (2d+10^−4 e)10^−4 e.

Fix s,v and one occupied length-v prefix. Group the typical axial leaves in it by sign of h at x_v. Two members of a group with larger scale d have e≤2d by monotonicity of h and the same sign. Their squared h values differ by ≥0.98d e, but by the common matched-row estimate they differ by ≤0.002d e+8d² ε². Thus each such cluster has parameter diameter ≤20 ε² d_v using **any** member t: the two d values are comparable within a factor 2 by the bound on D. No angular order across fibres was used.

## Three witnesses and forced separation of scales

For all pairs v<w in this range with w−v≥⌈√m⌉ make two exclusions.

1. At t rank the q^(w−v) height-v blocks inside I_w by decreasing ρ_t of their rows paired with t|v, breaking ties by label. Drop s when its I_v ranks in the first five. This costs at most 5 q^(v−w) for uniform s given t.
2. At fixed s, for each v-prefix drop the w-prefixes containing either parameter extreme of either cluster just defined (choose one leaf for a tie). This costs ≤4 q^(v−w) for uniform t.

Together with narrowness the losses are o(1) by a union bound. Consider any remaining path and axial pair v<w. We claim

    d_w/d_v ∉ [exp(−m/2), exp(m/2)].

Suppose otherwise. Pick the extreme u of t's v-cluster in the direction of increasing z if h_t at x_w is positive, decreasing if negative. Its w-prefix differs, and e≤20 ε² d_v=o(d_w). Consequently for x_w the quantity D−h² at u exceeds or equals its value at t plus d_w e. This uses |h_t|≥0.99d_w, |h'+1|≤0.00015, the chosen sign and the variation bound on D.

At least three height-v blocks in I_w with ρ_t≥ρ_t(x_v) are not the first or last v-block of I_w in the t-order, by exclusion 1. Use their rows paired with t|v as witnesses. At t each of the three central directions lies inside the **open** hit arc of x_w: the neighbouring outsider directions of that witness are still in I_w. At u each witness must still hit its own labels and no others. None of these statements presupposes anything about the order at u.

For each witness with transverse radius ρ at t we have |x−o(z_t)|²≤2r_tρ+λ_t²≤5ρ and √ρ≥d_v/√5. The derivative bound on p then gives displacement of its unit direction at most 0.001 e/d_v, measured as Euclidean distance of unit vectors in ambient space. Indeed along the subarc |x−o|≤3√ρ for large m, and normalization costs ≤2/ρ times the displacement of p. Likewise the direction of x_w moves by at most 0.001 e/d_w. These estimates preserve the existence of every direction.

At u some centre direction lies in the short closed arc spanned by the three witness directions. Otherwise on that arc the nearest centre would have to be one of the two endpoints of the empty gap of centre directions containing it. But each witness has a nearest centre in its own nonempty hit set, and these sets are disjoint. This is impossible for three witnesses. The arc is short since the three directions started within ε and moved by O(ε²).

Let M be the maximum squared chordal distance of the three witness directions from the direction of x_w at t. Thus M≤ε² and D_t−h_t²>r_tρ_t M for x_w by strict containment. At u the centre just found has squared chordal distance from the new direction of x_w at most

    M + O(ε e (1/d_v+1/d_w)).

Indeed the largest distance on the short arc is at an endpoint (all vectors are still in a small cap), and each endpoint distance changes by at most the stated unit-direction displacements before squaring. Here e/d_w=O(ε^{3/2}). For x_w, r_tρ_t≤2d_w² and |r_uρ_u−r_tρ_t|≤0.001 d_w e. Thus the new angular penalty is at most

    r_tρ_t M + O( ε(1+d_w/d_v) d_w e ) ≤ r_tρ_t M + (1/2)d_w e.

This is valid also for a tied extreme e=0. Hence x_w hits at u, impossible because its w-prefix is different. This proves the claim.

A greedy spacing of the axial heights at gaps ≥⌈√m⌉ therefore gives scales with **pairwise** log separation ≥m/2. Sort by decreasing d (not by height). Each row's distance to the next row is comparable to the larger d since all are measured from o(z_t) and their radii are between 0.99d and 2d. Omitting the last scale, the log range is O(b) by data precision. There are O(1+b/m) spaced terms, hence o(m) axial heights in total. This proves sparsity in mean, not a supposition about regularity of the input.

## Re-anchoring and projective denominators

The other matches are outer (ρ_t>r_t) or inner (ρ_t<2λ_t²/r_t). On an outer match |x−o(z_t)| lies between 1 and 5. On an inner match |x−o(z_t)|²≤2r_tρ_t+λ_t²≤5λ_t², and λ_t≠0. Apply the two-colour pair count of [the coaxial proof](../c2-coaxial/README.md) on all leaves, without needing a common angular sector. Choose b₀, a descendant interval v∈[b₀+δm,7m/10] of length Ω(m), one colour and a prefix J₀ at b₀ so that the probability of both rows being that colour is ≥1/25 (δ=1/1000). Keep one horizontal address per b₀-block with its new anchor as there. Each t retains addresses whose new anchors have the chosen colour.

For outer use scale L_t=1; for inner L_t=|λ_t|, omitting t with no inner rows. Take

    Q_t(x) = (|x−o(z_t)|²−λ_t |λ_t|)/L_t²          if λ_t≤0,
    Q_t(x) = |x−p_t|²/L_t²                           if λ_t>0,

where p_t lies on the radius-λ_t circle in the normal plane about o(z_t), chosen off the finite data. For λ_t=0, an original row at o(z_t) could make Q zero. Translate the auxiliary origin infinitesimally along n after a small increase of the original |x−o|² coefficient, as in [the coincident-pole proof](../c2-outliers/README.md); use the translated squared distance for Q. This preserves all tests. In every case Q lies in the three-space of original or auxiliary scores generated by the common quadratic term and the two transverse components. Every row of the chosen colour at t has Q bounded above and below by absolute positive constants. For positive λ_t on inner matches this follows already from ρ_t<2λ_t²/r_t≤λ_t/5.

For inner t having at least two distinct inner rows put Δ_t equal to the diameter of **all** its matched inner rows. On a path with an inner anchor and even one later inner row this is positive, and Δ_t≤2√5 L_t. Keep track of its dyadic bin in original units, O(1+b) possibilities because diameters are attained by distinct data pairs. In a group sharing one available anchor and this bin, every matched inner row x of any member lies within 2Δ_t of that common anchor. Hence Q_t(x) is uniformly bounded above for all such x, even on a miss. For outer t the same assertion follows by the common anchor and the constant scale. Equivalently, before grouping enforce an upper bound at **all** sample points within twice the relevant diameter of any chosen-colour anchor (for outer, use distance 10 in the normalized units). No lower bound on misses is needed.

Orient the comparisons F_t/Q_t<L_{s,t}(A_t/Q_t) as in the polar proof. Each retained address need keep just one orientation. To preserve the paired-colour event choose the sign at t retaining the larger total number of address/height pairs contributing to that event. Thus its probability remains ≥1/50. Zero coefficients admit strict perturbation as in that proof. The fixed-dimensional short-chart argument there gives O(b)-bit coefficients in the original frame: impose positivity, the strict signs, slackened absolute upper/lower bounds on all chosen matches and the stated upper bounds at designated samples. This does not require short curve parameters, directions, lengths or scales.

## Three-site conclusion

Use the last two sections of the coaxial proof for path sampling, with the following explicit changes.

* Work simultaneously in the whole horizontal subtree above height b₀ (no sector restriction). With η=1/50 the many-coloured, available, high-density event contributes ≥3η²/16−o(1) to the expected fraction of coloured grid positions, and 16/q is still smaller. The dyadic diameter grouping costs only a polynomial factor. Ignore leaves with no paired-colour event before path sampling.
* In each retained group of grid sites pick **four** good coloured positions f<j<l<n with a gap of at least 2h from f to j, h=⌈C√m⌉. This costs only a fixed enlargement of the group length: five positions suffice. Use the intervening depth j−h as the prefix for metric freezing. Sampling and grouping are otherwise identical; the relative T mass inside J₀ is ≥exp(−h/10). Every occupied test row at j,l,n is in the chosen shell for all matches in T. The sampled start anchors are common and have the same bounds. Hence the Q requirements just proved apply throughout each group.
* Use the **three-site** argument from [the polar proof](../c2-polar/README.md), not a common horizontal axis. In the original metric the two support ratios force r_n≫r_l≫r_j (here r denotes distance from the local chord midpoint only). Transport the horizontal numerator by the five-coordinate determinant bound through j,l,n. The resulting affine or spherical numerator has antipode at distance Ω(r_n) in the spherical case, so its flattened metric is almost isometric on the chord and j,l. The second support comparison contradicts r_l≫r_j. Use κ=δ/100 in the magnitude counts and determinant bound, since all free depths are ≥δm after conditioning on J₀. The start anchor for transport is a sampled anchor at the smallest retained f. The local j-bin exclusions cost only poly(m) exp(h/10+h/100)q^(−h) as in the polar proof.

This gives the claimed lower bound. The curve's role was only to rule out a dense run of axial heights; no interpolation of the unknown angle schedules or of the incidence tests was used.
