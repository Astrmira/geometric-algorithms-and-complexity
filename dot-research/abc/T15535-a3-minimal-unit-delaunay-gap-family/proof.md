# A3: smallest strict-general-position unit-price loss under Delaunay-only edges, and exact linear-size family with 7/6 limiting ratio

## Statement

For distinct planar sites with all unordered pair distances distinct, no three collinear and no four concyclic, let U be the unrestricted minimum number of unordered edges in a strictly navigating graph (every source s≠target t has a selected neighbor strictly closer to t). Let C be the minimum among plane straight-line graphs, and let D be the minimum when the available edges are restricted to the strong Delaunay graph (an edge has an actual circle through its endpoints with all other labels strictly outside; in this general position it is the usual Delaunay triangulation). All three are UNIT-EDGE counts here, not Euclidean lengths and not residual counts after subtracting mandatory price.

The strong Delaunay graph is itself strictly navigating here: the Voronoi cell of s is a convex intersection of distance-comparison halfplanes and a target t≠s lies outside it, so at least one irredundant facet inequality is violated strictly. Its neighbor shares a positive-length Voronoi facet with s, equivalently a strong empty-circle Delaunay edge in this general position, and is strictly closer to t. Thus D is finite. The arguments below give exact optima of its subsets, not just this full-graph observation.
Then:
  (i) For n≤4, U=C=D.
  (ii) There is a genuine five-point integer stock with U=C=5 and D=6, so five is the smallest strict-general-position stock exhibiting Delaunay-only unit-price loss.
  (iii) For every m≥1 there is a rational strict-general-position stock of 5m labels with
                         U=C=6m−1,   D=7m−1.
The coordinates may be taken with O(log m) bit-length. Thus Delaunay-only unit-price restriction has a genuine asymptotic loss factor at least 7/6 even though the unrestricted optimum itself is plane, and the five-point gap is 6/5. This is not a general upper or lower for all stocks, not the known linear LENGTH-weighted restriction theorem, and not a claim that plane constraints themselves impose a unit-price loss in these examples.

## 1. Exact small stock and residual calculation

Take the literal integer points with labels zero-based:
        0=(1,5), 1=(0,4), 2=(3,1), 3=(9,7), 4=(6,0).
The unordered squared distances are
       01:2, 02:20, 03:68, 04:50, 12:18,
       13:90, 14:52, 23:72, 24:10, 34:58.
They are all distinct, and all ten orientation determinants are nonzero. The five 4-point circle determinants in increasing lexicographic quadruple order are −360,−120,480,−120,−360, so no four concyclic either.

Exactly the three mandatory nearest-neighbor edges are 01,24,34. As usual, an edge joining a site to one of its nearest others must be selected because the reversed target row has only that strictly improving candidate. Fix those. For every source/target demand evaluate actual strict squared distance comparisons and discard rows already hit by a mandatory edge and inclusion-redundant supersets. The remaining distinct minimal rows, using unordered edge notation, are exactly:
                       {02,04}, {02,12}, {03,04}, {12,14}.
The independent native replay recomputes them directly on the integer stock. These rows require at least two nonmandatory edges (e.g. the first and fourth are disjoint). Selecting 04,12 hits all four, so U=5. The resulting five edges 01,24,34,04,12 are actual plane segments, with no third-site incidence or nonshared overlap (exact orientation controls). Thus C=5 also.

For Delaunay membership of e=ij write a circle center as
     c(λ)=(p_i+p_j)/2+λ J(p_j−p_i),  J(x,y)=(-y,x).
For any other site q the strictly outside-circle condition is A_q−B_q λ>0 with
 A_q=||q||²−||p_i||²−(p_i+p_j)·(q−p_i),
 B_q=2 J(p_j−p_i)·(q−p_i).
This reduces to an exact strict scalar interval test. The only non-Delaunay unordered pairs of the stock are 04,13,14, each with a strict reversed lower/upper bound:
     edge  lower bound  witness  upper bound  witness
     04       1/2          2       19/50          3
     13       0            2       −5/6           0
     14       1            2       0              0.
All lower bounds must be exceeded and upper bounds undercut, and even a closed interval is impossible. For the seven Delaunay edges actual finite empty-circle centers are:
    01: (1,4)
    02: (11/3,23/6)
    03: (10/3,38/3)
    12: (−1,0)
    23: (133/24,107/24)
    24: (19/4,5/4)
    34: (51/4,5/4).
Each center is equidistant from its two endpoints and strictly closer to them than to every other site; exact squared distances verified.

