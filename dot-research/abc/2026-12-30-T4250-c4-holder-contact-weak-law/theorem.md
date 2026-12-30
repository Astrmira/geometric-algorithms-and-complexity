# General Holder/contact-order criterion and exposed-vertex polytope weak law

## Theorem

Let K0 be a fixed compact convex body in R^d, d>=2, containing 0 in its interior. Let the prescribed shape be the diagonal scaling DK0 with ordered positive factors a1>=...>=ad, and allow arbitrary rotations and translations. Suppose p is fixed in [1,2] and K0 satisfies the following two analytic conditions:

(Upper condition) there is a convex defining function F with K0={F<=1}, F(0)=0, and:
* for 1<p<=2, F is C¹ on a fixed neighborhood of K0 and its gradient there is Holder of exponent p-1;
* for p=1, F is Lipschitz on such a neighborhood (the Minkowski gauge always supplies this for any convex body).

(Lower condition) the minimum-first-coordinate support point q0 of K0 is unique, and there is a constant C_K such that for all y in K0,

      ||y_perp-q0_perp|| <= C_K min(1,(y1-q01)^(1/p)).             (1)

Set A=max(1,a1)^(1/p) and X=product_(i>=2) max(1,A/ai). Then the minimum weak point set piercing every rigid DK0 copy with nonempty intersection with the unit sphere has cardinal Theta_(K0,d,p)(X), both for closed and strict intersection/hitting. The finite n,k heavy-range worst weak net is at least Omega_(K0,d,p)(min(R=n/k,X)) and at most the pure upper O_(K0,d,p)(X); this is not a claim of higher-dimensional O(R) upper.

In particular:

* **Every fixed full-dimensional polytope whose minimum-first-coordinate face is a unique vertex** satisfies p=1 assumptions; hence its sharp general unequal-axis pure weak scale is product_(i>=2) max(1,max(1,a1)/ai). This applies to a generic choice of first scaling direction relative to a fixed polytope, including arbitrary nonsymmetric tilted simplices. It is not asserted when e1-minimizing face is a facet of positive dimension; the box's different law is a genuine exception.
* Every fixed C² positive-curvature convex body satisfies the p=2 version as proved before.
* For any 1<p<2, the asymmetric convex body F(x)=sum_i |xi|^p+eta x1<=1 with fixed eta>0 satisfies the criterion, giving the intermediate contact exponents without unconditional symmetry.

The upper condition is one-sided regularity sufficient to create near-contact boxes; the lower condition is a local support-cap condition made global by compactness. We do not assert that these two hypotheses are necessary, or that one exponent describes all exotic convex bodies.

## 1. General Holder-gradient anisotropic erosion

Write a=a1,s=min(1,a), choose small c=c(K0,d,p)>0 and set

      r_i=c min(s,ai/A),     delta_i=r_i/ai.

If a<=1, r_i=c ai; if a>=1, each delta_i<=c/a^(1/p) and r1=c. Let u in K0 be an arbitrary normalized body point, so x=Du is the original actual scaled point.

