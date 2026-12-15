# At power three only double rational quartics can obstruct the cover

This is a necessary-condition supplement to the
[uniform power-four proof](uniform-four.md), with its notation and
section numbers. It does **not** prove uniform power three. Repeat
the uncovered-point argument there with residual ≤K₀ γ³ for fixed
K₀, still requiring neighborhoods of radius O(γ). In particular the
argument would apply if the uniform linear-net conclusion failed at
power three.

**Reduction.** The monomial orbit closure Z must be a rational normal
quartic. Exactly the following possibilities need still be considered:

1. No surface contains Z in the reduced common zero set. Then the
   three reduced quadrics have generic transverse length **two**
   along Z.
2. A surface there contains Z. It is a **cone** of degree three.
   The reduced additional cubic from §4 cuts it to multiplicity
   **two** along Z.

These are possibilities for an obstruction, not claims that either
can cause one. The 5 exponent vectors in (2) of the preceding proof
must therefore be in arithmetic progression, up to permutation.
The [regression](uniform_four.py) includes algebraic models of
both kinds of double contact. A hard signed table at the cubic
budget does not follow from the reduced models.

## Better conditioning near a scroll

Keep §§1–3, with the initial residual estimate (3) now
O(γ³/l²)=o(γ). In the absence of a surface this already excludes
simple contact: the transverse cut has invertible Jacobian, so the
actual residual costs o(γ) in normalized coordinates. In case of
double contact degree times two is at most eight. Thus the degree
is four, which in the monomial parametrization is precisely the
arithmetic progression case.

Suppose there is a surface. Keep the definitions of q, A,B,m,u,σ
through (4) in §4 and put r=‖L∘M‖=O(1). The smallest matrix singular
value of q₀ is at least l²/r, so (5) strengthens to

    σ ≥ c l²/r.

We claim that **all three** members of q have inverse pullback norm

    ‖q_i∘M⁻¹‖ ≤ C √σ/(l² √r).                                      (8)

Here and below C may be any bounded positive constant in the field
estimates. Write D=u m₀ as a symmetric matrix TᵀJT where T consists
of the four linear rows in this minor and J represents the scaled
determinant on four coordinates. T,J are bounded and J has bounded
inverse. The reduction of D has rank ≥3: it is the reduced q₀, which
cannot factor over ℂ. For every vector v we consequently have

    |Tv| ≤ C ( |Dv| + √|vᵀDv| ).

Indeed select three or four columns of T spanning the reduced column
space after reduction. Their Gram matrix for J has bounded inverse:
in rank three the restricted form must be nondegenerate since D has
reduced rank at least three. The J-orthogonal projection of Tv on
the actual span of these columns is O(|Dv|), using the corresponding
entries of Dv. Its orthogonal complement has dimension at most one,
with the form bounded away from zero on unit vectors there. This
bounds the remaining component by O(√|vᵀDv|+|Dv|) as asserted.

For v=M⁻¹z with |z|=1 we have |v|≤1/l, and comparison to q₀ using
(4) gives

    |Dv| = O(1/r+σ/l),        |vᵀDv| = O(1/r+σ/l²).

Thus |Tv|=O(1/r+√σ/l). Each product in *any* of the three minors
uses at least one of the four rows of T. By (4) this gives

    |q_i(v)| = O(1/(rl)+√σ/l²+σ/l²) = O(√σ/(l²√r)),

using σ≥c l²/r. This proves (8) by equivalence of quadratic norms.

Put e=γ³√σ/(l²√r). By (8) and the conditioning of the original
three equations we now have

    |q(Y)|=O(e),    |h(Y)|=O(e/σ),    e/σ=O((γ/l)³)=o(1),

where h is the unit cubic in §4. As before the same estimates hold
after the scale replacements, with each scale quantity transported.
Consequently the rest of §4 applies: Z is a curve and the cubic
has multiplicity at most two along it.

## Exclude simple cubic contact without a diameter loss

Make the moving cut in §5 and solve two equations as in §6. On
differences with first coordinate zero M has norm O(√r): it
preserves that hyperplane and L is ordinary squared length there.
Thus the first move, O(e) in normalized coordinates, costs
O(e√r)=O(γ³√σ/l²)=o(γ) originally. Moreover (7) strengthens to

    |p'| = O(√(rσ)).

Indeed (|p|²−1)''=O(rσ), and the term p·p'' equals the pairing of
U,U'' under the form L∘M, also O(rσ) since U''=O(σ).
At simple contact the last one-variable rule costs O(e/σ) rather
than its square root. The original cost is therefore

    O(√(rσ) e/σ) = O(γ³/l²) = o(γ).

This is impossible. The remaining multiplicity is two, forcing
degree four since 2 deg Z ≤9.

## Odd degree forces a vertex

Use the reduced rows now. The line A₁=A₂=A₃=0 lies on S and on
the reduced h: the latter fact needs care because h involved a
division by σ before reduction. The three A entries are independent
after reduction (otherwise their common plane lies in S). Hence
every point on that line lifts algebraically to a point annihilating
the **actual** A entries, by solving with a unit minor. The actual h
vanishes there before reduction. Equivalently, choose a basis for
the actual two-dimensional vector kernel lifting a basis of the
reduced kernel, and restrict the polynomial to it. Denote the
resulting reduced projective line by J∞.

The cubic section of degree nine already contains twice Z and J∞,
of total degree nine, so there is no other curve component. Its
support has no isolated points by the principal ideal theorem on
the integral surface. Suppose the six entries of the reduced matrix
had no common projective zero over ℂ. Then each general ruling
B=tA is disjoint from J∞. On this ruling the cubic is a nonzero
binary cubic; all its zeros must be on Z, with multiplicity exactly
two each by transversality at general t. Indeed the finite exceptional
set on Z is avoided by general t since the ratio is nonconstant and
Z is disjoint from the base locus of all six entries. This contradicts
odd degree. Hence the matrix has a common zero, necessarily a point
rather than a line since its entries span at least four linear forms
(the general ruling and J∞ are distinct lines). Every ruling passes
through it. The dense family of these lines makes S a cone, proving
the reduction.

For exact matrix and scale regressions run
`python3 -B cubic_reduction.py | diff -u CUBIC-REDUCTION-CHECK.txt -`.
