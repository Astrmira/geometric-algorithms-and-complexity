# Exact optimal zero-margin central-slab Minkowski chain for the inner affine ellipse law

Let E_s be the centered planar ellipse with semiaxes a_s=e^{(λ+1)s+c}, b_s=e^{(λ−1)s+c}, s∈R. The horizontal coordinate is the distinguished faster-growing axis, even when a_s<b_s. Assume 1<λ<3. Let C_χ(E_s)=E_s∩{|x|≤χ a_s}, χ∈[0,1], the full closed central slab **including boundary arcs**, not a concentric inner homothet. Seek a single family of arbitrary compact convex bodies V_s with
                      C_χ(E_s)⊂V_s⊂E_s
such that all V_s form a Minkowski chain (even up to translation). Then the exact maximum feasible slab fraction is
                           χ*=sqrt((λ−1)/2).                (1)
In fact a constructive equivariant choice with nonempty interior achieves χ*. This is a zero-relative-margin result: true ellipse arcs in the central slab are contained exactly, not merely approximated by an inner contraction. It is independent of the previous robust positive-margin net theorems.

As a consequence, for a finite point sample and original queries from the affine family, **all** queries with at least k sites in their translated central slab of width χ* can be hit by O(N/k) original stock points. In particular the subclasses whose zero-margin heavy trace has a fixed positive fraction in this slab have uniform linear primal nets. Thus the unresolved non-linear zero-margin primal cost for this λ interval lies entirely in the two distinguished tip caps (in the quantitative sense that the central-slab-heavy queries can first be serviced linearly). This does not yet determine the cost for the remaining tip-dominated original queries.

## 1. Construct an exact chain covering the maximal slab

Set p=(λ+1)/2∈(1,2), q=p−1∈(0,1). Write D(t)=sqrt(1+t²) and t0=sqrt((2−p)/(p−1)). For t≥0 define
     F(t)= A+B t^p               for 0≤t≤t0,
          D(t)                   for t≥t0,
     B=t0^{2−p}/[p D(t0)],
     A=D(t0)−B t0^p = (2/p) sqrt(p−1).
At t0 both value and first derivative match D. For t∈[0,t0], the ratio D'(t)/t^{p−1}=t^{2−p}/D(t) is nondecreasing there, since its logarithmic derivative has numerator (2−p)+(1−p)t²≥0. Therefore D'(t)≤pB t^{p−1}=F'(t), and with equality of values at t0 we obtain F(t)≤D(t) on the entire inner interval. F is convex, nondecreasing on [0,∞), and F−tF'≥0: on the inner interval the latter decreases to D(t0)−t0D'(t0)=1/D(t0)>0; on the outer interval it equals 1/D(t)>0.

Define an even homogeneous support function on the plane by
  h_V(u,v)=|u| F(|v|/|u|) for u≠0, and h_V(0,v)=|v|.
It is convex: within the positive quadrant it is the perspective of a convex nondecreasing F, and its two coordinate derivatives are nonnegative (F' and F−tF'); hence extending by absolute values preserves convexity. The values at u=0 are the continuous limiting values because F(t)=D(t) eventually. A finite convex homogeneous function is the support function of a compact convex body V. Since F≤D we have V⊂unit disk; since F≥constant>0 on finite t and agrees with D for large t, V has nonempty interior about the origin.

Now take
         V_s=diag(a_s,b_s) V,
so h_{V_s}(u,v)=a_s |u|F(t), t=(b_s/a_s)|v/u|. Differentiate with respect to s:
  ∂_s h_{V_s}=a_s |u| G(t),    G(t)=2p F(t)−2tF'(t).
On the inner interval G is exactly constant 2pA. On the outer interval,
          G(t)=2[q D(t)+1/D(t)].
At t0 these values match and the derivative matches zero. Indeed
  (G/2)'=t[q(1+t²)−1]/D(t)^3 ≥0 for t≥t0,
  (G/2)''=[(p−2)+(p+1)t²]/D(t)^5 ≥0 for t≥t0,
and both apply including their endpoint limits. The second inequality follows since t0²=(2−p)/(p−1)≥(2−p)/(p+1). Also
         G(t)/2−tG'(t)/2=p/D(t)+t²/D(t)^3>0
on the outer interval, and on the inner interval G is positive constant. Thus G has the same perspective convexity and absolute-value coordinate monotonicity conditions as F. At u=0 extend the support derivative by 2q b_s |v|, its continuous limit. It is a true support function at every s. Its integral between s1<s2 is again a support function (positively homogeneous and convex, since an integral of such functions remains convex). This integral equals h_{V_s2}−h_{V_s1}; hence V_s1 is a Minkowski summand of V_s2. The construction is a global chain with no scale-span bound.

For the unit disk, the support point at normal (u,v), u>0,v≥0, with ratio t=v/u has horizontal coordinate 1/D(t). On normals with t≥t0, supporting value of V is exactly the disk's. Since the latter has a unique support point and V⊂disk, its support point is therefore included in V. The same holds by reflection in all quadrants. At t0 the horizontal coordinate is 1/D(t0)=sqrt(p−1)=χ*. The central disk slab |x|≤χ* is the convex hull of those retained upper/lower arcs (including the vertical chord endpoints), so it lies entirely in V. Affine transformation proves C_{χ*}(E_s)⊂V_s⊂E_s for all s. This includes zero-margin boundary incidences exactly. If open conventions are required for hits, use interior of V_s while retaining open original traces; see the note in Section 3.

