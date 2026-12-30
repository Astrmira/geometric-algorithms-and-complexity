# Spherical axisymmetric lp weak piercing: contact order in every fixed dimension

## Theorem and restrictions

Fix dimension d>=2 and p in [1,infinity], axes a>=b>0, and the body

      K_p^(d)(a,b) = { (x1,...,xd): |x1/a|^p + sum_(i>=2)|xi/b|^p <=1 }

for finite p, or the orthogonal box with coordinate half-widths a,b,...,b for p=infinity. For p not equal 2, equal transverse coordinate widths do not imply full Euclidean rotational symmetry around the first axis; every orthonormal rotation of the whole specified body is allowed. Let Pi_(d,p)(a,b) be the least number of arbitrary weak points in R^d meeting every rigid translate/rotate of this one shape with nonempty intersection with the unit sphere S^(d-1) (or with an interior sphere point, and interior hitting). Then

      Pi_(d,p)(a,b) = Theta_d(1+(max(1,a)^(1/p)/b)^(d-1)),          (P)

with infinity exponent zero and constants depending on d only, uniformly in p. For p=2 this is a sharp large-axis thin ellipsoid law with one long axis and equal minor axes, extending the plane's sqrt(a)/b law to (sqrt(a)/b)^(d-1). It is not a claimed matching law for ellipsoids with unequal intermediate semiaxes.

For finite distinct stock on S^(d-1), n labels and heavy threshold k, R=n/k, setting X=1+(max(1,a)^(1/p)/b)^(d-1), the same direction-family construction gives worst weak-net lower Omega_d(min(R,X)) and the pure upper O_d(X). We do not assert the matching O_d(R) weak upper here for arbitrary large R and general higher-dimensional stocks; the earlier special planar component proof provides it at d=2 for ellipses and other fixed-component shapes.

## 1. Dimension-uniform-in-p cube erosion

Let E be a rigid copy of K in its oriented orthonormal coordinates, with a_i>=b the axes and max a_i=a. We first prove an upper erosion fact even for unequal intermediate axes; the eventual matching lower is for the one-major/equal-minor restriction.

