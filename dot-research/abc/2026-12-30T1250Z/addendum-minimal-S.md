# Addendum: minimal odd-face hitting sets, a codimension-two winding coloring, and the simplicial classification

Let \(P\) be a \(d\)-polytope, \(d\ge4\), and suppose \(S\) meets every odd polygonal 2-face. This addendum treats the first cardinality at which the complementary graph need not be bipartite, namely \(|S|=d-1\).

* For \(|S|\le d-2\), bipartiteness and the larger color-class bound follow from proof.md. The threshold is sharp in every \(d\ge4\).
* If \(|S|=d-1\), even without simpliciality, the induced graph on the remaining vertices is always **4-colorable** and
\[
\boxed{\alpha(P)\ge\lceil(n-d+1)/4\rceil.}
\]
This improves the much smaller generic cap-cover constant at this first exceptional cardinality.
* If P is simplicial, the odd-face hitting number is at least \(d-1\). At equality there is a full structural classification: the remaining induced graph is a single cycle if S is noncofacial, or a single path if S is cofacial. In either case \(\alpha(P)=n-2\).

The statements concern a small odd-face hitting set, not a general bound when the hitting number grows with n.

## 1. Nerve sphere and the codimension-two disk

For \(|S|=d-1\), the only possible nerve with \(H^{d-3}\ne0\) is the entire boundary of the simplex on S: on \(d-1\) vertices a nonzero cycle in dimension \(d-3\) is necessarily the sum of all its \((d-3)\)-faces, and including the full \((d-2)\)-simplex fills it. Thus this exceptional case is exactly when every proper subset of S is cofacial but S is not. All other cases have a bipartite graph by proof.md.

In the exceptional case S is affinely independent. Otherwise partition the nonzero coefficients of an affine dependence into positive and negative parts, giving a point common to their two convex combinations with strictly positive weights. Choose a negative-side vertex v. By minimal noncofaciality there is a supporting proper face containing all S except v. The point represented by the positive part and every other negative-side vertex lie in that supporting face. The equality of the convex combinations forces v into the same face, contradicting noncofaciality.

Let \(Q=\operatorname{conv}(S)\), a \((d-2)\)-simplex, and \(E=\operatorname{aff}(Q)\). For each relative facet of Q, the corresponding subset \(S\setminus\{v\}\) is contained in a supporting proper face of P that does not contain v. Restrict that supporting inequality to E; it is precisely the simplex facet inequality. Intersecting these \(d-1\) halfspaces proves \(P\cap E=Q\). Its relative interior lies in \(\operatorname{int}P\): a positive convex combination of all S vertices on a supporting face of P would force all of S into that face. The relative boundary \(\partial Q\) lies in M=\(\partial P\).

The disjoint-face complex \(K=K_S\) is disjoint from Q. Indeed a point in any face of P that is a convex combination of S vertices forces every positively weighted S vertex into that face by its supporting inequality. Consequently K is disjoint from E as well. Choose \(o\in\operatorname{relint}Q\). Orthogonally project \(x-o\) to the two-dimensional normal space of E, or use any rank-two linear map with that kernel after translation. This image is nonzero for every point of K, including full graph edges.

## 2. Parity is either trivial or projection winding parity

The exact defect class of addendum-defect-class.md lies in \(H_{d-3}(M\setminus K;\mathbb F_2)\), of dimension one in the exceptional nerve case. The actual sphere \(\partial Q\) is a representative of its generator. To check this precisely, identify the cofacial nerve with the boundary of the simplex Q. The homotopy equivalence \(g:\operatorname{sd}\mathcal N(S)\to L\) in that addendum sends each nonempty simplex T to the barycentric vertex of its least proper containing face \(G(T)\). The geometric inclusion of the subdivided Q boundary sends T to the barycenter of its own convex hull. These maps are homotopic within \(M\setminus K\): linearly move each such barycenter to the barycenter of \(G(T)\), and extend linearly over each chain of T's. All these points lie in the common proper face \(G(T_{\max})\). Each point throughout the homotopy is a convex combination of actual P vertices with positive weight on at least one S vertex, hence cannot lie in K by the supporting-face argument above. Thus inclusion of \(\partial Q\) induces the generator just like g.

