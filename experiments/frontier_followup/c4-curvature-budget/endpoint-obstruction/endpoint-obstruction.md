# Why the endpoint balance step really needs regularity

Keep [the curvature-budget notation](../README.md). The threshold
μ=μ*(λ)=6−2λ²/3 is linear for C^{2,1}, 0<λ<3. What if the second
derivative has a strictly weaker modulus? We give a limitation of the
proof, **not** a superlinear net lower bound.

Let ω be any nondecreasing concave continuous modulus with ω(0)=0
and ω(t)/t→∞. For example even ω(t)=t log(e/t) near zero works.
There is one fixed g∈C^{2,ω}, |g′|≤λ, |g″|≤μ*, with:

1. No fixed intrinsic balance constant δ in (1) of the main note,
   even in arbitrarily short intervals at one endpoint.
2. Real translated ellipse pairs with private E,F,E,F alternations
   surviving the terminal coloring at every fixed positive resolution.
   More precisely, using actual private extrema l_H,r_H as anchors,
   the four selected marks are in the first θ-fraction for any
   prescribed θ>0, both T_H are positive, and
   T_E/d_E=T_F/d_F=Y for a **single fixed** Y>0 in the normalized
   chart. The four marks can have strictly positive normalized
   distances to their respective left anchors tending to zero.
   Consequently no finite list of cuts at fixed positive multiples
   of T_H, or fixed relative positions determined by the common
   ratio Y, can replace the cut in §3 uniformly. This also applies
   to any finite list of fixed positive multiples of T_H in the
   original coordinates.

This obstruction uses only two columns; a different coloring, a
multi-column argument, or a direct packing bound might still work.

## 1. Concentrated curvature gaps

Write m=μ*(λ)>0. Choose a rapidly decreasing sequence of widths
w→0 and put

    D=w ω(w),      l=(w²D)^(1/4).

Thus w/l→0, l²/D→0. Take the intervals [l,2l] disjoint with
successive l's smaller by factors ≥4. On [l,l+w] place the tent
of height ω(w) vanishing at both endpoints, zero elsewhere.
Let P be the sum of these disjoint tents. Each extended tent has
increment ≤2ω(h) over distance h, by concavity; the same holds
for P since it is their pointwise supremum with zero. On a short
right interval prescribe

    g(0)=0,       g′(0)=−λ,       g″(s)=m−P(s).

Take the first width small enough that m/2≤g″≤m and g′ stays
negative. These are the claimed budgets. The intrinsic defect
h=6−2g′²/3−g″ is comparable to s+P(s), since λ+g′ is between
ms/2 and ms. Hence −U′ is also comparable to s+P(s). For
s_F=l, s_E=2l, the secant S satisfies

    U_F−U_E ≍ D,       0 < S−U_E = O(l² + D w/l) = o(D).        (5)

Indeed on the intervening interval A′ is between positive
constants. A unit of drop at z contributes proportionally to
(z−l)/l to the mean above U_E, up to constants. The tent is
within w of the left endpoint. This proves part 1. The location
of the tent matters: here it is specifically the weight on the
later returning label F which goes to zero.

## 2. Turning the bias into real private alternations

Normalize by E, so its semiaxes become 1 and F's tend to 1.
This multiplies U, S by the same factor tending to 1; differences
in (5) retain their orders. Write

    e = sqrt(D (S−U_E)),       η = w/l.

Then S−U_E=o(e), e=o(D) and η→0. On E's upper unit-circle
graph take three abscissae

    r₁=z,        r₂=z+η e,         r₃=z+e.

We can choose z tending to the unique positive z₀<1 where the
squared circle slope equals U(0)>0, so that these three points
also lie on a translate of F. Indeed move z in a short closed
neighborhood of z₀. At the left end all chord slopes squared are
below S, and at the right end all are above S, for small enough
widths. The products of A m_ij²+B for E and F thus exchange
strict order, since the factor differences are
(A_E−A_F)(m_ij²−S). Equality by continuity suffices: applying
F's area-preserving diagonal map to the three points yields a
triangle of the prescribed circumradius, by the same product
identity as in §2 of the main note. Its circumcenter determines
the translation. Any such z tends to z₀ by the slope bounds.

The center tends to zero even for these unequal spacings. For
the transformed circle graph Q(x) the center c solves the two
equations obtained by taking first and second divided differences
at the nodes of

    Q(x)·c = |Q(x)|²/2 + constant.

Use the first two nodes for the first difference. The coefficient
rows tend to Q₀′(z₀), Q₀″(z₀)/2 for the limiting unit circle graph
Q₀, independent by nonzero curvature. Both right sides tend to
zero by smooth convergence and the divided difference mean value
theorem. Thus all intersections are on the upper graphs, with
lower arcs uniformly below throughout a common chart.

Here A_F<A_E and both slopes are negative, so on a short common
chart (f_F−f_E)‴>0 by the derivative comparison in §2 of the main
note (it uses only the three zeros). The signs are exactly
−,+,−,+ across the roots, by the interpolation remainder. Choose

    l_E=z−2ηe,   p_E=z−ηe,     q_E=z+2ηe,
    l_F=z+ηe/4,  p_F=z+ηe/2,   q_F=z+2e.

At each indicated abscissa take the ordinate halfway between the
graphs. These are strict private members of the designated labels.
In particular the chosen p_E,p_F,q_E,q_F alternate. By the same
long-chord estimate as (4) of the main note, with two roots within
O(ηe) of each left anchor and the third at distance (1+o(1))e,

    S−κ_E ≍ e,       S−κ_F ≍ e.

It follows from (5) that T_E=U_E−κ_E ≍ e and
T_F=U_F−κ_F ≍ D. Choose a single Y greater than twice the uniform
upper bound on T_E/e. Set d_H=T_H/Y and r_H=l_H+d_H. Then for all
sufficiently small widths,

    q_E < r_E < r₃,           r₃ < q_F < r_F.

So r_E and r_F are true private right anchors as well, again
using the midpoint ordinates. All eight points stay in the same
chart since D→0. These are the actual extrema on this input.
One may add further private guards just outside each anchor
within the same sign interval if trimmed ranks are desired.
The selected marks now satisfy

    0 < (p_H−l_H)/d_H < (q_H−l_H)/d_H → 0

for both H, proving part 2. A fixed finite collection of positive
multiples of T_H in the original coordinates still misses the
selected intervals, since both diagonal normalization factors
tend to one.

The optional `python3 -B endpoint-check.py` checks the dyadic
budgets for a square-root modulus and both scales of (5) by
exact polynomial integration of the defect. It does not use
floating intersections or claim a net-size lower bound.
