# Exact fixed-coordinate simultaneous two-point insertion by separation fans

## Statement

Let P=(p_0,...,p_{n-1}) be any fixed rational planar stock in general position with n>=3 and nonempty two-dimensional hull H. Prescribe all strict signs

    sign det(p_i,p_j,x) = a_ij,
    sign det(p_i,p_j,y) = b_ij,               i<j,
    sign det(p_i,x,y) = s_i,                  i=0,...,n-1.

The new x,y must be distinct and strictly interior to H. There is an exact necessary-and-sufficient algorithm using only rational planar convex polygon operations and linear inequalities in two variables; it returns actual rational x,y whenever feasible. No polynomial system in four unknown point coordinates, no abstract stretchability assumption, and no fixed-point iteration is required. Once individual cells A,B have been computed and any differing old-pair sign is known if they differ, the decision stage has O(n+|vert(A)|+|vert(B)|) angular sectors, each with a constant-size homogeneous linear feasibility problem and four support queries. It can be implemented in O((n+v) log(n+v)) arithmetic operations after the two cells, with v=|vert(A)|+|vert(B)|. Reading all input signs, finding the differing old pair and complete witness verification take an additional O(n^2) arithmetic operations. Our implementation uses elementary exact polygon clipping for the two cells, rather than claiming an optimized halfplane-intersection construction.

A further genuine counterexample below shows that the two-point physical condition is stronger than separate single-point realizability plus even full actual realizability of the enlarged abstract type after changing the old realization. It is an eight-point no-heptagon opposite-gate example, not a counterexample to ES(7).

## 1. Individual cells

Intersect H with the prescribed closed halfplanes sign a_ij times det(p_i,p_j,z)>=0; call its closed polygon A. Define B similarly. A strict feasible point exists iff the corresponding polygon has positive area: strict signs and strict H interior give an open neighborhood; conversely the interior of a positive-area polygon bounded by finitely many nonconstant affine inequalities satisfies each strictly. Thus available x,y are exactly int A,int B. Each polygon is rational. Since these are sign cells of the same old-line arrangement, their interiors coincide if all signs coincide and are disjoint otherwise. In the latter case any old pair where a_ij differs from b_ij strictly separates their interiors. We do not require closed polygons to be disjoint.

## 2. Directed line test

Represent a directed line by normal u=(u_1,u_2) and level t, with orientation direction d=(u_2,-u_1). Its left side is u·z>t. The desired signs of old points are equivalent to

    max_{s_i=-1} u·p_i < t < min_{s_i=+1} u·p_i,

where empty maxima/minima impose no bound. A line meets int A iff min_A u·z < t < max_A u·z, and similarly B. This ensures each chord has positive length, with an open interior segment. Consequently it cuts both cells and has all prescribed old signs exactly when

    max { max_{s_i=-1}u·p_i, min_A u·z, min_B u·z }
       < t <
    min { min_{s_i=+1}u·p_i, max_A u·z, max_B u·z }.         (1)

If A=B, pick two points in ordered interior positions on the chord; every directed line satisfying (1) gives the specified triple signs.

If A,B differ, choose old pair i<j with a_ij=-b_ij. Its affine function f(z)=det(p_i,p_j,z) has opposite strict signs on the two interiors. Along the line parameter increasing in direction d, its derivative is det(p_j-p_i,d)=u·(p_i-p_j). Therefore every point in int A precedes every point in int B along the directed line precisely when

    b_ij u·(p_i-p_j) > 0.                                  (2)

Necessity follows from the sign change between x and y; sufficiency follows from linearity of f along the line. This one condition handles order for all pairs, because disjoint convex chord segments are ordered. We can take their midpoints, then y-x is a strictly positive multiple of d; hence det(p_i,x,y)=det(x,y,p_i) has precisely the required side sign. Conversely every feasible x,y induces a nonzero u,t obeying (1),(2). The test also works for partially prescribed old sides by omitting unspecified labels from the corresponding maxima/minima.

## 3. Finite direction fan and exact inequalities

Form convex hulls L,U of the negatively and positively signed old points, respectively, omitting empty groups. These may be a singleton or segment. In direction u, the relevant old extrema in (1) are support extrema of L and U. Consider the edge-normal rays and their negatives of all four polygons A,B,L,U, adding the four coordinate rays. (For a segment use its two opposite normal rays; for singleton none.) Sort distinct rays cyclically; consecutive rays r,s form open convex sectors of angle at most pi/2. The four support extrema are given by fixed vertices throughout each open sector: a support vertex can change only at a direction normal to an edge. Thus the three lower-bound and three upper-bound scalar quantities in (1) are fixed linear forms on each sector, and (1) has some t iff each of the at most nine pairwise differences upper minus lower is strictly positive. Add (2) if cells differ and the two strict inequalities det(r,u)>0, det(u,s)>0 defining the direction sector. This is a fixed-size system of homogeneous strict linear inequalities in the two components of u.

