# Unequal axes: sharp spherical weak piercing and finite disjoint-body lower

## Main theorem

Fix dimension d>=2, real 1<=p<=infinity and ordered positive coordinate half-axes a1>=a2>=...>=ad>0. Let

      K_p(a1,...,ad)={ x: sum_i |xi/ai|^p <=1 },

with the obvious orthogonal box for p=infinity. Rigid rotations and translations of this one prescribed body are allowed. Set

      A=max(1,a1)^(1/p),
      X=product_(i=2..d) max(1,A/ai),

with infinity exponent zero. The minimum number of arbitrary plane-space weak points needed to meet *every* such body intersecting the unit sphere is

      Theta_d(X),

with constants depending only on d, uniformly over p and unequal axes. This holds even for the strict-intersection/strict-hitting convention. It fully matches the unequal-axis pure law, strengthening the prior axisymmetric-only lower. There is **no log loss**.

Moreover, for every n-label sphere stock size and threshold k (1<=k<=n, R=n/k), the worst weak heavy-range net has lower Omega_d(min(R,X)) and upper O_d(X). The lower is by a deterministic finite family of pairwise disjoint true congruent bodies with strict sphere contact, **not** a random-parameter averaging or asymptotic cloud approximation. At d=2 the earlier circle component argument (ellipses, etc.) supplies the matching O_d(R) upper for those component-bounded types. For general d we do not claim the additional linear-in-R upper; in particular the pure weak theorem and finite lower do not settle all high-dimensional finite net behavior.

The proof's two new ingredients are (i) recursive prescribed-axis piercing inside a bounded cube via coordinate hyperplanes and genuine affine cross-sections, and (ii) a triangular-projective angular packing of actual radial bodies that matches the product scale even with extremely unequal minor axes.

## 1. Anisotropic erosion near a true sphere contact

Write a=a1, s=min(1,a). For all i choose half-widths

      r_i = c_d min(s,a_i/A),                                    (1)

with c_d>0 a sufficiently small dimension-only constant. Thus r_i=c_d a_i if a<=1, and r_1=c_d if a>=1. The r_i are nonincreasing. Work in the orthonormal body frame. For any x in the true closed body, with finite p let epsilon=sum_i (r_i/a_i)^p. Each ratio is <=c_d; epsilon<=d c_d^p when a<=1, or <=d c_d^p/a when a>=1. In particular epsilon<1/4. Scale x'=(1-epsilon)x followed by coordinate crop

      z_i = sign(x'_i) max(|x'_i|-r_i,0).

