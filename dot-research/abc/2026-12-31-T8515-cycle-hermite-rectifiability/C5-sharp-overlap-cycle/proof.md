# Actual sharp six-cycle of maximal repair stars: forest conjecture refuted

**Exact physical counterexample to the tentative forest conjecture.** The overlap graph of genuine minimal-noncap maximal repair stars in a 4D norm lift can have girth six, even on 8 actual rational 3D points, and it can retain this induced six-cycle on any larger finite GP stock. In particular there is an explicit true 16-point 3D norm-lift example of girth six. It has many safe fives (410 generalized, 523 ordinary), so it is NOT a free H16 counterexample. The previously proved general overlap girth≥6 is attained sharply; it is not improved to forest.

## 1. Minimum label support and the target six-cycle

In the preceding theorem, the 4D same-type maximal-core triangular noncaps have size3, unique disjoint repair core edges of size2, and two vertices S,T in their overlap graph are adjacent iff the two maximal star simplexes share an actual tetra facet (equivalently they are opposite sides of the unique jointly forced Radon circuit). Thus adjacent triples are disjoint and contain each other's cores. Cores are unique by their actual complete links. Any simple six-cycle on these vertices requires at least eight underlying stock labels: the three even-position triples pairwise share the core of their common odd neighbor, hence share exactly two labels per pair. The three pairwise intersections are distinct, since the three cores of distinct odd triples are distinct. Three distinct 3-sets with distinct pairwise 2-intersections necessarily have union of size4: relabel first two {a,b,c},{a,b,d}, then the third cannot contain both a,b (would repeat an intersection), and hence must be {a,c,d} or {b,c,d}. The three odd-position triples analogously have union of size4, disjoint from the even union, because each odd triple is disjoint from its two adjacent even triples whose union is all four even labels. This proves the minimum eight-label requirement.

Use labels 0..7. In cyclic order, our desired (missing minimal triangle S, exact repair core R) pairs are:
  ({0,1,2},{4,5});
  ({4,5,6},{0,1});
  ({0,1,3},{4,6});
  ({4,6,7},{0,3});
  ({0,2,3},{4,7});
  ({4,5,7},{0,2}).
This is the two-four-label union pattern above. No assertion that arbitrary such combinatorial patterns are geometric was assumed.

## 2. Actual rational stock and exact extension chamber

All following coordinates are integer numerators over 100000; they are actual Euclidean 3D points, not abstract signs. The first eight alone realize our minimal label example:
```
0    13828    58738   -16468
1   -11177   -40427   -18936
2    11388    44735   105706
3    67768     2783   -22049
4    33179    65934   -33003
5   -27281    48917    42410
6     3210    19955   -10170
7    69961     8750    54419
```
Eight further points in an actual common strict sign chamber:
```
8    19096   -42692    37082
9    18604   -41912    38456
10   18100   -41136    38709
11   19185   -41357    37244
12   17582   -42958    38191
13   18265   -42370    37463
14   18497   -41115    38824
15   19465   -41413    37075
```
The common strict chamber has an explicit rational interior chart point (18341,−41782,37766)/100000, distinct from all stock labels. For each of the six W=S∪R affine bases (norm-lift simplices on five labels), the exact signs of every barycentric coordinate of the lifted chamber point are positive on S, negative on R, proved by the archived 30 nonzero determinant numerator/denominator records. The generated rational points 8..15 satisfy the same strict inequalities. Since all coordinate functions are continuous quadratic polynomials in chart coordinates divided by a fixed nonzero denominator, the strict chamber contains an actual open 3D neighborhood of that rational point. This is not an approximate spherical boundary or a sign assertion about an abstract matroid.

For any number of further actual Euclidean points, choose generic distinct rational points in this common open neighborhood. All finite affine and norm-lift determinants can be kept nonzero: each forbidden condition for the next point is the vanishing of a nonzero affine linear or quadratic function (the previous relevant rows are linearly independent, and the homogeneous quadratic norm-lift row is not contained in any proper linear hyperplane as chart point varies over any open set). The complement of finitely many such zero sets is dense, and rational points are dense. Hence the eight-label C6 extends to every finite n≥8 in actual GP norm lifts.

