# Linear pair-window complexity and sharp logarithmic VC asymptotics

This note is a companion to the anchored metric-window and arbitrary incidence theorem for ordinary strict empty ellipse pair requests. The stock P has n distinct planar sites in affine general position (no three collinear). A trace-one SPD matrix Q serves a request {p,q} iff some quadratic with quadratic part Q is zero precisely at p,q and strictly positive at all other sites. Write normalized metric coordinates (X,Y) in the open unit disk as Q=(1/2)[[1+X,Y],[Y,1-X]].

## 1. Linear combinatorial complexity of a single exact window

The earlier opposite-side guard elimination gives O(n²) necessary and sufficient strict halfplanes for the feasible metric window of a given pair. Nevertheless this window can be represented, on the SPD disk, by an open convex polygon with only O(n) edges. An explicit bound is 2n+4.

Indeed put the pair at ±e_1 by a similarity. After imposing the two endpoint equations all supports have the form

    f_e(x,y)=Q_11(x²-1)+2Q_12xy+Q_22 y²+c y.

Each of the n-2 outsider inequalities is a strict affine halfspace in the three real variables (X,Y,c). Truncate (X,Y) to the square [-2,2]^2. Since no outsider is collinear with the pair, its y coordinate is nonzero. Lower or upper bounds on c arising from these inequalities are affine functions of X,Y; all have absolute values bounded on the square by one finite constant M_0. Choose M>M_0+1 and impose -M<=c<=M. For an empty side, this bound still permits a strict choice of c; for two nonempty sides, any strict gap permits a c within this bound (and a nonstrict gap permits a weak choice). Thus the new vertical constraint does not change the strict or weak feasibility windows within the interior of the square.

Replace the outsider inequalities by weak inequalities temporarily and form the closed bounded 3-polytope C with these square and vertical bounds. It is full-dimensional. The rank-one anchor perpendicular to the pair satisfies all the opposite-side strict inequalities, so some nearby SPD matrix satisfies them strictly as well; if there is only one side the claim is immediate. Choose c strictly between the finite bounds and within (-M,M). This gives a point satisfying all the inequalities for C strictly, including the truncation. Consequently the interior of C is exactly the set satisfying all original strict and truncation inequalities strictly.

The projection of int(C) to (X,Y) is the interior of the projected polygon. One inclusion is openness of the surjective linear projection. For the other, let z be an interior point of proj C and z_0 the projection of one strict interior point x_0 of C. Extend the segment from z_0 to z slightly beyond z (or use z=z_0 separately) to z' still in proj C. Lift z' to some x' in C. The appropriate convex combination of x_0 and x' projects to z with positive weight on x_0; all defining inequalities are strict there. Thus the desired original metric window on the disk is exactly D ∩ int(proj C).

The bounded full-dimensional three-dimensional polytope C has at most (n-2)+6=n+4 facets. Every vertex has degree at least three. Euler's relation V-E+F=2 and 2E>=3V imply V<=2F-4<=2n+4. Every vertex of the projection is the image of a vertex of C, because C is the convex hull of its vertices. The projected polygon therefore has at most 2n+4 vertices and edges, even if the initially eliminated n² halfplanes contained many redundancies. The proof works regardless of cocircular or metric-flip degeneracies; affine general position is used only to eliminate y=0 local outsiders.

## 2. Overlay complexity and finite candidate bank

Let k marked pair requests be given. Represent their windows by k polygons each having at most 2n+4 edges, as above. A single line segment intersects the boundary of a convex polygon in at most two isolated points, or in one interval when the segment overlaps a polygon side. In either case the intersection contributes at most two events for subdivision (isolated intersection points or overlap endpoints); this remains valid when consecutive collinear polygon edges are merged. Consequently any pair of these polygons has O(n) such subdivision events, not O(n²). Over k polygons the total event count is O(k² n), including the original vertices. Add the relevant metric disk boundary (the unit circle, or any fixed positive radius smaller circle for a bounded aspect family), which meets each polygon edge at at most two points, adding O(kn) events.

Subdivide all boundary segments and the circle at these events, merging coincident segments. The resulting planar embedded graph has O(k² n) vertices and edges; isolated components and the uncut circle contribute only O(kn+1). Euler's planar formula bounds its number of two-dimensional faces by the same order. Counting vertices, relatively open edges/arcs and faces, every cell of this arrangement is included, including degenerate parameter events. Membership in each *strict* polygon window is constant on each relatively open cell, so there are at most O(k² n) distinct incidence patterns on the k requests over the metric disk (or the bounded aspect disk). This is a universal worst-case bound, not a generic-position assumption in the parameter plane.

