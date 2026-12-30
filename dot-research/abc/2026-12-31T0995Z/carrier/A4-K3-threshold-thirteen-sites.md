# A4: at least thirteen actual sites for a fixed-K3 gap at the known 33/14 threshold

## 1. Statement and scope

Let V be the full finite nonzero physical stock of the literal Euclidean R³ strict single-source cover problem at source 0 (each site is both candidate and target). Let the integer optimum be K=3, let W be the optimum fractional value, and suppose
                          3/W ≥ 33/14.                            (1)

Then |V|≥13. This is an unconditional finite-size necessary bound for the literal shared-site model at this threshold, not a claim that thirteen sites realize the gap. It strengthens the h≥6 extreme-target and q≥4 radially buried support necessary counts proved in the immediately preceding Delaunay/deletion and radial-support packages. The general G3 upper/lower constants are unchanged.

The proof also establishes several independent necessary structural facts, including a clique of singleton-miss extreme labels, a finite occupied-radial-triangle covering obstruction, and (in the exactly-six-extreme case) a restriction on the location of the two nonclique extremes and source in the corresponding convex hull graph.

## 2. Setup and inherited bounds

Use inverted target/candidate coordinates z=t/||t||², b=u/||u||². Candidate b covers inverted target z iff 2b·z>||z||², equivalently z belongs to the open ball centered b with radius ||b||. Let
 P=conv({0}∪V*), E=nonzero extreme vertices of P, h=|E|,
 N=|V|, n=number of positive fractional support labels,
 δ=1−1/W ≤ 3/14.
Normalize the positive optimum weights by W to probability μ. Each demand row misses mass ≤δ, so any set of at most four actual demands has a common supported covering candidate, since 4δ≤12/14<1.

From the preceding exact anticomplete deletion theorem (A4-inverted-hull-Delaunay-deletion-cover.md), h≥6 in this regime: if h≤4 a common candidate covering all extreme targets covers the full hull (nonzero points); if h=5 use a nonedge among the five extreme vertices and two common-four-target candidates on opposite deletions to cover the full hull. Every nonzero extreme vertex of the full inverted hull is radially extreme, and consequently no genuine radially buried positive-support label can be one of the h full extreme targets.

By the preceding radial/lower graph refinement, the high-ratio W<3/2 regime automatically has a common open hemisphere chart (main G21). For the actual positive-support lower surface, refined by all support labels lying on its lower graph, the common lower projection belongs to one strict triangle Δ with three positive-supported chart vertices. Write T for these three *label sites*; their total normalized weight t=μ(T)>0. Let B be the mass of q supported labels projecting in this strict triangle. These q labels are genuinely radially buried even with respect to the positive support hull, hence also nonextreme in the full hull. The prior bound gives

                 B ≥ 1−3δ+t,   q≥4.                              (2)

Each pair of actually supported labels is missed by some target row because K≥3. Therefore their two weights sum to ≤δ. In particular, summing the top two interior weights or averaging pairs gives B≤qδ/2 for q≥2. The same pair calculation on the n−3 support labels outside T gives 1−t≤(n−3)δ/2 (there are at least q≥4 there). Combining,

 1+t ≤ (q+6)δ/2,
 1−t ≤ (n−3)δ/2,
 hence                δ ≥ 4/(n+q+3).                            (3)

For q=4, (1) and (3) give n+7≥56/3, so **n≥12**.

There is another geometric feature of the same local triangle which will matter: each of its q buried labels b has inverted coordinate in conv({0}∪T*) since its chart projection is in the triangle and its chart height is above the supporting lower plane. Indeed the chart lower point projects back to a convex combination of T* by the projective-map identity, and b is a shorter radial multiple of it. In what follows we call conv({0}∪T*) the local cone hull (a bounded convex hull, not the whole unbounded cone).

## 3. Singleton-miss extreme labels must form a sufficiently large clique

For any actual candidate b let M(b)⊆E denote its set of missed extreme target labels. M(b) is nonempty for *every actual candidate*: if it covers all E, convexity of its open ball through 0 implies it covers every nonzero point of P, yielding K=1.

Let A⊆E denote those extreme labels i for which some actual candidate b_i has exactly M(b_i)={i}. This definition includes candidates of zero fractional weight; the same choice can be made afresh for each i. If two labels i,j in A were nonadjacent in the graph of P, the two single-deletion hulls cover P by the exact vertex-deletion lemma. As b_i,b_j cover their respective remaining extreme targets, their balls together cover all stock, contrary to K=3. Thus A is a clique, and by planarity of a three-dimensional polytope graph its cardinality a is at most four.

Let μ₁ denote the normalized total positive-support weight of candidates missing exactly one extreme target. The expected number of missed extreme targets obeys both
              2−μ₁ ≤ E_μ |M(b)| ≤ hδ.
For each unique missing extreme i∈A the total weight of its singleton-miss class is at most the missed weight δ of demand i. Hence μ₁≤aδ. We obtain
                           (h+a)δ ≥2.                            (4)

