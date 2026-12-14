# C1: rational profiles, including narrowing horns and surfaces of revolution

This extends [128](../../../notes/128_separated_polynomial_scales.md)
beyond polynomial cylinders. No common aspect ratio, fixed lower radius,
bounded profile derivative or separation of the queries from tangency is
required. The result concerns *all* balls on these placements, not a
restriction to a particular witness dictionary.

Take N planar parameter pairs, allowing repeats. Test

    P(x)/D(x) + Q(y)/E(y) < 0,

with real polynomials of degree ≤b. Numerators vary arbitrarily; the
denominators are fixed across queries, nonzero on the corresponding
sample coordinates, and may change with N. For x require the span condition
of [127](../../../notes/127_axis_ellipse_scales.md) on x and also on
1/(x−a), omitting x=a, for each real part a of a complex root of D.
Require the analogous conditions for y,E. That is, log(maximum difference
divided by minimum positive difference) ≤ N^C on each list; take ratio
one on a constant list. Then, with L=ceil(log₂(2N)), J=log₂(2L),

    Σ_{r=1}^N τ_r / N = O_{b,C}(L²/J^(1/64)).

Thus in every fixed polynomial threshold window some threshold misses
the full logarithm. One may combine boundedly many patches with separate
coordinates and denominators satisfying these bounds with the same N.
The rational-coordinate case with polynomial bit budgets on parameters
and denominator coefficients is automatic: each root has magnitude
≤2^poly(N) by the elementary polynomial root bound and each a is a
root of the nonzero polynomial Res_z(D(z),D(2t−z)) after clearing
denominators, of bounded degree and polynomial bits. For rational x≠a,
apply the same root bound to the reciprocal of the translated polynomial
after dividing out any zero roots. Thus all nonzero |x−a| are between
2^−poly(N) and 2^poly(N); reciprocal differences now follow by subtraction.

## Why arbitrary rational tails need only finitely many charts

Work with f=P/D. Partition the x-axis into nearest-projection cells for
the distinct real parts of the roots of D, assigning ties consistently.
A constant D needs only the polynomial argument of 128. Single projections
x=a are separate strips. On one side of a cell set t=|x−a|>0. For every
root z, t≤|x−z|, and |a−z|≤2|x−z|, so

    |x−z| ≍ max(t,|a−z|).

Consequently on any interval of t-aspect ≤2 within this cell the
absolute denominator varies by a bounded factor depending only on b,
even if a nearly-real pair of poles approaches the sample. Translate
and reflect to write D=Σ d_j t^j, P=Σ p_i t^i in this chart.

Fix a sufficiently large constant K depending only on b, say
100(b+1)^4. Split where the largest absolute denominator monomial is
not K times each of the others. This exceptional part is covered by
O_b(1) intervals of aspect ≤2: two comparable nonzero monomials force
t into a ratio at most K². Use the same treatment below for numerator
ties. More explicitly, cut at all endpoints of these pairwise comparability
intervals, subdividing those intervals geometrically, and use the
bounded-aspect treatment wherever a tie interval applies. On remaining
intervals with dominant denominator index j replace P by P−(p_j/d_j)D;
this merely subtracts a constant from f. If this vanishes the test is
constant on this axis. Otherwise split again for the modified numerator.
On the remaining intervals the dominant index i of the modified numerator
is unequal to j. Differentiating the quotient,

    |df/dt| ≍ |p'_i/d_j| t^(i−j−1),

where p'_i denotes the modified coefficient. Indeed in P'D−PD' (here
the prime denotes differentiation) the dominant pair has multiplier
i−j of magnitude ≥1, while the sum of the other terms in units of
|p'_i d_j| t^(i+j−1) is ≤ b(b+1)²/K. Thus no logarithmic derivative
regime survives. If i>j keep s=t; otherwise take s=1/t. Altogether on
each resulting interval, either the original denominator is comparable
throughout in the translated positive coordinate, or

    |df/ds| ≍ B s^(m−1),  B>0, 1≤m≤b.

