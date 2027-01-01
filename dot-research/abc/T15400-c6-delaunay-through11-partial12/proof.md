# C6: exact forest-link rectangle Delaunay realization through eleven labels, and five remaining active classes at twelve

## Statement and reduction

Use the rectangle host and rooted base-link definitions of the previous exact-through-ten theorem. An edge label is active when it belongs to an original C4. Delete inactive labels and empty base vertices, retaining exactly the same marked rectangles and the forest-link hypothesis. The present packet proves that for any such bipartite host with at most eleven labels, every rectangle quadruple can be simultaneously an actual strict ordinary Delaunay tetrahedron in a rational, affinely and spherically general-position R3 stock. For N≥5 the inverse stereographic projection also gives a genuine rational inscribed simplicial 4-polytope containing all selected marked facets. At N=12 we solve 22 of the 27 canonical active classes of size at most 5×5, and every possible side-six host; five explicit active targets remain unresolved as ordinary Delaunay/inscribed. This is a statement about selected subfamilies, not the entire Delaunay triangulation.

The previous finite theorem covers through N=10. In an active graph, every base vertex has degree at least two and each bipartition side has ≤floor(N/2) vertices. For N≤12, the case with one side of six requires N=12 and every row on that side has degree exactly two. Each row then participates in C4 only with another row with exactly its two neighbors; all its edge labels are active so each two-neighbor group has multiplicity at least two. Ordering the two labels of each row as an adjacent pair realizes every rectangle as two disjoint adjacent pairs in a linear order. Thus it is enough to enumerate all all-active hosts with r≤c≤5 and total N≤12 (swap the original bipartition when needed).