Why the strict chamber preserves these exact stars, not just some signs: for each W=S∪R, all outside labels have consistent barycentric signs + on S, − on R. Every W\\{s}, s∈S, remains an actual supporting facet, so all proper subsets of S are true actual faces/caps. For every outside x, its barycentric coordinates give genuine Radon partition S versus R+x, so S is missing. Conversely, for any r∈R, the affine barycentric function λ_r relative to W has value zero on all S and all other R labels, and strictly negative on every outside W label. Any intersecting convex hull of a positive opposite-side support must include r: otherwise either all its labels lie in R minus r (which is impossible as a positive circuit support and cannot intersect S in an affinely independent W), or at least one outside W contributes strictly negative λ_r and none positive, contradicting λ_r=0 throughout conv S. Thus all R labels are indispensable, and the existing circuits R+x for every outside x ensure the intersection is exactly R. This is the converse strict sign-chamber criterion for these maximal repair simplexes. All six stars therefore retain their exact cores and exactly the same pairwise overlap six-cycle throughout arbitrary generic insertion in the chamber. It is induced on the six chosen stars, though other stars may also exist. The proven global girth≥6 makes the entire actual overlap graph have girth exactly6 at every n≥8.

## 3. Independent exact replay and historical conjecture

The discovery first enumerated possible rank-five sign parities for the intended 8-label star constraints, then optimized actual unit sphere points, then rationalized a physical 3D chart and tested exact integers. Neither numerical optimization nor sign consistency is used as certificate. The previous sample of 52 true stocks had 375 maximal-core triangles and 151 overlapping-star graph edges with NO observed cycle. We therefore tentatively conjectured the actual overlap graph might always be a forest, explicitly as a bold conjecture not a claimed theorem. The rational physical six-cycle now disproves that conjecture, including at n=16. Keep this refutation in the research chronology. The general proven girth-six bound remains true and is sharp.

An independent exact Leibniz determinant kernel, different from discovery's fraction-free elimination kernel, computes all actual ordinary affine and norm-lift determinants, every physical true generalized cap obstruction from all six-label Radon circuits, all actual facets, edge/triangle faces, every B true-edge missing triangle's intersection of opposite supports, every maximal B2 actual repair core, the entire overlap graph, and the six chosen stars' actual complete links and all exact supports. It also directly enumerates ordinary finite-ball forbidden triples by signed affine Radon cofactors and norm gap, with homogeneous rows on the common positive denominator, to count actual safe fives. It rechecks the common chamber point's 30 integer barycentric determinant coefficients byte-for-byte.

Results:
- n=8 actual GP stock: 70 affine 4-label determinants, 56 rank-five norm-lift determinants; 7 maximal B2 stars, 7 overlap edges; whole overlap graph girth6. The 6 designated triangle stars have exactly 3 opposite supports each (n−5). Actual generalized and ordinary safe-five counts both 0.
- n=16 actual GP stock: 1,820 affine determinants, 4,368 norm-lift determinants; 13 maximal B2 stars, 10 overlap edges; whole overlap graph girth6. The same six designated triangle stars have all 11 supports R+x (n−5) and the same induced six-cycle. Actual generalized safe-five count 410, ordinary safe-five count 523. Hence explicitly NOT a no-safe-five H16 example, and no conclusion about H16 global closure.

Canonical exact input raw 3,763 bytes SHA256 f363fffc03649710ea215d105863cdd62c600382aa64424accaa6df581878e4e; independent canonical replay 2,615 bytes SHA256 19581c670f76379c12b7e5e90d327c7dfb37d6a2b2125f60aa109ee0df694f61. Reproduce with Python standard library:
    python -B verify.py manifest.json
The independent verifier checks both prefix and full stock and the exact sign chamber, so there is no dependence on external solvers or unverified approximate coordinates.
