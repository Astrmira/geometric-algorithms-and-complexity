# C2: short-bit hard traces collapse in **direction** at every public apex

The radial comb test in [comb sharpness](../c2-comb-sharpness/README.md) shows why even one small subcluster per patch need not exclude a hard table. Here is an additional obstruction involving **all radial scales together**. Directions can be exactly coplanar, and projections may collapse to a point at a polynomial rate. No lower bound on the absolute projected areas is assumed.

## Result

Use the hypotheses of [inversion concentration](../c2-inversion-concentration/README.md): n distinct A log₂ n-bit rational points of R³, ball traces of size k between a ln n and b ln n, and a probability μ on those traces with
\[
 μ\{I:|I∩B|≥t\}≤(\ln n)^C e^{-λt}/n
\]
for every fixed trace B and 1≤t≤k, with fixed positive λ. This law is forced by a fixed positive linear hitting number by [112 §1](../../../notes/112_overlap_entropy.md). Fix ε>0. For each n prescribe any dictionary of n^{o(1)} apexes, each with O(log n)-bit rational coordinates (a fixed bit constant).

**There are M and δ>0 such that, outside μ-mass ≤n^(−δ), simultaneously about every dictionary apex, all but εk hits fit in M circular cones of half-angle n^(−δ) from that apex.** Include the apex itself in every cone. Axes may depend on trace and apex. Hence a ball family in which every witness resists such concentration for some dictionary apex (fixed ε, all fixed M and δ eventually) has transversal o(n). A shared origin is enough: any logarithmic radial stack with a positive fraction of hits spread over caps of vanishing maximal mass at every fixed polynomial aperture is excluded. The result does not handle an arbitrary private apex per trace, nor a comb following a few fixed rays with unresolved internal angular scales.

## A relative version of the projection-order argument

Suppose on a batch of mass n^(−o(1)) one can select ≥ck hits per trace, c fixed positive, and group the traces with n^(o(1)) possible groups. Each group has common invertible affine coordinates (X,Z), X in R², of O(log n)-bit output on selected labels, with bit constant independent of all subsequent tolerances. For any sufficiently small **fixed** η>0 suppose one can mark K=K(η) selected hits with replacement, ordered by color g, satisfying:

1. For every other trace the marked fraction in it is at most its fraction among selected hits plus η.
2. After subpolynomially many additional group choices, each color has a common uncertainty box in X containing its mark in **every** column of the group. For any nonzero affine form on the X plane, all but ηK boxes have strictly constant sign on the box.

These hypotheses are impossible. Here are details of the change from [112 §§2–4](../../../notes/112_overlap_entropy.md). Use the X coordinates of one representative as color centers. A planar centerpoint o for these K points has every closed halfplane through it containing ≥K/3 colors. Consequently each such open side contains ≥(1/3−η)K actual marks in each column, by property 2. One can choose o with O(log n) bits independently of K: intersect all convex hulls after deleting fewer than K/3 colors (Helly), and use a vertex, given by at most two supporting lines or an original vertex. Thus even after deleting K/10 marks the projected hull contains o in its interior.

Define T for each column as the maximal lower endpoint of its convex-hull vertical intervals over o after deleting up to ⌊K/20⌋ marks. All intervals intersect pairwise by combining two deletions; T belongs to all and uses O(log n) bits by a three-point basic solution. If two columns overlap in <ck/40 labels, after removing marks lying in the other column both retain T. Their exclusive points admit a strict affine separator (subtract ball slacks). The separator cannot be vertical, and its graph Z=A(X) orders the two heights strictly. Thus a height tie class has mass ≤n^(−1)exp(−λck/40+o(log n)) by comparison with one member.

For clarity, condition the batch law to total mass one and use the randomly translated binary height subdivision of 112, including group in the node V. In a node of mass p put
\[
 u=2η+\frac{(\ln(1/p)-\ln n)_++a_n}{λck},
\]
where a_n=o(log n) dominates the log of the renormalized tail prefactor plus 4 ln ln n. Given V, for each fixed other column, except with probability ≤(ln n)^(−3), the mutual intersection is ≤ck(u−η), so marks in the other are ≤uK in both directions. Call such a pair good. Charge error one if u≥1/100. Otherwise take four ordered references B<C<D<E, two nearest each side of the midpoint from four consecutive slices of node mass η each, with height ties kept together. If one side has insufficient mass, predict the other. Each tie has relative mass o(η) by the tie bound and the cap on u. Choose references pairwise good greedily; charge the four slices O(η). Two independent conditional redraws given V, uniform color and its label have the same node marginals; charge either endpoint not good with all four references by the tail estimate.

For remaining endpoints on opposite sides, ordered L<B<C<D<E<R, the shared marked point P, if outside B and E, satisfies
\[
 A_{LB}(X(P))>Z(P)>A_{ER}(X(P)).
\]
But each consecutive difference
\[
 A_{BC}-A_{LB},\quad A_{CD}-A_{BC},\quad
 A_{DE}-A_{CD},\quad A_{ER}-A_{DE}
\]
is strictly positive at the corresponding middle column's marked projections except for ≤2uK colors (remove its neighbors' hits). It is a nonzero affine form. By property 2 it stays positive at **every position of the same color**, except for ηK more colors. Their sum contradicts the display. Crucially the first exceptional set depends only on L and the fixed references, the last only on R, and the middle sets are fixed. Uniform color is independent of each endpoint marginal given the node. The same accounting pays for P in B or E using the respective endpoint. Thus average prediction error in the node is O(u), with absolute constant, without any gradient estimate or absolute line tube.

