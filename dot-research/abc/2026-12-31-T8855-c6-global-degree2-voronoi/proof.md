# Global geometric realization of every degree-two linear uniform hypergraph

**Theorem.** For every d≥3, each finite linear (d+1)-uniform hypergraph with no isolated labels and maximum label degree at most two admits a straight rational realization in R^d: every hyperedge spans a full d-simplex, and two such closed simplices intersect exactly in their shared labeled vertex if there is one, or are disjoint otherwise. Isolated labels may be added far from the finite realization. In particular all degree-two linear 4-uniform hypergraphs have actual tetrahedral realizations in R³. This is not the degree-five conjecture or the full HJ(4,3) problem.

## Complete true Voronoi adjacencies

For each hyperedge choose a distinct integer parameter t and a site p(t)=(t,t²,t³,0,…,0)∈R^d. Every unordered pair of sites has a strict ordinary empty sphere through exactly those two sites, hence a genuine relatively open (d−1)-dimensional common Voronoi face with all other site inequalities strict.

Indeed for distinct a,b put s=a+b, u=ab and
    g(t)=(t−a)^2(t−b)^2(t²+2st+1+3s²−2u).
The quadratic factor has discriminant
    4s²−4(1+3s²−2u)=−4[1+2(a²+ab+b²)]<0,
and positive leading coefficient. Thus g(t)=0 exactly at a,b and positive elsewhere. Its highest coefficients are t⁶+0t⁵+t⁴, by direct expansion: the t⁴ coefficient is (1+3s²−2u)−3s²+2u=1. Hence g(t) differs from ||p(t)||²=t⁶+t⁴+t² by a polynomial of degree at most three. There exist c∈R^d (last d−3 coordinates zero) and K∈R with
    g(t)=||p(t)||²−2c·p(t)+K.
Choose r²=||c||²−K, which equals ||p(a)−c||²=||p(b)−c||² by the two roots and is positive since the sites are distinct. The sphere centered at c is the claimed strict empty sphere. Coefficients are rational for integer a,b. Consequently c lies in the bisector H_ab and strictly satisfies all other Voronoi inequalities; a relative neighborhood in that bisector also does. In larger d the same construction extends by zero site coordinates and extra free directions within the bisector.

Write C_i for the closed Voronoi cell of site i. It is convex and has nonempty interior (e.g. a neighborhood of its own site). Closely related complete-Delaunay constructions are classical; the explicit power polynomial above gives a self-contained certificate and no priority claim is made here.

## Label placement and exact intersections

For every degree-one label in hyperedge i, choose a point in the ordinary open interior of C_i (strictly closer to site i than to any other). For a degree-two label shared by i,j, choose a point in the relatively open part of C_i∩C_j where only i,j tie and every other site distance is strictly larger. There is at most one such label per pair i,j by linearity of the hypergraph. Each permissible domain is nonempty open in R^d or in its rational bisector hyperplane.

For any i,j, the Voronoi inequality is an affine-linear closed halfspace with boundary H_ij. Every selected vertex of hyperedge i lies strictly on i's side of H_ij, except the single shared label if it exists; the reverse statement holds for j. By convexity, the two simplices are disjoint if there is no shared label. If one exists, each simplex meets H_ij exactly at that vertex, hence the two intersect exactly there.

## Affine independence and simultaneous rational choices

For each fixed hyperedge, its d+1 label domains have affine hulls of dimension ≥d−1. A degree-one domain has affine hull R^d. Distinct degree-two labels of that hyperedge correspond to distinct other sites because the hypergraph is linear. Their bisector hyperplanes with the fixed site are distinct: the affine bisector with a fixed point determines the other point uniquely by reflection. Thus if every domain is a hyperplane, those d+1 hyperplanes are pairwise distinct.

If any domain is R^d, save it for the last choice. Choose the first d points successively affinely independently: when selecting the k-th for 1≤k≤d, the affine span of preceding ones has dimension at most d−2, so cannot contain an allowed relative open (d−1)-dimensional domain. The final point in the full-dimensional domain can avoid the (d−1)-dimensional span. If all domains are hyperplanes, save one hyperplane H for last; choose the first point from another allowed domain outside H (distinct hyperplanes, relative openness). Again choose the remaining d−1 of the first d points successively outside the prior smaller-dimensional span. Their final affine span is a hyperplane different from H because the first point is not in H. Choose the last point in H outside that span. Thus for each individual hyperedge its volume determinant is not identically zero on the product of its permitted domains.

Parametrize the full product of all label domains by their affine coordinate spaces. Each hyperedge determinant is a polynomial in those parameters, not identically zero by the preceding construction (all other labels may be chosen arbitrarily). A finite union of zero sets of nonzero polynomials has empty interior in the product affine space; thus all determinants can be made nonzero simultaneously within the nonempty product of permitted relative open domains. All domains are rational affine spaces intersected with strict rational inequalities, so rational parameter choices are dense. Since the nonzero determinant conditions are open, rational simultaneous choices exist. This establishes full simplices and completes the theorem. Distinct labels with a common hyperedge are distinct by affine independence; labels without a common owner are distinct by the strict Voronoi-cell inequalities.

## Reproduction

Run `node check.mjs`. It creates ten exact rational banks from simple max-degree (d+1) graphs: graph edges correspond to shared labels of degree two, and individual hyperedges receive private labels to fill to d+1. Includes K5 and K4,4 in R³, cycle12, random graphs of 23/40 hyperedges, K6 and random16 in R⁴, K7 in R⁵ and K8 in R⁶, plus singleton. It verifies all empty pair sphere identities on every site, actual strict owner cells and both sides of every pair bisector, and full determinant of each simplex, totaling 108,789 BigInt assertions. Scale a bank's integer vertices by its common den. The outputs split banks in fixed order across bank-00, bank-01, bank-02.json; concatenate their arrays to recover the emitted banks array, checks in summary.json. Choice perturbations stay in the exact rational bisector via an explicit integral basis and scale bound. Finite sampling of these controls succeeded at first attempt for every bank, whereas the proof above guarantees existence for every input hypergraph.

This global method handles actual simplex disjointness by a partition of space, in contrast to merely finding an abstract incidence graph or a pairwise local star. It does not establish a single global Delaunay tetrahedralization with the selected simplices, nor higher degree label realizations.

**Output split detail:** bank-01.json contains the random40 bank with the first 390 pairSphere rows; append the array in bank-01-spheres-extra.json to that bank's pairSphere array before combining the bank arrays to replay the complete checker output. This is solely a file-size split.
