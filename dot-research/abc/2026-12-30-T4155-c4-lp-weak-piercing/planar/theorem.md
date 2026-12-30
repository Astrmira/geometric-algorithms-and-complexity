# Sharp weak piercing of a unit circle by congruent ellipses and lp bodies: the large-axis contact-order law

## Results and scope

For 1<=p<infinity let K_p(a,b) be the centrally symmetric planar body

      |x/a|^p + |y/b|^p <= 1,     a>=b>0,

and let K_infinity(a,b) be the rectangle |x|<=a, |y|<=b. Allow arbitrary rigid rotations and translations of this single fixed body. Let Pi_p(a,b) be the minimum cardinality of a (weak) point set anywhere in the plane meeting every such body that intersects the unit circle. In the strict convention consider bodies with an interior circle point and require interior hitting. Then in both conventions

      Pi_p(a,b) = Theta( 1 + max(1,a)^(1/p)/b ),                    (P)

with the infinity exponent interpreted as zero. **The implicit constants can be absolute uniformly over all 1<=p<=infinity**, not only fixed p. Thus the sharp large-axis dependence is a/b for a diamond (p=1), sqrt(a)/b for an ellipse (p=2), a^(1/p)/b for general lp contact order, and 1/b for a rectangle (p=infinity). For a<=1 all have the same order 1+1/b.

For the finite circle stock weak heavy-range problem, n distinct labels, threshold 1<=k<=n, R=n/k, set X=1+max(1,a)^(1/p)/b. The lower construction gives

      worst weak tau_k >= c min(R,X)

with absolute c uniformly in all p. For ellipses p=2 it matches the upper:

      worst weak tau_k = Theta( min(R,1+sqrt(max(1,a))/b) ),        (E)

uniform absolute constants in n,k,a,b. The same order holds for p=1 and p=infinity, and for each fixed even integer p (then upper implicit constant may depend on p). The pure universal piercing theorem (P) holds for all real p. We do not assert this finite-heavy matching upper for arbitrary noninteger p without a separate uniform circle-component count. This theorem concerns weak piercing points, not strong points constrained to the stock. It is confined to congruent bodies of this fixed lp shape, not an arbitrary family of ellipsoid scales.

## 1. The square erosion lemma, with Euclidean displacement

Let E be any rotated/translated copy of K_p(a,b); work in its own orthonormal major/minor coordinate frame. Pick any point u=(x,y) in the closed E. For 0<r<=b/4, there exists a point z at Euclidean distance at most

      D_r=2r+a(r/b)^p+b(r/a)^p                                   (1)

from u for which the axis-aligned (in this body frame) square of half-side r centered at z lies in E. In particular the Euclidean closed disk B_r(z) lies in E. For p=infinity, take D_r=2r instead.

To prove it for finite p, let X=|x|,Y=|y|, and first shrink each towards the origin by r with clipping: X'=max(0,X-r), Y'=max(0,Y-r). If X,Y>=r then the outer square corner magnitudes are X,Y, so their normalized p-sum is <=1; the whole square fits by unconditional coordinate monotonicity.

If Y<r<=X, set the new minor magnitude to zero and further cap the new major magnitude at

      a (1-(r/b)^p)^(1/p)-r.

This cap is nonnegative since a>=b and r<=b/4. It makes the outer corner satisfy the p-body inequality exactly or better. The required additional shrink in X is at most

      a[1-(1-(r/b)^p)^(1/p)] <= a (r/b)^p,

using (1-u)^(1/p)>=1-u for 0<=u<=1,p>=1. If X<r<=Y, make the analogous cap on the minor magnitude with additional shrink <=b(r/a)^p. If both magnitudes are <r then simply choose z=0; its square fits since (r/a)^p+(r/b)^p<=1/2. Restore signs of the altered magnitudes. The coordinate displacement sum is bounded by (1), hence so is Euclidean distance. For p=infinity just clamp the coordinate magnitudes to a-r and b-r (nonnegative), moving at most r per coordinate; the square fits directly.

Write E_-r for the set of z whose Euclidean closed B_r(z) lies in E (the closed erosion). It is convex: from any two centers z,z', the segment center plus an arbitrary common offset in B_r is the convex combination of the two endpoints plus that offset, both in E. Lemma (1) supplies actual erosion points within the stated distance of **every** point of E, including its sharp major-axis tips. This is a local contact-order statement and uses no smooth-boundary assumption; it includes the nonsmooth diamond and rectangle.

