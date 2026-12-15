# A new linear regime for equal-radius 3D balls, in either direction

Let N labelled sites and a finite set of centers in ℝ³ have
diameters at most D and A, respectively, 0<D,A≤1. All balls
are open with the **same** radius r∈[1,2]. Each site has physical
distance ≥η from every sphere, 0<η≤1/64. For R≥2 let τ be the
minimum number of sites meeting every ball with ≥N/R sites.
Equivalently one may choose input balls to cover heavy points:
interchange sites and centers, since the radius is fixed.

Set

    P = AD,     H = 1+P/η,     J = 1+P²/η,     T = √(HJ).

**Theorem.** Uniformly with no restriction on J,

    τ ≤ C min{ H, R log(2R), R log(2+J), R log(2+T/R) }.                (1)

Thus T=O(R) is enough for linear cost. At H≍R^a and J≍R^b,
0<b≤a, full logarithmic order would require a+b>2. At a+b≤2
the worst cost is Θ(min{H,R}) by the singleton lower bound
in [dual palette](dual-palette.md). For example H≍R^1.4,
J≍R^0.4 is feasible by taking P=R^(−1), η=R^(−2.4).
The separate H/R and J logarithms would both allow full cost
there. We do not prove sufficiency of a+b>2 for full cost.

The new term is the last one. For this result it matters that
the non-affine part of a **difference** of scores has curvature
proportional to their slope difference, not just that each
individual curvature is bounded. This lets us count repeated
winners by one-dimensional derivative packing even without a
common convex lift as in [dual triangles](dual-triangles.md).

## 1. The score chart

By symmetry name the selectable labels centers of diameter A,
the queries points of diameter D. Partition into a constant
number of patches of diameter ≤εA and ≤εD on each side for
sufficiently small absolute ε. Divide the threshold among center
patches and take unions of nets over all patch pairs. On one
pair ignore labels hitting no queries and stop with one label
if any covers every query. Translate one query to zero and
rotate one remaining center to the positive vertical axis.
Write centers (w_i,z_i), queries (v,l). Then ‖w_i‖≤εA,
‖v‖≤εD, z_i>1/2. Put

    S(v)=√(r²−‖v‖²),     x=r v/(D S(v)),      v=D x/√(1+D²‖x‖²/r²),
    g_i(x) = [S(w_i−v)−S(v)−z_i]/η.

All hits beat all misses by ≥2 since the vertical move to
equality has length at least η, and the threshold for a given
query is common. Work on the fixed square [−1/8,1/8]² in x.
Write h=g_i−g_j and G=D‖w_i−w_j‖/η. Uniformly there,

    ‖∇g_i‖≤C H,       ‖∇²g_i‖≤C J,
    cG ≤ ‖∇h‖ ≤ C G,     ‖∇²h‖ ≤ C P G.                             (2)

Indeed the w derivative of S(w−v) at w=0 is v/S(v)=D x/r,
**exactly linear** in x. Its first x derivative at general w
therefore differs from (D/r)Id by O(D‖w‖); its second x
derivatives are O(D²‖w‖) by bounded smooth derivatives of S
and the inverse chart (first and second derivatives O(D), O(D²)).
Integrate in w along [w_j,w_i], using ε small, and also take
w_j=0 for the individual bounds.

## 2. Charging repeated winners

Call a query coordinate a win for i if g_i exceeds every other
score by at least 1 there. On any m-label restriction divide the
square regularly with side δ≍c₀/√J, with c₀ sufficiently small
that on each square the affine approximation to each g_i has
error ≤1/4. We show that the number of incidences of labels
with squares containing wins is

    O(m+T).                                                           (3)

For J≤2 the square count is bounded. Also if P is bounded below
by a fixed positive constant then T≳H. To see (3) in this case,
convexify all scores with the same multiple of H‖x‖² and take
marks √H x+∇g̃_i(x)/√H using those convexified scores. Distinct
winning labels have marks at distance ≥2 by opposite unit gaps
and convexity as in [dual triangles §3](dual-triangles.md).
For the same label the distance is at least √H times the input
distance, by monotonicity. Per label take a maximal δ-separated
subset of the wins; each retained win accounts for O(1) squares,
and δ√H≳1. The marks lie in a disk of radius O(√H), giving O(H).

Henceforth J>2 and P is sufficiently small. As in
[dual triangles §1](dual-triangles.md), for each label start
from a maximal δ-separated subset of its wins. For scales
L=δ,2δ,… halve the resolution by retaining a maximal
2L-separated subset; one final witness per nonempty label is
free. For each discarded x, a retained y of the same label
satisfies L≤‖x−y‖<2L. Choose as before a grid line of spacing
L/8 normal to a coordinate e with |x_e−y_e|≥L/√2, crossing the
segment at a parameter in [1/4,3/4].

Fix one scale and one such line, write v now for its varying
coordinate and q_i for a crossing coordinate charged to i.
The same label may occur several times. It suffices to count
**distinct** labels in each interval of width u≤L on this
line, since for each such label the corresponding discarded
points are L-separated and within 2L of the interval, giving
constant multiplicity. We will use

    u = max{ H^(−1/2), P L² }.

Here u/L can be made arbitrarily small by our small-P
assumption: 1/(√H L)≤C√(J/H)≤C√(2P), and L≤1.

## 3. Tangential derivatives separate inside each interval

Fix a crossing charged to i. Write h=g_i−g_j for any different
label j, use a prime for the derivative along the line, and let
d be the unit direction of the segment crossing there. Taylor
expansion to both winning endpoints using (2) gives

    h(q_i) ≥ 1 + (L/4)|∇h(q_i)·d| − C P L² G.                        (4)

