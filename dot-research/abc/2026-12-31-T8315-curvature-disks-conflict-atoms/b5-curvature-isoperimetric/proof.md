# B5 nonpositive-curvature metric and discrete-isoperimetric compression caps

New arbitrary-n upper bounds for original fixed circular old graph H. **General feasible H:** t_min ≤ n²/3+O(n), improving earlier coefficient ~1. **Feasible bipartite H:** t_min ≤ n²/(2π)+O(n), and sharper square-track bound in terms of boundary triangular faces of a reduced representation. If an exact reduced bipartite representation has o(n) boundary triangles, t_min≤n²/16+o(n²); balanced rectangular-grid family has four such triangles and exact n²/16, so leading constant sharp for this sufficiently large subclass. No claim of global sharp 1/16.

Novel bridge is nonpositive curvature: the signed comparison DAG corner condition produces 60°/120° Euclidean cone metrics and unit triangular refinements, while binary-source/sink bipartite orientation gives 90° metric and CAT(0) square refinement. Use established exact geometric isoperim inequalities with rigorously met hypotheses. These are mathematical analysis objects, not changes in actual old comparison network or additional paid pairs.

## 1. Reduced exact carrier

Use the earlier proved fixed-embedding compression theorem and its constructive reductions: prune nonproductive pairs/wires; contract each SCC mate-orbit into one signed macro, preserving exact old reach; delete a redundant comparison when directed alternate path (and its complement) exists; contract any hidden arc with equal A or equal B bank, or degree-one hidden source/sink arc (into another hidden vertex or physical old terminal without creating old transit). Repeat to exhaustion. Allow temporary direct old-old comparisons during reduction, later replace each by one paid pair in its same corridor. The reductions preserve prescribed circular embedding and all projected old constraints, as in that frozen theorem. End literal quotient is acyclic (productive signs never reach own complement), every hidden literal has in/outdegree at least2, every comparison arc irredundant in directed reach, parallel duplicate wires erased, different-sign parallels would cause self or SCC merge, so physical carrier simple. Old pure source/mate sink. Existing proofs handle all arbitrary H and original hidden cycles.

Let h interior macro vertices, and e0 temporary direct old-old comparisons. Delete these e0 from the geometric analysis copy only: no hidden literal degree/productivity affected, because old no transit and one direct old pair is complete path. Exact remainder reach stays subrelation of H; actual final implementation will restore e0 corridors each with own pair. The direct old-old edge subgraph is simple noncrossing on prescribed circular old n points, thus e0≤2n−3 (n≥3). At each interior macro count r=half switches between opposite signs in its cyclic actual comparison incidence. Exact re-expansion by r equality-ring pairs (already proved). Let S=Σ(r−1), so original minimized-size output cost t=h+S+e0. We do not assume that output is optimal among arbitrary re-layouts; it is a feasible output hence an upper bound on t_min.

Place conceptual boundary cycle of n edges between successive old vertices (only counting/metric scaffold, no comparison semantics). Work n≥4, smaller trivial. Graph connected (every productive macro on old-old path, boundary cycle joins all old incl isolates). It is 2-connected: if deleting interior macro v separated a component with no old vertex, choose productive literal path through a macro q of that component. To enter and leave that component physically from old boundary must traverse v twice. Same literal sign on both visits gives directed closed walk in acyclic literal quotient (path includes q); opposite signs give own-complement reach; both impossible. Old no transit and actual physical visit corresponds to one of the macro signs, not arbitrary passage through a matching. Since all old labels remain connected via boundary cycle, deleting interior v cannot disconnect. If deleting old a separated a component without another old vertex, productive path through it must enter/leave via a, would require a as intermediate old transit or gives forbidden a→bar a; impossible. Other old vertices connected via boundary cycle minus a. Thus no cut vertices. No actual comparison loops or parallel edges; conceptual boundary old-old edges are distinct from any retained real edge (we deleted e0). Hence every bounded face is simple polygon, through k≥3 distinct vertices.