## 2. Upper: a universal thin-line grid, not an area mesh

Set s=min(a,1) and choose

      r = b/100                       if a<=1,
      r = min(1,b/a^(1/p))/100          if a>=1 (finite p),
      r = min(1,b)/100                 if a>=1 (p=infinity).

Then r<=b/100 and r<=s/100. From (1), D_r<=4s/100=s/25 for all p>=1, uniformly. For a<=1 this uses b<=a=s and (1/100)^p<=1/100. For a>=1, a(r/b)^p<=(1/100)^p and b(r/a)^p<=(1/100)^p since b<=a and p>=1. The rectangle bound is smaller.

Consider an arbitrary E that contains a circle point u, even if only tangent. Pick z in E_-r within s/25 of u. The two major-axis endpoints of E are distance 2a apart, so at least one endpoint v has distance >=a from z. The erosion lemma gives z' in E_-r within s/25 of v. Thus |z'-z|>=a-s/25>=.96s. Their full segment is inside E_-r. Truncate it to length s/2 from z, obtaining a segment inside E_-r whose points are all within (.5+.04)s of u. This remains near the unit circle even when the major axis is huge.

Construct the following point set universally, independent of E and its orientation. Draw all vertical and horizontal grid lines of spacing h=s/8 in world coordinates. Along each line put points at multiples of r in its other coordinate, restricting to:
* if a<=1: points at distance <=2a from the unit circle (a closed annular tube including its central hole only if the radius condition allows);
* if a>=1: points inside the square [-2,2]^2.

The truncated erosion segment has length s/2 greater than the maximal diameter sqrt(2)*h of one mesh cell, hence meets at least one grid line. Its intersection point lies in E_-r. The nearest sampled point along that line is within r/2 of it. This sample belongs to the specified restricted domain: when a<=1 it is at distance <(.54+.005)a<2a from u on the unit circle; when a>=1 it has distance <.545+1<2 from the world origin. Because it is within r/2 of a center whose closed B_r lies in E, it is strictly interior to E. Thus the same grid hits even every body that only touches the circle, and the weak hitting point is interior.

Count the finite grid. For a<=1 cover the circle by O(1/a) evenly spaced anchor disks of radius say a/4; its whole 2a tube is then covered by O(1/a) disks of radius 3a (choose nearest circle point, with origin handled since its distance to the circle is 1). Each such disk meets O(1) vertical/horizontal mesh lines and contains O(a/r+1) samples on each, because h=a/8. Thus total is O((1/a)(a/r+1))=O(1/b). Equivalently this is a 1D line-length budget along the unit circle, not a full annular area grid of mesh b. For a>=1 the fixed square meets O(1) mesh lines, each with O(1/r) points. This gives O(1+a^(1/p)/b), or O(1+1/b) when p=infinity. These counts are absolute uniformly in p, because r and D_r were chosen with uniform constants.

## 3. Lower: radial outer-inset tangent family

Use direction u_theta=(cos theta,sin theta), and its perpendicular v_theta. For each direction let E_theta have major axis radial u_theta, minor axis v_theta, and center (1+a-epsilon)u_theta, with 0<epsilon<min(a/2,1/4) chosen common. The unit-circle point u_theta lies strictly inside this body (its major displacement has magnitude a-epsilon<a and its minor displacement is zero). Thus this is a family of legitimate strict-intersection as well as closed-intersection requests, and a lower bound against even closed hitting of them proves both conventions. Taking epsilon=0 instead would give pure outward tangent contact, but strict inset is convenient.

If any plane point x hits E_theta, write its polar angle as phi and folded difference delta=phi-theta, and its radial magnitude as R0. Its radial projection is >=1-epsilon>3/4; in particular x≠0 and delta in (-pi/2,pi/2). Write

      t = R0 cos(delta) - (1-epsilon)  in [0,2a].

For finite p its tangential projection satisfies

      |R0 sin(delta)| <= b [1-|1-t/a|^p]^(1/p)
                       <= b min(1,(p t/a)^(1/p)).

