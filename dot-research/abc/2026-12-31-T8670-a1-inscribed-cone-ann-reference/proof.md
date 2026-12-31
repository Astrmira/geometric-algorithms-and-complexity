# A1: orthogonal holonomy classification of normalized decision-fan fibers — rederivation of known inscribed-cone geometry

**Prior-art attribution (verified after independent derivation):** Sebastian Manecke and Raman Sanyal, [Inscribable fans I: Inscribed cones and virtual polytopes](https://arxiv.org/abs/2012.07724), Mathematika 2024, [DOI 10.1112/mtk.12270](https://doi.org/10.1112/mtk.12270). Their Definition 2.6, Proposition 2.7, equation (3), Theorem 1.1 and Corollary 2.8 establish based inscribed-space reflection transport and the polyhedral cone; Theorem 4.16 establishes the maximal dimension/even characterization; Theorems 6.1 and 6.3 establish sphere-section trajectories and reflection-generated holonomy. Their Corollary 1.4 also implies the constant corresponding-vertex angle/isometry. Thus the core geometric classification below is **known mathematics, independently rederived**; it is not an original A1 geometry theorem. This packet records a self-contained decision-label formulation, independent exact controls, and the application to the project's earlier two-scale ANN information law. The ANN entropy theorem requires its separate proof and is not a claim made by the cited inscribed-cone paper.

## Theorem and engineering interpretation

Let P=(p_i) be a labelled stock of n distinct real unit vectors whose convex hull is full-dimensional in R^d, d≥2. Let E be its actual hull edge graph. Two labelled unit stocks have the same decision fan if their sets of maximizing labels agree for every query direction (equivalently their unique winners agree almost everywhere on the sphere). This is the exact top1 normalized score model; not approximate recall or arbitrary ANN traversal.

For each old edge ij choose n_{ij}=(p_i−p_j)/||p_i−p_j||, and let

       R_{ij}=I−2 n_{ij}n_{ij}^T

be the actual ambient Householder reflection. It does not depend on orienting the unordered edge. Choose any rooted spanning tree with root label 0, and let U_i be the orthogonal product of edge reflections along its tree path from 0 to i, U_0=I. Define the finite cycle fixed space

       L=intersection_{ij∈E} Fix(U_j^{-1} R_{ij} U_i).

Then the entire global normalized exact-fan fiber of P, with the same labels, is

       q_i=U_i q_0  for every i,
       q_0∈S^{d−1}∩L,
       q_0·U_i^T n_{ij}>0 for every oriented old edge ij.

Thus it is parametrized by a **single unit anchor** in an open spherical convex polyhedral region of L. In particular its dimension and the earlier unit-tangent fan-flex kernel dimension are exactly

       k=dim L−1 ≤ d−1,

regardless of n. Moreover, exact parity and geometric formulas hold:

- The product of original edge reflections around any actual polygonal 2-face is identity if its number of vertices is even. If odd it is a single reflection, with its normal in that face plane and tangent to its starting vertex's face circle radius.
- For d≥3 the common fixed space L is the orthogonal complement of the span of all transported odd-face reflection normals, allowing **all** root-to-face paths. Equivalently, start with any chosen tree-rooted transport of each odd-face normal and take the smallest linear span invariant under all fundamental-cycle holonomy matrices. For d=2 use its single polygon cycle directly.
- Consequently

       k=d−1   iff   every actual 2-face is even-sided
               iff   the old edge graph is bipartite.

For d=2 the only cycle is the polygon itself, so even/odd there also gives k=1/0. For d≥3 this classifies maximal soft dimension without any generic simplicial assumption. Odd faces may reduce k partially or fully; they need not imply rigidity all by themselves.

This is a *global* classification for any fixed full-dimensional stock, stronger than a local infinitesimal tangent rank statement. It also makes the prior fixed-stock two-scale information law more concrete: at most d−1 of its n(d−1) parameters can be soft exact-fan modes, even for huge n. The conclusion does not claim a compressed ANN implementation or a uniform bound on nearby approximate decision margins.

## 1. Exact reflection transport on each unit edge

If p_i,p_j are distinct unit vectors and n=(p_i−p_j)/||p_i−p_j||, then p_i·n=||p_i−p_j||/2. Reflection across n^⊥ therefore sends p_i to p_j:

       R_{ij} p_i = p_j.

More generally, for two distinct unit vectors q_i,q_j with q_i−q_j a positive multiple of n, equal norms imply that multiple is 2 q_i·n. Conversely q_j=R_{ij} q_i gives the required positive parallel relation iff q_i·n>0. No division by a possibly small site-coordinate or angle is used.

By iterating on the chosen spanning tree, p_i=U_i p_0 for every i. In particular p_0 is fixed by every U_j^{-1} R_{ij} U_i, so p_0∈L and all the required edge signs are strictly feasible at the original anchor.

Any assignment of q_i that satisfies all old positive edge-parallel relations and unit norms must obey q_i=U_i q_0 on the tree and q_j=R_{ij} q_i on every old edge. Hence q_0∈L and all sign conditions. Conversely defining q_i=U_i q_0 from a feasible anchor gives unit norms, q_j=R_{ij} q_i on every edge by the cycle condition, and strict positive parallelism by the edge signs. Thus the displayed parameterization is equivalent to old-edge positive parallel redrawings on the sphere.

## 2. Global positive old-edge redrawings are exactly the same labelled fan

First if two unit stocks have the same labelled decision fan, choose any actual old edge ij. The relative interior of its normal cone consists of query directions on the hyperplane n_{ij}^⊥ where exactly endpoints i,j maximize. It contains a relatively open spherical patch (for d=2 the corresponding ray direction). Small full-dimensional shifts to the two sides of that interface select i and j respectively. Equality of labelled unique-winner regions, and continuity of both score functions, force q_i−q_j to vanish on the interface patch, hence to be parallel to p_i−p_j. The sign is strictly positive because the two respective unique-winner sides coincide. Equal q_i=q_j would contradict those distinct unique winners. In particular equality almost everywhere of unique winners suffices for this edge conclusion.

Conversely suppose all old edge differences have strict positive parallel redrawings. For a generic query t with distinct old scores, there is a strictly increasing old-edge path from every vertex to its unique old maximizer. This uses the standard convex vertex tangent-cone property: if a vertex is not a global maximizer, a segment toward some higher point lies in its tangent cone generated by incident edge directions, so at least one incident edge strictly increases the linear objective. Repeated ascent terminates because the graph is finite and every step strictly increases. These strict score comparisons on each edge survive in Q since q_i−q_j is a positive multiple of p_i−p_j. Hence the same old maximizer beats every other label in Q, by following its old increasing path. It is the unique new maximizer.

The full label sets agree at nongeneric queries too. If i is an old maximizer at t, its normal cone contains t and is full-dimensional since p_i is a vertex. Approach t through generic queries in the cone's interior where i is the unique old maximizer. By the preceding result and continuity, i is a new maximizer at t. Conversely if i is not an old maximizer, it has a strict improving old edge, which stays strict in Q; hence i is not a new maximizer either. Thus all labelled maxima agree for all queries.

In particular Q automatically has distinct points (each old label wins uniquely on some open region), and remains full-dimensional: otherwise some nonzero direction would tie all Q labels, hence all P labels, contradicting full affine span. No additional new-edge assumption is needed. This proves the global same-fan parameterization.

The anchor feasible set is the intersection of L with finitely many strict homogeneous linear halfspaces and the unit sphere. Its relative cone is nonempty (contains p_0), open in L, and convex. Its spherical section is connected and spherically convex because normalized positive interpolation stays inside all halfspaces; no feasible pair can be antipodal. The transport is injective via label 0. It is even an exact scaled Euclidean isometry in the aggregate vertex coordinates:

       sum_i ||U_i q_0−U_i q'_0||² = n ||q_0−q'_0||².

Its dimension is therefore dim L−1.

## 3. Direct equality with the previous exact tangent kernel

The preceding global result already provides the local fiber dimension. For an independent exact linear argument, let v_i∈p_i^⊥ with v_i−v_j=λ n on every old edge. Write p_j=p_i−l n, l=||p_i−p_j||>0. From p_j·v_j=0 and p_i·v_i=0 obtain

       0=−l (n·v_i)+λ l/2.

Thus λ=2n·v_i, i.e. v_j=R_{ij}v_i. Along the tree all v_i=U_i v_0, with consistency equivalent to v_0∈L. Conversely for every v_0∈L∩p_0^⊥, this transport gives tangency at every site and parallel differences on every old edge. Consequently the exact old-edge unit tangent kernel is isomorphic to L∩p_0^⊥. Since p_0∈L nonzero, its dimension is dim L−1. This proves the stated k independently of any differential-rank or generic perturbation assumption.

It also yields a direct algorithm: construct d×d orthogonal tree products and stack the linear constraint matrices U_j^{-1} R_{ij} U_i−I. Their common kernel has dimension at least one (the original anchor), and determines the exact fiber. On rational common-norm coordinate stocks each reflection matrix is rational, so this fixed-space computation can be exact. This replaces a much larger n·d-variable fan-flex nullspace computation by a d-variable fixed-space computation after tree transports. It is not a uniform bit-complexity guarantee for arbitrary real input.

## 4. Polygon parity = local orthogonal holonomy

Let F be an actual polygonal two-dimensional face of the unit hull, in affine plane c+W, where W is its two-dimensional direction space and c⊥W. Every vertex of F has p_i=c+x_i with x_i∈W and common ||x_i||=a_F>0 (a genuine polygon gives nonzero circle radius). Each boundary edge direction lies in W, so its reflection fixes W^⊥ pointwise and acts in W as an ordinary planar reflection. It sends each consecutive actual x_i to x_j, just as it sends p_i to p_j.

The boundary product based at face vertex i therefore restricts in W to an orthogonal isometry fixing the nonzero vector x_i. Its determinant in W is (−1)^s, where s is the number of boundary edges. If s is even, the planar orthogonal map has determinant +1 and fixes x_i≠0, so is identity. Its ambient action outside W is also identity.

If s is odd, fixing x_i and determinant −1 force the planar map to be reflection across span(x_i) (it reverses the other line). In ambient R^d the face product is thus a Householder reflection with normal ν_F in W proportional to J x_i for either chosen orientation's quarter-turn J. This normal is nonzero and satisfies ν_F·p_i=0, since p_i=c+x_i and ν_F∈W⊥c, ν_F⊥x_i. This parity calculation does not depend on equal edge lengths, regularity, or non-antipodal vertices.

## 5. Global odd-face rank: normal generation versus generation as a subgroup

Write T(walk) for the ordered product of actual edge reflections along a walk. The products of closed walks based at root 0 form its orthogonal holonomy group H. The fundamental matrices H_{ij}=U_j^{-1} R_{ij} U_i for edges generate H as a group: insert the tree path and inverse tree path at each walked vertex, and telescope the U_i products. Reversing an edge gives the inverse matrix because R_{ij} is an involution. Hence L as defined initially is exactly the common fixed space of H.

For d≥3 the boundary of a full-dimensional convex d-polytope is a (d−1)-sphere, homeomorphic by radial projection from an interior point. It is simply connected. Its 2-skeleton has the same fundamental group, because attaching cells of dimension ≥3 does not change π₁. Thus the graph's based closed walks are normally generated by the actual polygonal 2-face boundary loops rooted along chosen paths. This uses simple connectedness, not only vanishing first homology.

An important distinction: normal generation of loops is not automatically generation as a subgroup by a chosen single transport for each face. We retain all conjugates. For each odd face choose a starting vertex i and its tree path U_i. Its rooted face matrix is a reflection whose normal is n_F=U_i^T ν_F. Even faces have identity matrix. The full group H is generated by all H-conjugates of these rooted odd-face reflections, by the topological normal-generation statement and the matrix representation. A conjugated reflection by g∈H has normal g n_F.

Consequently the exact linear formula is

       L = [span{ g n_F : F odd, g∈H }]^⊥.

Every H-fixed vector is fixed by all these reflections and hence orthogonal to their normals. Conversely orthogonality to all these normals makes it fixed by all conjugate generators, hence by the full group. This also describes all odd-face normals transported along any walk from the root, since different root paths differ by a based closed walk.

There is a finite invariant-closure computation if desired. Start with span of the tree-transported odd-face normals. Add their images under each fundamental matrix H_{ij}, extending the basis until stable; this takes at most d independent additions. Once a subspace is invariant under these invertible orthogonal generators, it is invariant under their inverses as well, since their restrictions are injective in finite dimension. Its final span equals the all-path span. One must not assume an arbitrary single set of tree-transported face normals is already the full invariant span.

For d=2 the graph is just the single polygon boundary cycle; its parity product directly gives H generated by that one matrix and yields the same conclusions.

## 6. Maximal soft modes iff bipartite old hull, and entropy consequence

If all actual 2-faces are even, every face boundary matrix is identity. Therefore every based closed-walk matrix is identity by normal generation, and L=R^d, k=d−1. Conversely if L has full dimension, H is trivial. An odd face would give a nonidentity reflection (its radius nonzero), so all faces must be even.

The same topological argument applied to edge-walk parity (homomorphism into {±1}) proves that if all face boundaries are even, every graph closed walk has even length. A connected graph has no odd closed walk iff it is bipartite: color each vertex by parity of any path from a root. The reverse implication is immediate. For d=2 directly the polygon graph is bipartite iff even. This proves the parity characterization.

In the previous sharp local two-scale information theorem for d≥3, writing total tangent dimension M=n(d−1), the optimal fixed-stock local decision-fan code entropy was

       B_opt(P,R,δ)=(M−k) log₂_+(R/δ)+k log₂_+(R²/δ)+O_P(M).

The holonomy theorem shows k≤d−1, computed by a d-dimensional fixed-space problem and with equality characterized exactly. Thus the amount of first-order soft precision reduction is independent of n; one cannot generally treat a large fraction of a huge normalized stock as exact decision-fan redundancy. The result does not exclude other approximate compression mechanisms based on margins, workload, or acceptance semantics. Its constants in the approximate two-scale theorem remain stock-specific; this global exact classification does not produce a uniform near-degenerate approximate metric.

## 7. Independent physical and exact rational controls

The native replay uses true integer common-sphere stocks in d=3,4. For non-product cases it independently enumerates actual supporting facets by exact determinants, then extracts real two-faces and their actual edge cycles. Cases include tetrahedron, cube, 3D/4D cross polytopes, cuboctahedron, truncated octahedron, truncated cube, truncated tetrahedron, A3 permutahedron and 24-cell. It also uses actual cyclic products and prisms with known facet incidences and both odd/even polygon sizes.

For each actual edge it forms the rational Householder matrix, verifies involution, orthogonality and actual endpoint transport. It checks tree products, all fundamental holonomy fixed-space ranks and compares independently with the full n·d-variable exact tangent matrix. For every actual two-face it verifies even identity or odd single-reflection rank and real tangent normal in the face plane. It computes invariant closure under fundamental matrices (all tested banks already stabilize at initial span, but the theorem does not rely on that empirical feature) and independently verifies graph bipartiteness.

For every bank with k>0 it finds a nonzero rational anchor tangent in L∩p_0^⊥, makes an exact rational sphere retraction, transports it to all vertices, verifies actual common norms and positive old-edge directions, and tests preserved maximal label sets for independent integer query directions and explicit potential ties.

Replay MATCH:
- 17 real 3D/4D stocks, 503 edge fundamental matrices, 342 actual two-faces (180 odd, 162 even).
- Six bipartite/maximal-flex stocks. Notably the mixed-face cuboctahedron, truncated cube and truncated tetrahedron each have k=1 in d=3; the all-even truncated octahedron and A3 permutahedron each have k=2. Cross polytopes and 24-cell have k=0.
- 13 actual nonzero moved-fiber stock banks, 365 true positive moved-edge controls, 2,802 exact max-label-set query checks.
- 225,614 exact assertions, including native determinant/rank controls. The topological proof and global path proof, not the finite stocks, establish the universal statements.