## 2. Sharp impossibility for any more generous common slab

Suppose some family W_s made a Minkowski chain up to translations and retained C_χ(E_s) with χ>χ*. Each W_s has vertical width exactly 2b_s since the slab includes the entire vertical diameter of the ellipse. For λ>1, b_s strictly increases. Since summand comparison implies nondecreasing widths, the only possible chain order is the natural increasing s, irrespective of translations chosen for comparisons.

Average W_s under the four coordinate sign reflections by Minkowski addition and division by four; call the result ̄W_s. The source slabs and ellipses are invariant under these reflections and convex, so their containment bounds persist. Summand comparison also persists because reflection and Minkowski average commute with sums; any translation term averages to zero. Consequently ̄W_s is centrally symmetric and even in each axis, with h_{̄W_t}−h_{̄W_s} a convex support function even in x and y for t>s. Such a function has nonnegative partial derivative in y at every differentiability point with y>0, by one-variable convexity and evenness.

Fix s0 and choose a positive normal (u,v) whose original ellipse support point has normalized squared horizontal coordinate
              w=(x_s0/a_s0)² in (q,χ²).
Such a normal exists since 0<q<χ²≤1. By strict inequalities and continuity, for all s in a small interval around s0 and normals near the chosen one, the original supporting point lies in the retained slab, so h_{̄W_s} equals h_{E_s} on that normal neighborhood and their gradients agree there. The original vertical support coordinate is
 y_s = b_s² v / sqrt(a_s² u²+b_s² v²),
and differentiating at fixed normal gives
              d/ds ln y_s = λ−1−2w_s,
          w_s = a_s² u²/(a_s²u²+b_s²v²).
This is strictly negative near s0 by w_s>q=(λ−1)/2. Choose t>s close enough in that interval. At the chosen normal the y partial derivative of the summand support h_{̄W_t}−h_{̄W_s} is exactly y_t−y_s<0, contradicting its even convexity. This excludes every χ>χ*, including families not generated by a fixed affine base, non-symmetric originals, and any arbitrary compatible rotations/translations of the comparisons (the source ellipses themselves remain coaxial and centered as prescribed). The chain optimum therefore is exact.

For λ≥3 the original family E_s is already a chain and χ=1 works. At λ=1, a comparable pair would have zero vertical width of its summand (both original vertical diameters fixed by any nonzero slab), so the vertical support derivative could not change; for any positive χ it does change at a slab-contact normal, by the same formula. For −1<λ<1, any positive common slab retains width_x≥2χa_s, width_y=2b_s; widely separated scales have strictly opposite width inequalities, so no one chain can cover positive χ on the entire line. The construction and sharp positive threshold (1) concern precisely 1<λ<3.

## 3. Zero-margin net implication and scope

The family {V_s translations} is generated by a planar Minkowski chain. Its translated members are pseudodisks in the generic strict convention (see the earlier C4 universal translate pseudodisk/Minkowski comparison and the linear strong-net theorem for a planar Minkowski chain); the planar support/linear strong-net theorem consequently gives O(N/k) stock points hitting each translated V_s containing at least k points. For each original E_s translate whose central slab contains at least k sample points, the corresponding V_s translate contains them and lies inside the original. Its hit services the original. Closed or open membership both work at the exact endpoint χ*. For open queries, all points strictly inside the original ellipse and lying in the maximal slab are strictly inside V_s: in the unit chart, interior points with |x|<χ* are obviously inside the contained slab interior; for |x|=χ*, apart from its two original-boundary endpoints, the vertical cut chord is also interior to V. Indeed h_V(1,0)=A=(2/p)χ*>χ* and F'(0)=0, so the point (A,0) belongs to V, as does its reflection. The hull of the entire vertical cut chord and this exterior-horizontal point supplies a positive neighborhood to the right of every interior chord point; the slab itself supplies one to the left (and similarly for the other cut). Thus no true open-incidence site is accidentally placed on the replacement boundary there. Apply the linear net theorem to either interiors or closed bodies as required; if a generic strict arrangement is desired on a finite comparison table, a common sufficiently small homothetic shrink (open) or expansion (closed) preserves all truth signs and the chain, after which the usual small smooth/generic perturbation of the finite Minkowski chain can be used. This strictification is for the selected range table of V_s, not an alteration required to the original ellipse law.

For original heavy traces at threshold N/R, if a fixed fraction η of their trace lies in the counted central slab, then it has ≥ηN/R sites and can be serviced by O(R/η) points. The union of such net with any further tip net handles the original class. This does not bound costs of ellipses all or mostly supported in their two tip caps. In particular it does not contradict the already known Ω(R log log R) primal lower for the whole affine family.

## 4. Exact controls

The companion replay checks rational exponent cases p=3/2,5/3,7/4 with algebraic radical-free coefficient identities where possible, strict derivative signs for both support branches, and exact signs of the vertical-gradient obstruction on deliberately chosen inward contact normals beyond χ*. It also tests actual rational unit-circle points and equivalent support values at reachable cap endpoints. These are controls of the analytic proof, not a substitute for it.