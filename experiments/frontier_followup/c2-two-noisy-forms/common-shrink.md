# One common shrinkage per scale removes the dual product restriction

In the [dual interval model](moving-lifts.md), select from N labelled
open balls in three dimensions so as to cover every listed query of
depth ≥N/R. Centers have diameter ≤A, queries have diameter ≤D,
0<A,D≤1, R≥2, and every ball-query distance differs from the radius
by at least η, 0<η≤1/64. Radii belong to a prescribed interval of
length B≤A in [1,2]; at most k distinct values are allowed (possibly
k=∞). Let F denote the worst minimum number selected. Write

    P=AD,  H=1+P/η,  J=1+P²/η,  W=1+BD²/η,  U=J+W,  E=√(HU).

**Theorem.** Without any restriction on the parameters beyond the
ones above,

    F ≤ C min{H, R log(2R), R log(2+U), R log(2+E/R)}.                (1)

Thus for W≳J, including all B≥A², **with no limit on k**,

    F = Θ(min{H, R log(2R), R log(2+W), R log(2+√(HW)/R)}).          (2)

With W≳J and √(HJ)=O(R), the same formula holds for all k with
one additional term kR inside the minimum. The upper bounds also
hold for any subset of the interval. The lower bounds use chosen
radii, not every prescribed discrete subset.

For example, take D=1, A=R^(−1/4), η=R^(−27/20), B=R^(−9/20).
Then H≍R^1.1, J≍R^0.85, W≍R^0.9. Here J²/H≍R^0.6 while E≍R:
the old [moving lift](moving-lifts.md) left a full logarithmic
factor, whereas the cost is Θ(R). Multiplying B by (log R)² gives
Θ(R log log R) for unrestricted k. When J≫W we do not claim the
superlinear lower with J in place of W. This is not a proof of a
short-coordinate primal lower bound.

The improvement is an exact spherical substitute for the approximate
lift. Put three winning witnesses of a label onto its actual sphere.
The power difference against each other label is affine in space.
Taking a convex combination preserves the comparison, and subtracting
the variance from every **squared** radius puts the combination back
onto the winning sphere. On each cut at a given scale we can prescribe
the very same variance for every label. Packing then takes place in
just one coordinate.

## 1. Charts and the needed incidence bound

As in [dual span §2](dual-span.md), split centers and queries
separately into constantly many patches of diameter ≤εA and ≤εD,
with ε≤1/64. Divide the threshold over center patches and unite the
nets for all patch pairs. For one pair, skip labels missing every
query; a label covering every query suffices alone. Translate one
query to zero and rotate a remaining center to the positive vertical
axis. Write centers as (w_i,z_i), queries as (Dx,l). We have
‖w_i‖≤εA, ‖x‖≤ε, z_i>1/2 and |z_i−z_j|≤ε. Denote by r_i the
radii. Set

    S_i(x,t)=√(r_i²−t−‖w_i−Dx‖²),       f_i(x,t)=S_i(x,t)−z_i.

At t=0 hits beat misses by at least 2η in f: the comparison is with
−l and moving vertically to equality costs at least η. All square
roots used below on [−1/8,1/8]², 0≤t≤1/16, are between 1/2 and 2.

A **win** is a point ‖x‖≤ε at which f_i(x,0) beats all remaining
competitors by at least η. For any restriction to m labels, put
a square grid of side δ≍c₀/√U on x with consistent boundary ties.
We prove that the number of incidences of labels with squares
containing one of their wins is

    O(m+√H/δ).                                                         (3)

Here and below c₀ is an appropriately small fixed constant.

## 2. Lifting three witnesses by a common amount

For each label take one win per occupied square, then retain a
maximal δ-separated subset. Each retained witness accounts for O(1)
squares. Apply the hierarchy of [dual triangles §1](dual-triangles.md):
at scales L=δ,2δ,… retain a maximal 2L-separated subset of the
current L-separated set. One last point per label is free. Once
the diameter of that label's original subset is ≤2ML, with
M=8192, all remaining removals for it cost O(M²) in total, by
separation at the first such scale.

Every other removed x has two more wins y,z of the same label i,
with L≤‖x−y‖<2L and d=‖z−x‖>ML. Indeed y is a retained neighbor
and z may come from the original subset. Choose a coordinate e with
|y_e−x_e|≥L/√2 and a grid line of spacing L/8 normal to e crossing
[x,y] at a parameter λ∈[1/4,3/4]. On this cut use the weights

    θ=(z_e−x_e)/(y_e−x_e),        0≤s≤128 L²/d²,
    a_x=1−λ+s(θ−1),       a_y=λ−sθ,      a_z=s.

Since |θ|≤√2 d/L, a_x,a_y≥1/8. The projection p=Σ a_b b, with
b running over x,y,z, stays on the cut and within 3L of x.

For each b put X_b=(Db,−f_i(b,0)) on sphere i. For any competitor
j, its power π_j(X)=‖X−(w_j,z_j)‖²−r_j² satisfies

    π_j(X_b)=(f_i(b,0)−f_j(b,0))(z_j+f_i(b,0)+S_j(b,0)) ≥ η/2.

