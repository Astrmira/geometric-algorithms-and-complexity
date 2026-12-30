# Complete directional scale classification for fixed planar convex polygons on a circle

## Theorem

Let P0 be any fixed full-dimensional compact convex polygon in the plane. Choose the first coordinate as the prescribed long scaling direction, and let D=diag(a,b), a>=b>0. The actual shape DP0 may be rigidly rotated/translated arbitrarily; its shape and axes are otherwise fixed. The minimum weak piercing number of all such shapes intersecting the unit circle has the following exact asymptotic scale dichotomy (constants depending only on P0):

* **Vertex-end type:** If at least one of the two first-coordinate supporting faces of P0 is a unique vertex, set S(a)=max(1,a).
* **Two-edge-end type:** If both first-coordinate supporting faces are nondegenerate vertical edges, set S(a)=1.

These exhaust all possibilities for a full-dimensional polygon. The pure weak piercing number is

      Theta_P0(1 + S(a)/b).

Furthermore over arbitrary n distinct unit-circle points and weak hitting every range of at least k labels, R=n/k, the worst weak-net size is exactly of order

      Theta_P0( min(R, 1+S(a)/b) ),

with constants uniform a,b,n,k. This holds for closed as well as strict shape ranges. In particular the rectangle's bounded-large-axis factor is shared by every polygon with both end supporting faces of positive transverse length, even highly nonsymmetric trapezoids or multi-edged polygons. A single exposed tip instead enforces the linear large-axis factor a/b, even if its opposite end is an edge. The result is for the fixed scaling direction relative to P0; changing that direction can change type.

## 1. Vertex-end case, by the established contact-order theorem

Translate P0 so 0 is an interior point (this does not change the family of translates after scaling). The finite convex gauge is globally Lipschitz. If the minimum-first-coordinate support is a unique vertex q, all other vertices v have v1-q1>0 and the finite positive minimum is m>0. Any body point is a convex combination of vertices, which gives

      |y2-q2| <= (max_v |v2-q2|/m) (y1-q1),

and also a global bounded transverse difference. Thus the unique support satisfies the exact linear cap criterion of the earlier Holder-contact weak theorem at exponent p=1. Its sharp unequal-axis result supplies the pure upper/lower Theta_P0(1+max(1,a)/b) and the finite heavy lower Omega_P0(min(R,1+max(1,a)/b)). If only the **maximum** first-coordinate support is a vertex, use the polygon rotated by pi before the coordinate analysis: diag(a,b) commutes with this planar rotation, so the set of rigid copies is the same and the minimum support is now unique. The linear cap lower applies there. The arbitrary-vertex strict inset in that theorem handles tilted vertices whose physical normal direction alone does not enter their interior cone.

For clarity the upper part of that earlier p=1 theorem works for *every* fixed convex body with a Lipschitz gauge even when its support is an edge: a small radial shrink permits an anisotropic box of widths c min(s,ai/A), s=min(1,a), A=max(1,a), near contact, thence prescribed-axis recursive piercing and circle tube cover. Thus for a<=1 we already have O_P0(1/b) in either type. Below we remove the large-a factor specifically for two-edge-end polygons.

## 2. Two-edge-end geometry: uniform vertical width and bounded slopes

Let the P0 projection on the first axis be [xmin,xmax]. Its vertical cross-sections are [l(x),u(x)]. Convexity makes l convex and u concave. Polygonality makes both finite continuous piecewise-affine on the closed interval, with all slopes finite: a vertical side is a supporting line in the first direction and thus can occur only at an extreme endpoint, not as an interior segment of either graph. Let M bound all absolute slopes. Since both end faces have positive lengths, the nonnegative concave slice-width function u-l has positive endpoint minimum w0>0. Hence

      u(x)-l(x)>=w0 throughout [xmin,xmax].

After actual scale D=diag(a,b), the physical lower/upper profiles are

      L(x)=b l(x/a), U(x)=b u(x/a),

on [a xmin,a xmax]. Their Lipschitz constants are <=M because b/a<=1, and their slice separation is >=b w0.

Set s=min(1,a), r=c_P min(s,b), with a small positive constant depending on fixed M,w0 and xmin/xmax. We prove every point p=(x,y) of this true polygon lies within s/20 (or any other prescribed small multiple of s by adjusting c_P) of a point z whose closed axis-aligned square of half-side r lies in the polygon.

Clip x to x' in [a xmin+r,a xmax-r], which is nonempty for c_P small and changes x by at most r. Choose y' by clipping y to

      [L(x')+(M+1)r, U(x')-(M+1)r].