Consequences in the small N ranges used below:
- h=6 implies a≥4 and therefore a=4;
- h=7 implies a≥3;
- h=8 implies a≥2;
- h=9 would imply a≥1 (not needed for N≤12 since q≥4).
These follow from δ≤3/14 and integer a. In particular at least one actual singleton-miss candidate is available in all relevant cases, even if some such candidate has zero fractional weight.

A further graph consequence for h=6: write E=A∪B with |A|=4, |B|=2. Given i∈A, a candidate covering all of A (four extreme demands) exists. Its nonempty extreme miss set is contained in B and cannot be a singleton, because singleton labels are exactly A. Thus it misses precisely B. If i had no edge to either of B, that candidate and b_i would give an anticomplete deletion pair, contradiction. Therefore each i∈A is adjacent to at least one vertex of B.

In the planar embedding of the full polytope graph, the K4 on A separates the sphere into four triangular regions. Each other vertex is in one such region and can only connect to clique vertices on its boundary. The two B vertices must lie in distinct K4 regions: if they lay in one, the opposite clique vertex would be adjacent to neither. They therefore have no mutual edge. Origin is separately a vertex (automatic hemisphere under W<3/2), and lies in some K4 region; its graph degree is at most four, since it can connect to at most three clique vertices and at most one B vertex from its own region. Here source degree means its degree in the **inverted hull graph**, not its physical Delaunay-star neighbor count. This extra conclusion is not needed for the N bound.

## 4. Radial carrier triangles and finite required occupancies

The inverted hull is full-dimensional in the h=6 case since A contains K4; four pairwise adjacent extreme sites cannot be coplanar as an extreme quadrilateral would lack its diagonal edges. In the h=7 case, if P has affine dimension at most two, its polygon graph has clique size at most two when h≥7, contradicted by a≥3. Thus all relevant small-N cases have full three-dimensional hull.

Triangulate every facet of P using only its extreme vertices. Consider an arbitrary actual **nonextreme** inverted target z. Along its ray from 0, its farthest point z' in P lies in some exposed facet which does not contain 0: a positive intercept active facet exists by the radial-boundary argument. Choose a triangle of that facet's triangulation containing z'. Then z lies in conv({0}∪the three triangle vertices). Call this its chosen radial carrier triangle, whose vertices are all in E. Make any *one* such choice for each nonextreme target and keep the choices fixed. Boundary points with multiple possible triangles cause no problem: a witness missed by a candidate cannot belong to a cone hull of vertices all covered by that candidate, regardless of the particular carrier choice. An extremal target in E cannot witness a failed pair whose extreme omission sets are disjoint, because such a pair covers every extreme target.

Take i∈A and any M⊂E\{i} of size h−4. An actual candidate c_M exists covering all four extreme targets in E\M; its actual omissions are a subset of M. Its pair with b_i misses some full-stock target because K≥3, but this target is not extreme (the omitted sets are disjoint). Its chosen carrier triangle must include i and also at least one label from M: otherwise one of the two candidates covers all its triangle vertices and hence the target by convexity of the inverted coverage ball. Thus, for every singleton label i, the union of other vertices in all **occupied carrier triangles containing i** intersects every (h−4)-subset of E\{i}. At most h−5 labels of the other h−1 can be absent from this union. Consequently this union contains at least four distinct other extreme labels.

Also for any two distinct i,j∈A, actual pair b_i,b_j has a nonextreme missed target, so some occupied carrier triangle contains both i,j.

These imply the following small but strong carrier counts:
- If a≥2, there must be at least three distinct occupied triangles. Otherwise every singleton label must belong to both of the at most two triangles to reach four distinct other labels. Two chosen singleton labels then share both triangles, so each can co-occur with at most the other singleton plus two third vertices, just three distinct labels, contradiction.
- If a=4, there must be at least four distinct occupied triangles. Suppose at most three. Among the six singleton–singleton pairs all must appear. If at most one selected triangle contains three singleton labels, it can contribute at most three of these pairs, and each other triangle at most one, insufficient. If at least two selected triangles contain three singleton labels, at most one of the three can contain any outside-A vertex. That one triangle contains at most two labels of A. At least two singleton labels then never co-occur with an outside vertex, hence co-occur with at most three others, contradiction.

These are universal necessary statements about *any* triangulation of the full inverted hull and *any fixed choices of carriers*. They do not require any triangle to contain a target strictly in its own two-dimensional interior: only a radial carrier representation is used.

## 5. Exact exclusion of N≤12

Assume for contradiction N≤12. By h≥6 and q≥4 distinct nonextreme labels, h≤8 (h≥9 leaves fewer than four nonextremes). Thus a≥2 by (4).

First note a simple closure rule. If every nonextreme target lies in the local cone hull conv({0}∪T*), take any i∈A. The three actual T demands plus demand i have a common supported candidate c by the four-demand intersection guarantee. This candidate covers all nonextreme targets by convexity and covers extreme i. The singleton-miss candidate b_i covers every other extreme, so their pair covers the whole stock, contradiction. If there is exactly one nonextreme target outside this local hull and T contains an i∈A, the same argument uses the three T demands plus that other nonextreme target; the resulting candidate still covers i. Thus this second case is also impossible.

