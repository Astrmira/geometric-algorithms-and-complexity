# Complete weak Delaunay rigidity and the nondegenerate near-conformal palette regime

## 1. Definitions and main classification

Let P be a finite set of n distinct points in the Euclidean plane, with no three collinear. A weak ordinary Delaunay pair {p,q} lies on a finite empty circle: all other points are outside or on its boundary. In the strict model all others must be strictly outside. The weak Delaunay graph is thus the union of cliques on the vertex sets of the bounded Delaunay subdivision cells, rather than one arbitrary triangulation of the co-circular cells.

**Theorem.** For n>=7, and also for n=5, a complete weak Delaunay graph K_n is possible if and only if either:

1. All n sites are concyclic, with their common circle empty of all other sites; or
2. There is one empty circle containing exactly n-1 sites, and the single remaining apex is outside that circle and sees every vertex of the convex polygon of those n-1 sites (the straight segment from the apex to the vertex does not enter the polygon interior). Equivalently the apex sees all but one polygon boundary edge, so the convex hull of the complete stock is the triangle of the apex and the endpoints of the one hidden edge.

There is one small combinatorial exception at n=6: in addition to the two above cases, a complete weak graph can arise from exactly three cyclic quadrilateral Delaunay cells and one triangle, with the three quadrilaterals arranged cyclically around the central triangle, sharing opposite edges. This exceptional topology is physically realized by two concentric aligned triangles on distinct concentric circles (explicit rational example below). In particular the n-1-concyclic necessity is false for n=6. We do not fold the exceptional six-point model into the n>=7 conclusion.

The theorem applies to any fixed SPD metric after an invertible linear coordinate change. Its proof is an exact structural theorem for actual Delaunay subdivision geometry, not a claim about near-cocircular point clouds without a nondegenerate limit.

## 2. The convex hull case

Suppose every pair is weak Delaunay. For any convex quadruple its two crossing diagonals are both weak Delaunay. Choose their empty circle supports with common quadratic part ||x||² (normalize by positive scaling). The crossing segments have the same point as a strictly positive convex combination of their respective endpoints. Evaluate the first support at the two endpoints of the other diagonal and average by these positive coefficients. Its weighted value is nonnegative; the affine contributions cancel at the common point. Doing the reverse with the second support gives the opposite weak inequality between the two weighted quadratic averages. Thus equality holds, and both nonnegative values at the other endpoints must be zero. All four sites lie on one empty circle.

If the convex hull has h>=4 vertices, every four distinct hull vertices form a convex quadruple. They therefore lie on a common circle, and all h hull vertices are on this same circle (add further vertices using any fixed three of the first four). Any strictly interior site of the hull would be strictly inside that disk, contradicting its emptiness. Therefore all sites are hull vertices and concyclic. This covers h>=4. For the remainder the hull has exactly h=3 vertices.

## 3. Two exact subdivision budgets

Use the ordinary Delaunay subdivision into convex bounded empty-circle cells. The following standard geometric facts can also be seen directly by lifting each point x to (x,||x||²) and projecting the lower faces. Each maximal bounded face is a convex cyclic polygon on one empty circle. Any weak pair lies together in at least one such cell, because a supporting empty-circle plane exposes a lower face contained in a maximal lower face. Distinct maximal cells share at most two sites (their two distinct circles intersect in at most two), and if they share two they share exactly the edge connecting them: the projected lower-face subdivision is a cell complex. In particular at most two bounded cells can contain the same pair of sites, and if there are two then the pair is a common edge. No three sites collinear guarantees every cell polygon is strictly convex.

Triangulate each cell, yielding one straight-line triangulation of the entire stock. For hull size h=3 its number of edges is 3n-6 and number of bounded triangles is 2n-5. A t-vertex cell contributes t-2 triangles. The number of additional weak pairs from that cell beyond any triangulation is

    binom(t,2)-(2t-3) = (t-2)(t-3)/2.

These additional chords are in the interior of that cell and cannot coincide with those in another cell. Since the weak graph is complete, writing a_i=t_i-2>=1 for all bounded cells gives the exact budgets

    sum_i a_i = 2n-5,
    sum_i a_i(a_i-1) = (n-3)(n-4).                 (1)

