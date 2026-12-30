# Smooth uniformly curved convex bodies: anisotropic scaling weak contact law beyond lp symmetry

## Theorem

Let K0 be a fixed compact convex body in R^d, d>=2, with origin in its interior and C² boundary of everywhere strictly positive principal curvatures. Scale it by the positive diagonal matrix D=diag(a1,...,ad), a1>=...>=ad>0 (the axes are fixed relative to K0), and then allow arbitrary rigid rotations/translations of the single shape DK0. We do **not** assume central symmetry, reflection symmetry, a quadratic boundary, or alignment between coordinate axes and curvature eigendirections.

Let A=sqrt(max(1,a1)), X=product_(i=2..d) max(1,A/ai). The minimum size of a weak point set in R^d meeting every such rigid body that intersects the unit sphere is

      Theta_(K0,d)( X ).

The same holds if the shape must contain a sphere point strictly and the piercing point must be interior. The constants can depend on the fixed K0 and d, but are independent of all a_i and of the rotation/translation.

For finite n-label distinct sphere stock and heavy threshold k, set R=n/k. There is a worst-stock weak lower Omega_(K0,d)(min(R,X)) from finitely many pairwise disjoint actual congruent bodies with strict sphere contact and a universal upper O_(K0,d)(X). We do not assert a matching O(R) finite-heavy upper for arbitrary high-dimensional shapes. For d=2, this yields the pure congruent weak scale law Theta_K0(1+sqrt(max(1,a))/b) for every fixed smooth positively curved convex body, not merely the ellipse.

More general sufficient analytic assumptions are identified in the proof: the upper uses a defining squared gauge with globally Lipschitz gradient, and the lower uses a unique inward-normal coordinate support point with quadratic cap at the minimum-first-coordinate support. Uniform positive curvature is a clean sufficient condition for both, rather than a necessary claim for every possible body.

## 1. Smooth squared gauge

Define the (possibly asymmetric) Minkowski gauge g(x)=inf{t>0:x in t K0}, with g(0)=0. Its square f=g² is convex, positively two-homogeneous, and K0={f<=1}, f(0)=0. Convexity follows from subadditivity and nonnegative homogeneity of the convex gauge, then composition with the increasing convex square on [0,infinity). For a C² boundary with 0 interior, radial rays meet the boundary transversely: any support normal n at boundary point y has n·y>0 since the support plane lies a positive distance from 0. The implicit radial parametrization therefore gives g and f C² off the origin. The Hessian of f is homogeneous of degree zero under positive dilation and is continuous/bounded on the unit sphere; the gradient is homogeneous of degree one, extends continuously to 0 with value 0, and f is differentiable there since f(x)=O(||x||²). Thus grad f is globally Lipschitz with some finite constant L: integrate bounded Hessian along a line segment avoiding 0, or split a segment at 0 and use continuity. Increase L to at least 1 if desired. Consequently

      f(v+w) <= f(v)+grad f(v)·w+(L/2)||w||²                    (1)

for all v,w.

No curvature isotropy or evenness of the gauge was used in this smoothness step.

## 2. New anisotropic box erosion without unconditional symmetry

Let a=a1, s=min(1,a), and fix small c=c(K0,d)>0. Set half-widths

      r_i=c min(s, ai / sqrt(max(1,a))),     delta_i=r_i/ai.