In the second case the derivative has a fixed sign. In the first cut
into monotonicity intervals using the derivative numerator. The number
of pieces is bounded even though their endpoints can depend on the
query. Crucially the **coordinate lists** used for sorting and scales
do not depend on it: only translations, signs and the above reciprocals.
Work on the finite sample hull inside each piece, so no pole is included.
A singleton coordinate or a constant axis costs just interval/rectangle
tasks.

## Transfer to the separated-polynomial proof

For clarity these are the two analytic inputs used in 128, on **every**
subinterval [u,v] of a strictly monotone piece:

1. sup |f'| ≤ O_b(1) |f(v)−f(u)|/(v−u).
2. Starting at any o and moving in either direction, the absolute
   increment at distance h>0 is within bounded factors of B' h^k,
   with positive k from a fixed finite list and O_b(1) changes of
   formula. B' may depend on the query, origin, direction and piece.

For the power derivative case integrate s^(m−1). The secant magnitude
on [u,v] lies between constant multiples of B v^(m−1)/m and B v^(m−1).
For a decreasing-coordinate move the increment is therefore comparable
to B o^(m−1)h, and for an increasing-coordinate move to
B max(o,h)^(m−1)h. For a comparable denominator, normalize the interval
to [0,1], divide the denominator by its maximum magnitude there and
normalize f to monotone range [0,1]. Both new numerator and denominator
are bounded by one, hence have bounded coefficients and derivatives by
interpolation, and the denominator stays away from zero. This proves 1.
For 2 clear the denominator of f(o±h)−f(o), writing the result as
a polynomial Σ c_i h^i without constant term divided by D(o±h).
On [0,h] that polynomial is bounded by O_b(|D(o)|) times the increment
at h, by monotonicity. Interpolation and the triangle inequality compare
the increment to max_i |c_i|h^i/|D(o)|, as required.

Now apply the proof of 128 §§1–3 separately for each chart pair.
Input 1 gives its central rectangle after truncating each monotonicity
interval. On each arm the anchored increments G,H in §2 have input 2,
so H^(-1)(G(h)) is comparable to a constant times h^(i/j) on boundedly
many consecutive pieces (positive integer powers i,j≤b). This is
exactly the scale comparison of §3, including the positive time gap.
The suffix comparison on the full monotone rectangle and the common
prefix upper-boundary comparison remain valid: clearing the fixed-sign
denominators leaves bounded-degree algebraic curves, with the same
shared-factor convention as 128 §1. Piece endpoints just clip intervals;
the suffix uses the whole monotone piece up to its right endpoint,
not a cut through its interior. Reflections/swaps and chart choices
cost only a constant number of copies of the rank trees. Trace counts
remain polynomial by clearing denominators (or by bounded-dimensional
linear lifting). These are all uses of polynomiality in that transfer.
For patch unions, if r points are hit then one of k patches supplies
at least ceil(r/k); summing the resulting net sizes and then over r
costs only a constant factor for bounded k. For small patches one can
also pad to N with repeated parameter pairs, which cannot increase
the required number of distinct labels after projection.

## Three-dimensional consequences

Take any bounded-degree rational meridian (ρ(t),z(t)), ρ>0 at sampled
parameters. Put points at

    (ρ(t)(1−u²)/(1+u²), ρ(t) 2u/(1+u²), z(t)).

A second angular chart covers the omitted meridian. For center (p,q,w)
and radius R divide the ball power by ρ(t). The separated terms are

    (ρ²+(z−w)²+p²+q²−R²)/ρ,   −2[p(1−u²)+2qu]/(1+u²).

The denominators are query-independent. Points with ρ=0 are on a line
and cost linear-order nets. This covers cones, circular cylinders,
rational horns, ring tori and rationally parametrized spheroids, subject
only to the chart precision above. More generally one may replace ball
power by any scalar multiple of squared norm plus any affine form.
Therefore inversions, similarities and their finite compositions on
the placement preserve the conclusion: substitution through inversion
about zero and multiplication by positive squared norm simply exchange
the squared and constant coefficients. No bound is needed on the
inversion parameters; avoid poles at the sample. Rational generalized
cylinders (x,f(y),g(y)) are another direct example. Nothing here
controls arbitrary free three-dimensional samples.

Run python3 -B check.py for exact algebraic controls. The asymptotic
estimate depends on the transfer above, not numerical experiments.
