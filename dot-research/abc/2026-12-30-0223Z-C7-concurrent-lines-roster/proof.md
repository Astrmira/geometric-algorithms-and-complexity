# C7 roster: common-origin ray obstruction for actual ball traces

**Scope.** This is the seven-label three-column ball-request problem (v5 07-rosters.tex), not whole-axis cubic words. Only two columns are restricted; the third may be anywhere in space. In particular, two intersecting supporting lines impose a substantially stronger obstruction than the earlier three-line direction-rank-two bound. No assertion about general free 46–49 is made.

## Theorem
Let distinct labels in groups A and B lie on k and l nonempty rays from a common point O, respectively (each group has a list of rays, the lists need not coincide). Let m and n count the labels, including O if it occurs in one group. At most one group contains O. Then the number of pairs (a,b) such that some ordinary open Euclidean ball meets A in {a} and B in {b} is at most
\[
             lm+kn-kl.
\]
This is valid in any Euclidean dimension. Consequently, if the two groups of sizes m,n≥2 are on two intersecting straight lines, the number is at most 2m+2n−4. This latter bound is sharp for any prescribed two distinct intersecting lines with independent directions and any m,n≥2.

A linear three-group request family (in particular a Latin square) uses each A/B pair at most once. Thus a seven-label roster requiring a singleton from each group can realize at most **24 requests out of 49** whenever any two of its supporting lines meet. The third group is unrestricted, and the line directions need not be coplanar collectively. This result does not replace the earlier 40 upper bound for three supporting lines with directions spanning at most two dimensions: skew lines are permitted in that earlier theorem.

## Proof
Translate O to zero. A ball center c and radius r have monic power
\[
            \|x\|^2-2c\cdot x+S,\qquad S=\|c\|^2-r^2.
\]
Any finite open-ball singleton trace can by a sufficiently small radius decrease be made strict on both sides, so we can use strict inequalities. On any ray with unit direction u, write its stock as t_1u,...,t_au, 0<t_1<...<t_a. For S>0, a point t_i u is the only included point of this ray precisely when (for the chosen c)
\[
  (t_i^2+S)/(2t_i)<c\cdot u<
               \min_{j\ne i}(t_j^2+S)/(2t_j).
\]
In particular, there can be such c·u only if
\[
      t_{i-1}t_i<S<t_it_{i+1},
\]
where t_0=0 and the upper endpoint for i=a is +∞. Conversely this interval condition guarantees a nonempty interval of allowed projections. To see necessity and sufficiency, compare the threshold at j to that at i:
\[
 {t_j^2+S\over2t_j}-{t_i^2+S\over2t_i}
 = {t_j-t_i\over2}\left(1-{S\over t_it_j}\right).
\]
For all smaller indices j<i the sign is positive iff S>t_{i-1}t_i, and for all larger j>i iff S<t_it_{i+1}. For a=1 both bounds are vacuous. Thus each ray of a labels has a partition of (0,∞) into a open intervals up to its a−1 boundary values. At a boundary neither adjacent label can be singled out on its ray.

Take one particular A ray of a labels and B ray of b labels. Their two ordered partitions have at most a+b−2 distinct finite breakpoints, giving at most a+b−1 distinct pairs of nonempty overlapping open intervals. Every positive-power ball singleton pair on these rays must be among them. The restriction is necessary regardless of simultaneous projections, radius feasibility, or other labels; ignoring these can only enlarge the list.

If S≤0 and neither selected label is O, the intersection of the closed segment from O to an included point with the open ball contains every intermediate ray point (even for S=0, because strict convex combination of the positive endpoint and boundary O lies inside). Thus any selected nonzero label is the first on its ray. This pair already occurs in the interval-overlap list for small positive S. If O is an A label and S≤0, then any strict singleton of A must be O (S=0 is impossible for a strict trace); the B label is one of its first labels on its l rays. This contributes at most l extra pairs, compensating exactly for counting m−1 nonzero A labels in the preceding sum. The symmetric case is identical. Hence summing a+b−1 over all kl ray pairs gives the stated lm+kn−kl.

For lines k,l∈{1,2} when m,n≥2 (there is at least one nonzero site per group). Since m≥2 and n≥2, the expression is nondecreasing when either k or l increases to two. This gives 2m+2n−4.

For sharpness, give each line at least one site on each open half-axis and assign all magnitudes in A to powers of 2 (strictly increasing on each half-axis) and those in B to powers of 3. All adjacent-product breakpoints in A and B are distinct across columns, so each pair of opposite or equal sign half-axes admits exactly a+b−1 overlaps. For any such overlap choose S>0 in its interior. The desired projection c·u on the chosen A ray is in the nonempty interval above, and is necessarily positive. Consequently all labels on the opposite A half-axis have positive power. The analogous condition applies for B. Since the two line directions are independent, both chosen projections can be satisfied simultaneously by a real center c (indeed rational if the coordinates of the lines and projections are rational and unit directions are rational). Setting r²=||c||²−S yields a positive radius, because the strict negative power at an included label is exactly ||c−x||²−r²<0. Every overlap pair is therefore a real ball trace of the two groups. No third-group completion is claimed.

## Stable near-intersection version
Suppose the actual points p_u in the two groups have corresponding model points q_u on rays through O and ||p_u−q_u||≤δ, ||q_u−O||≤P. For a test with center c, its actual and modeled powers differ in absolute value by at most 2(||c−O||+P)δ+δ². Therefore any collection of ball witnesses with absolute signed power margins strictly larger than this (per witness) has exactly the same membership in the model bank. The same upper bounds hold for these robust queries; without such margin/center control an arbitrarily small positional perturbation need not preserve membership. This version imposes no fixed a priori center bound, although one may use B≥max||c−O||.

## Independent control
The native rational checker eliminates the center projections and S directly from all membership inequalities (Fourier–Motzkin), never calling the interval formula for feasibility. It also constructs literal positive-radius rational witnesses for each predicted pair on orthogonal lines, independently evaluates their powers at every physical site, and checks the model error estimate on perturbed sites. The script and exact counts are accompanying files.