For a<=1, r_i=c ai. For a>=1, each delta_i<=c/sqrt(a), and r_1=c. Let x be any point of DK0, including a boundary contact. Write u=D^-1 x in K0. Set epsilon=2 L sum_i(delta_i²), chosen <1/4 by sufficiently small c. Let u'=(1-epsilon)u, so f(u')=(1-epsilon)² f(u)<=1-epsilon. Pick normalized shift v coordinatewise **against the gradient** at u':

      v_i = -delta_i sign(partial_i f(u')),

with v_i=0 if that gradient component is zero. Put z=D(u'+v). For any physical box offset h with |h_i|<=r_i, write w_i=h_i/ai, |w_i|<=delta_i. Then

      grad f(u')·(v+w)<=0,
      ||v+w||²<=4 sum_i delta_i².

Applying (1) gives f(u'+v+w)<=1-epsilon+2 L sum_i delta_i²=1. Therefore the whole axis-aligned box z+product_i[-r_i,r_i] lies in DK0, even though K0 need not be unconditional or symmetric. This is the key difference from the lp crop proof: linear terms are canceled by a direction-aware coordinate shift rather than by coordinate sign symmetry.

Since K0 has bounded Euclidean radius M, the displacement from x is

      ||z-x|| <= epsilon a M + sqrt(sum_i r_i²).

For a<=1 this is <=C_(K0,d)(c²+c) a; for a>=1 it is <=C_(K0,d)(c²+c). Choose c sufficiently small to ensure ||z-x||<s/20 uniformly all axis ratios. In particular every boundary contact lies close (on scale s) to an interior true Euclidean ellipsoid with semiaxes r_i/2 centered at z, contained in the open box and hence inside the body. This conclusion applies after any rigid rotation/translation.

## 3. Sharp pure weak upper via recursive coordinate piercing

Use the previously proved recursive fixed-axis piercing lemma in dimension d: all rigid ellipsoids of fixed half-axes ell_i<=s in decreasing order, with centers restricted to a cube of side O(s), are pierced strictly by a universal set of O_d(product_i(s/ell_i)) points. Its proof selects coordinate hyperplanes crossing the central major segment, and then projects the remaining frame columns along the largest-axis direction; the projected frame has least singular value >=1, bounded operator norm after each step, and a scaled true (d-1)-dimensional ellipsoid section lies strictly in the original. Recursion across finitely many coordinate planes gives the product size without logarithmic loss. This is an exact geometric lemma, already separately proved and independently checked in the unequal-axis lp weak-piercing packet; no arbitrary-rotation sampling estimate is assumed here.

At a<=1 cover the sphere by the O_d(a^(-(d-1))) coordinate cells of side s=a meeting it, with enlarged centered cubes enclosing the z locations of the inner ellipses from section 2. Apply this piercing lemma to ell_i=r_i/2 in each enlarged cube. The total count is

      O_(K0,d)(a^(-(d-1)) product_i(a/r_i))
       = O_(K0,d)(1/product_(i>=2) ai)
       = O_(K0,d)(X).

Indeed all axes <=1. At a>=1, s=1 and every such inner-ellipse center near a sphere contact lies in one bounded cube. The same lemma yields O_(K0,d)(product_i 1/r_i)=O_(K0,d)(X), since r_1=c and the others are c min(1,ai/A). Every sample hitting an inner ellipse is strictly interior to the original DK0 copy. This upper works even when the original body just touches the sphere.

## 4. Quadratic cap at one distinguished support direction

For the lower choose q0 in K0 minimizing the first coordinate. Strictly positive curvature implies strict convexity and uniqueness of this support point. Its outward normal is -e1. Locally near q0 the C² boundary is an inward graph over its transverse tangent hyperplane, with gradient zero and positive definite Hessian by the principal curvature assumption. Standard Taylor inequality thus gives

      y1 - q01 >= c ||y_perp-q0_perp||²

for all local body points (interior points are on the inward side of the graph). Compactness and uniqueness of the support point extend the inequality to all y in K0 with another positive constant; outside a fixed neighborhood the coordinate deficit has a positive minimum, while transverse diameter is bounded. We obtain

      |yi-q0i| <= C_K0 min(1,sqrt(y1-q01)),  i>=2.                 (2)

The inward normal segment q0+t e1 is strictly interior for all sufficiently small positive t, by the local graph and smooth embedded boundary. These two facts are also the explicit sufficient lower assumptions mentioned above: lower curvature is needed only at this distinguished support normal plus unique global support, not necessarily elsewhere if (2) is known.

Given a desired radial direction u, orient the major e1-coordinate of DK0 along u and its other scaled coordinate axes along some orthonormal transverse frame v_i. Translate the scaled support point D q0 to (1-epsilon0)u, where epsilon0>0 is sufficiently small that epsilon0<=1/4 and q0+(epsilon0/a)e1 lies strictly in K0. Thus the actual sphere point u belongs strictly to this congruent body. For any point x of the body, its radial projection has t=x·u-(1-epsilon0)=a(y1-q01)>=0. Its transverse coordinates are x·v_i=ai(yi-q0i). By (2),

      |x·v_i| <= C_K0 ai min(1,sqrt(t/a)).

Dividing by x·u=1-epsilon0+t>=3/4+t yields

      |x·v_i| <= C'_K0 (ai/A) (x·u),     A=sqrt(max(1,a)).         (3)

This is the sharp quadratic-contact direction restriction, valid for a genuinely arbitrary asymmetric curved K0 translated by its actual support point. The transverse displacement taking q0 to the sphere contact is included in this translation; no hidden center-at-contact assumption occurs.

## 5. Match the lower by deterministically disjoint bodies

For completeness we restate the product packing mechanism adapting section 4 of the previous unequal-axis weak theorem. Let w_i=ai/A. Mark thin indices with w_i<=a sufficiently small epsilon_(K0,d)>0; ignore larger ones, whose factors max(1,1/w_i) are bounded by a constant depending on the fixed body and d. Take parameter y in the small cube of coordinates only on these thin axes, |y_i|<=1/(10d), and define unit direction

      u(y)=(e1+sum_(thin i)y_i e_i)/sqrt(1+sum y_i²).

Define tangent vectors f_i=e_i-y_i e1 for thin indices orthogonal to u(y), and orthonormalize them in decreasing i order, **thinnest first**, to v_i. Then f_i belongs to the span of its own and thinner v_j (j>=i). Assign other transverse coordinate axes e_j to the nonthin parameters. This gives a valid frame for the specified D scaling (if needed orient its determinant by a sign of the final vector, preserving the absolute-value bounds (2)–(3); for asymmetric K0 this does change the actual body but it is still a proper rotation of the original body, with (2) applied in that assigned signed frame and bound (3) unchanged). More simply one may choose the sign when constructing each tangent basis vector and maintain the span relations, ensuring the final frame is proper from the start.

For any x in the radial support-inset body at direction u(y), L=x·u(y)>0. By (3) and small thin w_i, the transverse thin remainder in the subspace span(e1,thin coordinate axes) has norm <L/4, so world-coordinate x_1>=L/2. Ignored broad transverse coordinates are orthogonal to this subspace and do not enter x_1. By the triangular span relation,

      |x_i-y_i x_1|=|x·f_i|<=C_(K0,d) w_i L

for every thin i, using w_j<=w_i for all thinner j and bounded basis coefficients. Hence

      |x_i/x_1-y_i| <= C'_(K0,d) w_i.                            (4)

Choose a Cartesian y lattice with spacing >2 C' w_i (say 3 C'w_i) in each thin coordinate, inside the fixed small cube, one point if a spacing exceeds cube length. Its count is Omega_(K0,d)(product_thin 1/w_i)=Omega_(K0,d)(X). No x can lie in two bodies associated to different grid values y, since its same projective world coordinates would then satisfy incompatible inequalities (4) in a coordinate separating them. Thus the actual bodies are pairwise disjoint, each a congruent rigid copy of the scaled original K0 and each containing its own sphere point u(y) strictly. Any weak set meeting all these bodies needs one point per body. This matches the pure upper, without random rotations or a logarithmic packing loss.

For finite n,k choose min(floor(n/k), available number of disjoint bodies) from this family. Put k distinct sphere labels in each body's tiny strict neighborhood of its own contact direction; add remaining labels arbitrarily. Every chosen body is heavy and disjoint from every other such body, making every weak net at least c min(R,X). Rational Cartesian sphere labels can be chosen in the strict neighborhoods by dense rational stereo parametrization. This establishes the stated finite lower.

## 6. Actual nonsymmetric curvature-family control

The independent replay does not merely test ellipses. It uses the explicit smooth **noncentrally symmetric** convex polynomial body

      K0 = { F(x)=||x||²+e x1³+e ||x||^4 <=1 },    e=1/20.

Its global Hessian lower is >=2 - 6e||x|| +4e||x||² >=2 -9e/4 >0. Thus it is globally strongly convex; since F(0)=0 and grad F(0)=0, its level-one boundary is compact, smooth and positive-curvature. (Indeed F(x)>1 for ||x||>1.) It is genuinely not centrally symmetric, even about a translated center. To see this, let r0>0 solve r0²+e r0^4=1. For x1≠0 and transverse norm r0, the level score is 1+x1²[1+2e r0²+e x1+e x1²]>1, because the bracket is >=1-e/4>0. Thus the maximum transverse section radius is attained uniquely at coordinate x1=0, by rotational symmetry and strict increase with transverse norm. A center of symmetry would have zero transverse coordinates (each transverse range is symmetric about 0), and its first coordinate would have to preserve this unique maximum, hence be 0. But F(-e1)=1 and F(e1)>1 contradict symmetry about 0. Its minimum first-coordinate support is q0=-e1 exactly, and grad F(q0)=-(2+e)e1. Strong convexity gives the exact global cap ||y-q0||²<=3(y1+1) for points with F(y)<=1. The normal inward segment is interior.

For this independent control one can use F itself instead of squared gauge in section 2: convexity and F(0)=0 give F((1-eps)u)<=1-eps, while Hessian operator norm <6 on B2 gives the same Taylor argument with L=6 (all tested shifted box points stay in B2). Thus the control directly computes gradient shifts with exact rational polynomial arithmetic. It checks every corner of the true anisotropic interior box (not just one unconditional corner, which would be invalid for arbitrary K0), and recursively selects the actual coordinate-hyperplane sample point inside the resulting Euclidean ellipsoid. Its world-to-body membership in the genuine scaled noncentral polynomial is checked exactly after rational orthonormal rotation. Axis vectors include large unequal aspects, and sampled normalized body points include the actual distinguished support point as well as interior and other boundary-near points. The thin-chart disjointness mechanism is already independently checked in the previous unequal-axis packet and here the noncentral quadratic support-cap condition is also directly controlled. This is a geometry proof and actual body control, not a John's-ellipsoid approximation whose constant factor would fail to preserve sharp large-axis contact order.
