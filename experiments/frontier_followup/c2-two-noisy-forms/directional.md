# Power four for each fixed pair, and a uniform directional criterion

This strengthens the fixed-pair consequence of
[the secant argument](secants.md). Keep its labelled data, signed
spherical margin γ, threshold N/R, coefficient norm and quadratic
restriction space. Let V be any real two-dimensional subspace of that
space. Put

    Δ(J) = dist(J, {AB : A,B real homogeneous linear forms}),

taking products modulo the sphere relation and including zero. This
cone is closed: products of unit forms have norm bounded below by the
domain property and compactness. The distance is homogeneous of
degree one in absolute scale.

**Theorem.** Absolute c,C>0 suffice for τ≤C min{N,R} if, for every
site X=(x,1) and every J in V,

    |J(X)| ≤ c γ⁴ [Δ(J) + γ² ‖J‖].                                 (1)

In particular:

* For **each fixed independent pair**, the ordinary sufficient residual
  power is at most **4**, down from 16/3. This is uniform on compact
  sets of orthonormal pairs whose pencils contain no nonzero real
  product. The latter condition is stronger than having no common
  factor. If the fixed pencil does contain a nonzero real product,
  the elementary power **2** suffices.
* For varying pencils the minimum product distance ρ over their unit
  circle gives the ordinary sufficient bound δ≤c' γ⁴(ρ+γ²), where
  δ is the larger residual of two orthonormal generators. In particular
  power six is recovered with no conditioning assumption. But (1)
  does not require the smallest tolerance in *every* direction.

This is a sufficient condition, not a sharpness or priority assertion.
For example a pencil containing a product may have a better condition
than (1) by just using that product. We do not upgrade power four to
all varying pencils with a universal prefactor.

## 1. A directional perturbation bound for the resultant

For V containing no nonzero real product define

    e_V(X) = sup_{J∈V, J≠0} |J(X)| / Δ(J).

Then for the normalized polynomial D of [§1](secants.md),

    u(X) ≤ C₁ e_V(X),                                               (2)

uniformly over V and X. Recall that u is the supremum of |D(P,Q)|
for bounded unit-ball rows through X. The polynomial is nonzero:
a common component of the two quadrics of surface dimension on the
sphere would give a common real linear factor by
[§3 of the two-equation proof](README.md).

Suppose (2) fails along a sequence; e=e_V(X) must tend to zero
since u is bounded. For e=0 it is immediate by the resultant zero
criterion. Use orthonormal generators and pass to a limit. If the
limiting equations do not share a factor, the unnormalized resultant
has coefficient norm bounded below. Subtract J(X)w² for each
generator: this perturbation is O(e), since Δ(J)≤‖J‖. The resultant
vanishes on the rows through X after the perturbation. Bounded
derivatives give (2).

In the remaining case use the product normalization of
[the conditioning proof, §3](README.md), with its notation:

    F = H(κH+U)+f,    G = HB+g,    f,g→0,
    T = max{‖f‖, ‖U‖ ‖g‖, ‖g‖²}.

Both F and G are members of the actual pencil, even after the
changes of basis there. The unnormalized resultant has coefficient
norm ≥c₂ T² along the chosen subsequence, by that proof. The
crucial difference is that the permitted changes need **not**
be as small as T in the second row. Put

    E = −F(X)w²/e,      E' = −G(X)w²/e.

Their norms satisfy ‖E‖≤C‖f‖, ‖E'‖≤C‖g‖ by the definition of
e, since the displayed approximations are real products.

For |t|≤1 replace f,g by f_t=f+tE and g_t=g+tE'. With
F_t=F+tE and G_t=G+tE' the polynomial identity

    B² F_t − (κBH+BU−κg_t) G_t
      = B² f_t − BU g_t + κ g_t²

has right side of norm O(T) **uniformly** in t. In particular
g_t is allowed to vary at its own scale, even when ‖g‖ is
comparable to √T. Holding the multiplier of G fixed instead
would miss this cancellation.

For clarity, the same generic cuts as in the conditioning proof
give four simple points of L=G_t=P=Q=0, two tending to the H
component away from B=0 and two to the B component, uniformly
in |t|≤1. At the first two F_t is O(T) by this identity; at the
others it is bounded. The four-evaluation product formula bounds
the resultant by O(T²). Interpolating on a fixed unisolvent
collection of such generic cuts gives this bound for all bounded
P,Q. Interpolating once more in t gives derivative O(T²) on
[−1,1]. At t=e the resultant is zero for rows through X. Thus
the original resultant there is O(e T²), proving (2) after
normalization. As in the earlier subsequence argument constants
depending on the limits suffice to contradict an unbounded ratio.

## 2. Why no extra two powers are lost in a zoom

At center z and scale s≤1 of [§4 of the secant proof](secants.md),
write M for the homogeneous map **from magnified coordinates back
to original ones**. Up to rotations its entries in split coordinates
are 1,s,s². For J'=J∘M, the product cone maps bijectively onto
itself. The inverse substitution on quadratic restrictions has norm
O(s⁻⁴). Consequently

    Δ(J') ≥ c₃ s⁴ Δ(J).

At the magnified site X' the vector M X' is a bounded multiple of X,
so |J'(X')|≤C |J(X)|. As the entire pencil is transformed, taking
the supremum gives

    e_{V'}(X') ≤ C s⁻⁴ e_V(X).

Suppose first every Δ(J)≥a γ² ‖J‖ in V, for a sufficiently small
fixed a>0. Then (1) gives e_V≤c(1+1/a)γ⁴ on every label. By
(2), in **every** inspected frame at scale s,

    u(X') ≤ C c(1+1/a)(γ/s)⁴.

This is exactly the input needed to make the failure diameter
< s/1000 in original units. Indeed g_s=γ/(K's) there, and the
two-point bound [§2, (4)](secants.md) for any fixed positive
separation in magnified units is ≥c₄ g_s⁴. Choose c small after
the certificate tolerance and a. The same stopping, anchor and
one-parameter gluing proof now applies unchanged; no slab
alternative is needed inside the zoom.

Otherwise some unit J lies within a γ² of a product AB. Both
factors can be normalized to have norms bounded above and below by
absolute positive constants, by balancing their norms and using
the product lower bound. At all labels

    |A(X)B(X)| ≤ C a γ² + c(1+a) γ⁶.

For small a then small c, the smaller factor puts each label in
one of two slabs at distance <γ/2 from the corresponding affine
3-flat, as in [the original slab argument](README.md). This
proves (1), including exact products. For a fixed product direction
alone the same argument needs only |J(X)|≤c₅γ² for unit J. When
there is no such product in a fixed pencil, ρ>0 by compactness.
The stated consequences follow by Cauchy–Schwarz in an orthonormal
basis.

Run `python3 -B directional.py | diff -u DIRECTIONAL-CHECK.txt -`.
The checks exercise the moving multiplier, including the regime where
a fixed one would lose a power, and weighted coordinate substitution.