Let s be the size of a largest cell F and r=n-s the number of sites outside its vertex set. Then a_i<=s-2, so

    (n-3)(n-4) <= (s-3)(2n-5).

Hence

    s >= n/2 + 3/4 + 3/[4(2n-5)].                (2)

There is a second independent budget. All s*r pairs between a vertex of F and an outside site must be cofacial in some other bounded cell. For any other cell, let k be its count of F vertices and l its count of outside vertices. Then k<=2 and k+l=t>=3. Its contribution of cross pairs counted with multiplicity is k*l, bounded by 2(t-2):

* k=2 gives 2l=2(t-2);
* k=1 gives l<=2(l-1) since l>=2;
* k=0 gives zero.

Every cross pair is counted at least once. Summing and subtracting F's triangle budget,

    sr <= 2(2n-5-(s-2)) = 2(s+2r-3),
    (s-4)(r-2) <= 2.                              (3)

This uses actual cofacial containment, not an abstract unrestricted clique decomposition.

## 4. Excluding all r>=2 for n>=7, and treating the small cases

For n>=7, (2) gives s>=5. If r>=4, then n=s+r>=9, whence (2) actually gives s>=6. This contradicts (3). Thus r<=3.

If r=2, then s=n-2 and every other cell has at most four vertices. Every quadrilateral other than F must contain both outside vertices and exactly two F vertices. There are at most two such cells: if more than one contains the outside pair, the pair is their common edge, and at most two cells are incident to an edge. Thus the total extra diagonals from other cells are at most 2. But after subtracting F's extra budget from (1), the required other-extra count is

    [(n-3)(n-4)-(n-4)(n-5)]/2 = n-4 >=3,

a contradiction for n>=7.

If r=3, (3) forces s<=6. By (2) only (n,s)=(8,5) or (9,6) remain. Other cells have size at most five, and any pentagon uses all three outside sites, so there is at most one pentagon (two distinct cells cannot share three sites). All other cells have size at most four. The other-cell triangle budget is n (substitute s=n-3 into the first equation (1)). A pentagon contributes 3 extra diagonals and uses 3 triangles, whereas each remaining bounded cell contributes at most half its triangle count in extra diagonals. Thus all other extras are at most (n+3)/2, even allowing one pentagon. But the required number is

    [(n-3)(n-4)-(n-5)(n-6)]/2 = 2n-9,

which exceeds (n+3)/2 for n=8 and 9. Contradiction. Consequently r<=1.

For n=5 formula (2) already gives s>=4, so r<=1. For n=6 formula (2) gives s>=4. If s>=5 the usual conclusion holds. The exceptional possibility is s=4,r=2. Now the extra budget is 3, so exactly three quadrilateral cells are needed, and the triangle budget 7 leaves exactly one further triangle. For the two quadrilaterals other than F, each contains both outside vertices and two F vertices; covering all eight cross pairs forces these two F-vertex pairs to be disjoint and to partition F. They must be edges of F (two common vertices between cells), hence opposite edges. The two other quadrilaterals share the outside edge, disjoint from their respective common F edges. Thus the three quadrilaterals have pairwise common edges, opposite within each, forming a cyclic three-cell ring. Each of its six vertices belongs to two of the quads. The remaining six boundary edges form two simple cycles (the union has Euler characteristic zero, is a connected planar surface with boundary); each has length at least three, so they are both triangles. The additional Delaunay triangle fills the bounded hole, while the outer triangle is the hull. This proves the stated combinatorial exception, and such a cell pattern automatically covers every pair (F pairs, outside pair, and cross pairs).

## 5. Exact geometric characterization and examples

If r=0 all sites are on F's empty circle. If r=1 let A be the outside site. It is outside the circle, since F's circle is empty and A not on its boundary. For every vertex v of F, weak Delaunay completeness implies A,v share some cell other than F. Their segment cannot enter F's interior, since that cell is convex and its interior is disjoint from F's. Thus A sees every vertex. In a strictly convex polygon with no collinearity of A and two vertices, the visible edges form one contiguous chain. All vertices visible means this chain has s-1 edges (there is at least one hidden edge). The hull with A is the triangle described in the statement.