If the defect class is zero, the graph is bipartite. Otherwise the defect class is precisely \([\partial Q]\), and the length parity of every graph cycle in K is its mod-two linking with \(\partial Q\), by the cellular duality/linking argument of addendum-defect-class.md. This remains true for all d, using dimensions 1 and \(d-3\) in the \((d-1)\)-sphere.

That linking equals the mod-two winding number of the projected closed graph path around the origin. Indeed radial projection from o identifies M with the unit sphere centered at o. The section \(\partial Q\) maps exactly to the codimension-two great sphere in the linear space parallel to E, because \(P\cap E=Q\). The angular coordinate in the normal two-plane is unchanged by radial scaling. A generic ray in that normal plane defines a great hemisphere of dimension \(d-2\), in the span of E and the ray, bounded by the great sphere. The mod-two intersection of the loop with this hemisphere counts its ray crossings, which is its winding parity and, by the equivalent bounding-chain definition of mod-two linking, the asserted link parity. Equivalently the complement of the great sphere retracts to the normal unit circle by normalizing its normal component. This proves the equality of cycle parities without assuming arbitrary homology groups of K vanish.

## 3. Four colors by lifted angular position

Choose a generic cut ray avoiding all projected vertex directions; rotate angles so the cut is angle zero. Write the projected polar angle of vertex v as \(\theta_v\in[0,2\pi)\). Every projected edge segment avoids the origin, so its endpoints have a unique shorter angular interval between them (possibly of length zero), strictly shorter than \(\pi\). A cut crossing occurs exactly when \(|\theta_u-\theta_v|>\pi\), since equality would make its endpoints lie on opposite rays and the edge segment would contain the origin. Let \(a(uv)\in\mathbb F_2\) be the crossing indicator.

In the nonzero-defect case, \(a\) and the constant-one edge cochain have equal sums on every graph cycle by Section 2. Hence there is a bit assignment \(b\) on vertices, obtained separately along spanning trees of each graph component, with
\[
b(u)+b(v)=1+a(uv)\quad \text{mod }2
\]
for every edge. Give v its lifted angle \(\phi_v=\theta_v/2+\pi b(v)\) modulo \(2\pi\). If the edge does not cross the cut, its b bits differ and the shorter lift-angle distance is \(\pi-|\theta_u-\theta_v|/2>\pi/2\). If it crosses, the bits agree and that distance is \(|\theta_u-\theta_v|/2>\pi/2\). Thus partitioning the lift circle into four half-open arcs of length \(\pi/2\) is a proper four-coloring. In terms of b and the original angle it is simply the pair of bits \((b(v),\mathbf1\{\theta_v\ge\pi\})\). If the defect was zero we can instead two-color. In all cases the largest color class contains at least one quarter of the surviving vertices and no complete facet. This proves the general bound.

The use of exact winding parity is essential: a mere odd-face hitting set is not assumed to give zero class.

## 4. Simplicial P: full cycle/path classification

Let P be simplicial. Every 2-face is a triangle, so any odd-face hitting S forces every tetrahedral or higher simplex facet to have at most two vertices in \(R=V(P)\setminus S\). Thus every facet includes at least \(d-2\) members of S. If \(|S|\le d-2\), either this is impossible, or all facets contain every member of a nonempty S. No vertex of a full-dimensional polytope belongs to all facets, so \(|S|\ge d-1\).

Now suppose \(|S|=d-1\). For every R-edge the link in the boundary is a simplicial sphere of dimension \(d-3\), whose vertices all lie in S: a third R vertex would make a triangular face disjoint from S. Such a sphere needs at least \(d-1\) vertices, and with exactly that many is the boundary of a simplex (each ridge of any one facet forces its neighboring facet across that ridge). Thus its vertex set is all of S and every R-edge is completed to facets by *every* set \(S\setminus\{s\}\), \(s\in S\).

