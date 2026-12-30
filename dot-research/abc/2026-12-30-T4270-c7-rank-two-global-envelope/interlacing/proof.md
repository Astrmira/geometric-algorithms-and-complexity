# Exact whole-axis hull-winding law for interlacing two-template envelopes

This generalizes the multiway jet-hull local unfolding to an
entire real-axis geometry for a natural two-template bank.
It identifies sharp linear extremal constants within that
coefficient-rank-two class.

## Theorem

Let f,g be real polynomials of respective degrees m,m+1 with
positive leading coefficients. Assume their roots are real,
simple, and strictly interlace, with one g-root below and one
g-root above the f-root range. For m=0 take positive constant
f and a positive-leading linear g. Consider a bank

```
p_i(t)=p_common(t)+a_i f(t)+b_i g(t)
```

and let h≥2 be the number of extreme vertices of the convex
hull of the distinct planar coefficient points (a_i,b_i),
counting the two endpoints of a segment as two vertices.

Across the whole real axis the support direction (f(t),g(t))
rotates **strictly monotonically through exactly (m+1)π**.
Consequently the literal strict upper-envelope word is the
corresponding sequence of hull-vertex traversals. If all b_i
are distinct, let R and L be the numbers of edges of the
right and left hull chains, respectively, in the (a,b)
plane, so R+L=h. Then the whole-axis run length is exactly

```
m even: 1+(m/2)h+R;
m odd : 1+((m+1)/2)h.
```

For all stocks with h≥2, including vertical extreme ties,
the sharp maximum is

```
m even: (m/2+1)h;
m odd : ((m+1)/2)h+1.
```

In particular, in the strictly interlacing quadratic/cubic
two-template class (m=2), the actual whole-axis maximum
is exactly 2h, hence 2N with all N coefficient points
extreme. This is a restricted coefficient-rank-two
theorem, not the unrestricted cubic envelope extremum.

## Proof of the monotone winding

Adding p_common does not change any score order. The maximum
of the remaining scores is the support function of the planar
convex hull at direction v(t)=(f(t),g(t)). The direction
is never zero because the two polynomials have no common
root.

Let z_1<...<z_m be the roots of f. Partial fractions give

```
g(t)/f(t)=λ t+c+Σ_j r_j/(t−z_j),
λ>0,  r_j=g(z_j)/f'(z_j)<0.
```

The residue signs follow from strict interlacing and positive
leading coefficients: at the j-th f-root the signs of
g(z_j) and f'(z_j) are opposite. Thus

```
(g/f)'=λ−Σ_j r_j/(t−z_j)² >0.
```

Equivalently the planar Wronskian
f g'−g f' is strictly positive away from the roots of f,
and at each f-root it is −g(z_j) f'(z_j)>0.
So the unwrapped polar angle of v(t) strictly increases
throughout the real axis. On each of the m+1 intervals between
the f-roots (including the tails), the ratio g/f increases
from −∞ to +∞. At finite poles this follows from r_j<0;
at the two tails from the positive leading ratio λ.
The sign of f is constant on each such interval, so the
direction traverses exactly one open angular half-turn
there. Across its endpoints the direction is vertical and
continuous. In total it moves through exactly (m+1)π.

## Hull traversal and sharp global count

A nonvertex coefficient point cannot be a unique strict
support maximizer (a nonvertex on an edge can only tie).
Away from edge-normal rays the supporting hull vertex is
unique; successive vertex changes occur at the edge-normal
rays in the angular order. The unique extreme-b labels when
the b_i are distinct are the two vertical-direction endpoints
of the right and left chains.

As t→−∞, the g-coordinate dominates and has sign
(−1)^(m+1); as t→∞ the direction approaches upward
vertical. The consecutive half-turns therefore alternate
between right-chain traversal from minimum b to maximum b
and left-chain traversal in reverse. If m is even,
the first and last are right-chain traversals, giving
m/2 full cycles and one extra right chain; if m is odd
there are exactly (m+1)/2 full cycles. Counting transitions
plus the initial run proves the exact generic formulas.

For an arbitrary nondegenerate hull with h edges, a full
open circular turn has at most h edge-normal events.
Any open halfcircle has at most h−1 outward edge normals:
if all h lay in one open halfcircle, a fixed vector would
have positive dot product with each. This contradicts the
zero sum of edge-length-weighted outward normals (rotate
the closed polygon's edge-vector sum by ninety degrees).
For a segment its two switch rays are antipodal, so the
same halfcircle statement holds with h=2. If an edge
normal equals the limiting vertical direction, excluding
the infinite endpoint only reduces the count. Since the
angle strictly increases, the assigned full turns and
remaining halfturn give the claimed general upper bounds.

For sharpness at any h, choose rational coefficient points
on a strictly concave right-boundary graph

```
b_i=i, a_i=−i²−i³/100,  i=0,...,h−1.
```

Every point is a hull vertex, every b is distinct, the
right chain has h−1 edges and the left chain just one.
The exact count formulas attain both maxima. One can take
rational strictly interlacing templates, for example g the
monic polynomial with roots 0,...,m and f=g'/(m+1).
A segment h=2 is already the expected m+2 runs. For
h=1 there is just one strict label.

## Connection to simultaneous contact splitting

Starting with a common order-m contact bank
p_i=p_common+a_i(t−τ)^m+b_i(t−τ)^(m+1), the universal
operator produces the two templates proportional to
P_m((t−τ)/e) and e P_(m+1)((t−τ)/e), where P_k is
the normalized derivative of the chosen real-rooted H.
These derivatives strictly interlace and satisfy exactly
the hypotheses of this theorem. Thus in this precise
two-template case the earlier local jet-hull unfolding
fits into a global monotone winding structure. The theorem
does not include arbitrary higher-jet residuals outside
this two-dimensional span.

## Independent exact physical controls

Two seven-point rational coefficient stocks are used:
the sharp right-chain stock above with h=7, and a
two-chain stock a=(18,−32,35,45,22,−31,−49), b=0,...,6
with h=5. For m=0,...,4 take the rational interlacing
templates f=g'/(m+1), g with integer roots 0,...,m, and
scale g by 1/7.

All pair differences are checked by exact rational Sturm
isolation and all complementary root cells, including
the two tails, are evaluated with exact rational arithmetic.
The predicted hull word is independently constructed by
monotone convex hull chains and compared to the entire
actual envelope word. The ten controls verify a total of
630 distinct simple pair roots and 640 cells, with
no hidden switches. Their run lengths are:

| m | sharp seven-vertex stock | two-chain five-vertex stock |
|---:|---:|---:|
|0|7|4|
|1|8|6|
|2|14|9|
|3|15|11|
|4|21|14|

In particular the cubic sharp stock has actual literal
word ABCDEFGABCDEFG, attaining 14 runs with seven labels.
Run `python check.py`.

For a general two-template bank without the strict
interlacing assumption one can still use the basic
convex-hull adjacency event bound O(d h) (away from a common
zero of both templates, changes are between adjacent hull
vertices and require a zero of their degree-≤d difference;
there are also at most d common-zero times), but the exact winding
constants above rely on the monotone interlacing
condition; they are not asserted for arbitrary template
pairs or arbitrary coefficient rank.