Conversely, assume s=n-1 points lie on a circle with A outside and seeing every vertex. Rescale to the unit circle. Each visible edge uv of F is a consecutive pair of its cyclic vertices, with A on the opposite side of its line from every other F vertex. The circle through A,u,v is empty of all other F vertices. To see this, its quadratic support is f(x)=||x||²+l(x) with l affine. Restricted to the unit circle, f coincides with the affine function 1+l(x), zero on u and v. At A this affine function equals 1-||A||²<0; thus its sign is strictly positive on the side of the chord containing all other F vertices. Every visible triangle Auv is empty and yields the pair incidences A-u,A-v. These cover all F vertices. All pairs in F already lie on the common empty circle, establishing the converse. For a genuine tight family n-1 (not all n) take any number of rational circle points on a small fixed arc and an exterior apex sufficiently far in the outward direction of that arc, avoiding finitely many collinearity lines.

For the exceptional n=6 choose any three unit directions u,v,w surrounding the origin, with no antipodal pair, and inner copies r u,r v,r w for any 0<r<1. The three annular quadrilaterals over pairs of directions are isosceles trapezoids, hence cyclic. More explicitly for u,v, choose c satisfying c·u=c·v=(1+r)/2. Then

    f(x)=||x||²-2c·x+r

is zero at u,v,ru,rv. The remaining direction w has c·w<0, because a strictly positive linear combination of u,v,w is zero. Thus f(w),f(rw)>0. The inner circle of radius r gives the central triangle. The weak graph is K6 because for any two directions their four sites share this empty cyclic trapezoid. No five sites are concyclic: any five include all three inner or all three outer sites, uniquely fixing that circle, which misses the other radius. The exact rational choice

    u=(1,0), v=(-3/5,4/5), w=(-3/5,-4/5), r=1/3

has no three collinear, independently checked in the attached native controls.

## 6. Exact relation between weak pairs and near-conformal strict metrics

For any fixed GP planar stock and any fixed SPD Q_0, the weak pairs for Q_0 are exactly those that can be served strictly by a sequence of SPD metrics tending to Q_0 (positive normalization understood). The easy direction is constructive: if f_0(x)=x^TQ_0x+a·x+b is a weak pair support through p,q, choose a unit w perpendicular to q-p and add

    epsilon * (w·(x-p))².

This preserves both endpoint equalities and is strictly positive at every other site that was on the original boundary, because no third site is collinear with p,q. All original nonnegative outsider values remain nonnegative, and every outsider is now strict. The new metric Q_0+epsilon ww^T is SPD and tends to Q_0. Conversely put each fixed pair at ±e_1 by a similarity. Its affine-coefficient feasibility consists of finitely many continuous lower/upper bounds on c as a function of Q. Strict feasibility along a convergent sequence implies nonstrict lower<=upper at the limiting metric, hence a weak support. If one side is empty a one-sided support always exists. This proof also works under convergent perturbations of the stock when the limiting sites remain distinct and no three collinear, because these similarities and nonzero transverse coordinates can be chosen continuously.

Thus the classification in Sections 1–5 is also an exact rigidity theorem for complete pair cover by arbitrarily near-common metrics on a fixed stock (allowing any finite number of metrics). It extends to a convergent family of stocks and banks with a nondegenerate limiting stock and every metric tending to the same SPD Q_0. For a complete pair cover, every pair can select any serving metric from each bank; these all converge to Q_0, so every pair is weak in the limit. It does not assert the same rigidity for banks collapsing toward a singular matrix with a degenerating stock under affine renormalization.