For all binom(n,2) pairs this is O(n^5) distinct strict same-metric patterns. Covering all pairs (or a marked subset) only requires choosing one representative metric from each nonempty two-dimensional arrangement cell inside the allowed disk. In fact if a metric lies on one or more polygon boundaries, every pair it actually serves is strict and remains served in an open neighborhood. Choose a nearby generic metric off all the finitely many polygon boundary lines, remaining inside the metric disk; it serves a superset of those pairs. If bounded aspect with K>1 is imposed, choose this nearby metric on the interior side of its allowed radius as well. Thus boundary-only patterns cannot improve a covering palette, although they are relevant when counting all exact incidence patterns. This is a finite candidate-bank theorem, not an efficient algorithm for the resulting set-cover optimization or a claim of tight O(n^5) exponent.

## 3. Both VC dimensions have exact leading logarithmic coefficient one

Fix K>1 and restrict metrics, if desired, to condition number at most K. Define v_metric(n) as the largest number of designated metrics that can be shattered by actual pair feasibility windows on any n-site GP planar stock, and v_pair(n) as the largest number of marked pairs that can be shattered by actual allowed metrics on such a stock. The two functions also make sense without the contrast restriction.

For the first direction, if m designated metrics are shattered, fix any one of them. There must be at least 2^(m-1) distinct requested pairs served by it, one pair witnessing each subset of the metric bank containing that metric. For a fixed SPD matrix Q, the actual strict empty-ellipse pair graph is planar in the original stock drawing. An elementary argument suffices: if two served segments cross, a strict positive affine combination of the endpoints of one equals a strict positive affine combination of the endpoints of the other. Evaluating the first segment's support at the second segment's endpoints and cancelling affine terms gives a strict ordering of the weighted quadratic values. The other segment's support gives the opposite strict ordering, impossible. GP rules out collinear crossings or an unrelated vertex on a segment. Therefore there are at most 3n-6 served edges for n>=3. It follows that

    2^(m-1) <= 3n-6,
    v_metric(n) <= log_2(6n-12).

For the reverse direction, if m marked requests are shattered there must be at least 2^m patterns on those m pair windows. Section 2, applied to k=m, implies

    2^m <= C m² n

for an absolute constant C. Taking logarithms gives m <= log_2 n + 2 log_2 m + O(1). First the exponential eventually dominates m², so m=O(log n); substituting back obtains

    v_pair(n) <= log_2 n + 2 log_2 log_2 n + O(1).

For the lower bounds use the previous explicit arbitrary binary incidence construction. To shatter m metrics, use the 2^m request columns enumerating all subsets. Each request contributes two endpoints and two guards per omitted metric. Across all subsets there are m 2^(m-1) omitted incidences. Thus the construction needs at most

    2*2^m + 2*m*2^(m-1) = (m+2) 2^m

sites. To shatter m requests, use 2^m designated metrics enumerating all rows; the same construction needs at most

    2m + 2*m*2^(m-1) = m(2^m+2)

sites. The pairwise disjoint parallel marked edges, strict positive and strictly conflicting negative incidences, global GP rational choice, and metrics arbitrarily close to I/2 were all proved in the previous theorem. For any larger n, pad the stock by sufficiently distant generic rational sites. There are finitely many positive witness ellipses for the designated metric bank, each with bounded extent, so the new sites can all lie strictly outside every witness; negative local certificates remain unaffected. GP is preserved by avoiding finitely many lines during padding. This gives the lower bounds for every sufficiently large n, not only on a subsequence:

    v_metric(n), v_pair(n) >= log_2 n - log_2 log_2 n - O(1).

The inequalities together prove

    lim_{n→∞} v_metric(n)/log_2 n
      = lim_{n→∞} v_pair(n)/log_2 n = 1

even with an arbitrarily small fixed allowed condition ratio K>1. This is much sharper than merely unbounded VC or Theta(log n): the leading constant is exactly one in both dual viewpoints. No equality for the O(log log n) additive terms is claimed.

## 4. Independent exact controls

The supplied checker recomputes each opposite-side halfplane of every pair on seven actual rational GP stocks, clips the square with exact Fraction arithmetic, verifies the resulting convex polygon has at most 2n+4 edges, verifies every raw halfplane contains the exact perpendicular rank-one anchor strictly, and compares each polygon interior classification at 24 rational SPD test metrics per stock against both every raw strict halfplane and the original independent lower/upper affine-coefficient feasibility test. It also checks all stock affine GP triples.

These controls are separate from the asymptotic proof; all arithmetic is exact. Run `python3 check.py`. The preceding incidence theorem is an explicit proof dependency, frozen separately. The upper uses elementary three-polytope Euler and planar arrangements, no unproved asymptotic or literature-priority claim.
