# Dual 3D ball nets: the exact radius-span law

Let R≥2. Select a subset of N labelled open balls covering each
listed query point that belongs to at least N/R of them. Assume:

* centers have diameter ≤A and queries have diameter ≤D in ℝ³,
  where 0<A,D≤1;
* radii lie in a given interval of length B in [1,2], with
  0≤B≤A, and at most k distinct radii are used, k≥1 (possibly ∞);
* every ball-query pair has physical gap |‖x−c‖−r|≥η, 0<η≤1/64.

Denote the worst minimum size over finite instances by F, and set

    H = 1+AD/η,      W = 1+BD²/η,      E = √(HW),      J = 1+(AD)²/η.

**Theorem.** For J bounded by any fixed constant,

    F = Θ( min{ H, kR, R log(2R), R log(2+W), R log(2+E/R) } ).         (1)

Constants are uniform apart from the bound on J. The same holds
for a free choice of interval subject to the span bound. In
particular at E≍R the answer is Θ(R), even when W grows as a
power of R. At E≍R (log R)^a for fixed a>0, W≥(log R)^a and
k≥log log R, it is Θ(R log log R).

This closes the transition window in [dual span](dual-span.md).
No lower bound for every prescribed **discrete** palette is
asserted. This is not the problem of selecting points.

The improvement is in the upper bound. With no bound on J the
proof also gives

    F ≤ C R log(2+J+E/R).                                              (2)

We do not have a matching general lower bound for (2).

## 1. Counting winning labels in small squares

On [−1,1]² take C² scores

    g_i(x) = a_i + b_i·x + t_i φ(x),       1≤W≤H,
    ‖b_i‖≤C H,     |t_i|≤C W,     ‖φ‖_(C²)≤C,     ∇²φ ≥ c Id,         (3)

where c>0 and C are fixed. Call x a win for i if g_i(x)≥g_j(x)+1
for every j≠i among the m labels in question. Divide the square
regularly into squares of side δ≍1/√W with consistent boundary ties.
We claim that the number of incidences (label, square containing a win)
is

    O(m + √(HW)).                                                      (4)

In contrast with the single-chord argument of [dual span §1](dual-span.md),
we use the lower Hessian bound. Each pair of wins at scale L
gives a lifted chord. If there is a third, faraway win for the
same label, we get an entire segment on the cut, long enough to
make the scale costs summable.

For each label i choose one win per occupied square. Keep a maximal
δ-separated subset S of those witnesses. A disk of radius δ meets
O(1) squares, so it suffices to bound the total sizes of these
subsets. Retain one last point per nonempty label for free. At
successive scales L=δ,2δ,4δ,… retain a maximal 2L-separated
subset of the current L-separated set, ending with a singleton.
For every removed point x choose a survivor y with

    L ≤ ‖x−y‖ < 2L.

If the diameter of the original S is at most 2M L, for a fixed
large constant M, count x for free. From the **first** such scale
onward at most O(M²) points of this label remain by separation.
Otherwise some z∈S satisfies d=‖z−x‖>M L. It need not survive.

## 2. A lifted triangle crosses one cut in many heights

Fix the removed point and these y,z. Write e for a coordinate
with |y_e−x_e|≥L/√2. Choose a grid line normal to e, spacing
L/8, crossing [x,y] at parameter λ∈[1/4,3/4]. Set

    θ = (z_e−x_e)/(y_e−x_e),      s_* = K L²/d²,
    w_x = 1−λ+s(θ−1),     w_y = λ−sθ,     w_z = s,      0≤s≤s_*.

Choose K≥1 sufficiently large in terms of c,C, then M sufficiently
large in terms of K. Since |θ|≤√2 d/L, both w_x,w_y are at least
1/8. The convex combination

    p(s) = w_x x + w_y y + s z

stays on the chosen line and within 3L of x. In the lifted graph
take the same combination of the heights and subtract φ(p(s)):

    u(s) = w_x φ(x) + w_y φ(y) + s φ(z) − φ(p(s)).

By Taylor expansion u(s) lies between c/2 and C'/2 times the
weighted variance of the three arguments, with C' an upper
Hessian bound. That variance equals

    w_x w_y ‖x−y‖² + w_x s d² + w_y s ‖y−z‖².

It is at most (4+5K)L² throughout, at most L² at s=0, and at
least K L²/8 at s=s_*. Thus

    0 ≤ u(s) ≤ C'' L²,              u(s_*)−u(0) ≥ L².                  (5)

For example K≥16(1+C')/c and M≥64K suffice (take C'≥c).
This works even if x,y,z are collinear in projection.
By affinity in the lifted argument, i wins by at least 1 along
this whole path for the scores g_j(p(s))+t_j u(s).

## 3. Packing on a line

Fix a scale and a whole grid line. Let v be the varying coordinate
of its point p, and use arguments

    Y = (√H v, √W u/L).

