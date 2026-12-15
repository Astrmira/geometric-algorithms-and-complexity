# Which fixed ruled surfaces attain the inverse-Ackermann cost?

For a fixed semialgebraic family of affine lines
u(t)+y v(t) in ℝ⁴, y∈ℝ, v(t)≠0, subdivide the parameter set
into points and open intervals where both vectors are real analytic.
This is possible by univariate semialgebraic decomposition. Assume
the family is nonempty. With arbitrary finite labelled samples and
affine halfspace tests at threshold N/R:

* If on **every** open piece the lines all lie in some affine 3-flat
  (allowed to depend on the piece), the worst order is Θ(R) for
  infinitely many distinct lines and Θ(1) otherwise.
* If **one** open piece is not so contained, the worst order is
  Θ(R α(R)). In fact this holds already on any open rectangle in
  that parameter piece times the y-axis.

The upper bounds are respectively the 3D halfspace result used in
[the two-form note](README.md) and [the ruled-surface theorem](ruled-surfaces.md).
For finitely many distinct lines take extreme labels per line. To see the linear lower bound with infinitely many lines,
the map (t,y)↦u(t)+y v(t) has rank two somewhere:
otherwise v' and u' are everywhere parallel to v, so the line is
constant on each analytic piece. Project onto two coordinates
giving rank two. The projected image contains an open disk, so
choose ⌊R⌋ rows projecting to distinct points of a small circle
and isolate them individually by affine signs in that projection.

Here is the nonflat lower bound. Homogenize U=(1,u), V=(0,v),
and set L(t)=span(U(t),V(t)) in ℝ⁵. Their sum throughout the
interval has dimension five, also on every open subinterval by
analyticity. Choose four parameters so for every nonempty subset
S of them the sum of their L's has dimension ≥|S|+1. Indeed for
any one subset one may choose successively, gaining a dimension
until reaching five. A nonvanishing witness minor gives an open
dense choice by analyticity. Intersect finitely many such sets.

For a generic functional a the four intersections L(t_i)∩ker a
are independent lines. To prove it, a finite family of vector
spaces admits independent representatives if every subfamily
spans at least its cardinality. For completeness induct on size:
if a proper nonempty subfamily is tight solve it first and use
the quotient by its sum on the rest; without such a subfamily
choose any nonzero first representative and quotient by it.
The singleton case is immediate. Our four spaces satisfy this
criterion even with any one space duplicated. Thus generically
four representatives are independent and their span contains
none of the four spaces: for each space the extra independent
representative witnesses a nonzero minor, and finitely many open
dense requirements can be met together. Take a killing their
span. Independence of intersections is witnessed by a minor of
the four columns

    H_a(t_i)=(a·V(t_i))U(t_i)−(a·U(t_i))V(t_i).

This is polynomial in a, proving the generic assertion.

Choose such an a also having a·V nonzero and
f(t)=−(a·U)/(a·V) inside the requested y interval on a small
open t subinterval. These extra conditions are open and nonempty
at a chosen interior point. On that subinterval W=U+f V spans
ker a: any annihilator kills H_a there, hence by analyticity on
the whole original interval and in particular at all four t_i.
At some interior t₀, W,W',W'',W''' are therefore independent.
Indeed four independent real analytic scalar components have
nonidentically vanishing Wronskian: at a fixed interior point
eliminate Taylor coefficients to obtain four distinct initial
orders, whose leading Wronskian coefficient is a nonzero
Vandermonde times the product of leading coefficients. Also
V(t₀) is transverse to ker a.

Set a·V(t₀)=1 by rescaling. For a finite strict cubic table
Y−∑_{j=0}³ p_j X^j use rows

    t=t₀+σ X,       y=f(t)+σ⁴ Y.

For each column choose a correction row c with
c·W^(j)(t₀)/j!=−σ^(4−j) p_j for 0≤j≤3 and c·V(t₀)=0.
This fixed invertible system gives c=O_table(σ). Its test a+c
evaluated on U+yV, divided by σ⁴, is Y−∑ p_j X^j+O_table(σ)
by Taylor expansion. Thus for small σ all signs agree and every
row belongs to the requested rectangle. The cubic lower bound
of [38jr §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md)
finishes the proof. No prescribed margin or bit length is asserted.