Let n+h vertices, E edges including conceptual boundary, F bounded faces, F=E−(n+h)+1. Every old corner same-sign, conceptual boundary incidence assigned same sign at that old terminal, never used as directed comparison. At interior macro degree d≥4 and cyclic sign switching corner count 2r≥2. Number same-sign corners of a bounded face f is s(f), every s(f)≥2 by prior signed Gauss–Bonnet lemma: zero gives directed cycle along real comparison walk; one gives own-complement path; if includes boundary conceptual edge both old ends same corners. Further:
1. For actual-only face with s=2, its two same-sign corners cannot be adjacent. Else direct comparison edge between them is redundant by following all switching corners on rest of facial boundary from one corner's sign to complement of other, exactly alternate directed path; removed already.
2. In particular actual triangle has s=3 (k3 with s2 necessarily adjacent).
3. Any face with s=2 adjacent corners must have exactly one conceptual boundary edge between those two old vertices, and all other corners switches; since conceptual boundary edge has two old same-sign corners, no other conceptual edge can appear when n≥4 and s=2.
4. S≤(n−2)/2 by previously proved exact 2S+Σ_f(s(f)−2)=n−2, applied to this reduced macro graph after deleting e0 (does not alter hidden signs/rings).

These local constraints are the key link to curvature, not assumed regular quadrangulation/triangulation in original comparison geometry.

## 2. All H: 60°/120° actual Euclidean cone metric

Give each real comparison edge length 1 in an auxiliary intrinsic Euclidean polygon metric. Require at every interior macro corner: angle at least 60° if same-sign, at least120° if switching. At macro with degree d, 2r switches, baseline sum ≥(d+2r)×60°≥360°. Old boundary vertices need no interior angle lower. Facewise metric constructions below meet all bounds, with real edge lengths exactly1. This defines intrinsic cone disk by isometric gluing along every shared real edge; no need embed developed metric globally into Euclidean plane.

For any face without special adjacent-two-same case:
- k=3: all same corners, unit equilateral triangle.
- k=4: there exist two NONadjacent same corners (if s=2, rule above; if s≥3 obvious). Unit rhombus with 60° at those opposite corners,120° at other two. All switches have ≥120°.
- k=5: choose two same corners separated by exactly one intervening vertex along shorter cyclic direction (exist whenever s≥3 or s=2 nonadjacent). Use unit equilateral-edge pentagon from trapezoid with bottom length2 split into two unit segments, top/slant lengths1. Its angle sequence 60°,180°,60°,120°,120°, so put 60° at chosen same corners. Collinear vertex 180° is allowed polygon side subdivision, not zero-area face. All switches ≥120°.
- k≥6: unit regular k-gon, angle ≥120°.

For SPECIAL faces with exactly2 adjacent same corners (necessarily endpoints of one conceptual boundary edge):
- k=3: two real comparison sides length1 meet at interior hidden corner120°, so conceptual boundary edge length√3. Old corners30° allowed.
- k=4: isosceles trapezoid with conceptual boundary bottom length2 and remaining three real sides unit. Two hidden angles120°, old angles60°.
- k=5: four consecutive unit edges of regular hexagon plus closing chord of length√3 as conceptual boundary edge. Three hidden angles120°.
- k≥6: use regular unit polygon, conceptual edge unit, not counted as length special.

Every other conceptual boundary incidence length1. A conceptual edge belongs exactly one bounded face, so no compatibility issue. Let T3,T4,T5 count special k=3,4,5 faces and T*=T3+T4+T5≤n. Exact auxiliary perimeter

                L = n+(√3−1)(T3+T5)+T4 ≤ n+T* ≤2n.

Every metric face area≥c0(k−2), c0=√3/4. Equilateral/60° rhombus/pent trapezoid have exactly c0,2c0,3c0. Special triangle area c0, trapezoid3c0, hex arc pent5c0 respectively. Regular k≥6 area k/(4tan(π/k))≥k√3/4≥(k−2)c0. Thus total area A≥c0 Σ_f(k(f)−2). By Euler and counting interior sides Σk=2E−n, F=E−n−h+1, so A≥c0(n+2h−2).