Any path-pair ordering yields a genuine rational Delaunay stock on the spatial moment curve (t,t²,t³): height f(t)=t²+t⁴+t⁶ has f''''>0. For any four labels forming two consecutive disjoint pairs, the sphere power at each other parameter has the sign of the four-root product via divided differences, strictly positive, and four-point affine independence holds by Vandermonde. Every five-point cosphere determinant is nonzero. Complete the original label set after active realization by adding inactive labels far outside all finite previously selected circumspheres; generic rational choices avoid all finite proper affine and cosphere degeneracy equations. These facts are exactly the geometric path and inactive-label arguments in the preceding through-ten theorem.

## Exhaustive active-host census

Represent a row by its binary column mask. For each 2≤r≤c≤5, enumerate sorted r-tuples of masks each having at least two 1-bits (thus no row permutations left), and sum of populations at most twelve. Exclude a column of degree below two, any inactive edge and any rooted link cycle, the latter by exact union-find over the opposite corners of each rectangle. These tests are exact: the rooted link of (a,b) is a bipartite graph on other rows incident to b and other columns incident to a, and its edges are precisely the opposite corners of rectangles using (a,b). It is nonempty iff (a,b) is active. The canonical representative is the minimum lexicographic string of the sorted row masks over all column permutations, including transposed representations when r=c. For r<c the smaller side was fixed as rows, so considering the transpose separately is unnecessary. This exhausts active host isomorphism classes, without assuming more general hypergraph isomorphisms. It intentionally differs from the earlier padded 4×4 census including inactive labels.

The exact search enumerates 46,792 row tuples with the minimum-degree budget, passes 1,301 active forest-link tuples, and obtains 56 canonical classes across size four through twelve:

| N | path-positive | path-negative |
|---:|---:|---:|
|4|1|0|
|6|1|0|
|7|1|0|
|8|3|1|
|9|2|0|
|10|6|3|
|11|9|2|
|12|13|14|

The path test independently chooses one of three pairings per rectangle, retaining exactly the chosen graph edges. A linear ordering exists iff that union graph has maximum degree ≤2 and no cycle: necessity is immediate; sufficiency concatenates the paths and the isolated vertices. The recursive test tries all pairings and rejects exactly a degree-three event or nontrivial cycle. A cyclic ordering permits in addition a full-label cycle, and the same recursion with this exception gives an exact test. Among the 14 twelve-label path-negative classes, [7,11,13,14] is cyclic-positive, but it is also covered below by an actual Delaunay witness; cyclic positivity by itself would not imply a common safe projection pole. The others are all cyclic-negative in this census.

## Exact physical certificates for the two N11 negatives and nine N12 negatives

Both N11 path-negative hosts have 4×4 rows [10,11,12,15] and [10,11,13,13], respectively six marked rectangles each. Both are embedded into the actual rational unit-sphere coordinates of Moritz Firsching's public neighborly 11-vertex 4-polytope bank ID0, with a shared safe projection pole −e1 and two explicit label permutations. Original primary coordinate source:
https://github.com/mo271/polytope-data/blob/master/inscribe/neighborly/neighborly11_4inscribed.txt
Git blob e908cc96dcf1d3a8fa24459959fbbff3522c3a59.
Author data landing page: https://firsching.ch/polys/inscribe/ .
The data repository supplies Apache License 2.0; its complete license is included here unchanged. No catalog completeness assumption is needed: only the exact coordinates of one bank are used.

A bounded discovery pilot inserting a single rational sphere point into that same 11-point bank yielded the following nine actual N12 banks. Their exact homogeneous integer rows, mappings and safe poles are included in bank.json. Every witness is separately checked, independently of the discovery search. Old bank labels and the rational inserted label are on S³ exactly, no numerical tolerance. For each mapped marked tetra the checker verifies all strict support determinants and that the safe pole lies strictly on the same side as all outsiders (outside the selected outward spherical cap). It uses exact rational Householder reflection to map that pole to e4, then stereographic projection and integer paraboloid rows, as in the previous packet. The actual projected four-point determinant is nonzero and every outsider lifted determinant times that determinant is positive. This is exactly the strict ordinary Euclidean sphere power condition. Further, every five-point S³ determinant and every four-point projected spatial determinant in these eleven witnesses is nonzero, verified by exhaustive fraction-free determinant enumeration, and all projected labels are distinct.

| N12 row masks | dimensions | selected marks |
|---|---:|---:|
|[7,11,13,14]|4×4|6|
|[10,11,13,15]|4×4|9|
|[10,11,14,15]|4×4|10|
|[11,11,13,14]|4×4|8|
|[10,11,20,31]|4×5|6|
|[10,12,25,31]|4×5|5|
|[10,13,25,30]|4×5|4|
|[10,15,21,21]|4×5|6|
|[10,10,17,21,21]|5×5|6|

The exact checker tests 8,052 five-point S³ determinants and 5,115 projected four-point determinants in the eleven concrete witnesses, all nonzero; 72 selected pole checks and 564 strict outsider checks in each of the S³ and actual Euclidean Delaunay coordinates. (Report per witness supplies the detailed integer counts.)

The five remaining active ordinary Delaunay targets, all N12, are [10,10,15,15] (11 marks), [11,11,13,13] (10), [10,31,31] (12), [11,23,31] (10), [15,23,27] (9). The first has a separate strict convex 4-polytope construction by crossed pair-clique gluing, but is not counted as ordinary Delaunay here. No actual impossibility is claimed for any of these five. The original unbounded forest-link straight/Delaunay universality and the C6 polynomial independence suppression remain open in this packet.

## Reproduction
Run node check.js alongside bank.json. The checker fully regenerates the bounded active census and exact path/cyclic outcomes, checks that the physical maps refer to the exact canonical targets (not merely isomorphic mark counts), and certifies all selected marks and projection poles from the literal point coordinates. The only external data are the original 11-point public rational bank; the new added vertices are independently specified rational points. The nine N12 positives and all N11 cases are unconditional exact physical results. This packet makes no claim about the success or failure probabilities of the bounded discovery pilot, and a failed search is not an obstruction.
