# Two-point interpolation and one-parameter gluing for noisy Darboux pencils

Use the notation of the [two-equation theorem](README.md). Given N
labelled points x on S³, take any family of strict affine signs with
linear norm at most one and absolute score ≥γ on every label,
0<γ≤1. A strong net must use original labels and hit all traces of
size ≥N/R, for any prescribed R≥2. Let F,G be orthonormal in the
14-dimensional space of real quadratic restrictions to S³, and let
δ be the maximum absolute residual across both equations and all sites.

**Theorem.** There are absolute constants c,C>0 (for a fixed norm) with

    δ ≤ c γ⁶     ⇒     τ ≤ C min{N,R}.

On any compact family of pairs avoiding a common linear factor on
the complex sphere quadric, **γ^(16/3)** suffices, with a family-dependent
prefactor. Thus that power also suffices for each fixed pair: an actual
common factor gives the stronger power two by the product argument.
These replace 10 and 8 respectively in the earlier sufficient conditions.
The counterexamples below power two from [§4](README.md) still apply.
We do not identify the optimal powers. The
[public result for unrestricted 3D balls](https://arxiv.org/abs/2612.15139v2)
has worst cost of order R log R. Here the data and the signed margin
are restricted; the public theorem does not imply these bounds.

The key savings come from two different facts. A polynomial of degree
eight cannot be nearly fivefold at **two** separated parameters. We can
put any two sites on the same cutting hyperplane while keeping the
leading coefficient bounded below. This leaves only one small cluster.
Inside it, blowing up the data helps the residual budget. Rather than
paying once per magnification, we use a signed hyperplane crossing to
make magnification itself the curve parameter. The proof also gives
a shorter route to every strictly larger power (§5).

## 1. Inputs and a local certificate

Write X=(x,1), L=‖x‖²−w² in homogeneous coordinates, and

    D(P,Q) = Res(L,F,G,P,Q)

for linear rows P,Q. Row norms are ordinary Euclidean norms. We use
these consequences of [§§1–3 of the earlier proof](README.md):

* Sites lying in a fixed number of slabs at distance <γ/2 from
  affine 3-flats can be paid for with O(R) labels, by projection
  and [linear strong nets for halfspaces](https://arxiv.org/abs/1410.3154).
  The same cost holds for labels movable by <γ/2 onto a fixed
  number of one-parameter semialgebraic graphs of bounded format,
  by taking strides in parameter order. A graph in this usage is
  a parametrized point, not necessarily on the sphere or injective.
  All transfers are for the original strict signs. When using a
  bounded number of groups, divide the heaviness threshold by that
  number; use all labels of any group if cheaper.
* D has degree eight in each row. Normalize a nonzero D to coefficient
  norm one. For 0<g≤1, if δ≤c₀g² then either all sites lie in two slabs
  of width (maximum distance) ≤g/8, or D is nonzero and

      sup |D(P,U)| ≤ C₀ δ/g²,                                      (1)
      P X = U X = 0,     ‖P‖,‖U‖≤1

  at each site. On the compact families above, (1) improves to
  C_family δ, with no slab alternative required.

Here are details of the uniformity in the second input. Otherwise
take a sequence with δ≤g²/n, no such two slabs, and either D=0 or
failure of (1) with factor n. In the nondegenerate limit the
unnormalized coefficient norm stays bounded below. In the shared
factor limit use the changes of basis and T in §3 of the earlier
proof. If T/g² tends to zero on a subsequence, a tested form is
o(g²) from a product of two bounded linear forms with both norms
bounded below. The smaller factor gives the forbidden slabs.
Hence T≥c' g² along a further subsequence. The coefficient norm is
at least c'' T² by the fixed cut there; the effect of perturbing F,G
by O(δ) is O(δ T) on bounded rows. Subtracting the respective values
at X times w² makes the resultant zero there. This proves (1).
In the compact case use the nonvanishing coefficient norm and ordinary
bounded derivatives. These arguments include δ=0. Invertible changes
of basis of the equations only multiply the resultant by a scalar.

Use normalized D from now on. Define at a spherical site

    h_g(X) = max_{0≤j≤4} g^j sup |[z^j] D(P,U+zQ)|,                  (2)
    u(X)   = the same expression with j=0 only,

where P,U annihilate X, Q is unrestricted and all three row norms
are ≤1. Here [z^j] takes a coefficient. We call

    h_g(X)>0,     u(X) ≤ ε h_g(X)                                (3)

a projection certificate. The geometric constants in the uses of
this certificate below are fixed before taking ε sufficiently small.

## 2. Two points suffice

For any nonzero normalized resultant of this type and any two sites
X,Y, chord distance d>0, we claim

    max(h_g(X),h_g(Y)) ≥ c₁ min(d⁸, g⁴ d⁴).                        (4)

First choose Q of norm ≤1 uniformly positive on real unit sites,
so that D(·,Q) has norm bounded below. One may use a fixed small
open ball about w/2: a polynomial cannot vanish on an open set,
and norms on a fixed finite-dimensional space are equivalent.

As a polynomial in P, D(P,Q) is a scalar times a product of eight
linear evaluations P(Z_i), with complex unit representatives Z_i
satisfying L(Z_i)=Q(Z_i)=0. Indeed for generic coefficients this
follows from the common-point criterion and degree, cutting the
three quadrics by Q. For fixed Q as above the quadric section is
smooth and generic pairs cut eight distinct points (one can first
use two products of generic planes). Approximation and compactness
give the statement with repetitions; the coefficient norm of a
product of unit linear forms is bounded above and away from zero
by compactness. This is also the usual
[Poisson product argument](https://arxiv.org/abs/1310.6617).

One can now choose a unit real row P annihilating X,Y with

    |D(P,Q)| ≥ c₂ > 0.

Indeed every Z_i has distance bounded below from the complex span
of X,Y. To see this normalize X,Y to Q=1, and subtract: their real
span meets ker Q along a real line on which L is uniformly positive
on unit vectors, since Q is uniformly timelike. This remains true
for every limiting two-plane even when d tends to zero. Its complex
intersection with ker Q is just the complexification of that line
and has no nonzero null vector. Compactness proves the assertion.
Consequently each evaluation restricted to the real annihilator
has norm bounded below; the product is uniformly nonzero somewhere
on its unit ball by the same compactness argument. The absence of a
real projective line on the sphere matters here.

Choose a unit U separating the two ratios U(X)/Q(X), U(Y)/Q(Y)
by b≥c₃d. This is possible since the Q=1 coordinate chart and its
inverse are uniformly Lipschitz on the real sphere. The polynomial

    f(y) = D(P,U−yQ)

has leading coefficient D(P,Q). At the two ratios its Taylor
coefficients through order four have absolute value at most
C max(h_g(X),h_g(Y)) g^(−j), by (2) and bounded row norms. Translate
and scale the two ratios to 0,1. The new leading coefficient has
modulus ≥c₂ b⁸. It is controlled by the Taylor coefficients through
order four at 0 and three at 1: the corresponding linear map on
degree ≤8 is invertible since a kernel polynomial would be divisible
by t⁵(t−1)⁴. This gives

    c₂ b⁸ ≤ C max(h_g(X),h_g(Y)) max(1,(b/g)⁴),

proving (4).

In particular, for any fixed small η>0 all sites failing (3)
form a set of diameter <η when (1) holds and δ≤c g⁶, c sufficiently
small in terms of ε,η. Indeed each failure has h_g≤C₀δ/(εg²),
including h_g=0. In the compact-family case with g=γ and
δ≤c γ^(16/3), failures have diameter <η γ^(1/3), by (4) with
d≥η γ^(1/3). These statements concern the **whole** failure set,
not just connected components.

## 3. Reading a certificate, also in a moving frame

We give details because taking a union of one curve family per scale
would not prove a linear bound.

### Fixed frame

For a certified site we can choose P,U₁,U₂,U₃ annihilating X and
a row Q uniformly positive at X such that these five rows form a
uniformly invertible bounded basis and, for a common 1≤j≤4,

    g^j |[z^j] D(P,U_i+zQ)| ≥ c₄ h_g(X)      (i=1,2,3).             (5)

In fact, after division by h_g, the weighted coefficient polynomials
on the row spaces in (2) form a compact bounded family with maximum
sup norm one. The j=0 component is at most ε<1, so take a maximizing
positive j. All three desired nonvanishings hold on a dense open
set of tuples, since each is a nonzero polynomial, as is the basis
determinant. One can require Q near w/2. Moreover if a unit tangent
V at x is specified we can also insist that |P(V,0)|≥c₄: that
nonvanishing is another open dense condition. Compactness gives
uniform lower bounds and uniform open neighborhoods; one may use
orthonormal frames of X's annihilator to identify the row spaces.

For raw rows A,B_i,Q near these choices, recenter by

    P = A − (A(X)/Q(X))Q,    U_i = B_i − (B_i(X)/Q(X))Q.

The centered rows remain in the indicated neighborhoods. Thus finitely
many raw tuples, independent of the data, suffice. Set t=A(X)/Q(X).
Each actual coordinate y_i=B_i(X)/Q(X) lies within C ε^(1/4) g
of the real part of a root of

    D(A−tQ,B_i−yQ) = 0.                                            (6)

Indeed the constant Taylor term at y_i has modulus at most C u(X)
and the j-th is bounded below by (5) after dividing by g^j. If
the constant is nonzero and every root is at distance ≥r, factoring
bounds that j-th coefficient by binom(8,j) times the constant's
modulus divided by r^j. If the constant vanishes use y_i itself.
The basis remains uniformly invertible; reconstruct the point from
the ratios and divide by its w coordinate. The reconstruction error
is O(ε^(1/4)g), since Q(X) stays bounded above and away from zero.
Each combination of sorted distinct real parts, one per coordinate,
gives a bounded-format semialgebraic parametrization by t, restricted
to where it is defined. This is the same elementary root-selection
step as [§2](README.md); complex roots are allowed. We use ε small
enough to move by <g/2.

### Changes of frame

A linear homogeneous Lorentz transformation M up to scale, followed
by division by w, acts projectively on the sphere. When M and its
inverse have bounded norm, (3) transfers with at most a constant
factor in ε, also allowing g to change by bounded factors. Indeed
the two new equations are an invertible combination of the old
ones pulled back by M⁻¹. Their new D equals the old D evaluated
on rows composed with M, up to a single nonzero scalar. This
covariance follows by the invertible variable change and the row
changes in the homogeneous resultant (or from invariance of its
irreducible vanishing hypersurface). Annihilating rows go to
annihilating rows; homogeneity in the three rows in (2), separately
for each j, gives comparison in both directions, with the same
overall scalar for u and h. The transformed coefficient polynomials
also vary continuously **relative to h** for changes close to the
identity: compose the rows back, compare on the old annihilator,
and use the uniform derivative bound of bounded-degree polynomials
of bounded sup norm. No derivative of a normalized pencil basis
is needed.

### A single parameter for all annuli

Fix an anchor on S³, rotate it to the north pole, and use
p=x₁:₃/(1+x₄). The magnified site x_s has stereographic parameter
p/s. Suppose a set of labels each has, at some possibly different
scale s≤1, a certificate (3) in that magnified frame with
g comparable to γ/s, and

    a ≤ ‖p‖/s ≤ b                                                   (7)

for fixed 0<a<b<∞. Then all these labels can be moved by <γ/2 in
the **original** Euclidean frame onto a bounded number of
one-parameter semialgebraic graphs of bounded format. Constants
here may depend on a,b and the comparability factors.

To see this take the tuple in (5) with V the tangent of x_s as
log s varies. Its speed is 2r/(1+r²) for r=‖p‖/s, bounded below
by (7). Choose a sufficiently close raw tuple from a fixed finite
mesh. The function A(X_v), X_v=(x_v,1), has a zero at v close
to s in log scale: it starts arbitrarily close to zero at s,
its derivative there in log scale is bounded away from zero,
and its second derivative is uniformly bounded in a fixed
neighborhood. This is a crossing, not a tangency. By taking the mesh
fine enough we keep (5), with a decreased constant, at v: the
change of scale from s to v is a near-identity Lorentz similarity,
so the preceding relative continuity argument applies to the
recentered rows. In particular t=0 **exactly** in (6). The
certificate loss is bounded. The coordinate error in that frame
is O(ε^(1/4) γ/s).

Now use v alone as parameter. The resultant in (6) at that frame
can be evaluated simply as D of the original rows pulled through
the magnification matrix at v (that is, D(A M_v,(B_i−yQ) M_v)).
Its coefficients are rational functions of v of bounded degrees:
in homogeneous coordinates (w+x₄,x₁:₃,w−x₄) the magnification
matrix is diag(1,v⁻¹ I₃,v⁻²). Select the roots as before, reconstruct
and return to the original coordinates by inverse magnification.
The latter map has Lipschitz bound O(v) on a fixed neighborhood
of the annulus in (7); this follows directly from the displayed
diagonal form after projective division, since w+x₄ is bounded
away from zero there. This bound holds also for nearby reconstructed
points off the sphere. We obtain error O(ε^(1/4) γ) as required.
There is no second free parameter and no dependence on the number
of annuli in the graph count.

## 4. The zoom argument

Here are the quantitative rules for magnification. At center z rotate
to the north pole, and at scale s≤1 use p↦p/s as above. On labels
at chord distance ≤s/2 from z, the expanded p/s has norm <1,
and the inverse map in ordinary affine coordinates has Lipschitz
constant ≤K s on a fixed neighborhood, for an absolute K.
At s=1 use the entire sphere by rotation only. Orthogonalize the
pulled-back equations in the new chart; their residual on the
indicated labels is at most

    δ_s ≤ K δ s^(−4).                                               (8)

Indeed the homogeneous map from new coordinates to old is diagonal
with entries 1,s,s² in the split coordinates above, up to rotations.
The inverse on quadratic restrictions has norm O(s⁻⁴): substitution
is of degree two and the map preserves the ideal (L). Thus any unit
combination in the new span comes from coefficients of norm O(s⁻⁴)
in the old orthonormal basis. The old homogeneous w coordinate on
images of unit sites is bounded above; this proves (8).

Use g_s=γ/(K' s), for a sufficiently large fixed K'. We need only
s≥√γ/8, so g_s≤1. Movement by <g_s/2 in a frame costs <γ/2
in the original chart. In particular a slab conclusion there works:
the inverse projective map sends its affine 3-flat into a 3-flat
where defined, and the projected points stay inside its chart.
A fixed number of semialgebraic curves transfers just as well.

Suppose δ≤cγ⁶. Then

    δ_s/g_s⁶ ≤ K (K')⁶ c s².

Thus in each frame we may either use the two slabs of §1 or assume
the failures of (3) have **original** diameter <s/1000 in the
inspected neighborhood. To get this use §2 with η sufficiently small
depending on K. Fix all geometric constants first, then ε in §3,
then c. No constant below depends on the number of frames.

Start at s₀=1 and use scales s_i=2^(−i). At stage i with center z_i
inspect all labels at distance ≤s_i/2 from z_i (all labels at i=0).
Only failures inside distance s_i/100 count for **continuing** the
zoom (again, all at i=0).

* If s_i≤√γ/4, stop. All labels within s_i/100 of z_i already
  project to the tangent 3-flat at cost <γ/2, since
  1−z_i·x=‖z_i−x‖²/2. If the slab alternative holds or there is
  no continuing failure, also stop: in those cases pay for this
  central region by slabs or the fixed-frame construction of §3
  (all labels if i=0).
* Otherwise choose any continuing failure as z_{i+1} and halve
  the scale. No payment is made at this stage.

Let m denote the stopping stage; if m=0 we are done. Use z_m as
the final anchor. For every i<m the point z_{i+1} is a failure
at scale s_i and

    ‖z_m−z_{i+1}‖ ≤ sum_{j=i+1}^{m−1} s_j/100 ≤ s_i/100.

Thus every label at distance d=‖x−z_m‖ in
[0.06 s_i, 0.12 s_i] lies in the inspected region at i and is
certified there: it is separated from a failure by ≥0.05 s_i.
For i=0 all labels with d≥0.12 are likewise certified and can be
paid for by that single fixed frame. The listed annuli cover
[0.12 s_m,0.12]. For the remaining band s_m/100≤d≤0.12 s_m,
use the single frame m−1: the anchor itself is its failure, and
s_m/100>s_{m−1}/1000. Together with the stopping region this
covers all sites. Inspecting the enlarged neighborhoods avoids any
assumption that failures at successive scales are nested.

For the annuli replace the stage-i center by z_m at the same
scale. The relative homogeneous transformation and its inverse
are bounded up to a scalar. For i=0 this is just a rotation.
Otherwise the centers differ by ≤0.02 s_i. To check the assertion
rotate by angle O(s_i) in the plane of the two centers, before
any tangent-frame rotation fixing the pole. In split coordinates
the blocks joining the pole coordinates w±x₄ to tangent coordinates
are O(s_i), and the two opposite pole-to-pole entries are
O(s_i²) by 1−cos θ. Conjugation by diag(1,s_i⁻¹ I₃,s_i⁻²)
therefore leaves every entry bounded, also for the inverse.
By §3 the certificate transfers with only a constant factor.
Since ‖p‖=d/√(4−d²) at the final anchor, (7) holds with fixed
positive bounds. Apply the moving-frame argument **once** to all
the annuli. This finishes the universal power-six proof.

For the compact-family assertion, first work without zooming,
at g=γ. The fixed-frame construction handles all successes. The
failure diameter is <η γ^(1/3) by §2; choose η<1/4. Magnify this
last group at s=γ^(1/3) about one of its sites. By (8),

    δ_s/g_s⁶ ≤ K (K')⁶ δ s² / γ⁶ ≤ K (K')⁶ c.

The universal result therefore applies with c sufficiently small.
In using that result the signed margin in the magnified group
is at least g_s for a suitable K'. Indeed a score a·x₁:₃+b x₄+d₀
with both signs on that group has |d₀|≤1 and |b+d₀|≤s after
rotation. Multiply the original score by
(1+s²‖p'‖²)/(2s(1+‖p'‖²)), p'=p/s, to obtain

    [a·x'₁:₃ + (b+d₀)(1+x'₄)/(2s) + s(d₀−b)(1−x'₄)/2]/2.

The linear norm is ≤1 since the coefficient inside brackets on
x'₄ has absolute value ≤1/2+s and ‖a‖≤1. The multiplier is
≥1/(4s). Constant signs use constant witnesses. This argument
also permits invoking the theorem recursively on any such group.

## 5. Shorter strict-power argument and rank consequence

Without the moving-frame part of §3, one still gets each **p>6**
uniformly. In the first frame (1),(4) put the failures in diameter
O(γ^α), α=min{(p−6)/4,1/2}>0. Indeed d≥γ gives
d⁴≤Cγ^(p−6); smaller d is harmless. Pay for successes in that
fixed frame. For sufficiently small γ, magnify failures at
s=γ^(α/2). In the new frame the margin is at least γ/(4s)
and the residual ≤Kδ/s⁴. Equivalently, an old exponent p gives
a new exponent

    p' = (p−2α)/(1−α/2) > p.

As long as 6<p<8 the increment is at least (p−6)/4. In a bounded
number of steps depending only on the initial p one reaches p≥8,
where (4) puts failures in a tangent cap of radius <√γ/2 by
taking the initial prefactor sufficiently small. Constants from
finitely many changes of frame are harmless. Margins bounded below
are trivial by a fixed mesh of the sphere. The same one-step compact
reduction with s comparable to γ^((p−4)/4) gives every p>16/3
below 6, since (p−(p−4))/(1−(p−4)/4)>6.

Finally for s₁₃ the second-smallest normalized singular value in
[the numerical-rank formulation](README.md), the same outlier split
now gives

    τ ≤ O(min{N, R[1+min{1,s₁₃²/γ¹²} ln R]}).

In particular s₁₃=O(γ⁶/√ln R) suffices. This is a sufficient
condition for a linear net, not a converse or a claim about all
short-bit inputs.

Run `python3 -B secants.py | diff -u SECANTS-CHECK.txt -` here.
The finite checks test the two-point interpolation, complex secant
separation, covariance, parameter collapse and scale accounting.
They do not substitute for the asymptotic proof.