Indeed one endpoint is in the direction opposite the sign of
the directional derivative, at distance ≥L/4. Since the e
component of d has magnitude ≥1/√2, (2) implies

    G ≤ C ( |∇h(q_i)·d| + |h'(q_i)| ).

Absorbing the first term into (4), using small P, gives

    h(q_i) ≥ 1 − C P L² |h'(q_i)|.                                   (5)

For a crossing of j the opposite bound holds on −h.

Suppose the two crossings are in one interval of width u with
midpoint b. Then |h(q_i)−h(q_j)|≤C u G. Combine (4) with the
opposite (4) for j, dropping its nonnegative directional term.
This implies |∇h(q_i)·d|≤C(u/L+P L)G. As u/L is sufficiently
small we obtain G≤C|h'(q_i)| and, by (2), G≤C|h'(b)|. Also
(4) and its opposite imply 2≤C(u+P L²)G. Consequently

    |g_i'(b)−g_j'(b)| ≥ c/u.                                         (6)

This uses a common evaluation point. Comparing derivatives at
two different crossings inside the interval would introduce an
error O(Hu), which can be much larger than 1/u.

## 4. Derivative ranges of distant intervals are ordered

Add a common multiple of H v² to scores restricted to the line,
giving functions F_i with H≤F_i''≤C₂ H and |F_i'|≤C₂ H.
Put p_i=F_i'(q_i) and p_j=F_j'(q_j). For any two charged
crossings with Δ=q_i−q_j>0, strong convexity implies

    (p_i−p_j) Δ ≥ H Δ² + h(q_i)−h(q_j).

By (5), and since each of |h'(q_i)|, |h'(q_j)| is at most
|p_i−p_j|+C₂ H Δ, this gives

    (p_i−p_j) Δ ≥ H Δ² − C₃ u (|p_i−p_j|+H Δ).                       (7)

For two crossings of the **same** label (7) also holds, by
strong convexity alone. For Δ≥4(1+C₃)u, (7) first forces
p_i−p_j>0 and then p_i−p_j≥H Δ/2. Passing to the respective
interval midpoints perturbs this difference by ≤C₂ H u.

Divide the line into intervals of length u (truncate the
boundary intervals). Color them by index modulo a sufficiently
large absolute constant. By (7) within each color the ranges
of F_i' at interval midpoints over the labels charged there
are disjoint and ordered. The sum of their lengths is O(H).
Inside each interval the derivatives are separated by c/u by
(6), since the common quadratic cancels. Counting a first label
per interval, then using the bounded multiplicity in §2, gives
a bound per line of

    O(1/u + H u) = O(√H + H P L²).

There are O(1/L) lines per scale. Both series now sum geometrically:

    Σ_L O(√H/L + H P L) = O(√(HJ)+H P) = O(T),

as H P≤J≤H. This proves (3).

## 5. Strong nets and narrow perturbations

On each small square linearize the scores as in §2 and use
the linear bound for shallow 3D halfspace traces on the affine
coefficients. Sample each label with probability 1/2 to turn
any given incidence of a label in a size-≤s trace on its
square into a win with probability ≥2^(−s). Exactly as in
[dual triangles §4](dual-triangles.md), (3) now gives

    O_s( min{J m, m+T} )

nonempty traces of size ≤s on every m-label restriction.
The same VC packing and local repair argument there gives
the two logarithmic terms involving J,T in (1), and the
remaining terms are the VC and top-mean bounds of
[dual palette §1](dual-palette.md).

**Extension.** Fix C₀. If the radii vary in an interval of
length ≤C₀ η/D², where D is still the diameter budget of the
**points** and A of the centers, (1) holds in both directions
with constants depending on C₀. This allows one to use (1)
for a narrow radius group without rounding membership tests
directly.

In the chart before scaling, let v denote the transverse
point coordinate (translate one point to zero), w the transverse
center coordinate (rotate one center with a nontrivial trace on
the points to the positive vertical axis), and
r_i the radius of that center. If selecting points, skip centers
hitting none and handle centers hitting all by any one point.
In either direction we may assume a nontrivial center exists.
For a common r in the interval intersected with [1,2]
put w_i^*=(r/r_i)w_i. Then

    S_(r_i)(w_i−v) − S_(r_i)(w_i)
      = S_r(w_i^*−v) − S_r(w_i^*) + O(|r_i−r| ‖v‖²),                 (8)

where S_r(v)=√(r²−‖v‖²). Values and first v derivatives agree
at zero by homogeneity, and the second derivative difference
is O(|r_i−r|) by smoothness. Choose the patch fraction ε
small depending on C₀ to make this error ≤η/4. Absorb the
intercept difference into each vertical center coordinate.
Since ‖w_i^*‖≤2εA, we now have a common-radius score chart
with the required transverse sizes and a gap ≥3η/4 in the
vertical test. In the direction selecting **points**, use
w_i^* as the query variable and v as the label variable in
the common-radius formula (S_r is even); the corrected
intercept is then a query threshold. No bound on those free
intercepts was needed in (2)–(7). The original VC and H
bounds stay available in both directions by
[radius window](radius-window.md) and [dual palette](dual-palette.md).

## Reproduction

Run `python3 -B equal_tangent.py | diff -u EQUAL-TANGENT-CHECK.txt -`.
The finite checks use integer and rational arithmetic on
crossings, including a projected loss, unequal transverse
slopes, and the homogeneity correction. They do not establish
the asymptotic constants or a matching superlinear lower bound.