Restricting the four residual rows above to these seven Delaunay edges forces 02 from the first row, 03 from the third, and 12 from the fourth. They are distinct and meet all rows. Hence D=3 mandatory+3=6. The free five-edge optimum uses non-Delaunay 04, even though it is plane. This loss is specifically from restricting available edge library, not crossing avoidance.

## 2. Minimal size for strict general position (finite exact rank argument)

For n≤3 all pairs are Delaunay; any available graph is plane under no collinear triples. At n=4 if one point lies inside the triangle of the other three, the Delaunay triangulation has all six pairs. Otherwise the four sites are strictly convex in general position, with exactly one missing diagonal in their Delaunay triangulation. Relabel it 01. It cannot be mandatory: any nearest-neighbor edge has a strictly empty open-diameter disk, since any third point on or inside that diameter circle is strictly closer to the choosing endpoint than its chosen nearest point (other than the two endpoints). Hence it is strong Delaunay.

For completeness the following exact finite ranking lemma suffices. On four labels, enumerate all 6!=720 strict abstract orders of the six unordered distances (not assuming metric inequalities). For each order, form every strict navigation row by comparing ranks, with the target itself of distance zero. Compute the unrestricted optimum and the optimum after forbidding edge 01 by enumerating all edge subsets. Discard impossible restricted states and any order where 01 is mandatory, which cannot arise with 01 missing from Delaunay. The only **24** orders whose optimum strictly increases after removal of 01 have the following property:
           max(d(02),d(12))>d(01), and max(d(03),d(13))>d(01).
The native verifier independently enumerates all 720 rank orders and asserts exactly those 24 and the property for each. This is a finite purely ordinal exhaustive proof of the ranking lemma; no geometric realizability assumption or random search.

For a genuine convex quadrilateral with 01 as one diagonal, vertex 2 opposite that diagonal has angle ∠021 strictly acute if either adjacent side 02 or12 has length greater than 01, by the law of cosines: numerator d(02)²+d(12)²−d(01)² is strictly positive. Similarly vertex 3's opposite angle is strictly acute by the second inequality. Their sum is then <π, which makes diagonal 01 strongly Delaunay by the ordinary local diagonal criterion (the opposite vertex lies strictly outside the circumcircle of the triangle with the other opposite vertex; shift that circle's center slightly along the diagonal bisector to exclude the triangle's third vertex too). In the stated strict general position there is no equality ambiguity. This contradicts the diagonal being absent. Therefore none of the 24 abstract gap rankings can realize the required missing Delaunay diagonal. For every actual n=4 stock, D=U; since Delaunay solutions are plane straight-line graphs, U≤C≤D yields equality. This proves minimality within the stated strict-general-position class, not all distance-tied degeneracies.

## 3. Exact repetition in the horizontal direction

Use m copies P_i=P+(T i,0), i=0,…,m−1 with fixed T=1000. Distinct clusters have disjoint x-intervals [Ti,Ti+9]. Local diam²≤90 and y coordinates in [0,7]. In both the five-edge unrestricted/plane witness and the six-edge Delaunay-only witness of Section 1, label 1 is the unique min-x vertex and label 3 the unique max-x vertex; every nonminimum has a selected neighbor of strictly smaller x and every nonmaximum has a selected neighbor of strictly larger x. This is directly checked on their five coordinates/edge lists. Connect consecutive copies by edges
                         3_i 1_{i+1}.
They run inside the disjoint open x-gaps except at endpoints. Hence together with local plane witnesses they form plane graphs, no cross/third-site issues.

All within-copy navigation demands are served by the chosen local graph. For any target in a copy to the right, a source in copy i not its max-x vertex has a local neighbor with Δx≥1 and |Δy|≤7. The target-source x difference is at least T−9, its y difference absolute≤7. Strict improvement follows quantitatively:
  2(u−s)·(target−s)−||u−s||² ≥2(T−9)−2·7²−90>0.
The same holds in reverse to the left from a nonminimum vertex. For the max-x gateway label 3 in i, if the target is to the right there exists its next intercopy edge with vector (T−9,−3). The target-source x difference is ≥T−9, and y difference absolute≤7, so improvement expression at least
              (T−9)²−2·3·7−9>0.
Likewise reverse from a min-x gateway for targets to the left. (At the first/last copy there are no exterior targets in the absent direction.) Thus the global graph is actually strictly navigating under either choice of local list, not merely connected.