No missing boundary direction: if any line (u,t) satisfies (1),(2), all inequalities involving support functions are strict and continuous at u, and (2) strict if present. Therefore there is a neighborhood of directions (even keeping level t fixed) still feasible, and some direction avoids the finite ray boundaries. A feasible solution in an open sector conversely solves the original problem. For a sector whose linear conditions have the form u·w_k>0, if any w_k=0 reject. Otherwise normalize u·w_1=1 (positive scaling preserves all conditions). The general solution is

    u = w_1/||w_1||^2 + q perp(w_1), q real.

Each remaining inequality is a strict affine inequality in q, hence an open lower/upper bound or a constant inequality. Their intersection can be tested exactly, and any nonempty interval has a rational point. Pick t strictly between the extrema at the resulting rational u. A line-section endpoint is an exact intersection with a rational polygon edge or vertex. For A=B choose points at one-third and two-thirds along the chord; for A!=B choose the chord midpoints. Both constructions give rational witnesses, and the checker verifies all prescribed triple signs using rational determinants.

## 4. Complexity and independent control

There are O(n+v) rays, as L,U together have at most n vertices. For a strictly convex polygon, maximum-support vertex at a generic direction is found by its outward normal fan: each open region between inward-to-vertex neighboring outward edge normals is supported at their shared vertex. Equivalently sort each edge outward normal together with its initial vertex in CCW order; for a direction not equal to a fan ray the first succeeding normal chooses exactly that vertex. Binary search gives O(log polygon size) comparisons. Minimum is maximum in opposite direction. Singletons and segments need only direct comparison. Sorting all rays and support fans, then performing constant many support queries and a constant-size exact linear check per angular sector, gives the stated arithmetic complexity. Actual rational bit complexity additionally depends on input coordinate lengths; no unit-cost bit-arithmetic claim is made.

The packet has two independent decision implementations: solve_cells uses all old positive/negative vertices in (1), while fast_cells uses the four support fans. An independent exhaustive primal/dual arrangement oracle in control.py uses **all intersections of all old-pair lines** (including outside H) plus old vertices. It sweeps all open direction sectors cut by perpendiculars to differences of these vertices, and for each direction every open offset interval between adjacent projected vertices. For each sample directed line it computes its exact crossings of all old-pair lines and actual open segments inside H, ordered along the line. Every ordered pair of inside segments gives a physically feasible side-mask and cell-sign pair (including same segment), and no other pair is counted. This is complete because a strict solution can avoid all projection-order and offset ties. Along each such direction/offset cell all intersection-order and old-side signs stay fixed: changing the order of two crossings requires passing an old-line intersection, and line parallelism to an old-pair line lies on a direction ray already present from its two old endpoints. Hull entry/exit signs are included as old pair lines. Thus this independent oracle checks two-point patterns by actual geometric intersections, not by the fast support-fan inequalities.

Across four exact stocks (3 points, convex 4, 4-hull+1 inner, convex 5), it compares the two algorithms against the oracle for all 11,336 ordered cell-pair/side-mask cases. There are 1,078 feasible and 10,258 infeasible cases. Each feasible decision checks every recovered determinant. Counts and pattern hashes are frozen in control-results.json. `python control.py` replays and compares all controls.

## 5. A genuine exact opposite-gate counterexample to independent feasibility

Old six points in CCW order are

    H0=(-8,-3), H1=(-3,-7), H2=(5,-6),
    H3=(9,1), H4=(3,8), H5=(-6,5).

Prescribe new cell signs a=(+,-,-,-,-,+,+,-,-,+,+,+,+,+,+), b=(+,+,+,-,-,+,+,-,-,+,+,+,+,+,+), indexed lexicographically by old pairs, and old/new pair signs s=(+,+,-,-,-,-). Exact clipping computes the two triangular cells

    A = conv{(-3,-7),(6/35,-171/35),(-139/71,-312/71)},
    B = conv{(-5/7,-9/7),(2/21,-23/21),(-3/7,-4/7)}.

These are both nonempty, with explicit rational strict interior samples in obstruction.json. Even a directed line with all six desired signs s can cut A alone, and another can cut B alone; the exact checker realizes both. But no same line can cut both in the specified orientation, since for all nine vertex pairs a in vert A,b in vert B one has det(H5,a,b)>=3298/245>0. The determinant is affine separately in each point, so for all x in A,y in B the value is a convex combination of those nine positive numbers. This contradicts the required sign s_5=-1. This is an elementary exact impossibility proof independent of the direction fan.

Moreover the full prescribed eight-point type is genuinely Euclidean-realizable on a different old realization of the same six-label abstract order type. The complete actual integer coordinates are in obstruction.json; the direct checker verifies all 56 strict triple determinants and exact signs, same old six-point order type, six-vertex hull, and strict opposite H0,H3 gate for the new pair. Convex-subset counts at sizes 0 through 7 are (1,8,28,56,50,20,3,0), so no convex seven. Therefore this is not global nonstretchability or an abstract-vs-real confusion: the obstruction is genuinely **fixed-old** joint realization. It separates exact geometric simultaneous insertion from independent point inserts and all abstract orientation axioms, but says nothing against unrestricted eight-point realization or global ES(7).

Replay `python verify_obstruction.py` for the actual explicit obstruction; `python control.py` for exhaustive comparison. No external solver, network, floating computation or earlier state needed.