The oriented box centered at z with coordinate half-widths r_i lies in the body: its outer coordinate magnitudes max(|x'_i|,r_i) have normalized p-sum at most (1-epsilon)^p+epsilon<=1. As every point of the given shape has Euclidean radius <=sqrt(d) a in the body frame,

      ||z-x|| <= sqrt(d) a epsilon + sqrt(sum_i r_i²) < s/20

if c_d=1/(100d²), say, uniformly for p>=1. For p=infinity directly crop into the coordinate intervals [-a_i+r_i,a_i-r_i], with Euclidean displacement <=sqrt(sum_i r_i²)<s/20. Thus near **every** contact point (including sharp tips) the body contains an actual oriented anisotropic box of widths (1). Its interior contains the true Euclidean ellipsoid centered at z with half-axes r_i/2 along the same rotated frame. Any point of this smaller ellipse is strictly interior to the original lp-body, because it lies in the open box.

In particular if the body intersects the sphere, such an inner ellipse is centered within s/20 of a sphere point. It suffices to pierce all these oriented inner ellipses.

## 2. Recursive fixed-axis piercing in a bounded cube

We prove a general lemma in Euclidean dimension d: for fixed half-axes ell_1>=...>=ell_d>0 with ell_1<=s, the family of all oriented ellipsoids of exactly these axes and centers in a cube [-C s,C s]^d has a universal finite piercing set of cardinal O_(d,C)(product_i(s/ell_i)). Its points can hit strictly inside each ellipse. Constants depend on d,C but not axis ratios.

We give a robust constructive extension throughout recursion. In an m-dimensional affine coordinate subspace (some world coordinates already fixed), suppose the ellipsoid has affine representation

      E = { c + sum_(i=1..m) ell_i w_i z_i : sum_i z_i² <=1 },

where the frame W with columns w_i in the free subspace has least singular value >=1 and operator norm <=K, for a predetermined dimension-step constant K. Its free center coordinates are bounded by C s; all ell_i<=s. Initially the frame is orthonormal, K=1. The inductive universal set must work for every such frame, not just one chosen orientation.

For m=1, use grid spacing ell_1/8 in the single free coordinate over a bounded slightly enlarged region. The interval half-length is >=ell_1 since ||w_1||>=1, so a nearest grid point is strictly interior; count O_C(s/ell_1).

For m>=2, fix coordinate hyperplane grids in every free coordinate j with spacing h=ell_1/(8m), and take the finitely many such planes with coordinate in ±(C+K)s (up to harmless endpoint margins). These choices depend only on the supplied axes and dimension/frame bounds, not the actual orientation. The central major generator segment c+t w_1, |t|<=ell_1/4, has projection length >=ell_1/(2 sqrt(m)) on some free coordinate e_j, since ||w_1||>=1. Thus it crosses a grid plane strictly in its interior at c'=c+t0 w_1, |t0|<ell_1/4. The coordinate plane of crossing lies in the prescribed finite grid.

In that plane, project the remaining generator columns along w_1:

      w'_i = w_i - w_1 (e_j·w_i)/(e_j·w_1),    i>=2.

The denominator is nonzero and can choose |e_j·w_1|>=||w_1||/sqrt(m). For coefficients v_i, the resulting vector is W applied to the full coefficient vector with appended first coefficient -sum v_i (e_j·w_i)/(e_j·w_1). Hence its norm is >=sqrt(sum v_i²); the new frame's least singular value remains >=1. Its operator norm is bounded by K(1+mK), call this predetermined constant K', because the adjustment scalar has magnitude <=sqrt(m)K||v||. This bound does not depend on the actual ellipsoid.

Choose predetermined shrink delta=1/(8m K), and put smaller half-axes ell'_i=delta ell_i for i>=2. For any transverse coefficient vector z with norm<=1, the proposed section point

      c' + sum_(i>=2) ell'_i w'_i z_i

is in the original ellipse interior. Indeed the actual longitudinal correction from the projection has absolute value <=delta ell_1 sqrt(m) K<=ell_1/8, while |t0|<ell_1/4. Thus its original major normalized coordinate has magnitude <3/8, and the remaining coordinates are delta z with norm <=delta. Their squared total is strictly below one. The new section consequently contains a true affine Euclidean ellipsoid in the plane with the reduced axes ell'_i and the frame bounds K', centered at c' whose remaining free coordinates satisfy a predetermined enlarged bound (C+K)s.

Apply the induction to **each** candidate coordinate plane with these reduced axes and frame bounds. Their universal sets collectively hit the actual strict section just proved, hence hit the original ellipse. The number of planes is O_(m,C,K)(s/ell_1). The induction budget per plane is O_(m,C,K)(product_(i>=2)(s/(delta ell_i))), which differs from product_(i>=2)(s/ell_i) by a constant only. Multiplying proves the desired cardinal O_(d,C)(product_i(s/ell_i)). At each level only the fixed grid and predetermined constants appear; the adaptive choice of a suitable plane is in the proof that this universal set succeeds, not a requirement that its point locations depend on the target body. No SVD approximation or unknown section orientation occurs. This constructive section recursion is also an independent alternative to a volume-random-sampling logarithmic bound.

## 3. Apply to the sphere contact tube

For a<=1, partition world space into cubic cells of side s=a. At most O_d(s^(-(d-1))) such cells meet the unit sphere. Indeed the disjoint cell interiors that meet the sphere lie in a tube of Euclidean distance <=sqrt(d)s from it, whose volume is O_d(s) for 0<s<=1; divide by cell volume s^d. Choose a fixed reference coordinate cube around each such cell to contain all inner-ellipse centers within s/20 of its sphere points (section 1). Apply the recursive lemma to each cube with inner axes ell_i=r_i/2. Its cardinality is O_d(product_i(s/r_i)). Multiplying by the sphere-tube cell count gives

      O_d(s / product_i r_i)
        = O_d(a / product_i a_i)
        = O_d(product_(i>=2) 1/a_i)
        = O_d(X),

because every a_i<=a<=1.

For a>=1, s=1 and all the inner centers lie in one fixed bounded cube around the sphere. One application of the lemma gives O_d(product_i(1/r_i))=O_d(product_(i>=2) max(1,A/a_i))=O_d(X), using r_1=c_d independent of a and the p-dependent r_i in (1). In both cases the universal points hit the inner ellipsoid strictly inside the original body, including when its only circle/sphere intersection was a tangent point. This proves the required pure weak upper without any anisotropic placement, arbitrary rotation, or threshold assumptions on the circle/sphere stock.

## 4. Deterministic lower by a thin-coordinate triangular chart

We prove a stronger finite geometric lower via pairwise disjoint actual rigid copies, rather than relying only on a Haar probability estimate.

For a chosen unit direction u, take its radial-inset body with center (1+a-epsilon)u for any fixed 0<epsilon<min(a/2,1/4), and major axis along u. Choose an orthonormal transverse frame v_i (i>=2) to be specified. Sphere point u lies strictly inside. If x is in this body, then x·u>=1-epsilon>=3/4. Put t=x·u-(1-epsilon) in [0,2a]. By the normalized p-body inequality,

      |x·v_i| <= ai [1-|1-t/a|^p]^(1/p)
                <= ai min(1,(p t/a)^(1/p)),

for finite p, and <=ai for the box. Dividing by x·u=1-epsilon+t and using p^(1/p)<=2, t^(1/p)/(3/4+t)<=4/3, gives the uniform bound

      |x·v_i| <= 3 (ai/A) (x·u).                                  (2)

This is valid at all axes and does not depend on the other minor coordinates or on the scale of x.

Call a transverse index thin if w_i=ai/A<=epsilon_d:=1/(100d). Since axes are sorted, the thin indices form a suffix I of {2,...,d}. Ignore the other axes for packing purposes: their factors max(1,1/w_i) are bounded by an absolute dimension-only constant, so omitting them changes X by at most a dimension-only factor.

Take direction parameters y in the thin-coordinate cube |y_i|<=1/(10d), i in I. Set

      u(y)=(e1+sum_(i in I)y_i e_i)/sqrt(1+sum y_i²).

In the subspace span(e1,e_i for i in I), form tangent vectors f_i=e_i-y_i e1. Each is orthogonal to u(y), and the f_i are linearly independent. Perform Gram-Schmidt in descending i order (thinnest first) to obtain normalized v_i. This triangular order is crucial: f_i belongs to span(v_j:j in I,j>=i), only its own and thinner axes' tangent directions. The other, nonthin transverse axes are simply the coordinate vectors e_j, orthogonal to that subspace. These together with u(y) give a valid orthonormal frame (axis sign may be flipped for proper rotation without changing the unconditional body).

Suppose x lies in this radial-inset body. Let L=x·u(y)>0. Its projection onto the e1/thin subspace is

      L u(y)+sum_(i in I)(x·v_i) v_i.

By (2) the transverse remainder in this subspace has norm <=3 sqrt(d) epsilon_d L < L/4. Meanwhile u(y)'s first coordinate is >.99 by the small y-cube. Thus x_1>=L/2>0; large coordinates in ignored directions cannot affect this conclusion because those basis vectors have zero e1 coordinate.

For each thin i,

      |x_i-y_i x_1|=|x·f_i|
         <=sum_(j in I,j>=i)|f_i·v_j| |x·v_j|
         <=6 d w_i L,

because ||f_i||<=2 and w_j<=w_i for thinner j. Divide by x_1>=L/2:

      |x_i/x_1-y_i|<=12 d w_i.                                   (3)

Thus membership restricts the fixed world-projective coordinates x_i/x_1 to a rectangular thin-parameter box around y, with coordinate radii 12d w_i. The wider axes, regardless of their physical lengths, cannot smear these inequalities; that is precisely the benefit of thinner-first triangular orthogonalization.

Now choose a Cartesian lattice of parameter y values in the tiny cube above, with coordinate spacing 36d w_i in each thin dimension (one point if that spacing exceeds cube length). Its cardinal is at least c_d product_(i in I)(1/w_i), hence >=c'_d X after accounting for the finitely bounded ignored factors. Any two different lattice values differ in some thin coordinate by strictly more than 24d w_i. By (3) no actual plane-space point can lie in both of their radial-inset bodies, even on the boundary. Therefore these are **pairwise disjoint actual congruent bodies**, each containing its own unit-sphere point u(y) strictly. If there are no thin indices take a single body; X is then bounded by a dimension-only constant.

Any weak piercing set needs at least one point for every disjoint body, yielding the pure lower Omega_d(X). This is stronger than merely saying Haar direction/frame measure of each point's hit set is small; it gives a finite separate-body construction, useful for heavy thresholds.

## 5. Finite heavy-range lower from disjoint bodies

For any count n and threshold k let m=floor(n/k). From the disjoint family select min(m, its cardinal) bodies. Put k distinct sphere labels in a tiny neighborhood of each body's own strict interior sphere point, keeping them inside that body. The bodies are disjoint, so these groups of labels are disjoint. Add any remaining labels anywhere distinct on the sphere. All selected bodies are heavy, and each weak point hits at most one of them regardless of stock. Hence the required weak net has size at least c_d min(R,X). Each cloud can be chosen rational Cartesian on the true sphere via dense rational stereographic parametrization of a nonempty open spherical neighborhood. This proves the promised deterministic finite lower, including cases with only one very thin minor axis and all other minor axes huge. The pure grid upper O_d(X) remains available for every stock.

## 6. Independent exact controls

The companion replay tests unequal-axis bodies in dimensions 2,3,4,5,6 for p=1,2,4,infinity and four very different axis vectors including multiple tiny minors and huge leading axes. It uses true rational orthonormal frames from Householder products and rational unit-sphere contact points, checks anisotropic cube erosion by exact outer-corner inequalities, then recursively selects the actual coordinate-grid hyperplanes and projected frames. At each projection step rational LDL checks the Gram-minus-identity positive semidefinite condition, and the final universal-grid point is checked strictly inside the original oriented inner Euclidean ellipse and actual lp-body by exact rational scores. No eigenvector computation or numerical axis sorting is trusted. A second independent rational check constructs thin-chart Gram-Schmidt vectors in descending thin order, verifies the exact triangular span relation, and checks the projective inequalities on rational vectors obeying the thin cone constraints with arbitrarily large ignored-coordinate components. Three finite thin-chart grid examples also use actual radial ellipsoids with unequal axes, rigorously certify each rational sphere point strictly inside its own body and outside every other chosen body by rational square-root score intervals. The analytic proof (3) gives actual disjoint rigid copies; no finite set of tested points is used as a substitute for disjointness.