The entropy finish is as in 112: with P the label, G the uniform color, z=H(V|G,P)/ln n, initial z=o(1). The mean positive excess of log inverse mass over ln n is ≤H(V|P)+1≤z ln n+ln K+1 by the n-label tail. Thus the next increment of z is at most binary entropy of the mean prediction error divided by ln n. For y=z+2η sufficiently small, this gives y_next≤y+C₀ y ln(e/y)/ln n, with C₀ independent of η. Over O(log n) levels (constant independent of η) the final z can be made arbitrarily small by choosing η sufficiently small, since ln(e/y) shrinks per step by a factor no worse than 1−C₀/ln n. But the tie bound forces final z≥λck/(40 ln n)−o(1), impossible. Binary split ties can use a fixed half-open convention and nonempty root interval containing all heights; no midpoint buffer is required.

## Producing stable color boxes

If the theorem fails choose j→∞, n≥exp(j²), M=2j+1, δ=1/j, with bad mass >n^(−1/j). Choose one bad apex per such column. Write F=2^⌈(log₂ n)/j⌉. Remove the apex and greedily remove double cones of half-angle 1/F holding ≥k/j remaining hits. At most j removals occur, so at least ck hits remain for c=ε/2. Two uniform independent remaining hits have directions u,v with ‖u×v‖≥1/(2F) except with probability ≤1/(cj).

Their radii r from the apex have another property: *any* interval [r₀,F⁸r₀] contains only o(k) remaining hits, after restricting to a still n^(−o(1)) batch. Indeed for any fixed α>0 apply [inversion concentration](../c2-inversion-concentration/README.md) with loss αk/2 to the closed patch centered at the apex of radius F⁸r₀. Except for polynomially small mass, finitely many subballs of radius F⁸r₀ n^(−δ') cover all but that loss. Each subball's points with r≥r₀ fit a cone of half-angle 1/F for large n, since F⁹=n^(o(1)). So their total retained count is O_α(k/j). Diagonalize α→0 slowly: for each fixed 1/m the discarded fraction of the bad batch tends to zero, so one may increase m in steps while discarding at most half the bad batch. No uniformity of δ' in α is invoked.

Translate by the chosen apex and project
\[
 X=rP(u),\qquad P(u)=(u_1-su_3,u_2-tu_3),\qquad Z=ru_3,
\]
with s,t on the F-point mesh {0,…,F−1}/F. The determinant of P(u),P(v) is (s,t,1)·(u×v). For pairs satisfying the angular bound the fraction of projections with absolute determinant ≤F^(−3) is O(1/F): condition on the other variable when one of the first two cross-product coordinates is at least one quarter of its max norm, else the last dominates. Choose a projection per column with o(1) bad pair fraction. Then uniformly for every planar unit normal b,
\[
 \Pr\{|b·P(u)|≤F^{-5}\}=o(1),
\]
since two such directions have absolute projected determinant ≤6F^(−5). This is an angular statement, not a line tube bound in X.

For each fixed η choose K sufficiently large and sample K marks. Property 1 and additive η/4 accuracy for all radial intervals and angular strips in the last display hold simultaneously for some sample by bounded VC sampling (on the selected labels these three classes are balls, intervals of a scalar feature, and strips on planar features; take K independent of n). Encode each marked X by its dyadic radius lower endpoint R≤r<2R and the grid square of side R F^(−10) containing X. This costs only (O(log n)·O(F²⁰))^K choices since ‖P‖≤3 and all nonzero radii have polynomial spread by short coordinates. Include the apex and projection in the group. Box positions can now vary in absolute size by polynomial factors across colors.

A nonconstant form scaled to a+b·X, ‖b‖=1, changing sign or vanishing on a box requires |a/r+b·P(u)|≤2F^(−10) on the representative mark. Hence either |b·P(u)|≤F^(−5), or
\[
 |a|/4≤r≤2F^5 |a|\quad(a≠0).
\]
The latter is a single radial interval of ratio ≤F⁸. Together these account for ≤ηK colors eventually by the sampling bounds; nonzero constants have none. This proves property 2 and completes the contradiction.

### Separation from the earlier patch condition

For k≈log n take radii 8^j, j=1,…,k and planar rational unit directions
\((1-t^2,2t,0)/(1+t^2)\) with t=j/k. Every patch has the one-cluster bound by the reverse triangle inequality as in comb sharpness. Yet any cone around the origin of aperture n^(−δ) contains at most one of these points eventually, since consecutive angular spacings are ≥1/k. Such stacks cannot supply **every** witness of a high-transversal short 3D ball family, regardless of how labels are shared. This example is a shape test, not a claimed hard incidence table.

Replay: `python3 -B check.py | diff - CHECK.txt`. Rational finite examples check affine box sign transfer with an adversarial zero on each possible square corner pair and the collapsing planar stack. They do not replace the entropy argument.