The latter inequality is the elementary Bernoulli bound for 0<=t<=a, and trivial for t>=a. Hence

      |tan(delta)| <= b min(1,(p t/a)^(1/p))/(1-epsilon+t).

For a<=1 this is <=(4/3)b. For a>=1 use p^(1/p)<=2 and t^(1/p)/(3/4+t)<=4/3 (split t<=1 and t>=1), giving <=(8/3)b/a^(1/p). In the rectangle case the tangential projection <=b directly gives <=(4/3)b at every size, as expected for exponent zero.

Consequently a single weak point x can hit bodies E_theta whose directions lie only in an angular arc centered at phi of length <=C min(1,b/max(1,a)^(1/p)), with an absolute constant C independent of p. To cover the whole angular circle one needs at least the reciprocal order, Omega(max(1,max(1,a)^(1/p)/b)), which equals Omega(1+max(1,a)^(1/p)/b). This matches section 2 and proves (P). The lower exploits major-axis contact depth: as a grows, the allowed near-entry transverse thickness is roughly b/a^(1/p); it is not obtained merely by counting disjoint stock traces.

## 4. From pure piercing to finite heavy weak nets

For any stock and k, a universal pure piercing set also hits every heavy range, so upper O(X) is immediate. To get a finite lower, take m=floor(n/k) evenly spaced radial directions and their E_theta above. Each contains its genuine unit-circle anchor strictly. Put k distinct circle labels in a sufficiently tiny cloud around each anchor, within the corresponding strict E_theta and in disjoint neighborhoods of other cloud centers. Add any remaining n-mk labels arbitrarily. Every chosen E_theta is a heavy range of >=k labels regardless of any extra incidental inclusions.

The angular bound from section 3 implies any one weak point belongs to at most

      1 + C m min(1,b/max(1,a)^(1/p))

of the actual chosen m bodies, because their directions are equally spaced. Thus a weak net requires at least

      m/(1+C m min(1,b/max(1,a)^(1/p))) = Omega(min(R,X)),

using m>=R/2 when R>=1 and X>=1. The proof is uniform in n,k,a,b,p and does not assume weak points belong to the stock. A rational Cartesian circle stock follows by choosing the cloud labels rational along the circle inside their actual strict neighborhoods; the E_theta need not be moved.

For ellipses p=2, the restriction score on the unit circle has trigonometric degree two (or degree one/constant in circular degeneracies) so every range trace is at most two circular runs. If its score is identically zero then the entire circle is in the closed convention and the strict range is empty; this is harmless. A strong point net selecting every ceil(k/2)-th original circular label has size at most ceil(n/ceil(k/2))<=2R+1. Every unhit run contains at most ceil(k/2)-1 labels and two such runs together have fewer than k, so the net hits every heavy range. It is a permissible weak net as well. Taking the smaller of this and pure grid yields O(min(R,X)), matching the lower and proving (E).

For p=1 and p=infinity a polygon with four sides intersects the circle at at most eight points, counting isolated tangencies; at most four circular components result (entire containment handled separately). Use every ceil(k/4)-th stock label for O(R) upper. For any fixed even integer p, the implicit polynomial has degree p restricted to circle (the shifted and rotated body); its trigonometric restriction has degree <=p, hence at most 2p roots counting multiplicity unless identically zero. At most p circular components then give O_p(R) upper by taking every ceil(k/p)-th label. These component bounds suffice for the matching min law in the stated regimes. No uniform finite-component claim for arbitrary real p is needed or used in the pure piercing theorem.

## 5. Exact geometric controls

The independent replay uses exact rational arithmetic on true body axes from tiny through highly elongated large scales and p values 1,2,3,4,8 and infinity. It constructs many actual rational unit-circle contact points and rational orientations, chooses centers with the contact points at prescribed normalized body coordinates, applies the square erosion lemma via rational power-root bounds, and verifies all four square corners inside the actual fixed body. It constructs from two eroded points a rational truncated segment, finds its actual world-grid horizontal or vertical line crossing, samples the globally defined point grid, then checks that sampled point is strictly in the true rotated body and in the claimed annulus/square domain. For the independent lower mechanism it checks actual outward-inset rotated-body point memberships and their exact radial/tangential ratio inequality. The analytic angular counting gives the global lower; no finite direction discretization is mistaken for a proof of continuous coverage.
