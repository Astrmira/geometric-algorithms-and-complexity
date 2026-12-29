# C5 insertion: a reduced low-order arrangement, exact surface count, and a new 15/16-label line

**Theorem.** Let a fixed n-point old stock P in R³ be strict affine and sphere general position. Add a distinct point z, restricting for the present table statement to z such that P∪{z} is GP. For a fixed r≥2, the exact ball traces of sizes at most r are constant (with the same labels) among augmented GP stocks whose z positions lie in one connected open component of the complement of the following surface family:
* spheres through four old points, with at most r−2 strictly interior old labels;
* planes through three old points, with at least one strict side containing at most r−2 old labels.

In particular for the C5 exact pair/triple table r=3 use **only** spheres with 0 or 1 interior old point and planes with 0 or 1 on their sparser strict side. For fixed r the family has O(n²) members and its 3D complement has O(n^6) connected open cells. This is an exact reduction of the arrangement for one variable insertion, not a solution of the unrestricted sixteen-point problem or an assertion that every reduced cell has already been evaluated.

## 1. Generic path proof

The full bad-position surfaces for one insertion z are the three-old-site planes (a four-site physical affine orientation vanishes) and the four-old-site spheres (five sites cospherical). Old GP ensures no coincident planes from distinct triples, no coincident spheres from distinct quadruples, and no other degeneracies among old sites. A generic point of each surface gives exactly the corresponding generic mutation proved in abc-c5-generic-trace-mutations-proof.md:
* At a sphere event the coincident contacts are the four old sites plus z. The Radon sides have sizes two and three. The only exchange is I∪A ↔ I∪B where I is the strictly interior old label set. If |I|>r−2, both exchanged traces are larger than r.
* At a plane event the contacts are the three old sites plus z. None of the other old labels lies on that plane. The common selected side S is the heavier second-moment side of their coplanar circuit, of size two or three. The two exchanged traces are S∪O_+, S∪O_−, the two strict old halfspace sets. If both sides have more than r−2 labels, neither exchange can affect sizes at most r.

The plane event is generically noncocircular: z lying also on the unique circumcircle of the three old contacts is a one-dimensional exceptional circle in the plane, not all of it. The sphere event generically has no four-site affine degeneracy among contacts, since its intersection with any affected plane is at most a circle or point. All pairwise surface intersections, tangency circles/points, and the exceptional old-site locations form a finite union of sets of codimension at least two in R³.

Take two GP locations in one connected open component of the complement of just the reduced surfaces. Open connected subsets of Euclidean space are polygonally path-connected. Choose a path in the component, perturbing its finite segments/vertices slightly within that open set to avoid the above codimension-two intersections and tangencies, and to cross omitted surfaces only transversely at isolated points. The path crosses no retained surface. Every omitted-surface event along it is one of the generic mutations above and cannot change a trace of size ≤r. Hence the two endpoint low-order catalogues are identical. The result asserts constancy on the augmented GP locations in each open component; it does not conflate low-order trace behavior exactly on a degenerate surface with behavior in its open cells. If the goal is to rule out a no-safe-five augmentation of a fixed GP old stock, considering GP augmented cells suffices: any true triple of a candidate has a strict witness, so a sufficiently small generic perturbation of z preserves all its finitely many true triples. A no-safe-five candidate would therefore also give one in an open GP cell.

## 2. Reduced surface count for general r and exact 3D r=3 identities

Let k=r−2, taking k≥0. Shallow sphere counts can be bounded by independent old-site sampling. Keep each old label with probability p=1/(k+1) (for k=0 take p=1). A sphere with four prescribed contacts and ≤k interior labels becomes the empty circumsphere of an actual Delaunay tetrahedron with probability at least p⁴(1−p)^k≥p⁴/4 (interpret k=0 as factor one). The four contacts guarantee span. For a sample of size M, Euler's tetrahedralization identity bounds the number of tetrahedra by O(M²), because it is linear in the number of edges, at most C(M,2). As E[M²]=O((np)²) when np≥1, the number of such old spheres is O(n²(k+1)²) (if k exceeds the possible interior count, use k=n as a trivial cutoff). Similarly a plane with three prescribed contacts and ≤k labels on some side appears as a triangular hull face with probability ≥p³/4. A sample with ≥4 labels is simplicial GP and has ≤2M hull faces; the sample of exactly three contacts contributes at most a single plane and is also bounded by 2M. Hence shallow planes number O(n(k+1)²). These are direct elementary sampling counts in 3D, not reliance on a withheld external theorem.

An arrangement of M ordinary spheres and planes in R³ has O(M³) open cells: inserting one surface, its intersections with earlier distinct surfaces are circles/lines or points, with at most two intersections per pair of noncoincident curves on that surface. The arrangement of these curves has O(M²) surface regions (coincident curves or tangencies do not increase that bound). Each such region can cut at most one existing cell; summing over surfaces proves the bound. Thus the reduced arrangement has O(n^6(r−1)^6) open cells, O(n^6) for fixed r, compared with the naive O(n^12) upper bound from all 4-site spheres. This is a count of cells, not an implementation bound for constructing their full exact arrangement.