In the n=6 exceptional configuration the entire K6 can be covered by only TWO metrics arbitrarily close to I. More generally in the n=5 four-point-cell-plus-apex case and three-quadrilateral n=6 case, choose a symmetric trace-free perturbation A whose incircle circuit pairing is nonzero for each quadrilateral. Such an A exists: the trace-free circuit difference of the two positively weighted diagonal quadratic averages is the difference of two nonzero rank-one second moments in nonparallel directions about their crossing point, hence a nonzero trace-free matrix. Only finitely many proper hyperplanes must be avoided. Under Q_+=I+epsilon A and Q_-=I-epsilon A, each originally cyclic quadrilateral has opposite signs of its incircle comparison, so the two metrics select opposite strict Delaunay diagonals for sufficiently small epsilon. Indeed the affine circle supports of each chosen triangle in the cell vary continuously with Q; the fourth vertex has the strict sign of the chosen Delaunay triangulation, and all other stock sites remain strict since the original cell circle was empty of them. Every edge of each such triangle is a true strict pair trace: keep its two endpoints at zero and perturb the remaining affine coefficient to raise the third noncollinear vertex slightly, leaving all other strict margins intact. The original subdivision edges and opposite new diagonals thus cover all weak edges. This recovers the near-conformal infimum one for these five-/six-site examples; it is not a claim that the arbitrary seven-/eight-site contrast threshold follows solely from this nondegenerate limit analysis.

## 7. Sharp leading near-conformal palette size under nondegenerate limits

For any n>=7 fixed stock with a complete pair cover by banks tending to a common SPD (or a converging sequence of stocks with nondegenerate such limit), the classification gives a convex-position subset of s>=n-1 sites in the limit. This strict convex-position subset stays convex under all sufficiently small stock perturbations. For each single metric the ordinary strict pair edges form a noncrossing planar graph, because crossing segments would give opposite strict inequalities of their quadratic Radon averages. Restricted to these s convexly positioned sites, a noncrossing graph contains at most s-3 diagonals of their polygon (extend it to a triangulation). Complete coverage requires all s(s-3)/2 diagonals, giving the elementary lower bound

    number of metrics >= ceil(s/2) >= ceil((n-1)/2).

This bound does not require an external book-thickness theorem. It is tight to an additive one and has exact asymptotic coefficient 1/2 for the near-conformal nondegenerate model. In fact for even n it is exactly tight. For n=2k take a regular unit-circle n-gon indexed cyclically. Project onto an axis at a small positive angle alpha from vertex zero, with 0<alpha<pi/n. Its descending projection order is

    0,1,-1,2,-2,...,k-1,-(k-1),k  (mod n).

The n-1 consecutive pairs have index sum alternating between residues 1 and 0 mod n; there are exactly n-1 unordered distinct pairs in these two sum classes, so they are all covered. Rotate the axis by 2*pi*r/n for r=0,...,k-1: the paths then cover the disjoint residue classes (2r,2r+1), hence all pairs. In each projection path an adjacent projected pair has strict rank-one support (w·x-a)(w·x-b), positive on all other sites. On the unit circle adding lambda(||x||²-1) leaves all these endpoint and outsider values unchanged and gives ONE shared SPD metric ww^T+lambda I per layer. As lambda→infinity these trace-normalized metrics all approach I/2. Thus k=n/2 near-conformal shared-metric layers suffice for even n. For odd n delete one vertex of the even n+1 construction to get ceil(n/2) layers. We do not claim exact optimum for every odd n; the lower is ceil((n-1)/2).

This gives a distinct sharp leading law for the nondegenerate near-conformal regime, compared with the earlier highly anisotropic two-ring bound ceil(n/4) in the unrestricted metric-palette regime. Degenerating stock limits cannot be dismissed by this theorem and form a separate possible mechanism.

## 8. Independent exact controls

The checker enumerates all actual empty circumcircles through triples of each rational stock, groups the full boundary vertex sets, and independently classifies every weak pair using the literal affine-coefficient lower/upper inequalities. It checks these two methods agree, every pair is present, all site triples are noncollinear, cell pair intersections have size at most two, and both subdivision budgets are exact. It checks the exceptional six-site stock with cell sizes 4,4,4,3 and no cell of size five, the circle-plus-apex families n=5,7,8,9,11,13,17, and all-circle examples n=7,9,13. For the five- and six-site examples it also checks literal full-stock strict pair coverage by two fixed rational metrics I±epsilon A at the supplied small rational epsilons, with all outsider constraints exact. The proof of arbitrary epsilon sequences is separate above.

No priority claim is made. Classical Delaunay lifting/subdivision and the planar triangulation identities are standard; the complete-weak rigidity classification, small exception and resulting near-conformal application are established explicitly here. Run `python3 check.py`.
