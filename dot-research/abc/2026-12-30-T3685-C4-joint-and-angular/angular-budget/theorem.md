# A sharp angular budget for shallow crossings of planar ellipses

## 1. Statement and scope

Consider any generic finite family of n planar ellipses E_i of arbitrary positions, rotations, and sizes, individual aspects kappa_i=a_i/b_i>=1. Generic means no coincident boundaries, tangencies or triple intersections; the result concerns proper crossing vertices. For any crossing p of E_i,E_j, let gamma(p)∈(0,pi) be the angle between their outward unit normals and w(p)=|sin gamma(p)|. The depth d(p) counts other ellipses whose interiors contain p. Then for every integer k>=0,
    sum_{d(p)<=k} w(p) <= C(k+1) sum_i kappa_i
with an absolute C. In particular for exposed union vertices (depth zero) the bound is explicitly 20 pi sum_i kappa_i.

For the family of n genuinely congruent ellipses of any specified common aspect kappa>=1, the maximum of this depth-k angular weight has the sharp uniform order
    Theta(n min{n,(k+1)kappa}),    n>=2, k>=0,
with absolute constants and generic real placements. This also gives the same sharp order for the maximum count of shallow crossings satisfying |sin gamma|>=c0, for an absolute c0>0, because the lower witnesses have sine bounded below by such a constant. It does NOT bound the count of arbitrarily grazing crossings by this order; in particular sine tends to zero at both near-parallel and near-opposite normals. Thus it is a sharp ANGULAR/TRANSVERSE complexity theorem, not an unweighted union theorem.

## 2. True rolling disk and exact eccentric length density

Write an ellipse centered at c with semiaxes a>=b>0 as (z-c)^T Q(z-c)<=1, with Q symmetric positive-definite eigenvalues a^-2,b^-2. At p on its boundary the outward unit normal is N=Q(p-c)/||Q(p-c)||. Define
    r(p)=b²||Q(p-c)||>0.
The actual disk centered at p-r(p)N of radius r(p), tangent at p, is contained in the ellipse. Indeed for a displacement v from p in that disk one has ||v+rN||²<=r², hence N·v<=-||v||²/(2r). Expanding the defining quadratic,
    2 Q(p-c)·v + v^T Qv <= ( -||Q(p-c)||/r + b^-2 ) ||v||² =0.
This is a true interior rolling disk, with no local Taylor approximation. Also r is 1-Lipschitz in physical position because b²||Q||=1, hence 1-Lipschitz along boundary arclength.

In principal eccentric coordinate theta, the boundary parametrization p-c=(a cos theta,b sin theta) after the rigid rotation gives arclength speed
    v(theta)=sqrt(a² sin² theta + b² cos² theta),
    r(theta)=(b/a)v(theta)=v(theta)/kappa,
    curvature(theta)=a b / v(theta)^3.
In particular curvature times r equals b²/v(theta)²<=1, and the exact density identity is
    ds/r(p) = kappa dtheta,
    integral_boundary ds/r(p) = 2 pi kappa.
Note the improvement over using a global minimum rolling radius b²/a: the locally varying true tangent disk radius captures the long low-curvature sides of an eccentric ellipse exactly.

## 3. Charge an exposed crossing to a covered arc on its smaller-radius curve

At any exposed proper crossing of E=A and F=B, put u=|sin gamma| in (0,1]. If necessary exchange the bodies so that at the crossing p the local rolling radii satisfy r_A(p)=r0<=r_B(p). Enumerate the A-boundary arc starting at p in the direction into B. Its unit tangent t0 obeys N_B·t0=-u, by the transverse normal angle. At arclength s<=r0/2 along that arc, the Lipschitz radius gives r_A>=r0/2, and the curvature inequality in Section 2 gives k_A<=2/r0. Integration of the unit tangent derivative bounds the displacement d(s)=A(s)-p by
    ||d(s)-s t0|| <= s²/r0,    ||d(s)||<=s.
Hence for 0<s<=u r0/4, using r_B>=r0,
    N_B·d(s) + ||d(s)||²/(2r_B)
      <= -u s + (3/2)s²/r0 <0.