This interval is nonempty since b w0>=2(M+1)r, again by the choice of c_P. As y was originally between L(x) and U(x), profile Lipschitzness gives |y'-y|<=(2M+1)r. Hence |z-p|<= (2M+2)r can be made <s/20. For every |X-x'|<=r we have
      L(X)<=L(x')+Mr<=y'-r,
      U(X)>=U(x')-Mr>=y'+r,
and X is in the physical x-span. Therefore the entire square centered at z is genuinely inside the scaled polygon. This verifies a uniform erosion distance O_P(r), **not** the a(r/b) first-order long-axis displacement of a generic sharp vertex. Rotating/translating the true body preserves the contained Euclidean B_r.

## 3. Actual pure weak upper in the two-edge-end case

For large a>=1, the physical polygon's horizontal span is a(xmax-xmin)>=xmax-xmin, a fixed positive constant. Choose the r constant in section 2 small enough that the erosion distance is also less than a small fraction of W=xmax-xmin. Given a circle contact p, first find an erosion center z within O_P(r) of it. One of the polygon's endpoints of horizontal extremal span is at distance at least aW/2 from z; its own erosion substitute exists with the same small offset. The erosion is convex, so it contains a segment from z of length at least min(W/4,1/2) within a fixed bounded disk around the original circle. (Take a truncation of the segment toward that endpoint.) The segment length is a strictly positive body-only constant. Place a fixed horizontal/vertical line grid of spacing less than one quarter of this length in a bounded region enclosing that truncated segment, and sample each line at spacing <=r. Every such segment crosses a mesh line; its nearest sample is within r/2 of an erosion point and hence strictly inside the original shape. There are O_P(1) lines of bounded lengths, giving O_P(1/r)=O_P(1+1/b) universal weak points independent of a.

For a<=1, the generic fixed-body p=1 bound from section 1 directly gives O_P(1/b); alternatively apply the same segment argument with lengths of order a and sample the O(1/a) circle contact patches, each having O(a/b) line points. Thus the pure upper is O_P(1+1/b) throughout the two-edge-end case. This constructive upper pierces all closed circle intersections by interior points, not only ranges containing many stock points.

## 4. Actual radial lower in the two-edge-end case

For a fixed polygon, choose a normalized point q on its minimum-first-coordinate supporting face. Translate/rotate its actual scaled body so that this end is radial outward and q maps to a sphere direction u, using the arbitrary tiny interior inset if strict intersection is desired. More explicitly choose q_in=(1-delta)q+delta z0, z0 any fixed polygon interior point, delta small enough that a(q_in,1-q1)<=1/4; translate D q_in to u. Then any body point x has radial projection x·u>=3/4, while its transverse coordinate magnitude is <=C_P b because the normalized polygon is bounded and all transverse displacements (including q_in) are scaled by b. Thus its angular deviation from u satisfies |tan(delta_angle)|<=C_P b.

As the radial direction u ranges over the unit circle, any one weak point belongs only to bodies whose directions lie in an arc of width O_P(min(1,b)). To hit all directions requires Omega_P(1+1/b) weak points. For the finite-stock lower, choose m=floor(R) evenly spaced directions and put k distinct sphere labels in each corresponding actual strict body's tiny neighborhood of the contact point, adding arbitrary remaining points. Each weak point hits at most O_P(1+m min(1,b)) of these heavy bodies, so every weak net has size Omega_P(min(R,1+1/b)). This lower works whether or not the two end faces have equal lengths, and does not assume their centers align.

## 5. Match finite heavy upper by bounded circle components

Let P0 have v actual polygon edges, fixed. A rigid copy of its scaled polygon can intersect the circle boundary only through its v straight side lines, each with at most two circle points (a straight line cannot coincide with a nondegenerate circle arc). For a simple conservative bound, mark those at most 2v circle points. Membership is constant on each open arc between consecutive marked points, and marked points themselves can contribute isolated components in the closed convention or split intervals in the strict convention. Thus every trace is a union of at most 4v+1 circular runs, including all tangency degeneracies and full-circle containment. Let J=4v+1. A circular regular-in-index strong sample selecting every ceil(k/J)-th label has size <=ceil(n/ceil(k/J))=O_v(R) and hits all heavy ranges: each unhit circular run has at most ceil(k/J)-1 labels, and J such runs still fewer than k. As a weak net this is available for every stock.

Take the better of this strong-net bound and the corresponding pure universal piercing set in either directional type. Combine with the proven finite lower for vertex-end or two-edge-end shapes to get the sharp finite min formula in the theorem.

## 6. Exact actual controls

The replay uses three explicit nonsymmetric planar polygons described by rational upper/lower piecewise-linear profiles: two with both endpoint edges of unequal positive lengths, and one with only its minimum endpoint an edge and maximum endpoint a unique vertex. It verifies profile convexity/concavity and positive endpoint-width conditions. At six axis regimes from strongly thin small shapes to extremely long shapes, it checks every chosen erosion square's actual four corner inequalities, performs rationally rotated real sphere-contact placement, constructs the actual line-grid crossing and sampling point inside the scaled polygon, and tests its strict membership against the exact convex polygon gauge. The unique-tip case uses its true p=1 linear cap and anisotropic-gauge erosion; the two-edge-end case uses the clipping construction above. Radial lower ratio checks are independently performed on actual polygon points with strict interior inset. These are physical geometric controls, not an assumed rectangular approximation to arbitrary sloping polygons.
