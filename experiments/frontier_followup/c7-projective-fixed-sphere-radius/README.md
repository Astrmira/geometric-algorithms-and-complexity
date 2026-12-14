# Exact stability radius of the fixed-sphere C7 near-pole witness

The [near-pole counterexample](../c7-positive-projective-counterexample/README.md)
adds the missing strict trace (53,80,107) after a positive projective
chart and inversion. Keep its exterior sphere and inversion center fixed.
Every projective parameter within a coordinatewise closed cube of radius
`2^-68` around the witness keeps the new trace; the cube is entirely
positive and no site ever meets the inversion center. At the corner with
all coordinates reduced by `2^-67`, denominators still stay positive
but label 107 strictly crosses the fixed sphere. Hence `2^-68` is the
largest possible dyadic cube radius for **this fixed sphere**, not for the
best sphere chosen per chart. This is an exact perturbation width in the
normalized projective coordinates, not a floating sensitivity estimate.
It does not repair the lost old trace or imply 551.

For a centered original site p_i, the normalized affine denominator d_i
and sphere center c, the old exterior sign after projective mapping is
the sign of `q_i(d_i) = ||p_i||² − 2 d_i p_i·c + (||c||²−R²) d_i²`.
Given coordinatewise perturbation e, the exact denominator change is
bounded by `s_i = e sum_j |B_ij|`. Thus enforce `d_i > s_i`
and `|q_i(d_i)| > |q_i'(d_i)| s_i + abs(||c||²−R²) s_i²` simultaneously
for all 135 literal rational points. No site can hit c because its
original centered direction is not collinear with c; positive charts
only rescale each centered ray. All inequalities and the strict larger
corner counterexample are replayed with exact fractions.

Replay: python -B check.py ../c7-550-affine-anisotropy/SITES.json ../c7-positive-projective-counterexample/WITNESS.json | diff - CHECK.txt
