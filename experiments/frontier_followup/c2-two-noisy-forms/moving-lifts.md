# A radius-dependent lifting for the dual ball-net transition

Use [dual triangles](dual-triangles.md): select **input open balls**
covering queries of depth ≥N/R, with center diameter ≤A, point
diameter ≤D, 0<A,D≤1, physical clearance ≥η on all pairs,
0<η≤1/64, and radii allowed in an interval of length B≤A in
[1,2]. At most k different radii may be used, with k=∞ permitted.
Let F be the worst minimum size. Set

    P=AD,   H=1+P/η,   J=1+P²/η,   W=1+BD²/η,   U=J+W,   E=√(HU).

**Theorem.** If J²=O(H), then

    F ≤ C R min{ log(2+U), log(2+E/R) }.                               (1)

More generally, with no restriction on J,

    F ≤ C R log(2+J²/H+E/R).                                           (2)

Thus J²=O(H) and E=O(R) suffice for linear cost even with
unbounded radius complexity and unbounded J. With k=∞,
J²=O(H) and W≳J we have the **exact order**

    F = Θ( min{H, R log(2R), R log(2+W), R log(2+√(HW)/R)} ).         (3)

This extends the earlier interval law beyond bounded J. The
lower is the existing [dual span §§3–4](dual-span.md) tiling:
its size tests (8) do not require P²≤η, as noted in
[dual triangles §4](dual-triangles.md). The H and VC bounds are
unchanged. For finite k the same lower with one extra minimum
term kR holds. When additionally √(HJ)=O(R), grouping labels by
radius and applying [equal tangent](equal-tangent.md) supplies
that kR upper too: divide the absolute threshold equally among
the groups, each of relative parameter r_i=kR n_i/N. For r_i<R
the bound there need not be linear in r_i, but summing
r_i log(2+√(HJ)/r_i) by concavity costs O(kR), since Σr_i=kR
(pad missing groups with zero). Skip r_i<1 and round 1≤r_i<2
up to 2 at constant factor.

For example, with D=1, A=R^(−1), η=R^(−2.4), B=R^(−1.8)
one has H≍R^1.4, J≍R^0.4, W≍R^0.6 and F=Θ(R). The earlier
unrestricted-J bound R log(2+J+√(HW)/R) allowed Θ(R log R).
We do not prove the lower in (3) for all discrete prescribed
palettes, or with W replaced by J when J≫W. Nothing here
concerns selecting points.

## 1. A separate convex lift for each slope

First assume P√H is sufficiently small. Partition into constant
patches and use exactly the coordinate chart of
[equal tangent §1](equal-tangent.md), except that r₀ in the
change of variables is a common reference in the interval:

    v = D x/√(1+D²‖x‖²/r₀²),        ρ₀=1/r₀,         x∈[−1/8,1/8]².

At a center (w_i,z_i) of radius r_i use the parameters

    ρ_i=1/r_i,    q_i=w_i/√(r_i²−‖w_i‖²),     b_i=D q_i/η,
    t_i=D²(ρ₀−ρ_i)/η.

Thus ‖q_i‖≤C εA, ‖b_i‖=O(H), |t_i|≤W. Use the score

    g_i(x)=a_i+[f(q_i,ρ_i,x)−f(0,ρ₀,x)]/η,
    f(q,ρ,x)=[S(V(q)−ρ v)−S(V(q))]/ρ,
    V(q)=q/√(1+‖q‖²),             S(y)=√(1−‖y‖²).

Here a_i=(√(r_i²−‖w_i‖²)−z_i)/η. These are the exact cap
heights divided by η up to a common subtraction. All hits beat
all misses by at least 2.

The lift for slope q is

    φ_q(x)=−D^(−2) ∂_ρ f(q,ρ₀,x).

All x derivatives through order two of φ_q and its q derivative
are bounded. The Hessian in x is uniformly positive definite:
at q=0 the function is

    (r₀²/D²) (√(1+D²‖x‖²/r₀²)−1),

so this follows for all q in our patches by choosing ε small.
For any labels i,j write β=b_i−b_j, t=t_i−t_j, h=g_i−g_j.
We claim

    h(x)=a_i−a_j+β·x+t φ_(q_i)(x)+e_ij(x),
    ‖e_ij‖_(C²) ≤ C P (‖β‖+|t|).                                    (4)

To check this, Taylor expand f in **v**:

    f(q,ρ,x)=q·v + (ρ/2) vᵀ∇²S(V(q)) v + O(D³).

The remainder is O(D³) also after up to two derivatives in
each of x,q,ρ by the integral remainder on this smooth compact
domain. This proves the asserted regularity of φ_q and in
particular ‖∂²_ρ f‖_(C²_x)=O(D³). For the same q_i, varying ρ
from ρ_j to ρ_i therefore leaves error
O(B D³ |ρ_i−ρ_j|/η)=O(P |t|) after the displayed linear term.
For the change from q_j to q_i at ρ_j, the q derivative at
(0,ρ₀) is exactly D x, and its changes are O(D²(A+B)) in
C²_x by the same expansion. This gives O(P‖β‖), proving (4).
Using the **inverse** radius instead of the radius killed the
second derivative of the quadratic term in v. Using the chart
of the winning slope avoids a large anisotropic error when A≫D.

