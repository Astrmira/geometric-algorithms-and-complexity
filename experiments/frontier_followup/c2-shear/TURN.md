# All axes can turn, with no circular reverse fibres

This is an alternative to [the digit-square shear](README.md), not another claim about its unmodified coordinates. Keep all notation there through the definitions of A_t, θ, M, v_s, R; drop W entirely. Work before division by R in coordinates (x,y,z), y the dominant angular coordinate. Put

    C=K/4096,    τ_t=C A_t/R,   α_t=2 arctan(τ_t),
    U_t = rotation x toward z through α_t with y fixed,
    o_t = (R/(2C)) (sin α_t, 0, 1−cos α_t).

The rotation and position are rational. The centres and samples are respectively

    o_t + R U_t(0,v_s),       o_u + U_u(θ M, θ² v_w/(2R)).

Thus the tangent axes have distinct directions U_t e_x, with pairwise angular variation at least C |A_t−A_u|/R. In a final optional step translate the configuration at each t by a tiny common vector (samples by the vector at u); these translations prevent accidental reverse circular fibres.

## Signs

As before d=|A_t−A_u|≤a_k/7, θ≤a_k/16, and τ_t≤C/(7D). In the t-frame at o_t the displacement of o_u has components

    ((A_u−A_t)(1+τ_uτ_t), 0, C d²/R) / ((1+τ_t²)(1+τ_u²)).

This choice is important. Turning the circles about untranslated axial positions would give an error depending on A_t d rather than d². Relative rotation of the sample vector changes it by at most 4 C d θ/R since its norm is at most 2θ. Relative to the original unsheared, unturned construction the total change η of the sample in that frame therefore satisfies

    η_y=0,   |η_z|≤4 C d(d+θ)/R,
    |η|≤4 (C/(7D))² d + 4 C d(d+θ)/R.

The change of power is bounded by

    2R(0.30/K)|η_z| + 2(d+2θ)|η| + |η|² ≤ 0.01 d(d+θ),

using d+θ≤R/D and D=K². This also works for the rounded angular directions in README. For axial misses d≥(6/7)U, so the perturbation is below 0.011d²; for axial matches d≤16θ/(B−1), it is below θ²h_i²/100. All signs from the construction persist, with unnormalized margins >θ² h_i²/5, before the optional translations.

## Generic translations and cost

To eliminate any reverse-plane shortcut, translate each o_t by a vector of norm ≤1/(10^6 R D²). Translate the sample at u accordingly. Each original centre-to-row distance is <2R, so the power changes by ≤10/(10^6 D²), smaller than θ² h_i²/10. One can ensure **no four** centres at any fixed s are coplanar as t varies. In increasing order of t forbid, for each s, the affine spans of one, two or three previously chosen centres at that s (subtract the new untranslated centre to express these as constraints on the translation). Their total is <10·2^(4k) proper affine spaces. A cubic rational grid of side count 2^(5k+6) in the allowed ball suffices since a plane contains at most the square of that count. For example use that many steps per axis in [0,1/(2·10^6 R D²)], including zero and omitting the final endpoint. This is an existence argument; no generic real numbers are needed. All coordinates still have individual cost O((|I|+1)k) with rounded directions. The count is O(k²) for the full table.

For distinct words, the translated inter-pole distance is at most 2d and their normal lines have acute angle ≥C d/R. A normal connector of length s and curvature bound κ with κs≤1/2 has s≤4d by projection onto its initial tangent. Its tangent turns at most κs, requiring κ≥C/(4R). This again excludes any fixed bounded-length, bounded-curvature patch of more than constantly many fibres as k grows, by subdivision; in particular for all sufficiently large k no two fit the bent-stack condition. The unique-pole distance-ratio obstruction also persists: for i=0 matching t=u gives distance ≤1, while for i=k the rotated sample displacement from o_0 projects at least 3a_k/64 along x and the pole shift is ≤a_k/(B−1) plus the negligible translations. Thus the earlier a_k/32 bound holds.

As before this is a barrier to literal extraction in a given realization, not to sign re-realization or to lower bounds conditional on shortness across all levels.