All interior cone angles≥2π, metric is Euclidean cone-surface on disk with nonpositive curvature (flat points are not cone singularities). Use classical Euclidean cone-surface isoperimetric inequality L²≥4πA (Weil; direct cone case see Ivan Izmestiev, “A simple proof of an isoperimetric inequality for Euclidean and hyperbolic cone-surfaces,” Differ. Geom. Appl. 43 (2015) 95–101, Theorem 1 [arXiv](https://arxiv.org/abs/1409.7681)). Boundary angles can be arbitrary in theorem, no convex-boundary hypothesis. Therefore

           h ≤ L²/(2√3π) − n/2 + 1.
           t = h+S+e0 ≤ L²/(2√3π) + e0.
           t_min ≤ 2n²/(√3π)+2n−3.

Coefficient about0.36755, already improves earlier ~1. If T*=o(n), coefficient1/(2√3π)≈0.09189. Next refinement stronger.

## 3. All H: exact nonpositively curved unit triangular refinement

Use facewise combinatorial refinement with all triangles unit equilateral:
- k3 all same: already triangle.
- k4 normal: rhombus triangulates along short diagonal connecting two 120° corners, keeps 60°/120° angle pattern.
- k5 normal: split pent trapezoid into 3 equilateral triangles by diagonals from straight midpoint corner to both opposite short-base corners. Original 60,180,60,120,120 realized.
- k≥6: instead of regular polygon, insert one new interior centre and fan k unit equilateral triangles around it. Centre cone angle k×60°≥360°, each original corner exactly120°. Actual edge lengths unchanged.
- special k3: replace conceptual edge between adjacent old endpoints by 2-edge boundary path via one new boundary dummy. Complete to unit rhombus with hidden and opposite dummy corners120°, both old corners60°. Triangulate short diagonal hidden-to-dummy.
- special k4: replace conceptual length2 side by two unit boundary edges via dummy, same equilateral trapezoid pent refinement.
- special k5: replace conceptual diagonal by two unit edges via missing sixth hexagon vertex as new boundary dummy. Complete hexagon, fan from centre 6 equilateral triangles. All existing hidden corners120°.

Thus new boundary length N=n+T* (one extra boundary dummy per special small face), c auxiliary interior centres total. Every original macro has interior degree≥d+2r≥6 in resulting triangulation, added centre degree≥6. It is a disk triangulation with simple boundary. To justify no multiple edges despite adding diagonals inside separate faces: if two distinct parallel edges enclosed topological digon, its bounded disk region has no original boundary vertex in interior, so all of its interior vertices degree≥6 in that subdisk triangulation (no edge can leave through boundary without crossing). For V' vertices and boundary size2, Euler triangular counting E'=3V'−5, but degree sum≥6(V'−2)+4=6V'−8>2E', contradiction. A loop similarly impossible, or directly no loop introduced because all face vertices distinct and centres/dummies new. Thus simple triangulated disk; no appeal to generic map theorem with unchecked loops.

Invoke Omer Angel, Itai Benjamini, Nizan Horesh, “An Isoperimetric Inequality for Planar Triangulations,” Discrete & Computational Geometry 59 (2018) 802–809, [DOI](https://doi.org/10.1007/s00454-017-9942-3), [preprint Theorem 2](https://arxiv.org/abs/1604.05863). Its discrete isoperim gives total vertices ≤N²/12+N/2+1 (we use this safe +1 version, not an unnecessary rounded sharper expression). Hence interior count h+c≤N²/12−N/2+1. Applying S≤(n−2)/2 gives exact shape-sensitive cap

     t_min ≤ t ≤ N²/12 − (N−n)/2 − c + e0
                  ≤ (n+T*)²/12 + e0 ≤ n²/3+2n−3.

Under T*=o(n), leading ≤1/12, better than continuous metric version. All H scope, not restricted bipartite. The auxiliary triangulation is only for bounding h (not a replacement comparing network using extra old variables). Actual paid output still original exact ring re-expansion.

## 4. Bipartite H: stronger 90° Euclidean metric

Choose a bipartition A,B of given H; after direct-old deletion the remaining reach remains bipartite. Productive hidden pairs uniquely orient active sign from A to B (two signs both reachable A gives within-A conflict; if productive only B orientation take complement). Thus actual real comparisons form a directed macro graph (ordinary A→B orientation on active sheet), acyclic and transitively reduced, old A sources B sinks. Every actual-only triangle would either be directed 3-cycle (forbidden) or transitive triangle with redundant direct edge, impossible. So all triangular faces must contain conceptual boundary edge, hence exactly two old corners and one hidden (n≥4, no retained real old-old). Let T count all such boundary triangles, T≤n.

Metrize each k≥4 face as unit regular polygon, angle≥90°; each boundary triangle with real sides unit meeting at hidden right angle, conceptual hypotenuse √2. At each hidden macro degree≥4, angle sum≥360°. L_b=n+(√2−1)T. Area of every polygon≥1 and boundary triangle 1/2. Interior degree≥4 and boundary degree≥2 give E≥2h+n, F=E−n−h+1≥h+1. Thus A_b≥F−T/2≥h+1−T/2. Cone inequality yields

    h ≤ L_b²/(4π)+T/2−1,
    t_min ≤ L_b²/(4π)+(n+T)/2−2+e0 ≤ n²/(2π)+3n−5.

Leading ≤0.159155 universally for bipartite feasible H, and ≤1/(4π) when T=o(n).

## 5. Bipartite H: CAT(0) square-track bound

Complete every boundary triangle to quadrilateral by replace conceptual outer edge with 2-edge boundary path via one new dummy. No actual comparison edge or hidden macro moved. Now all bounded faces polygon k≥4, boundary length M=n+T. Auxiliary embedded graph still disk, every interior macro degree≥4. Perform radial quadrangulation: subdivide every edge by midpoint (shared across its two faces); add face centre per each bounded polygon k and connect it to all k edge midpoints. The k quadrilaterals in each face each contain one original vertex, two consecutive edge midpoints, and face centre. Old original vertices now on subdivided boundary, added boundary dummies also. Original hidden macro degree stays d≥4 (one square per incident original face), interior edge midpoint degree4, face centre degree k≥4. Boundary length exactly 2M. Give all quadrilaterals unit Euclidean square metrics; resulting square complex is topological disk, all interior angles multiples of π/2 with sum≥2π. Local CAT(0) link condition (interior links simple cycles length≥2π; boundary links intervals) and simply connected complete disk imply CAT(0) globally (standard Cartan–Hadamard).

**Square count by tracks**: in each square join opposite side midpoints by both orthogonal midsegments. Across every interior edge midpoint they continue straight into adjacent square. Components ("tracks") are locally geodesic curves. A closed or self-intersecting track would give nonconstant local geodesic loop with equal endpoints on some subsegment, impossible since local geodesic in CAT(0) is global geodesic. Finite track must join two distinct boundary edge midpoints. Thus exactly M tracks, because 2M boundary edge midpoints. Any two tracks intersect at most once: if two crossings, their subsegments connecting crossings would be two distinct geodesics (different at crossings, orthogonal), contrary uniqueness. No three tracks pairwise intersect: their three distinct square-centre intersections would form a geodesic triangle along track subsegments, each angle π/2, impossible for a CAT(0) triangle whose sum of Alexandrov angles ≤π. (At square-centre intersections metric locally Euclidean, angle between respective outgoing segments exactly right; no triple crossing at one square centre.)

Hence simple triangle-free intersection graph on M tracks, each unit square corresponds to distinct intersecting track pair, and every crossing is one square. Mantel gives number of squares Q≤floor(M²/4). Let E_aug edges after triangle completion but before radial quadrangulation, vertices h+M, F_aug faces. Boundary M, sum k of bounded faces Q=2E_aug−M. Hidden degree≥4, boundary degree≥2 implies 2E_aug≥4h+2M, hence Q≥4h+M. Consequently

        h ≤ floor((floor(M²/4)−M)/4).
        t_min ≤ floor((floor((n+T)²/4)−(n+T))/4) + S + e0.

Together with §4 take min of the two bipartite caps (and general bounds §2–3). For a family with reduced boundary triangle count T=o(n), we get leading upper n²/16+o(n²) since S=O(n),e0=O(n). This condition is on existence of a suitable reduced exact representation, not automatically all bipartite H. Balanced rectangular threshold grid prior theorem has T=4 at four boundary corners (all other actual faces quadrilaterals, no reducible hidden arcs, explicit no old-old comparisons), so belongs to this class and has exact n²/16. Therefore coefficient1/16 sharp in this class, even though global constant for all feasible H unknown. For T large the §4 cone bound is stronger. Do not claim every bipartite relation can reduce boundary triangles to o(n); that is a real remaining obstacle.

## 6. Native metric and discrete refinement controls

Reuse prior independently validated exact signed-rotation reducer, same physical pruning/contractions/re-expansion and old reach verification. Inject metric/refinement audit only on final reduced carrier after removing temporary direct old-old (restored for actual final paid witness). New controls independent varied inputs:
* 767 accepted actual random generic signed crossing networks, n4…10 (learned exact old relation, reject self before compression).
* 240 signed tree carriers with arbitrary outside old fans; 140 actual cyclic triangulated fan carriers.
* 64 rectangular threshold grids a,b=1…8 (actual macro rotations).
Total1,211, of which3 n<4 skipped curvature metric only;1,208 analyzed disks (805 bipartite,403 nonbipartite). 3,301 hidden reduced sites,3,397 direct old comparisons,148 extra ring pairs,6,846 actual paid final. For each analyzed disk explicitly delete each vertex in turn and BFS remaining graph to verify 2-connectivity; walk true face rotations preserving conceptual fixed outer circle. Check real polygon coordinates, side lengths, angle lower bounds, all interior angle sums, numerical Weil inequality, exact Euler face charge and paid count. 60,856 polygon corner checks including bip alternate metrics. General face constructions exercised:4,456 ordinary triangles,1,586 special boundary triangles,2,823 rhombi,878 special boundary quads,528 normal pentagons,15 special pentagons,510 larger faces. Max n49, max h64. Minimum interior angle within floating tolerance exactly2π, max measured A/L² <1/(4π). Geometry numerics are controls; analytic polygon formulas and theorem prove inequalities.

Discrete refinement on all1,208 disks explicitly enumerate each unit triangle cell, edge incidences, simple boundary, Euler disk, interior degrees≥6 and ABH numerical inequality: total20,003 vertices,21,413 triangles,2,479 boundary dummy additions. 805 bipartite square refinements: total23,076 unit squares,10,146 dual tracks,1,696 boundary dummy additions. Independent DSU/graph traversal verifies every track two boundary endpoints, no closed tracks, no self intersection, no repeated crossing, no triangle in track graph, Mantel bound and h≤(floor(M²/4)−M)/4. These are actual combinatorial square complexes built from exact reduced rotations, unlike simply fitting a quadratic coefficient.

Example 8×8 rectangular grid n32,h=t=64,e0=S=0: bip boundary T=4, M36, radial boundary72, Q324 true unit squares,36 tracks, square h-bound72; at growing balanced grids T fixed4, bound h≤n²/16+O(n) and exact lower n²/16. General triangular completion special T*=2, boundary N34, inner count64, ABH bound80. Normative coefficient statements are asymptotic and not inferred from n≤49 controls.

Replay: node curvature-caps-replay.js. Includes exact reduction source (reused), independent generated signed stocks, metric/corner checks, discrete subdivisions and track audit. Native summary compact records full examples. No external packages. The two published geometric inequalities invoked explicitly above, not claimed new.

Scope fixed circular B5 ordinary geometry, all H for §2–3, bipartite H for §4–5, additional o(n) boundary-triangle condition only for sharp leading coefficient in that subclass. No B2/NP/Q2/Q7.