In fact z_j+f_i(b,0)≥S_i(b,0)−ε>0. Write

    X=Σ a_b X_b,        V=Σ a_b ‖X_b−X‖².

By the variance identity, π_i(X)+V=0 and π_j(X)+V≥η/2. Moreover

    D‖b−b'‖ ≤ ‖X_b−X_b'‖ ≤ 2D‖b−b'‖,

by the cap slope bound on ‖b‖≤ε. In the pairwise form
V=Σ_{b<b'} a_b a_b' ‖X_b−X_b'‖², the value at s=0 is at most
4D²L², whereas at the other endpoint just the x,z term contributes
at least 16D²L². By continuity we can prescribe

    V=t_L=8D²L².

This is ≤1/16 since L<d/M. Shrink every squared radius by t_L.
Then X lies on the lower cap of i at Dp: writing X=(Dp,l_*),
we have z_j−l_*≥1/2−ε for every j, and l_*=−f_i(p,t_L).
Factoring the power against j again, the second factor is at most
ε+4. Thus at the common height t_L,

    f_i(p,t_L)−f_j(p,t_L) ≥ η/10     for every j≠i.                   (4)

The normalization by D is identical for every label and every
lift. No assumption on a ratio of P, J and H was used.

## 3. Packing on the cut

Freeze L and the whole cut line, parametrized by its other coordinate
v. For a common reference radius r₀ in the interval subtract
√(r₀²−t_L−D²‖p‖²) from every f_i(p,t_L), and divide by η.
These normalized scores have first and second v derivatives O(H).
Indeed the square root and its mixed derivatives in w_i,r_i and
the physical argument Dp are bounded on the patch, and
‖w_i‖+|r_i−r₀|≤2A. Each v derivative also gives a factor D.
Add a common C H v² to make all functions G_i convex.

At the point v of each charge mark √H v+G_i'(v)/√H. For different
labels charged at v,v', (4) and convexity imply

    (G_i'(v)−G_j'(v'))(v−v') ≥ 1/5.

Their marks are separated by an absolute constant on an interval
of length O(√H). For the same label, color its removed points on
this cut so that points within 10L get different colors. Boundedly
many suffice by L-separation. In one color the projections of
repeated charges are ≥4L apart, so mark distances are ≥4L√H by
monotonicity. This is bounded below since L≥δ and U≤2H. Each
cut therefore costs O(√H); summing O(√H/L) over the scales gives
(3), including the free O(m) charges.

## 4. Small traces and nets

In each δ-square at t=0 use the common chart
y=Dx/√(r₀²−D²‖x‖²), whose image there has diameter O(Dδ).
As a function of y the difference

    √(r_i²−‖w_i−r₀ y/√(1+‖y‖²)‖²) − r₀/√(1+‖y‖²)

has Hessian O(A²+B). At (w,r)=(0,r₀) it vanishes and its
w derivative there is y, with zero Hessian. Taylor in w at
r₀ and the mean value theorem in r give the bound by smoothness.
Consequently after subtraction of that common term, linearization
in y on the square costs at most C(A²+B)D²δ²≤η/4. The intercept
−z_i is free. Every required trace survives as a strict halfspace
test on the three affine coefficients.

For any fixed s the linear 3D halfspace shallow-trace bound on
the labels appearing in traces of size ≤s per square, followed
by half-sampling as in [dual triangles §4](dual-triangles.md),
now gives

    O_s(min{U m, m+E})

nonempty traces of size ≤s on any m-label restriction. Explicitly,
each incidence of a label with a square witnessing such a trace
becomes a win with probability ≥2^(−s) by keeping the label and
deleting every other member of one witnessing trace. Apply (3) in
expectation. The other estimate counts all O(U) squares separately.

The same VC packing and local repair argument as in that section
gives O(q min{log(2+U),log(2+E/q)}) per size band [n/q,2n/q)
on n labels; the packing has size O(min{Uq,q+E}) by restriction
to O(q) labels. Sum geometrically up to q=O(R). The H and VC
bounds in (1) are unchanged from [dual palette](dual-palette.md).
This proves (1).

When W≳J the lower in (2), also with an extra minimum term kR
for finite k, is exactly the tiled construction of
[dual span §§3–4](dual-span.md). Its conditions (8) use H,W,R
only; no step of that lower requires P²≤η. Its combinatorial
ingredient is [Cao–Xiao–Zhao v2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2).
For finite k and √(HJ)=O(R) the kR upper follows by the grouping
and concavity argument at the start of [moving lifts](moving-lifts.md),
using [equal tangent](equal-tangent.md) on each group. This proves
the stated matching orders.

## Reproduction

Run `python3 -B common_shrink.py | diff -u COMMON-SHRINK-CHECK.txt -`.
The rational checks exercise both cuts, unequal competing radii,
the full three-dimensional variance, loss under projection, and
budgets with unbounded J²/H. They do not verify the asymptotic net
argument.