For 1<p<=2, on the fixed neighborhood the Holder gradient condition with some L gives the Taylor remainder

      F(u'+w)<=F(u')+grad F(u')·w+C||w||_2^p

for segments within that neighborhood. This follows by integrating the Holder gradient along the line (C can be L/p), and ||w||_2^p<=sum |w_i|^p for p<=2. Choose epsilon= C' sum_i delta_i^p<1/4 with C'>=2^p C. First shrink u'=(1-epsilon)u; by convexity and F(0)=0, F(u')<=(1-epsilon) F(u)<=1-epsilon. Now choose normalized point z'=u'+v with v_i=-delta_i sign(partial_i F(u')), setting v_i=0 if the component vanishes. For any offset |h_i|<=delta_i,

      grad F(u')·(v+h)<=0,
      ||v+h||_2^p <= 2^p sum delta_i^p,

so Taylor gives F(z'+h)<=1. For small c all these arguments remain in the fixed neighborhood of K0 (u' is in K0 and perturbations are uniformly small). Thus the actual scaled oriented box centered Dz' with half-widths r_i is contained in DK0. This cancels first-order terms WITHOUT assuming an unconditional or centrally symmetric body.

For p=1 use any locally Lipschitz convex defining F with constant L, epsilon=L sum_i delta_i and z'=u'=(1-epsilon)u without a gradient shift. Then F(u'+h)<=F(u')+L||h||<=1 by the same epsilon choice. In particular the global gauge of a convex body containing 0 is Lipschitz: it is subadditive and g(v)<=||v||/r0 for some inscribed centered Euclidean ball of radius r0, giving |g(x)-g(y)|<=max(g(x-y),g(y-x))<=||x-y||/r0.

In both cases the physical center displacement is bounded by

      ||Dz'-Du|| <= epsilon a M_K + sqrt(sum_i r_i²),
      M_K=max_{u in K0}||u||.

For a<=1, epsilon<=C d c^p gives distance <=C_K(c^p+c)s; for a>=1, epsilon<=C d c^p/a gives the same bound with s=1. Choosing c small gives displacement <s/20. The anisotropic box contains a true inner Euclidean ellipse of half-axes r_i/2 in its interior. This is actual erosion near every body point, regardless of orientation or contact at a nonsymmetric sharp support.

The previously proved recursive fixed-axis piercing lemma in a bounded cube (central major generator segment, coordinate hyperplane crossing, projected frame least singular >=1, reduced remaining axes) hits all such inner ellipses using O_d(product_i(s/r_i)) points per local center region of scale s. For a<=1 cover the sphere-contact tube by O_d(s^(-(d-1))) scale-s cubes, giving O(s/product_i r_i)=O(X). For a>=1 one bounded cube of centers suffices, giving O(product_i 1/r_i)=O(X) since r1=c. This is the pure weak upper without any logarithmic loss. It hits strictly in the original body.

## 2. Lower support cap with arbitrary inward inset

Let q0 be the unique support point in (1), with minimum first coordinate. For any radial unit sphere direction u, orient the first physical axis along u, and choose the transverse axes orthonormally. To ensure strict sphere contact even at a sharply tilted vertex, do **not** assume moving along +e1 from q0 enters the interior. Instead choose any z0 in int K0 (zero is available) and set

      q_in=(1-tau) q0+tau z0,     0<tau<=c_K/max(1,a).

This is strictly interior by convexity, for any positive tau<1. Translate the rigid shape so its scaled q_in maps to the unit-sphere point u. Let Delta=D(q_in-q0) in the body frame; then 0<Delta1<=1/4 for small c_K (the first coordinate increases from its minimum). Its transverse shift obeys |Delta_i|<=C_K ai tau<=C_K ai/A, since A<=max(1,a) for p>=1.

For x in this actual body, radial projection is

      x·u=1-Delta1+t,       t=a (y1-q01)>=0,

for y the underlying K0 coordinate. Thus x·u>=3/4+t>0. Its transverse projections obey by (1)

      |x·v_i| <= ai |yi-q0i| + |Delta_i|
               <= C_K ai [min(1,(t/a)^(1/p))+1/A].

Divide by x·u. For a<=1 this is O_K(ai); for a>=1 use t^(1/p)/(3/4+t)<=4/3 and A=a^(1/p), giving

      |x·v_i| <= C_(K,p) (ai/A) (x·u).                            (2)

This lower restriction holds for actual strict-inset rigid copies, even if the original support vertex is tilted such that physical +e1 along its normal never enters the tangent cone. No smooth normal existence or inward-direction symmetry was assumed.

Apply the earlier deterministic thin-chart packing argument to (2). Mark ratios w_i=ai/A below a sufficiently small constant; others affect X only by a bounded factor. Parameter directions u(y)=(e1+sum_thin y_i e_i)/norm in a small cube. Orthonormalize f_i=e_i-y_i e1 in thinnest-first order to choose the transverse axes of each actual body; f_i spans its own and thinner v_j. Then thin membership (2) forces x1>0 and |x_i/x1-y_i|<=C' w_i for every thin coordinate. A Cartesian parameter grid with spacing >2C'w_i therefore gives pairwise disjoint actual bodies, count Omega(X), each containing its own sphere point u(y) strictly. (If the body is not reflection invariant, choose signs of the final orthonormal basis to ensure proper rotation; the absolute coordinate bounds and the triangular spans are unaffected.) This matches pure upper. As before choose up to floor(R) disjoint copies and k rational sphere labels in each strict neighborhood to get the finite heavy lower Omega(min(R,X)), adding arbitrary extra labels.

## 3. Exposed-vertex polytopes (p=1)

For a fixed full-dimensional polytope containing 0, its gauge is Lipschitz, so the upper assumption at p=1 always holds. If the minimum-first-coordinate face is a unique vertex q0, let the finite other vertices be v. Each v1-q01 is strictly positive, with positive minimum m. Let M be maximum transverse distance of vertices from q0. For y a convex combination of the vertices,

      ||y_perp-q0_perp|| <= M sum_(v!=q0) lambda_v
                          <= (M/m)(y1-q01).

Also transverse distances are bounded by M. Thus (1) holds with p=1, and the pure weak piercing number has exact product order X with A=max(1,a1), constants depending on the fixed polytope,d. Generic coordinate scaling direction indeed exposes a unique vertex: avoid the finitely many hyperplanes of equal projection of two distinct vertices. No claim is made when the minimizing face contains a positive-dimensional segment or facet; e.g. rectangles with the major axis normal to their long-end facet are exactly such a different contact regime, with the previously proved smaller p=infinity exponent.

## 4. A genuinely asymmetric intermediate contact order example

For p in (1,2), fix eta>0 and take F(x)=sum_i |xi|^p+eta x1. This is convex and coercive because p>1; 0 has F(0)=0<1, so K0={F<=1} is compact full-dimensional. Its gradient is Holder p-1 globally: each one-variable derivative sign(t) p|t|^(p-1) obeys that bound by concavity of t^(p-1) for same sign, and a bounded factor for opposite signs; the added constant gradient is irrelevant. The minimum first coordinate is attained uniquely with other coordinates zero, because all nonzero transverse terms strictly increase F. Let its first coordinate be q01. Across K0, the first-coordinate function F1(t)=|t|^p+eta t is Lipschitz on a compact interval, hence

      sum_(i>=2)|yi|^p <=1-F1(y1)=F1(q01)-F1(y1)<=C(y1-q01).

This gives (1) at exponent p, and the general theorem applies to a family beyond lp balls and positive-curvature p=2 shapes. For the p=3/2 exact control choose eta=7/4. Its minimum support is q0=-4e1 (8-7=1; for more negative coordinate F1>1), whereas maximal positive first coordinate is <1. The transverse section radius is uniquely maximal at minimizer of F1, first coordinate -(7/6)^2=-49/36. Any central symmetry center would be at this cross-section-maximal coordinate, while symmetry of first-coordinate endpoints would then force positive endpoint 2*(-49/36)+4=23/18>1, contradiction. Thus it is a genuinely noncentrally symmetric intermediate-order convex example.

## 5. Independent actual controls

The replay includes exact rational tilted simplices constructed from standard simplex vertices using an invertible rational map with all generator columns having first coordinate positive and second coordinate 1, then shifting by barycenter. Their minimum-first-coordinate vertex is unique, but the +e1 direction does not enter their tilted tangent cone (second coordinate remains fixed), so this specifically verifies the arbitrary interior-direction inset rather than a misleading radial-normal interior assumption. Their finite affine gauge is explicit and all anisotropic erosion box corners, support linear caps, and actual recursive mesh piercings are checked in exact rational arithmetic for unequal axes and rational frames.

The additional p=3/2 tilted-body banks use actual asymmetric F(x)=sum |xi|^(3/2)+(7/4) x1. Exact outward rational square-root intervals evaluate its memberships and nonlinear cap; gradient signs are checked via rational squared comparisons, and every translated anisotropic box corner after the Holder-gradient erosion shift is rigorously verified inside. An independent recursive coordinate-hyperplane sample is checked against the original nonlinear scaled body. These are actual physical controls for both the endpoint p=1 (sharp vertices) and an intermediate p=3/2, complementing the previously exact arbitrary smooth-curved p=2 packet. The general criterion is analytic; the finite tests do not estimate or assume regularity exponents from samples.


Replay counter note: the final p=3/2 line's `section Gram` counter is cumulative across both sub-banks: 640 simplex checks plus 180 new tilted-Hölder checks = 820. All other reported counts are per-bank. The source is unchanged.
