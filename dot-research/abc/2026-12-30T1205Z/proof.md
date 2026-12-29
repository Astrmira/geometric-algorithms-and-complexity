# C6: odd polygon localization, a facet-nerve duality, and a large independent color class

This gives a topological obstruction valid for arbitrary convex polytopes, including the nonsimplicial four- and five-dimensional candidates. It does not settle the full unrestricted C6 problem.

## 1. Statements

Let \(P\) be a full-dimensional convex \(d\)-polytope, \(d\ge4\), with vertex set \(V\), \(|V|=n\). For \(S\subseteq V\), let \(K_S\) be the cell subcomplex of the boundary consisting of precisely the nonempty proper faces all of whose vertices lie in \(V\setminus S\). Define the simplicial *cofacial nerve*
\[
\mathcal N(S)=\{T\subseteq S:T\text{ is contained in the vertex set of a proper face of }P\}.
\]
Equivalently its maximal eligible sets are the facet intersections \(S\cap V(F)\). This is not generally the ordinary induced face complex of \(S\) when P is nonsimplicial.

For every S, over \(\mathbb F_2\),
\[
\boxed{H_1(K_S;\mathbb F_2)\cong
 H^{d-3}(\mathcal N(S);\mathbb F_2).}
\]
If S meets every polygonal 2-face having an odd number of vertices, and the displayed group vanishes, then the 1-skeleton of \(K_S\), equivalently the induced graph of P on \(V\setminus S\), is bipartite. Consequently
\[
\boxed{\alpha(P)\ge\lceil(n-|S|)/2\rceil.}
\]
Here \(\alpha(P)\) forbids complete facets, not merely edges. This bound follows by using the larger independent color class of the graph, but the parity and topology conditions concern only the real 2-faces of P.

In particular the homology condition holds whenever S is cofacial, or \(|S|\le d-2\), or \(\dim\mathcal N(S)\le d-4\). It also holds for an arbitrary upper cap of vertices defined by a linear functional, with no cofaciality requirement. If S is empty, the assertion reduces to the familiar fact that all even 2-faces imply a bipartite polytopal graph.

A consequence for any putative high-transversal family is: every linear lower cap of more than \(2\alpha(P)\) vertices must contain a complete odd polygonal 2-face. Otherwise the cap has a bipartite graph by the theorem and would itself contain an independent color class larger than \(\alpha(P)\). Thus the odd 2-faces cannot be confined to a top cap of \(o(n)\) vertices if \(\alpha(P)=o(n)\), even when all facets are nonsimplex.

## 2. Facet-nerve duality

Let \(\mathcal B\) be the barycentric subdivision of the boundary of P, a triangulation of \(\mathbb S^{d-1}\); its vertices are nonempty proper faces and its simplices are chains of such faces. The barycentric subdivision of \(K_S\) is the full subcomplex on faces disjoint from S. Let L be the complementary full subcomplex on face-vertices meeting S.

There is a strong deformation retraction
\[
|\mathcal B|\setminus |K_S|\ \longrightarrow\ |L|.
\]
Indeed every point of the complement has positive total barycentric mass on the L vertices of its minimal simplex. Set its other barycentric coordinates to zero and renormalize the L coordinates by that total; linear interpolation between the original and renormalized coordinate vectors remains in the same simplex and outside \(K_S\). This construction agrees on simplex intersections, is continuous on the complement and fixes L.

Cover L by the subcomplexes \(L_v\), \(v\in S\), consisting of chains all of whose member faces contain vertex v. This covers every simplex because its least member face meets S and a vertex v in that intersection lies in all higher member faces. For a finite nonempty \(T\subseteq S\), the intersection of the \(L_v\) for \(v\in T\) is either empty or the order complex of proper faces containing all of T. The intersection of all such faces, if any, is the smallest proper face containing T, a minimum of this order complex. Thus every nonempty intersection is a cone, hence contractible, and the cover nerve is precisely \(\mathcal N(S)\). The standard nerve lemma for finite covers by subcomplexes gives \(L\simeq\mathcal N(S)\).

Apply Alexander duality to the compact locally contractible polyhedron \(K_S\) in the sphere of dimension \(d-1\):
\[
\widetilde H_1(K_S;\mathbb F_2)
\cong\widetilde H^{d-3}(|\mathcal B|\setminus |K_S|;\mathbb F_2)
\cong\widetilde H^{d-3}(\mathcal N(S);\mathbb F_2).
\]
Since \(d\ge4\), the positive degrees eliminate any reduced/unreduced convention issue. For S empty or \(V\setminus S\) empty, both groups vanish directly. The duality uses the actual nonsimplicial face lattice, so triangulation-added diagonal edges cannot introduce spurious parity conditions.