There is at least one R-edge, since otherwise all facets require the full S plus a single R vertex and therefore all contain S. Fix \(s\in S\); the face \(S\setminus\{s\}\) of dimension \(d-3\) has a link that is a genuine simplicial 1-sphere. Every R vertex appears in this link: it belongs to some facet, which either uses the full S or contains an R-edge and hence can be replaced by the facet completing that edge with \(S\setminus\{s\}\). Edges in the link are exactly the R-edges, together with the possible edges joining s to an R vertex whose union with S is a facet.

If S is noncofacial, s never appears in this link, hence the R graph is one cycle and all facets have precisely the form \((S\setminus\{s'\})\cup\{u,v\}\) with \(uv\) a cycle edge. If S is cofacial then it is a ridge, is in exactly two facets with distinct extra R vertices, and s appears in the link joined exactly to those endpoints. Removing s from the single link cycle leaves one path on R, with those two endpoints. All facets are the corresponding path-edge completions plus the two full-S-and-endpoint facets. This proves both classifications using only genuine polytopal links.

Deleting any two S vertices hits every facet, since each facet contains at least \(d-2\) among the \(d-1\) S vertices. Hence \(\alpha(P)\ge n-2\). Conversely no single vertex can hit all facets of a full-dimensional polytope, so equality holds.

## 5. Sharp nonbipartite threshold and physical nonsimplicial examples

Let S be the vertices of a rational \((d-2)\)-simplex in a subspace E centered so that the origin is interior. Let R be an odd convex rational polygon centered at zero in the complementary 2-plane. Their free sum \(P=\operatorname{conv}((S,0),(0,R))\) has facets exactly the joins of relative simplex facets with polygon edges: this follows by equating the two separate positive support values, and achieving maximum possible facet dimension. Thus P is simplicial, S meets every triangular 2-face, and its noncofacial complement graph is exactly the odd polygon cycle. This attains the exceptional threshold \(|S|=d-1\) with arbitrarily many vertices. The cofacial path case arises similarly from a convex polygon with one vertex at zero, omitting that vertex from R: its two origin-incident edges give the two full-S endpoint facets by normals vanishing on E, all other polygon edges give the usual join facets.

There are also nonsimplicial examples with the same exact parity obstruction. Let A be a rational cube (or a segment or singleton) strictly inside the simplex Q in E, and take
\[
 P=\operatorname{conv}((S,0)\ \cup\ (V(A)\times V(R))),
\]
with odd polygon R surrounding zero in the normal plane as before. Its induced complex disjoint from S is exactly \(A\times\partial R\). Indeed for a support normal \((a,b)\) with \(b=0\), the support over A is strictly below that of Q for nonzero a. Any proper face disjoint from S must therefore have \(b\ne0\) and its R portion is a product of exposed A face and proper exposed polygon face. Conversely any such product face can be exposed with b multiplied by a sufficiently large positive scalar, since its polygon support value is strictly positive, making its total support strictly exceed the Q support. Every product vertex is actual extreme, and the S vertices stay exposed by their original Q normals. All surviving 2-faces are even (cube squares or edge-by-edge rectangles). Yet the induced graph is the Cartesian product of the cube graph and the odd cycle and is nonbipartite. Every proper S subset remains cofacial using a-only normals, while full S cannot be cofacial since \(h_R(b)>0\) for nonzero b. This gives genuine rational nonsimplicial complement complexes of arbitrarily many vertices with nonzero codimension-two winding defects.

## 6. Exact replay

The independent rational replay constructs 40 actual simplicial path banks by one-sided sums, 36 actual simplicial cycle banks by free sums, and 54 actual nonsimplicial annular product banks in dimensions 4–7. It literally tests the facet supports in the path case, all simplex relative facet supports and every induced product vertex, edge and 2-face in the cycle and annular cases, using the explicit support function argument above. The odd products are independently BFS-checked as nonbipartite, then the exact angular-ray crossing parity is evaluated by integer determinant signs, with edge constraints propagated through graph components. The resulting pair-of-bits colors are checked at every graph edge. Thus no numerical angles, unverified graph embedding, or abstract combinatorial-only counterexample is used.

The general four-color bound does not assert sharpness of four colors. The explicit nonbipartite examples need three colors. It is unknown here whether four are genuinely necessary for nonsimplicial P and \(|S|=d-1\).