Fix r with r<=c_d b, c_d sufficiently small depending only on d. For finite p put epsilon=d(r/b)^p<1/4. Given any x in closed E (relative to its center), scale its coordinates to x'=(1-epsilon)x and then crop each magnitude by r with clipping:

      z_i = sign(x_i) max(|x'_i|-r,0).

The cube with center z and coordinate half-width r lies in E. Indeed, the maximum coordinate magnitudes on the cube are max(|x'_i|,r). Their normalized p-sum is at most

      sum_i (|x'_i|/a_i)^p + sum_i (r/a_i)^p
        <= (1-epsilon)^p + d(r/b)^p <= (1-epsilon)+epsilon = 1,

since p>=1. Thus its outer orthant corner fits and all other points fit. The cube contains the Euclidean B_r(z). Also

      ||z-x||_2 <= epsilon ||x||_2 + sqrt(d) r
                <= d^(3/2) a(r/b)^p + sqrt(d) r.                  (1)

For p=infinity, simply crop each coordinate into [-a_i+r,a_i-r], which moves distance <=sqrt(d)r, and its cube fits directly.

Let s=min(1,a) and take

      r=c_d b                                     if a<=1,
      r=c_d min(1,b/a^(1/p))                        if a>=1, finite p,
      r=c_d min(1,b)                                if a>=1, p=infinity.

For example c_d=1/(100d²) suffices. These choices give r<=c_d b,r<=c_d s; and the bound (1) is <s/20 for every p>=1: if a<=1 use c_d^p<=c_d and b<=a; if a>=1 use a(r/b)^p<=c_d^p, r<=c_d. The box bound is smaller. The closed erosion E_-r={z: B_r(z) contained in E} is convex, since common offsets of convex combinations remain in the convex E. Thus **every** point of E, including a major tip, is within s/20 of some actual eroded point.

## 2. Universal hyperplane sampling upper

Take any intersection point x of E with the unit sphere, and select z in E_-r with distance <s/20. Among the two major-axis endpoints (distance 2a apart), one has distance >=a from z; its eroded substitute z' is within s/20 of it. So the eroded set contains a segment from z to z' of length at least a-s/20>=.95s. Truncate it to length s/2. The truncated segment remains in E_-r and lies within .55s of x.

Draw a coordinate hyperplane grid in world space, spacing h=s/(8d) in each direction. On each hyperplane sample the (d-1) remaining coordinates on a lattice of mesh r/(4d). Restrict these samples to
* the tube of Euclidean distance <=2a from the unit sphere when a<=1,
* the fixed cube [-2,2]^d when a>=1.

The truncated eroded segment has length s/2 greater than the diameter sqrt(d)h of one grid cell, so it meets some grid hyperplane. A nearest sample of that hyperplane lattice lies within sqrt(d-1) r/(8d)<r/2 of the intersection point. It lies in the required finite restriction (within .55s+r/2 of the unit-sphere point), hence is included in the universal sample set. Since the intersection point is in E_-r, this weak sample is strictly interior to E. This works for arbitrary rotations and translations, and even if the original body only touches the sphere.

Count samples. When a<=1, the entire tube is covered by O_d(a^(-(d-1))) Euclidean balls of radius O_d(a): take a maximal a-separated subset of the sphere, whose disjoint radius a/2 spherical caps have measure Omega_d(a^(d-1)), and use their covering property plus the tube width. Inside each such Euclidean ball there are O_d(1) grid hyperplanes from each orientation and O_d((a/r)^(d-1)) lattice points per hyperplane, since r<=c_d a. Total O_d(r^(-(d-1))) = O_d(b^(-(d-1))). In the a>=1 case the fixed cube meets O_d(1) coordinate hyperplanes and O_d(r^(-(d-1))) lattice points per hyperplane. Its count is O_d(1+(a^(1/p)/b)^(d-1)) (infinity exponent zero). This proves the upper in (P), with the sample budget governed by sphere surface dimension, not ambient-volume grid density.

## 3. Radial strict-intersection lower in d dimensions

For every u in S^(d-1), orient the major axis along u and choose any orthonormal frame for the transverse equal-minor coordinate axes. Let the body's center be (1+a-epsilon) u with fixed 0<epsilon<min(a/2,1/4). Its sphere point u is strictly interior. For a plane-space point x that belongs to this body, put

      t = x·u-(1-epsilon) in [0,2a].

The radial projection x·u>=3/4>0, and the transverse coordinate vector y in that chosen minor frame satisfies

      ||y||_p <= b [1-|1-t/a|^p]^(1/p)
               <= b min(1,(p t/a)^(1/p)),

for finite p. In particular ||y||_2<=sqrt(d) times that bound, uniformly p, regardless of the chosen transverse frame. The angle delta between x/||x|| and u therefore obeys

      tan(delta) = ||y||_2/(x·u)
                 <= sqrt(d) b min(1,(p t/a)^(1/p))/(1-epsilon+t)
                 <= C_d b/max(1,a)^(1/p).

The last estimate uses p^(1/p)<=2 and t^(1/p)/(3/4+t)<=4/3 by splitting t<=1,t>=1. For the box p=infinity the transverse sup norm <=b gives tan(delta)<=C_d b directly.

Thus any weak point belongs to bodies of this direction-family only within a spherical cap around its own direction of angular radius O_d(min(1,b/max(1,a)^(1/p))) (always in a hemisphere). The normalized sphere area of a cap of angular radius delta is <=C_d delta^(d-1) for bounded delta, by the standard sphere polar-area integral proportional to integral_0^delta sin^(d-2)(t) dt. Therefore to cover all original directions by weak hits requires at least

      Omega_d( max(1,(max(1,a)^(1/p)/b)^(d-1))),

which agrees with the upper. This proof allows any choice of transverse frame at each u, so no topology or continuous frame selection is assumed. It lower-bounds even closed weak hitting for shapes with strict interior sphere intersections.

## 4. Finite stock heavy lower

Let m=floor(n/k) so m>=R/2. Choose m directions on S^(d-1) with pairwise angular separation >=c_d m^(-1/(d-1)). They exist by greedy selection since the total area of fewer than m such small caps is strictly less than the sphere for small enough c_d. Any cap of angular radius delta contains at most O_d(1+m delta^(d-1)) of these directions: their mutually disjoint caps of radius half the separation lie in the expanded cap, and cap area bounds give this estimate for small radii, or the trivial m bound for large radii.

Use the strict-inset radial body at each chosen direction. It contains that direction's actual unit-sphere point strictly. Put a tiny distinct cloud of k sphere labels around each such point inside its corresponding body, disjoint across chosen centers, and add any remaining labels arbitrarily. All m chosen bodies are heavy (contain at least k). By the angular restriction and packing count, any weak point hits at most

      C_d[1+m min(1,b/max(1,a)^(1/p))^(d-1)]

of them. Hence the weak net is at least their count divided by this bound, which is Omega_d(min(R,X)). Rational Cartesian sphere clouds can be chosen by rational stereographic parametrization, dense on every open spherical neighborhood, preserving strict inclusion. No thin cross-section is treated as a surrogate for membership.

The universal pure grid upper O_d(X) is available for every finite stock without change. For the plane ellipses, prior exact at-most-two-run stock proof gives the matching O(R) second upper. In higher dimension this theorem does not invoke any unproved spherical strong-net linear bound. For fixed polynomial degree (e.g. p=2), the usual finite VC-dimension strong-net theorem also gives O_d(R log(2+R)), but it is not needed for (P) or the finite lower and does not establish linear upper in R.

## 5. Exact control

The companion replay covers d=2,3,4,6,8, p=1,2,3,5,infinity and seven axis regimes from very small scales through huge anisotropy. True orthogonal transformations are rational Householder products, and true rational unit-sphere contact points come from stereographic parametrization. All p-power/box memberships are exact rational tests. It constructs the scaled/cropped cube erosion point and verifies its outer orthant corner inside the actual body; by unconditional monotonicity the entire cube fits. It selects a far major endpoint's eroded substitute, computes a rational truncated segment and actual coordinate-hyperplane crossing, then rounds to the specified rational lattice and independently checks the resulting weak point is strictly inside the actual rotated body and in the prescribed finite grid domain. A separate exact radial lower control checks the squared angular ratio inequality for actual body members. These are genuine dimensional geometric controls rather than an ambient-volume approximation.