This strict inequality means the entire entering open arc of length u r0/4 lies inside B's actual tangent disk, and thus inside B. Meanwhile r_A(s)<=r0+s<=5r0/4. Therefore this arc has eccentric angular measure
    integral ds/(kappa_A r_A(s)) >= u/(5 kappa_A).

On the boundary of one ellipse, the portion inside the union of interiors of all other ellipses is a finite union of open arcs (or the whole curve). Each exposed generic crossing is an endpoint of one such covered component, with its entering direction uniquely determined. The above charged arc lies in that component. Across all charged crossings on one curve, the charge arcs are disjoint between different components; within one component at most its two endpoints charge, so the total multiplicity is at most two. Summing their eccentric angular measures cannot exceed 4 pi on this curve. Thus the total crossing sine charged to this ellipse is <=20 pi kappa_A. Every exposed crossing is assigned exactly once (arbitrary tie-breaking for equal r), yielding
    sum_exposed |sin gamma| <=20 pi sum_i kappa_i.
This argument does not assume any common aspect, common size, finite orientation palette, or separation between centers.

The underlying proof in fact gives a general convex-body version: if a regular C² convex body has a positive boundary function r(s) that is 1-Lipschitz in arclength and supplies at every point an actual contained tangent disk of radius r, with curvature <=1/r (this last inequality also follows from local second-derivative comparison with the tangent disk), then the same charge gives
    sum_exposed |sin gamma| <=10 sum_i integral_{partial E_i} ds/r_i(s).
For ellipses the exact integral evaluates to 2 pi kappa_i. This is a direct arclength/curvature statement rather than a combinatorial pseudodisk assumption.

## 4. Weighted shallow complexity via sampling

Retain bodies independently with probability p=1/(k+2). For a fixed proper crossing of depth d<=k, the probability that its two defining ellipses survive while all d other covering interiors are omitted is p²(1-p)^d>=c/(k+1)² (absolute c>0). For a generic arrangement this event makes the same vertex exposed on the selected union, with original unchanged angle. Therefore linearity of expectation and Section 3 give
    c/(k+1)² sum_{d(v)<=k} |sin gamma(v)|
        <= E sum_{v exposed in sample} |sin gamma(v)|
        <=20 pi p sum_i kappa_i.
Rearranging proves the asserted O((k+1) sum_i kappa_i) bound. For congruent ellipses the trivial all-pair bound is at most 4 binom(n,2) unit-weight crossings, yielding the minimum with O(n²).

A supplementary quantitative fact for congruent ellipses: at any crossing of an irregular four-proper-crossing pair, the angle cannot be arbitrarily close to pi for fixed kappa. Such a pair has a common disk of radius r_min/4=b²/(4a): at least one of its four convex-intersection corner exterior turns is <=pi/2 by total exterior turn 2pi, and the two interior tangent disks of radius r_min at that corner have center distance <=sqrt(2)r_min, hence the asserted common disk. If q is its center and p any crossing of the pair, both outward normals there satisfy (q-p)·N_i<=-r_min/4. Since ||q-p||<=2a, summing gives ||N_1+N_2||=2 cos(gamma/2)>=r_min/(4a)=1/(4 kappa²). For gamma>=pi/2, this yields |sin gamma|>=1/(8 kappa²). Thus the number of exposed irregular crossings with angle >=eta>0 is O(n kappa /min{sin eta, kappa^-2}) for 0<eta<=pi/2, by the angular budget. It still does not eliminate arbitrarily tiny acute crossing angles or count regular shallow near-external tangencies with weight zero.

## 5. Actual sharp lower grid, constant crossing angle, and depth bundles

Normalize semiminor to 1. For kappa>=16, take m<=floor(kappa/8) horizontal ellipses of semiaxes (kappa,1), centered at (0,Y_i), and m vertical ellipses of the same axes rotated by pi/2, centered at (X_j,0), with X_j,Y_i = 4(index-(m-1)/2). Their absolute coordinate values are <=kappa/4 and same-direction strips are disjoint. Every horizontal/vertical pair has four actual transverse intersections in the four sign quadrants around (X_j,Y_i): their equations are
    x²/kappa²+(y-Y_i)²=1,
    (x-X_j)²+y²/kappa²=1.