Taking the comparison parameters (0,ρ₀) also gives

    ‖∇g_i‖≤C H,             ‖∇²g_i‖≤C U,                              (5)

since P H≤J and W≤H.

## 2. A nearly winning triangle

We prove the bound O(m+E) on incidences of m labels with squares
of side δ≍c₀/√U containing unit-gap wins. Repeat the nested
separated subsets, free last points and free diameter-scale
charges of [dual triangles §§1–2](dual-triangles.md). For
a remaining removal at scale L let x,y be its two wins of i,
L≤‖x−y‖<2L, and z a third win at distance >M L from x.
Take the cut there and the exact same barycentric path
p=Σ w_a a, a∈{x,y,z}, using the lift φ_(q_i) for **this**
removed point. Its properties are

    w_x,w_y≥1/8,      Σ w_a ‖a−p‖² ≤ C L²,       ‖p−x‖≤3L,
    u=Σ w_a φ_(q_i)(a)−φ_(q_i)(p) ∈ [0,C L²].

Along this cut u varies continuously over a range of length
at least L². All constants are uniform because the Hessian
bounds are uniform. Denote by h' the tangential derivative on
the cut. For every competitor j we have

    h(p)+t u ≥ 1−C P L² (|h'(p)|+|t|).                               (6)

In fact the weighted average of h at x,y,z is at least
1+|h(x)−h(y)|/8 since each has gap ≥1. By (4) the error
in replacing that average by h(p)+t u is ≤C P L²(‖β‖+|t|).
The chord direction and the tangent of the cut make an angle
bounded away from 0 and π. Bounding the two corresponding
components of β by (4) gives

    ‖β‖ ≤ C ( |h(x)−h(y)|/L + |h'(p)| + |t| + P ‖β‖ ).

Here the chord component uses the endpoint difference, and
the tangent component uses the derivative at p. Absorb the
last term and then the chord cost into the surplus 1/8 term,
using small P. This proves (6) even when the projected chord
itself is not winning.

## 3. Stability of the marks

On a whole cut line use the varying coordinate v of p and
arguments Y=(√H v, √U u/L). Now the comparisons are between
the **same functions for all labels**, regardless of which
φ_q produced the argument:

    G_i(Y)=g_i(p)+t_i u+C₁ U v².

By (5), U≤2H and a suitable common C₁, these are convex with
uniformly bounded Hessian in Y. In these variables the right
side of (6) is at least

    1−C P √H ‖∇G_i(Y)−∇G_j(Y)‖,

since L≤1 and the two derivative differences are h'/√H and
t L/√U. Take arguments Y,Y' on the paths for different labels
i,j. Put a=‖Y−Y'‖ and b=‖∇G_i(Y)−∇G_j(Y')‖. Each of the
same-argument gradient differences is ≤b+C a by the Hessian
bound. The two supporting inequalities and (6) give

    ⟨∇G_i(Y)−∇G_j(Y'), Y−Y'⟩ ≥ 2−C P √H (a+b).

The squared distance between marks Y+∇G_i(Y), Y'+∇G_j(Y')
is thus at least a²+b²+4−C' P √H (a+b), greater than 1
for P√H sufficiently small. This is why the two positive
squares must be kept.

For the same label use monotonicity as in
[dual triangles §3](dual-triangles.md). Each path supplies
Ω(L√U) separated marks because the second mark coordinate
is √U u/L+t_i L/√U. The rectangle of marks on the line has
side lengths O(√H), O(L√U), so after the same bounded coloring
for repetitions, there are O(√H) charges per line. Summing
O(√H/L) over the geometric scales gives O(E), proving the
incidence bound. Linearization on the δ squares by (5) and
the half-sampling step there give

    O_s( min{U m, m+E} )

nonempty traces of restricted size ≤s. The VC packing and repair
argument in [dual triangles §4](dual-triangles.md) gives (1)
under our smallness condition.

## 4. All product sizes

For J²≤C₀ H we have P√H≤J/√H≤√C₀. Subdivide query patches
further by a sufficiently large constant depending only on C₀
and decrease D accordingly. This makes P√H sufficiently small,
without increasing W,H,J; the center budget A is unchanged.

For unrestricted J use instead the query budget
D'=c D/(1+J/√H) with small absolute c. Then (AD')√H≤c,
and O((1+J/√H)³) small query patches suffice. Keep a **constant**
center partition fixed and count shallow traces across query
pieces by addition, as in the final paragraphs of
[dual triangles §4](dual-triangles.md). Thus in a size band
with relative parameter q the packing bound is
O((1+J/√H)³(q+E)). Its logarithmic sample and repair cost
is O(q log(2+J²/H+E/q)), giving (2) after summing bands.

## Reproduction

Run `python3 -B moving_lifts.py | diff -u MOVING-LIFTS-CHECK.txt -`.
The checker imports interval arithmetic from `equal_tangent.py`.
These rational interval checks exercise the inverse-radius lift,
two different slopes, small slope differences, and the sign
of the lifted comparison. They do not replace the limit-free
bounds in the proof.
