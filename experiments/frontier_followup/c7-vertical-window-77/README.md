# A 77-site net and its exact vertical inversion window

Take the [135 grid sites](../c7-int32-621/README.md), p=(0,0,z) for
any real z and Yᵢ=(Xᵢ−p)/||Xᵢ−p||². No site is on this axis.
Let S be the 77 labels complementary to U in verify.py. Then

**S hits all bounded open balls with at least three Y-sites if and
only if A ≤ z ≤ B**, where

* A is the smaller root of
  −323030637951 z² −3436376250719002199 z −7672967784349062974225874;
* B is the larger root of
  −14158527408763883 z² −2443634862820594183922689 z −8582301163364617893197825978726.

The roots lie in (−7450000,−7449000) and (−3587000,−3586000).
This gives **τ≤77** throughout the interval, compared to
[86 at the origin](../c7-inverted-86/README.md) and
[87 on the original sample](../c7-grid-strong-net-exact-87/README.md).
The exact phase statement concerns this **fixed** S. It does not
exclude smaller nets inside or other 77-point nets outside this
window. No preservation of the prescribed query roster is assumed.

## Dual criterion

Write V(x)=(x₁,x₂,x₃,||x||²,1). A missed ball implies that for some
triple T in U a linear form H is positive on V(T), nonpositive on
V(S), and strictly negative at V(p). Indeed, substitute the inverted
coordinates into the ball condition and multiply by ||x−p||²:
the extended polynomial takes value −1 at p. Conversely, substituting
x=p+y/||y||² into H(V(x)) and multiplying by ||y||² gives a quadratic
with leading coefficient H(V(p))<0, hence a bounded open ball when
the positive set is nonempty.

Consequently a sufficient condition for hitting all such balls is

    V(p) ∈ cone( {V(Xᵢ): i∈T} ∪ {−V(Xⱼ): j∈S} )  for every T.

This is a closed convex condition on the **lifted pole**, not on z.

## Certifying the whole interval with three checks per triple

In the (z,q) plane identify (z,q) with (0,0,z,q,1). Use the triangle
with corners (A,A²), (B,B²) and ((a+b)/2,ab), where a=−7450000
and b=−3586000. The third corner ab lies below the tangent at each
endpoint t=A,B, since ab−t(a+b)+t²=(a−t)(b−t)≤0. Its horizontal
coordinate lies between A and B. Thus the two lower edges are below
the parabola and the upper chord above it. The whole closed arc is
inside this triangle.

Each row of basis.txt is a five-site basis of V rows. The verifier
tests whether a corner's expansion in this basis has nonnegative
coefficients for U and nonpositive coefficients for S. A passing
basis certifies every triple containing its U labels. Different bases
can certify different corners for the same triple. All 30,856 triples
pass at all three corners, whence the cone criterion holds throughout.

For reproducibility, signed cofactors give linear forms l z+h q+c.
At the roots, substitute the quadratic equation to reduce to signs
of R+D√Δ; the integer checker compares squares only with the signs
of R,D accounted for. Zero is admissible. No tolerance or irrational
coordinate rounding enters the result.

## Necessity outside the window

The verifier supplies full linear forms whose restrictions to V(p)
are the two opening quadratics. The first is nonnegative on
T=(59,84,85) and nonpositive on S; the second works for T=(66,70,122).
In each case there are exactly four zero contacts on S∪T and their
lifted rows are independent. Thus a linear form exists taking +1 on
the contacts in T and −1 on contacts in S. For any given z<A the
first quadratic is strictly negative; for z>B the second is strictly
negative. Add an arbitrarily small positive multiple of the corresponding
interpolating form, keeping all strict signs including the pole sign.
The dual criterion then gives an actual missed bounded ball. It need
not contain exactly three sites.

Run python3 -B verify.py | diff - CHECK.txt. Numerical search supplied
candidate labels and bases only. The proof uses Python integers and
the original grid without other geometric or solver dependencies.