If h=8 then at most four sites are nonextreme. By q≥4 all are in the local cone hull, contradicting the first closure rule.

If h=7 then at most five are nonextreme. The case q≥5 again puts them all in the local cone hull. Hence q=4.

If h=6 then at most six are nonextreme. The case q≥6 puts them all in the local cone hull. If q=5, there is at most one other nonextreme label. If one of the three T vertex labels is itself nonextreme, it is distinct from the q strictly buried labels and consumes that remaining label, so all nonextreme stock is in the local cone hull. Otherwise T consists of three extreme labels, and |A|=4 among h=6 implies T∩A≠∅. With at most one other nonextreme outside the local cone, the second closure rule applies (or first if none). Thus q=5 impossible too; only q=4 remains.

In either remaining case h=6 or h=7 and q=4, (3) gives n≥12. Since n≤N≤12, in fact n=N=12: **every full-stock label has positive fractional weight**. Therefore the positive-support inverted hull plus 0 is the full P. The common lower subtriangle from the refined chart is contained in a nonvertical lower supporting face whose corresponding radial face F of P does not contain 0 (projectively its plane is a·b=1 and 0 lies strictly below). All four local buried targets have radial endpoints inside T in this face. Any triangle vertex that is a nonextreme full-stock label is itself on F and is distinct from the four buried labels. This lets us choose full-hull triangulations/carriers advantageously.

### Case h=7

There are only five nonextreme labels. If T has a nonextreme vertex, it is the one remaining label outside the q=4 buried group; it also lies in the local cone hull, so first closure rule applies. Otherwise all three T vertices are actual extreme vertices of F. A triangulation of the convex polygon F can be chosen to contain T as one triangle: insert its noncrossing boundary chords and triangulate the remaining polygonal cells. Choose the radial carrier T for each of the four buried labels, whose radial endpoints lie in its strict interior, and an arbitrary carrier for the one remaining nonextreme label. Thus there are at most **two** occupied carrier triangles for this legal triangulation and choice, contradicting the required at least three from a≥3 (in fact a≥2 suffices).

### Case h=6

There are six nonextreme labels and a=4 singleton labels forming a K4. Every positive radial facet F has at most four extreme vertices: if it had at least five, it would be a convex polygon with ≥5 vertices all in E. Its induced graph is only its polygon cycle (an edge of P between its vertices must be an edge of this face), so it contains at most two vertices of the clique A. The complement of F in E would contain at most one, impossible for a four-clique. Thus any such F can be triangulated into at most two triangles.

If T consists of full extreme vertices, choose a facet triangulation containing triangle T as in the h=7 case. Four buried labels use one carrier; only two other nonextreme targets remain, so at most **three** carrier triangles are occupied. If T contains any nonextreme full-stock label, that label is on the same positive facet F and distinct from the four buried labels. At least five of the six nonextreme targets can therefore be assigned carriers within a triangulation of F, which uses at most two triangles. The at most one remaining nonextreme label adds at most one, again totaling at most **three** occupied triangles. Both contradict the required at least four for a=4.

All cases N≤12 are excluded; therefore N≥13, as claimed. No enumeration of Euclidean coordinates is used in this analytic exclusion.

## 6. Exact independent finite checks

The attached standalone replay audits the integer and rational inequality conditions in the proof, using δ=3/14 (the weakest value for these necessary inequalities). It examines 5,280 outer integer tuples of full stock size, extreme count, singleton class count, local buried count and support size, plus their allowable local nonextreme-vertex counts. All N≤12 possibilities are ruled out by the exact necessary inequalities and closure/carrier logic. Some N=13 parameter tuples survive; these are **not** geometric realizations or feasibility claims. The code also tests a few stronger conditions applicable to larger h when they happen to occur; the displayed proof above is the authoritative N≤12 argument.

Independently of stock coordinates the carrier-count check enumerates every subset of up to three possible extreme triangles for h=6,a=4 (1,350 nonempty subsets), every subset of up to two for h=7,a=3 or a=4 (630 each), and up to two for h=8,a=2 (1,596). Zero meets the necessary singleton–omitted-set and singleton-pair carrier requirements. Combinatorial choices of four triangles for h6,a4 or three for h7,a3 do exist in the unconstrained triangle family; these are exact sharpness controls for this bare relation-count combinatorics, not actual Euclidean cover instances. The replay reports 56 such h6,a4 families and 24 h7,a3 families among its finite enumeration.

Dependencies: A4-radial-outer-support-K3-equivalence.md, A4-lower-graph-support-refinement.md, A4-lower-triangle-overlap-refined.md, A4-inverted-hull-Delaunay-deletion-cover.md. Files A4-K3-threshold-thirteen-sites-replay.js and -data.json. The main 33/14 asymptotic lower construction remains the comparison threshold, and the global 3D exact optimum remains open.