For r=3 there is an exact useful identity. Assume n≥6. Let m be the number of true exact pairs, T the number of true exact triples, h the number of hull vertices, and E the total number of newly exposed hull vertices over all single-label deletions (a label counts once for each deletion on which it was formerly interior and becomes a hull vertex). Put M for the number of true triples with one missing pair. Every other true triple is a Delaunay triangular face (GP), and every true triple has at least two true pairs, so there is no multiple counting in M.

Write F0,F1 for the numbers of old four-site spheres with zero or one strictly interior label, and P0,P1 for counts of old three-site planes with zero or one label on their sparser side. Euler and boundary triangular face incidence yield
\[
 F_0=m-n-h+3,
 \qquad M=T-(2F_0+h-2).
\]
Indeed with t tetrahedra there are 2h−4 boundary triangles, all faces number 2t+h−2, and n−m+(2t+h−2)−t=1. Thus t=F0. On deleting a label, each originally empty sphere remains empty for its n−4 noncontact deletions; each one-interior sphere becomes empty exactly when that one interior label is deleted. Therefore
\[
 \sum_x t(P\setminus\{x\})=(n-4)F_0+F_1.
\]
Also \(\sum_x m(P\setminus\{x\})=(n-2)m+M\): every true pair persists under n−2 outsider deletions, and deletion of a single outsider from a missing pair makes it true exactly when that outsider completed it to a true triple. \(\sum_x h(P\setminus\{x\})=(n-1)h+E\). Substitute all three identities and Euler for the smaller triangulations to get
\[
 F_1=2m+M-3n-3h+12-E.
\]
For planes, P0=2h−4, and the same deletion counting gives
\[
 \sum_x (2h(P\setminus\{x\})-4)=(n-3)P_0+P_1.
\]
Since n≥6 the one-label sparse side of a P1 plane is unique (at least three old outsiders total); no double counting. Thus P1=4h−12+2E.

Adding the four contributions and substituting M gives the exact size of the reduced r=3 surface family
\[
 \boxed{F_0+F_1+P_0+P_1=m+T-2n+3h-5+E.}
\]

## 3. Actual new extremal fifteen-stock and 16-hole augmented stock

The previous 22-hole sixteen-point integer stock, obtained by joint continuous-margin then exact target-ball repairs, has **no safe-five** upon deleting label 15. Its remaining fifteen labels are therefore another actual extremal H(15,3)=11 stock. Their exact pair/triple counts are 84/182 versus the main old fifteen's 82/178. It is genuinely outside any similarity of the old specified stable insertion neighborhood, not just a recentering or rescaling: the invariant ratio of smallest to largest squared intersite distance for the main fifteen is 18/7331. Under old coordinate perturbations of radius 2^-19, every squared distance changes by <0.003 (absolute old coordinate differences <100; each difference changes by ≤2·2^-19). Hence the ratio is at most (18.003)/(7331−.003). The new fifteen-stock's exact ratio is 742635127121902257/288157968935091885840, strictly greater (about .00257718 versus upper .00245574). This excludes old-box similarity even with label permutation. It does not show that insertion into this new fifteen can solve H16.

Fix these fifteen labels and re-search label 15 using the physical affine-circuit rule. For each old quadruple Q let α_i(z) be its affine barycentric coordinates of z; they are affine-linear. The dynamic five-site circuit with z has coefficients (−α_i,1), and signed norm sum ||z||²−Σα_i||p_i||². Precompute these functions and all static five-old-label obstructions. Each candidate then needs only the 1365 dynamic circuits; marking their forbidden triple masks gives the full triple catalogue, including newly obstructed old triples. In a numerical discovery search of 24,647 candidate evaluations (random global, structured near-label/far/local samples, and multi-start local refinements) the minimum found decreased 22→20→19→16 safe fives on the fixed fifteen. No finite global optimality is claimed. The new inserted coordinate rounded at scale 10^10 is approximately (0.4741347805,−0.1778676075,−0.9790951988) in the normalized coordinate units. The complete exact integer stock, audited separately using signed Cramer sphere powers, has **16 safe fives, 88 true pairs, 208 true triples, exactly four hull labels (2,6,10,15)**. It is strict affine and sphere GP. Of the sixteen safe five-sets, eleven consist solely of old labels (the new point blocks a formerly true triple) and five contain new label 15. It is not an H16 witness.

The exact surface counts:

| old stock | m | T | h | E | F0 | F1 | P0 | P1 | relevant surfaces |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| main15 |82|178|4|11|66|152|4|26|248|
| new15 |84|182|4|8|68|159|4|20|251|

Both start with 1365+455=1820 naive surfaces. The reduced family is 218 spheres and 30 planes for main15, and 227+24 for new15. The exact audit independently enumerates full sphere interior-count histograms, plane side-count histograms, Delaunay tetra counts and all fifteen deletion pair/hull inventories. Every identity above is numerically evaluated using integer signs and asserted exactly. Separately verify actual 16 safe counts and the non-similarity distance ratio comparison via exact squared distances and rational cross products.

Replay: node audit.js input.json. The optional search.js reproduces the floating numerical discovery on the old 22-hole stock; exact coordinates and all geometry in the audit are decisive, not the numeric search. All results are ordinary real-point Euclidean geometry, not a weighted or abstract hypergraph witness. H(16,3) remains in {11,12}.
