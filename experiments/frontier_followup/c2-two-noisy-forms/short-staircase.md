# Two short routes to the mean staircase: four quadrics or one path

This verifies the geometric input to [mean-staircase (3)](mean-staircase.md)
for 3≤m≤9 without the relative Hahn-field embedding, five-element
sum-table classification or an analysis of singular scroll
deformations. It is an alternative proof of these **existing**
pointwise thresholds and also gives their variable-margin payment.
It does not address the m=7 intermediate superlinear orders.

Keep the [normalized-tube proof](uniform-cubic.md), including its
bounded change of rows W with bounded inverse, its Hahn normalization,
and its notation. Use the scale ρ∈[γ,1] to define the covering pieces,
never as an increased test margin. We prove a bounded cover of the
whole residual set by width O(ρ) slabs and the tubes of its §1
with ε(t)=ρ/l(t). Thus the cost on n such labels, with the original
γ-margin and absolute threshold b>0, is

    O((ρ/γ) n/b),

by [cubic-moments §1](cubic-moments.md). Only the one-dimensional
translation of slab offsets, not the number of bins met by a test,
depends on ρ/γ. The geometric claims needed are:

* three orthonormal restrictions with pointwise residual ≤ρ²;
* eight orthonormal restrictions with pointwise residual ≤ρ^(3/2).

Extra restrictions may be discarded in each group.

## 1. The common reduction

If this cover fails, take the escaping site X=(1,x), scales s_j
and M=W⁻¹ diag(s_j) of uniform-cubic §2, replacing γ there by ρ.
One only needs to forbid slabs and the displayed tubes. Use Y=M⁻¹ X
and let l=1/‖M⁻¹‖, comparable to min s_j, so l≫ρ. Here ≫ means
that the ratio is infinite. The scale tuple d has k≥1 components.
The monomial orbit is

    y(c)_j=Ȳ_j c^(−a_j),     c∈(0,∞)^k,

with distinct rational vectors a_j, a₀=0, spanning ℚ^k.
Since the valuations of the scales are distinct modulo those
of the base K, all noninitial s_j are infinitesimal and have
distinct valuations. Reorder them so s₁ is the largest. Then

    s₁ ≫ √ρ.                                                         (1)

Indeed X differs from W⁻¹(1,0,0,0,0) by O(s₁); normalizing the
spatial part of this K-point to unit length still costs O(s₁).
Distance from X to the sphere tangent hyperplane there is O(s₁²).
A bounded s₁²/ρ would put X in a forbidden K-slab.

It suffices to prove k=1 and, after replacing d by T=cd for some
positive real c, to find normalized Y' over K(T)^rc, Y'₀=1, with

    ‖Y_T−Y'‖ = O(ρ/l_T).                                             (2)

Indeed the argument of uniform-cubic §4 gives a K-defined tube
containing X. That argument needs only **big-O** in (2): the right
side is infinitesimal, so all the limiting jets remain unchanged;
increase the standard tube bound B to absorb the fixed ratio and
the comparison of l_T to the minimum scale. The condition involving
D_B still holds since l_T≫ρ.

## 2. Three constraints: count length instead of classifying gradients

Take the span of the three homogeneous restrictions and the sphere
quadric. Pull back by M and orthonormalize as in
[uniform-four §3](uniform-four.md). The normalized equations on Y
have residual O(ρ²/l²), since inverse substitution costs O(l⁻²).
This persists with the transported scales. The four independent
reduced quadrics contain the orbit closure Z, a nondegenerate
irreducible projective variety of dimension k. Each nonzero
combination is irreducible, since Z lies in no hyperplane.

Any first two cut properly. No surface in that intersection
containing Z survives all four. Indeed a third independent quadric
containing such a surface would force it to have degree three,
and **its whole quadratic ideal would have dimension three**,
as proved in uniform-four §3. If a surface containing Z were
common to the four, this would contradict independence. Here and
below use complex projective components.

Choose a real combination of the last two quadrics avoiding every
surface component of the first pair that contains Z. Such a choice
exists by finite avoidance of proper linear subspaces, including
for nonreal components. Use the same combination before reduction.
These three reduced equations have Z as a curve component (so k=1):
the finitely many other surface components miss a general point of Z.
The transverse length is at most two, because a monomial curve on
five distinct weights has degree ≥4 and the total isolated
intersection number in a general hyperplane is ≤8. This argument
allows excess components away from Z, as in uniform-four §3.

Choose T=cd giving a general orbit point and cut in Y₀=1 by
the selected scale coordinate Y_i=±1/c exactly as in
uniform-cubic §3. The cut is transverse to Z. Solve two equations
and use the order-at-most-two minimizer rule of uniform-four §6
on the third. The error in these normalized coordinates is

    O(√(ρ²/l_T²)) = O(ρ/l_T).

This proves (2). In particular a double contact here causes **no**
loss; there is no need to exclude it from the weight table.

## 3. Eight constraints: work with whole exponent vectors

With eight restrictions and the sphere equation the pulled-back
space has dimension nine in 15 homogeneous quadratic monomials.
Intersect with the nine-dimensional span of monomials involving
Y₀ or Y₁; the intersection has dimension at least three.
Choose three orthonormal equations there over K(d)^rc. Inverse
substitution on this sparse span costs O(1/(s₁ l)) because each
monomial uses at least one of the first two coordinates. The
residuals are thus

    O(ρ^(3/2)/(s₁ l)) = o(ρ/l)

by (1), and likewise after every transport. The three independent
reduced equations therefore vanish on the orbit.

Put D={a₀,…,a₄}. The nine monomials evaluated on the orbit span
a space of dimension |D ∪ (a₁+D)|, by independence of distinct
Laurent monomials after clearing denominators. The repeated
Y₀Y₁ from the two lists counts only once. Thus

    |D ∪ (a₁+D)| ≤ 9−3 = 6,       |D ∩ (a₁+D)| ≥ 4.

Join u to u+a₁ when both occur. Each component is a path because
a₁≠0 in a rational vector space, and there are at least four
edges on five vertices. Hence there is **one path**. It contains
0→a₁, so D consists of five consecutive integer multiples of a₁.
In particular k=1.

The three remaining edges give a basis of the entire kernel:
each equality of weights gives a binomial with its nonzero
coefficients adjusted for Ȳ. In logarithmic differentials at an
orbit point, with Y₀,Y₁ fixed, the three binomials say that the
differential ratios are constant along each side of the deleted
edge 0→a₁. Both constants are zero, one on each side. Thus the
last three coordinates give an invertible Jacobian minor for the
reduced equations and hence a unit minor before reduction.

We may use the usual selected scale coordinate for the exact cut:
if it differs from index 1, the Jacobian is still invertible on
the cut since the one-dimensional kernel in Y₀=1 is precisely
the orbit tangent, nonzero on the selected coordinate. The regular
implicit estimate gives (2), even with little-o. This finishes
the second proof.

Run `python3 -B short_staircase.py | diff -u SHORT-STAIRCASE-CHECK.txt -`
for exact path, rank and cut checks. The finite enumeration is not
used for the unrestricted argument.