The local Delaunay edges also remain Delaunay globally: all the listed circle centers/radii lie in a fixed bounded neighborhood of their small cluster (e.g. centers coordinates≤13 and radii<10), so the same strictly empty witness circles translated by (Ti,0) exclude every point in other clusters at T=1000. The cross edge a=p3_i, b=p1_{i+1} has a strictly empty diameter circle: for every other label z, (z−a)·(z−b)>0. For z in the left copy the x coordinate is ≤Ti+6, giving a positive horizontal product at least 3(T−6); in the right copy except b its x coordinate is ≥T(i+1)+1, giving product at least T−8. Earlier/later copies give even larger positive product. All vertical products bounded below by −49, so dot is strictly positive. Hence every intercopy edge is itself strong Gabriel, thus strong Delaunay. The Delaunay-restricted six-edge local witness plus these links is a global feasible Delaunay-only graph.

## 4. Matching lower bounds and robust generic perturbation

For ANY strictly navigating graph on the repeated stock, each individual cluster's internal rows must be served by internal edges: no external candidate can improve toward an internal target, because all external distances to that target are at least T−9 while every internal distance≤sqrt90. Thus its internal edges form a navigating graph on the original five points and cost at least5. For any globally Delaunay-restricted solution, an internal edge must also be Delaunay in that induced cluster (its globally empty circle stays empty on the subset), so the internal costs at least6. A navigating graph is connected: follow strictly decreasing-distance steps to any chosen target; strict decrease on a finite stock ensures eventual arrival. Consequently at least m−1 intercopy edges are required by contracting the copies. This gives lower U≥5m+(m−1), D≥6m+(m−1), matching the upper counts from Section 3. Since the unrestricted witness is plane C=U as well.

The unperturbed translated stock contains repeated distances across copies and possibly global collinear or cocircular degeneracies; rectify them with a sufficiently small generic labeled rational perturbation of all points. All strict original within-copy comparisons survive, so the local row matrix and local integer price lower/upper bounds stay identical. The non-Delaunay edges 04,13,14 in each copy have strict reversed scalar interval bounds and their coefficients B_q are nonzero; these strict obstructions persist in a uniform fixed small neighborhood of the five-point cluster independent of m. The seven actual strict empty-circle witnesses persist continuously as well (keep λ parameter fixed in perpendicular-bisector coordinates while endpoints move). Each global local-circle witness retains its strict outside conditions since other copies are very far; cross-edge diameter-dot inequalities are strict; all internal-vs-external separation, x-interval link noncrossing and global progress comparisons are strict. Thus both upper witnesses and both lower bounds remain valid in a sufficiently small common neighborhood. In particular no reliance on the A2 special cost-preserving perturbation is needed here: the entire proof of the lower bound itself is robust, since it only uses within-copy rows, strict Delaunay presence/absence, external separation, and connectivity.

For the promised bit length, all original coordinates are integer of magnitude O(m), diameter L=O(m). The preceding A2 generic upper-margin lemma gives universal 1/(64L) radius preserving every old strict squared-distance comparison and physically compatible segments. Add a sufficiently small **fixed** local radius bound δ₀ ensuring the finite five-point scalar Delaunay interval obstructions and witnesses survive; also ensure that external copies remain farther than, say, 900 from each local circle (already huge slack at T=1000), and empty Gabriel dot signs (old squared-distance dot identities have strict integer margin, preserved by decreasing radius by a constant factor if needed). Use a polynomial-size rational grid scaled to min(δ₀,1/(C L)) with C fixed sufficiently large, avoiding all distance-equality polynomials, triple collinearity and quadruple cocircularity. The earlier deterministic sparse specialization construction supplies such a choice with coordinate bit length O(log m) (fixed local margin is a constant). Hence there are fully strict-general-position 5m-label rational stocks with exactly U=C=6m−1 and D=7m−1. No approximation of a non-strict Delaunay decision is involved.

## 5. Exact controls and novelty

Native controls re-evaluate the small stock's entire row system, orientation/circle determinants, all Delaunay scalar intervals and 7 literal circle witnesses, and all 720 abstract four-label rank orders proving the finite minimality lemma. It constructs multiple translated stocks, and rational generic perturbation controls for moderate sizes, directly verifying the two literal global graphs' true navigation rows, local Delaunay presence and strict nonedge obstructions, cross-link Gabriel emptiness, internal/external row separation, and both plane graph geometry. The global matching lower proof is analytic, not enumeration of all global graphs. 

This concerns unit edge costs only. Main's previously recorded A3 Delaunay-restriction theorem is about Euclidean total lengths and has an unbounded linear ratio; it neither implies this finite unit-price gap nor is contradicted by it. No sharp general D/U unit-price ratio or general approximation improvement is claimed.