For each signs sigma,tau, choose the rectangle with x-X_j of sign sigma and absolute value in [3/4,1], and y-Y_i of sign tau and absolute value in [3/4,1]. Throughout it |x|,|y|<=kappa/4+1<=kappa/3. The continuous mapping
    x = X_j+sigma sqrt(1-y²/kappa²),
    y = Y_i+tau sqrt(1-x²/kappa²)
maps the rectangle to itself and is a contraction there (coordinate derivative magnitudes <=1/(2 kappa) since square roots >=sqrt(8/9)). Thus there is exactly one actual intersection in each sign rectangle. Equivalently the second ellipse's residual along the first ellipse graph changes sign between the inner and outer x-side. At every such point the two unnormalized normals are (x/kappa²,y-Y_i), (x-X_j,y/kappa²); the determinant absolute value is at least 9/16-1/(9 kappa²) and the product of norms at most 1+1/(9 kappa²). Consequently |sin gamma|>1/2. Each crossing is exposed since every other same-direction row or column lies in its separate strip. This gives 4m² actual depth-zero corners.

Now for prescribed shallow depth cap k, replace each of these row or column ellipses by t distinct very close center-translation copies, with t>=1 and 2t-2<=k. Keep all axes exact. For sufficiently small shifts, every inter-bundle horizontal/vertical pair retains its four transverse sign-quadrant intersections with sine bounded below (say by 1/3), and no ellipse of another row/column bundle contains these corners, by strict strip margins. The only possible additional covering interiors at such a corner are from the two participating t-bundles, at most 2t-2 in total. A generic tiny choice of centers makes all these pair intersections distinct and removes accidental tangencies/triples while preserving their sign boxes, transverse angle and exclusion of other bundles. To see why the generic choice exists, for a finite set of smooth conics each third center can be varied to move its boundary off previously fixed intersection points, and pair tangency conditions correspond to lower-dimensional translation loci; finitely many such proper algebraic conditions can be avoided in the product of the open perturbation regions. The independent replay also realizes explicit separate small parallel shifts with exact depth counts at the central intersections. Thus there are 4 m² t² actual depth-at-most-k proper corners of constant sine in a block of 2mt ellipses.

For any n>=2 choose
    t=min(floor(n/2), floor((k+2)/2)),
    m=min(floor(n/(2t)), floor(kappa/8)).
Both >=1 when kappa>=16. Use floor(n/(2mt)) independent far-separated translated blocks and place any leftover ellipses still farther away. The total weighted complexity is >= c n mt >= c' n min{n,(k+1)kappa}; the floor bounds follow from t>=c min(n,k+1), m>=min(n/(4t),kappa/16). The same configurations give the unweighted transverse count lower.

For 1<=kappa<16 use instead two identical oriented ellipses with centers horizontally separated by kappa, axes (kappa,1). They have two transverse crossings x=kappa/2, y=±sqrt(3)/2. The normals are (±1/(2kappa),±sqrt(3)/2) with the appropriate signs and norm <=1, giving sine at least sqrt(3)/(2kappa)>=sqrt(3)/32. Replicate each into the t small generic translation bundle as above, yielding 2t² depth<=2t-2 crossings of sine bounded by an absolute positive constant. Use floor(n/(2t)) far-separated blocks. This gives Omega(n min(n,k+1)), equivalent up to an absolute factor to the stated lower since kappa<16. All lower families are truly congruent, at the actual prescribed kappa, without any unequal scaling inside a family.

## 6. Independent actual controls

replay.py verifies genuine exposed rational-data grid intersections for kappa=16,24,80,256 using exact signs of A+B sqrt(w) (squared rational comparisons), isolating each root in a real sign quadrant by bisection, checking a strict angle bound and strip exclusion. It separately checks the exact variable-radius identity and the actual tangent disk containment at many rational eccentric boundary points for five noncongruent scales/aspects. Finally two genuine nearby parallel-shift bundle banks test central root existence, strict depth exactly t-1-i or i plus t-1-j or j according to the crossing signs, hence the stated depth cap and absence of triple central intersections. The weighted upper is derived analytically; finite checks validate actual lower geometry and local disk model. Neither these controls nor the theorem assert that polynomial-aspect unweighted union upper can be replaced by the same sharp linear-aspect law without an additional small-angle argument.