For every j write G_j(Y) for g_j(p)+t_j u with a common term
C₁ W v² added to make it convex, possible by (3). On all the
paths the marks Y+∇G_j(Y) lie in a rectangle with sides O(√H)
and O(L√W): this follows from (3),(5) and the first derivative
bounds O(H), O(W) in v,u. For two distinct winning labels at
arguments Y,Y', the supporting-plane inequalities give

    ⟨∇G_i(Y)−∇G_j(Y'), Y−Y'⟩ ≥ 2.

Hence their marks are separated by at least 2. On a **single**
path for i the second mark coordinate is

    √W u(s)/L + t_i L/√W.

By continuity and (5) choose at least a constant times L√W marks
at mutual distance ≥2, by spacing this coordinate alone. Here
L√W is bounded below by an absolute positive constant depending
on the choice of δ.

To control repetitions of the same label on the same line, color
its removed x's there so that points within 10L have different
colors. A bounded number suffices by L-separation. For two paths
of this label in the same color, their projections are separated
by at least 4L, since each stays within 3L of its x. Monotonicity
of the gradient of G_i shows that the mark distance is at least
the argument distance, hence at least 4L√H≳1.

In each color planar packing therefore allows O(√H L√W) marks.
Dividing by the number supplied by each path gives O(√H) removed
points per line. There are O(1/L) lines in both orientations
together, as active scales are bounded by the diameter of the
square. The total cost is

    O(m) + O( Σ_(L=δ,2δ,…) √H/L ) = O(m+√(HW)),

proving (4). Charging just one mark per path instead would lose
a logarithm in W.

## 4. From winners to strong nets

Consider traces having witnesses where every hit beats every miss
by at least 1 in (3). On any m-label restriction, for fixed s the
number of different nonempty traces of size ≤s is

    O_s( min{W m, m+E} ).                                              (6)

Indeed use δ with a sufficiently small constant to linearize φ at
each square center with score error ≤1/4. On a single square the
traces are then strict halfspace tests on the three coefficients
of the affine scores. On m' labels occurring in small traces
assigned to that square they number O_s(m') by the 3D halfspace
bound used in [dual span §1](dual-span.md). Summing gives O_s(Wm).
For the other bound sample each label independently with probability
1/2. Each counted (label, square) incidence gives a win in this
sample with probability at least 2^(−s): keep the label and remove
the other members of one such small trace. Apply (4) and take
expectations. No separation among simultaneous hits is needed.

For balls with (AD)²≤η use [dual span §2, equation (5)](dual-span.md)
on the constant number of center-query patch pairs. After removing
the common height, changing coordinates, and dividing by η, the
unit-gap scores there satisfy (3): the function is

    φ(x) = (√(1+D²‖x‖²)−1)/D²,

whose smallest Hessian eigenvalue is (1+D²‖x‖²)^(−3/2)≥3^(−3/2).
The argument also works when J is bounded by a larger constant,
by using smaller patches. The signs need only hold on the assigned
witnesses, not on the entire square.

For detail on the transfer, group heavy traces by sizes [l,2l)
with l doubling from the rounded-up threshold, and put q=n/l on
n labels. The sampling argument in [paired projections §1](paired-projections.md)
counts the members of a maximal l/2 symmetric-difference packing
by bounded-size traces on O(q) labels, using VC dimension at most
5 for the original labels lifted to (center, ‖center‖²−radius²).
Thus the packing size is O(min{W q, q+E}) by (6). Sample

    O(q min{log(2+W), log(2+E/q)})

labels with a sufficiently large constant. Each trace assigned to
a packing member meets it in at least a quarter of its size.
The same constant-size local net repair as in that argument costs
O(q) in expectation. Summing over geometric q up to O(R) gives
the last two terms of (1). The H, kR and VC bounds are from
[dual palette §1](dual-palette.md). The lower bound is unchanged:
[dual span §§3–4](dual-span.md) constructs the tiled witnesses
using the row lower bound of [Cao–Xiao–Zhao v2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2).
The tiled lower proof there uses only the size inequalities in
its (8), H≥W and the stated physical budgets, not (AD)²≤η.
The singleton lower handles the other cases. This proves (1).

Finally let J be unrestricted. Partition centers **once**, into
a constant number of pieces of diameter ≤εA, and divide the
absolute threshold among them. Work on each center piece
separately. Partition queries by cubes into O(J^(3/2)) pieces of
diameter ≤εD/√J. Use A and D/√J as the two budgets in the local
argument: their squared product is ≤η, and W,H can only decrease.
In particular B≤A still holds.

For any m-label restriction in the center piece, count small
traces across the query pieces by addition. On each query piece
remove labels covering all its queries, restoring these common
labels after counting. This adds at most one trace arising from
an empty remainder. Ignore labels missing the piece entirely.
The remaining labels satisfy the chart argument and (6), so the
packing bound for this center piece is O(J^(3/2)(q+E)). The
sample cost becomes O(q log(2+J+E/q)); the same summation proves
(2). This does **not** pay a separate net for each query piece.

## Reproduction

Run `python3 -B dual_triangles.py | diff -u DUAL-TRIANGLES-CHECK.txt -`.
The checks use exact rational arithmetic on lifted triangles,
including collinear witnesses, both cut directions, and degeneracy
controls. Rerun `python3 -B dual_span.py | diff -u DUAL-SPAN-CHECK.txt -`
for the physical lower examples. These are finite checks, not a
formal verification of the theorem.