The nerve lemma in this subcomplex form is classical (e.g. Kozlov, *Combinatorial Algebraic Topology*, discussion of the nerve lemma for CW subcomplex covers, https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kozlov.pdf). Alexander duality is the usual sphere-complement form for compact locally contractible subsets (Hatcher, *Algebraic Topology*, section 3.3, https://pi.math.cornell.edu/~hatcher/AT/ATpage.html). All uses are the standard results under the explicitly verified compactness and finite-complex hypotheses.

If S lies in one proper face, every subset of S is in the nerve, making it a full simplex. If its cardinality is at most \(d-2\), then a simplicial complex on at most \(d-2\) vertices has zero homology and cohomology in degree \(d-3\ge1\): there is at most one simplex of that dimension and its boundary is nonzero if it exists. The dimension condition is immediate. More generally any directly verified nerve with zero \((d-3)\)-Betti number suffices, even if the vertices of S have no common proper face.

## 3. Parity and the independent subset

Give each cellular 1-edge of \(K_S\) the cochain value 1 in \(\mathbb F_2\). The coboundary on a 2-face equals its polygon boundary edge count modulo two, since its attaching cycle traverses each edge once. The S-hitting hypothesis ensures all surviving 2-faces have even count, so the cochain is a cocycle.

Vanishing of \(H_1(K_S;\mathbb F_2)\) implies vanishing of \(H^1(K_S;\mathbb F_2)\) by the field duality of the cellular chain/cochain complexes. Therefore the constant-one cochain is the coboundary of some 0-cochain assigning a bit to each surviving vertex. Every surviving edge connects opposite bits. This proves graph bipartiteness without assuming K connected. Selecting the more numerous bit gives at least \(\lceil(n-|S|)/2\rceil\) vertices with no entire edge. If any complete facet were contained in that set, all its boundary edges would also be in the set, contradiction.

## 4. Any generic initial height subcomplex before the last vertex is contractible

This independently proves the promised top-cap case and is useful beyond the nerve criteria. For a convex polytope Q, let \(\ell\) be a linear functional with distinct vertex values. The subcomplex \(K_t\) of its boundary consisting of faces whose vertices all have height below t is contractible whenever it is nonempty and proper (some vertex has height above t).

Prove by induction on dimension. For a segment, K is a singleton. In higher dimension add vertices in increasing height order, along with all new faces now wholly below the threshold. The first complex is the unique lowest vertex. Consider the step at a vertex v other than the unique global minimum or maximum; each new face has v as its largest vertex. Slice the tangent cone at v by a sufficiently close hyperplane forming the convex vertex figure Q_v. Each nontrivial proper face F containing v corresponds to a proper face of Q_v. The condition that v is the unique highest vertex of F is equivalent to all edges of F emanating from v decreasing in \(\ell\). Necessity is immediate; sufficiency follows since the tangent cone of F at v is generated by those edge rays. Thus the allowable radial directions of the new faces form exactly the lower-height induced face subcomplex J of the boundary of Q_v, with threshold \(\ell(v)\) on the slice. There are both decreasing and increasing incident edges at v, since otherwise the tangent cone of Q would make v a global minimum or maximum. Therefore J is nonempty and proper. A small perturbation of the restricted height functional on the figure makes vertex heights distinct if necessary, preserving the side of the threshold. By the induction hypothesis J is contractible.

The union A of newly attached closed faces is homeomorphic to the cone over J, with apex v. More precisely, for each direction in J, the full feasible ray segment from v to its farthest point in Q lies in the corresponding face containing v, since that entire ray is in its supporting hyperplane. Its far endpoint lies in some face not containing v: otherwise every support inequality active at that endpoint would be active at v and hold along the ray, while the remaining inequalities would allow a further extension, contradicting boundedness. Within the newly attached face that far endpoint is therefore in its old lower-height boundary. Conversely, any point of A that lies in a previously present face is a far endpoint on its ray, because a supporting hyperplane of that old face is strict at v and prevents extending the ray beyond that point. Thus the intersection with the previous subcomplex is precisely the base J under the radial identification. The radial ray length is continuous and positive on J: it is the reciprocal of the maximum of the positive directional ratios of inactive inequalities at v to their slacks, which is continuous and positive by boundedness. This gives the asserted cone identification.

Since J is contractible, its cone is contractible and the inclusion of its base is a homotopy equivalence. The base is a cofibration (finite cell complexes, or the literal cone), so attaching the cone along that base does not change the homotopy type of the previous subcomplex. Induction through every vertex except the maximum preserves contractibility. This proves the claim, including nonsimplicial faces without introducing any artificial diagonals.

For a nonempty linear upper-cap deletion S whose complement is nonempty, \(K_S\) is exactly such an initial subcomplex, after a generic perturbation preserving the cut. This proves the top-cap condition. Empty or full caps are immediate for the independence claim.

## 5. Why just hitting the odd polygons is not enough

Take a rational triangle centered at the origin in \(\mathbb R^2\); twice form the bipyramid by appending opposite unit-coordinate poles in a new dimension. This yields a rational simplicial four-polytope with seven vertices, three equator vertices and the four poles from two successive suspensions. Delete S consisting of these four poles. Every triangular 2-face meets S, since the old equator triangle is not a proper face after either suspension; its three edges remain. Hence \(K_S\) is literally the boundary triangle graph, with no 2-faces and an odd cycle. Its nerve on S consists of edges between poles from distinct suspension stages, since every facet includes one pole of each stage and a base edge; opposite poles at the same stage share no proper face. The nerve is a 4-cycle, with \(H^1=\mathbb F_2\), exactly accounting for the obstruction. This example precludes inferring bipartiteness from the odd-face-hitting condition alone.

## 6. Exact independent replay and scope

The replay constructs 18 literal rational 4D/5D polytope banks (products of polygons, cubes, simplices, suspensions and pyramids). The product/suspension/pyramid facet inventories are guaranteed by elementary convexity; every listed support is independently tested by rational affine determinants, and every face obtained by facet intersection with exact affine rank. All actual polygon boundaries are checked. For deletion sets it independently computes cellular H1 from the real graph cycle rank minus the GF(2) span of 2-face boundaries and computes nerve cohomology from its simplicial incidence matrices. It compares the two, independently colors the graph in the even-face cases, and checks the larger color class avoids every facet. It tests generic linear top caps and the explicit double-suspension counterexample.

The result is a genuine restriction on where high-transversal nonsimplex constructions can hide odd polygonal 2-faces, not a universal linear lower bound for \(\alpha(P)\). In particular a dense distribution of odd faces with no small deletion cap or with nontrivial complement cohomology is not ruled out by this theorem.
