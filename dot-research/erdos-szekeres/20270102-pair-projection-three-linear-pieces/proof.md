# A full two-label realization projection needs only three extra linear pieces

Let P be n>=2 distinct general-position old planar points, and let A,B be nonempty open cells of all old pair lines (bounded or unbounded, inside or outside the old hull). Prescribe an arbitrary mask of strict orientations s_p det(p,x,y)>0 (s_p in {-1,+1}) for every old point p. Define
    V={x in A : there exists y in B satisfying the entire mask}.
We prove that V is either empty, all A, or the intersection of A with a union of at most three open convex polyhedral regions in the plane, each described by at most three auxiliary strict linear inequalities (the first by at most two). In total at most eight auxiliary linear forms suffice, independently of n and the number of B's facets. This includes one-sided masks and unbounded cells; no pair-space contractibility assumption is used.

The old cell A itself may have arbitrarily many facets. The claim is that the existential compatibility with this one additional label does not introduce many additional boundary lines.

## Proof

Use the prior uniform extreme-anchor theorem. For x throughout A, either the desired signed rays admit no direction (then V is empty), or there are two fixed extreme old labels a,b, with signed rays
    v_a=s_a(x-a), v_b=s_b(x-b),
such that in their counterclockwise order from a to b all signed rays lie in an arc of angular length strictly less than pi. The entire pair mask is equivalent to
    det(v_a,y-x)>0, det(v_b,y-x)>0.
Thus the allowed direction rays form the open angular interval W(x) whose two endpoints are the rays of v_b and -v_a (in that counterclockwise order). This is a nonempty interval of length less than pi. If A=B, every x has a small positive move along an allowed direction inside the common open cell, so V=A. Henceforth A!=B.

For any fixed x in A let D(x) be the set of normalized directions y-x for y in B. Because B is a nonempty open convex set and lies on one strict side of an old pair line separating A from B, D(x) is an open connected arc on the circle of length at most pi. Fix just one representative point y0 in B, independent of x. Then W(x) meets D(x) if and only if at least one of the following holds:
(i) y0-x has direction in W(x);
(ii) the boundary ray of W(x) along v_b intersects B;
(iii) the boundary ray of W(x) along -v_a intersects B.
Sufficiency of (i) is immediate. For (ii)/(iii), openness of B ensures neighboring directions just inside W also hit B. For necessity, if neither boundary ray lies in D(x) but the open arcs meet, connectedness of D(x) implies it lies entirely inside W(x): remove the two boundary rays of W from the circle and use the two resulting open intervals. Then (i) holds. This argument treats strict boundary orientations correctly; a boundary-ray hit is used only as an openness witness, not as the selected y itself.

Condition (i) uses two linear strict forms in x because det(x-p,y0-x)=det(x-p,y0-p) for any fixed p,y0.

For either of the other conditions write its boundary ray as x+t sigma(x-p) for t>0, p in {a,b}, sigma in {-1,+1} as specified above. Define the direction cone from the old anchor p to the destination cell:
    K_p = {lambda(y-p): y in B, lambda>0}.
This is an open convex cone: positive combinations follow by convexity of B, and openness follows from the open sets lambda(B-p). It is contained in an open homogeneous halfplane (choose any other old point q and use B's strict side of line pq), hence is a nonempty angular cone of length at most pi, with at most two boundary rays, describable by at most two strict homogeneous linear inequalities. This remains true if B is unbounded; boundary rays are limiting directions and need not be achieved by a finite vertex.

The undirected line xp intersects B if and only if x-p belongs to K_p or -K_p. Crucially the choice of sign is fixed throughout A: using the same old pair pq, A is entirely on one strict side, as is B. If they lie on the same side then only membership in K_p is possible, if opposite then only membership in -K_p is possible. Thus the condition for the line to hit B is described, on A, by at most two fixed linear strict inequalities in x.

Now fix any old separating line of A,B with affine equation L(z)=h·z+c, oriented so L(x)<0<L(y) for x in A,y in B. If the undirected xp line hits B, then its *specified* ray direction sigma(x-p) hits B exactly when h·sigma(x-p)>0. Indeed for any y in the line intersection, y=x+t sigma(x-p) with real t, and
    0<L(y)-L(x)=t h·sigma(x-p).
Thus the sign of t is positive precisely when that directional derivative is positive, the last condition being a single fixed linear strict inequality in x. This proves that each boundary-ray alternative is described by at most three additional linear strict inequalities. Taking the union of the fixed-point alternative and two boundary-ray alternatives proves the theorem.

For n=1, with its one old label p, arbitrary orientation has a possible partner at every x!=p (the only old row is unconstrained); the exceptional x=p cannot occur in a strict pair. For n=0 distinctness alone poses no obstacle to choosing a partner. The stated three-piece theorem concerns n>=2.

## Consequences and limitations

With both old mask sides nonempty, the previously established two-point contractibility theorem also gives connectedness of a nonempty V, as a continuous projection, but the three-piece description does not require that assumption.

For any k prescribed distinct potential carrier points in one fixed row A, the number of subsets of these points that can be selected by compatibility with one other label and arbitrary destination cell/mask is at most (C(k+1))^24 with an absolute C: each of at most eight affine linear forms introduces a sign vector on the k fixed points. The arrangement bound in the three real coefficients of an affine form gives O((k+1)^3) possible sign vectors (including zeros), so their product bounds the selection patterns, with any of the finitely many groupings into three pieces. This remains true if the old stock/row data are allowed to vary so long as the k prescribed carrier points all remain in the source row being used. It is independent of arbitrarily many old facets or coordinate precision. Thus a single partner pair cannot provide an arbitrary membership selector among arbitrarily many prescribed carrier states.

On a fixed nondegenerate conic arc entirely in A, each of these at most eight auxiliary lines has at most two intersections with the arc. Away from at most sixteen such points membership is piecewise constant on the consecutive arc sections. This is a statement for points on the exact conic, not an assertion about arbitrary off-curve samples. The polynomial selection bound above applies to any prescribed finite points, with no conic assumption.

These results do not preclude arbitrary new-label feasibility complexes with multi-label interactions. Indeed the earlier three-new construction proves arbitrarily many full realization-space components when the old cell facets are allowed to grow. They specify why adding one label and using just its pair compatibility with one carrier cannot itself encode arbitrary large membership tables without further joint constraints.

## Exact controls

The standard-library rational verifier compares the three-piece membership criterion against direct strict halfplane intersection for all masks at multiple exact representative points from a collection of actual interior/exterior cells clipped by a box. Cone boundary rays are computed by the extreme vertices from the old anchor in its closed halfplane, with strict interior inequalities; the possible opposite ray choice is fixed by the old side. The controls include same-cell and one-sided-mask cases. The box merely gives finite control geometry; the analytic proof already treats unbounded cells. The previously archived rational polygon/clip module two.py is the only code dependency.
