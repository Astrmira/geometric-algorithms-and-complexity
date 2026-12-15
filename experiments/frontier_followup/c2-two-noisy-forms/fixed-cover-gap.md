# Why the fourth-power covering theorem cannot follow the net exponent to three

In the [two moving Darboux forms model](README.md) the optimal
uniform power for linear strong nets is [three](uniform-three.md).
The [fourth-power proof](uniform-four.md) gives something stronger:
a bounded cover of the residual set to error O(γ) by affine 3-flats
and one-parameter semialgebraic graphs of bounded format.
**For this stronger conclusion the uniform critical power is exactly
four.** Even for residual o(γ^p), any p<4, such covers can fail,
with one equation exact. The flats and curves here may depend on
the data; only their number, format and error multiplier stay fixed.

This is not a superlinear net lower bound. At p=3 the examples
below have linear nets. The [variable osculating planes](uniform-three.md)
avoid the obstruction.

## 1. A double quartic losing one spatial dimension

Use projective coordinates (a,b,d,u,v) and forms

    L=a d−b²,      B=d v−u²,      D=a v−2 b u+d².

Let 0<ε<1/2 and c=ε². We realize Q=L+B+cD exactly as the
sphere relation via

    U=d+c v,         H=a+c U+(1−2c²)v,
    P=b+c u,         J=√(1−c²) u,       V=ε√(1−c²) v,
    W=(H+U)/2,       Z=(H−U)/2.

Indeed

    Q=H U−P²−J²−V²=W²−Z²−P²−J²−V².

The forward linear map has bounded norm and its inverse has norm
O(1/ε). Use the pencil of restrictions of εL, ε²D to the physical
sphere x=(Z,P,J,V)/W. In physical coefficients as ε tends to zero
these converge respectively to −V U and −V², independent even
modulo Q. Thus one can orthonormalize with a uniformly bounded
change, keeping the first row proportional to L.

Use parameters t∈[1,2], y∈[−1,1], and put r=ε y. Set

    (a,b,d,u,v)=(1,t,t²,t³+r,t⁴+2t r+r²/(t²+c)).

Directly L=0, D=r²/(t²+c), B=−cD, so these lie on the physical
sphere with W bounded above and away from zero. At y=0 this is the
rational normal quartic, and D vanishes to second order transversely
on the given family. The physical orthonormal residuals are
therefore 0 and O(ε⁴), the second gain of ε² coming from the
collapsing coordinate. Fix p<4 and choose γ=ε^a₀ with a₀>1
and p a₀<4. We have residual o(γ^p) and γ/ε→0.

## 2. Every allowed fixed piece covers vanishing parameter area

For a slab of half-width Kγ with unit spatial normal, write its
central equation as an affine form on x. Pull it back to the five
projective coordinates after multiplication by W. The resulting
coefficient norm is Ω(ε) by the inverse bound. Normalize this
row to norm one. Membership then requires the absolute evaluation
to be O_K(γ/ε)=o(1). On every sequence of such rows pass to a
unit limit. Uniformly on the rectangle, their evaluations converge
to the evaluation of that row on (1,t,t²,t³,t⁴), a nonzero
polynomial. Its zero set has area zero, so by dominated convergence
the area covered tends to zero. This subsequence argument is
uniform over all slabs.

For a one-parameter semialgebraic graph project a neighborhood
of the example by

    x ↦ (b/d, u/d).

Here use the inverse linear map with W=1 also off the sphere.
Although the full inverse loses 1/ε, the rows b,d,u are bounded:
d=U−c V/(ε√(1−c²)), u=J/√(1−c²), b=P−c u.
On the example d in this chart is t²/W bounded below. Thus on
a fixed bounded box intersected with d above half that lower
bound, containing a fixed neighborhood of the family, the
projection has bounded Lipschitz norm. The image of the family is

    (1/t, t+ε y/t²),

injective with absolute Jacobian ε/t⁴. Any graph portion in the
box and halfspace projects to a bounded parametric planar graph
in the sense of two coordinates depending semialgebraically on
one parameter, with uniformly bounded format. Its K'γ neighborhood
has area O(γ) uniformly: divide the parameter into boundedly many
points and intervals of simultaneous coordinate monotonicity
by semialgebraic finiteness. Each continuous monotone arc has
bounded length by the sum of its two coordinate variations, so
is covered by O(1/γ) disks of radius γ. Include one-sided limits
and separate any discontinuities. Consequently a Kγ neighborhood
of the original graph covers O(γ/ε)=o(1) parameter area.

No bounded number of the stated pieces can therefore cover this
residual set. This also rules out uniform such covers of arbitrary
finite sublists: take a finite γ-dense sublist of the compact family
and enlarge the proposed multiplier by one.

The example also handles any nonnegative budget b(γ) not O(γ⁴)
at zero. Along a sequence with b(γ)/γ⁴→∞ choose
ε=min(√γ,(b(γ)/K₀)^(1/4)) for a sufficiently large constant K₀.
Still γ/ε→0, and the residual is within budget. Together with
the upper theorem and a mesh away from zero this proves the
exact budget criterion for the fixed-piece covering property.

Run `python3 -B fixed_cover_gap.py | diff -u COVER-GAP-CHECK.txt -`
for arithmetic checks of the map, pencil, residual and projected
coordinates. The area estimates are analytic.
