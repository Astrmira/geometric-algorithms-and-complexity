# A near-linear independence obstruction to bottom-up recursive spherical template substitution

This theorem addresses the proposed strategy of recursively replacing every old vertex by a fixed small copy of another true inscribed stock, in order to multiply chromatic or transversal hardness. The conclusion covers **all actual facets** of the resulting stock, not only designated pair contacts. It is a restriction on this precise bottom-up scale architecture, not on unrestricted free inscribed four-polytopes.

## 1. Model and theorem

A finite rooted tree has N distinct final leaves and no unary internal nodes. Every internal node has b≥2 children. A singleton leaf starts with one point of the unit 3-sphere. Construct the internal stocks from the bottom upwards. At each node the true finite child stocks are already fixed, and in affine general position: every set of at most five labels is affinely independent when that many labels exist. At this node choose b distinct unit-sphere macro points p_i, likewise in affine general position. For each child first choose an ordinary stereographic chart whose omitted pole is not a child label and in which its fixed child coordinates X_i⊂R³ are in ordinary affine general position (up to four labels). Fix a linear isometry T_i:R³→p_i^⊥. The child's labels are then inserted at
\[
 F_i(\varepsilon x)
 =\frac{(1-\varepsilon^2\|x\|^2)p_i+2\varepsilon T_i x}
 {1+\varepsilon^2\|x\|^2},\qquad x\in X_i .
\]
Choose the common outer scale ε>0 sufficiently small **after all X_i have been fixed**. Arbitrarily small generic perturbations on the unit sphere are permitted afterward, chosen to preserve the finite child face inventories and all mixed-facet properties proved below. In particular the assembled stock may again be assumed in affine general position. The precise thresholds may depend on all finite data; no uniform scale ratio is asserted.

Let H be the maximum number of internal nodes on a leaf path, B the maximum number of children of a node. There exists a simple graph G on the N final labels whose edges hit every true simplicial tetrahedral facet of this assembled inscribed four-polytope, in the sense that every facet contains both endpoints of some graph edge. Moreover
\[
 |E(G)|\le 3\sum_{\text{internal }u}N_u+
       \frac12\sum_{\text{internal }u} b_u^2
 \le (3H+B)N ,
\]
where \(N_u\) is the number of descendant leaves and \(b_u\) its number of children. Consequently
\[
 \boxed{\quad
 \alpha(Q)\ge\frac{N}{6H+2B+1}.
 \quad}
\]
Here α is the maximum vertex set containing no full facet. One also has a hereditary graph bound
\[
 |E(G[S])|\le (3H+B^2/2)|S|,\qquad
 \chi_{\rm weak}(Q)\le 6H+B^2+1.
\]
In particular for a fixed bounded branching factor and H=O(log N), this full architecture has α=Ω(N/log N). Recursively assembling fixed hard child shapes by this scale order therefore cannot produce an \(O(N^{1-\delta})\) independence bound for any fixed δ>0.

## 2. Why ordinary chart general position may be arranged, and why internal facets transfer exactly

Under ordinary stereo coordinates, the homogeneous row of a spherical point is a positive scalar multiple of
\[
 (1+\|x\|^2,2x,1-\|x\|^2),
\]
an invertible linear image of \((1,x,\|x\|^2)\). Taking a different omitted pole uses a linear orthogonal rotation before projection. Since the spherical child has affine general position, choose a pole outside the finitely many affine spans of at most four child labels. Then no four projected child points are coplanar, and no smaller affine dependence occurs. More generally the projected row (1,x) is a positive scalar multiple of the linear image (1+p_4,p_1,p_2,p_3) of (1,p) in north-centered coordinates. This map's kernel is the one-dimensional span of the homogeneous omitted south pole (1,0,0,0,−1). The image of any linearly independent family of at most four rows remains independent exactly when that pole row does not lie in its span, i.e. the pole does not belong to their affine span. This proves the stated lower-cardinality exclusions too. The excluded sets of poles are proper closed lower-dimensional subsets of the sphere. In small stocks of at most four labels we use a simplex and may choose an ordinary chart making that stock affine independent.

Scaling x by positive ε is an invertible linear transformation of \((1,x,\|x\|^2)\); subsequent inverse stereo and the orthogonal choice of \(p_i,T_i\) amount to invertible linear transformations and positive row normalizations of homogeneous coordinates. Thus every actual support face of the child's spherical stock is carried to a support face of its embedded substock, and conversely. All affine ranks in homogeneous rows are preserved. If an actual tetrahedral facet of the assembled stock uses labels entirely in child i, and that child has at least five labels, then it is a true tetrahedral facet of the embedded substock, since its support is strict at the other child labels and its four rows remain affinely independent. Under the inverse transformations this is an actual facet of the original child stock. If the child has fewer than five labels, a complete graph on it covers any relevant four-tuple.

These exact face inventories are open under sufficiently small perturbations because all five-row affine signs in the child are nonzero. Thus permitted generic final perturbations do not destroy the implication.

## 3. Mixed facets with repeated macro labels are covered by actual planar hull edges

Fix the finite child stocks and distinct macros at a node. Consider any actual tetrahedral facet of the assembled hull using at least two macro children and containing labels a,b from the same child i. Orient its unit supporting normal n so all stock labels satisfy \(n\cdot z\le c\), with equality at the facet.

Suppose a claimed failure of the following planar-edge conclusion persists for arbitrarily small outer ε. By finiteness of all literal four-label choices, pass to a subsequence with those labels fixed, ε→0, and unit normals \(n\to n_0\). The support equalities and inequalities pass to the limit, since every child tends to its own macro p_i. In particular \(n_0\cdot p_i=n_0\cdot p_j\) for some other macro j≠i appearing in the facet. Because both are distinct unit vectors, \(n_0\) cannot equal either \(p_i\) or \(-p_i\): either equality would force \(p_i\cdot p_j=1\).

The component of \(n_0\) in the tangent space \(p_i^\perp\) is therefore nonzero. Now compare the support score of a contacted label a with any child label x. Subtract the two embedded vectors and divide by ε. The exact formula gives
\[
 \frac{F_i(\varepsilon x)-F_i(\varepsilon a)}{\varepsilon}
       \longrightarrow 2T_i(x-a).
\]
Taking limits of support comparisons, \(T_i^Tn_0\cdot(x-a)\le0\) for every x∈X_i, with equality for b and every other contacted label from that child. Thus they all lie in one proper exposed face of the true ordinary convex hull of X_i.

By the ordinary affine general position of X_i, this face consists of at most three affinely independent labels (assuming at least five labels; smaller simplex stocks are directly covered). Every pair of distinct contacted labels from that child is therefore an actual graph edge of its ordinary convex hull. That is a three-dimensional planar polytope graph, with at most 3|X_i| edges even for the small-dimensional cases. The conclusion contradicts the assumed persistent failure. Taking the minimum threshold across the finitely many label patterns proves that this planar edge coverage holds simultaneously for **all** actual mixed facets with repeats at sufficiently small positive ε.

The same argument works for new positions differing from the displayed embedding by o(ε), since the difference quotient limits do not change. This supplies the required open-scale control for generic perturbation. For a fixed sufficiently small ε, every strictly supported mixed facet in general position has a stable face inventory; for a potentially degenerate unperturbed stock one may choose perturbations o(ε) along a sequence, against which the finite-pattern compactness contradiction just given applies. Child face inventories can additionally be preserved by taking each such perturbation smaller than the finite strict-sign margin of each embedded child.

Importantly the nonzero tangent projection relies on a contact at a **different macro at this very node**. We do not claim that every exposed pair wholly inside a shrinking child comes from its 3D hull; those pure-child facets are covered recursively by section 2.

## 4. Four different macro children give at most one lift per old macro tetrahedron (or two oriented sides for b=4)

An actual facet with labels from four distinct children has, in any ε→0 sequence, a limiting supporting hyperplane through the corresponding four affinely independent macro points. If b≥5 the macro hull is full-dimensional and simplicial, so those four macro points must form an actual old tetrahedral facet, and there is a unique outward unit normal \(n_0\). If b=4 they span an affine three-flat and there are two possible oriented unit normals. If b<4 the pattern is absent.

Fix a possible macro tetrahedron and one oriented normal. Orthogonally project nearby actual labels onto its old affine three-flat. For all sufficiently small ε, the projected tetrahedron of **every** four-label choice with these four macro indices contains the fixed barycenter of the four old macro points in its relative interior, since this holds at ε=0 with strictly positive barycentric coordinates and the affine coordinate matrix is nonsingular. By the limit support argument, we may also require the outward normals of any actual facets with that pattern and orientation to have positive dot product with \(n_0\), simultaneously over those finitely many patterns. Perturbations tending to zero do not change the projection property.

For a convex hull, projection along \(n_0\) has a unique upper boundary point over a given projection point whenever the fiber is nonempty and bounded. A point of a supported facet with outward normal having positive dot product with \(n_0\) is that upper boundary point: moving strictly along \(+n_0\) violates the actual support inequality. Hence if two different actual tetrahedral facets had the same fixed macro pattern and orientation, their respective relative interiors over the old barycenter would contain the same upper boundary point. Distinct faces of a polytope have disjoint relative interiors, so this is impossible. In a simplicial assembled hull, each such pattern and orientation admits at most one actual facet.

Thus the number of mixed actual facets with four distinct macros is at most the number of old facets when b≥5, at most two when b=4, and zero otherwise. By Euler and the simplicial three-sphere incidence relation, a simplicial four-polytope with b vertices has \(f_3=f_1-b\le b(b-3)/2\). Hence this number is at most \(b^2/2\) in every case. We use one arbitrary **literal pair of actual labels** from each such facet. No complete cross-product lift of pairs is being charged here.

## 5. Full graph construction, recurrence and quantifiers

At each internal node include all child-cover graph edges already constructed within its fixed children (identifying labels under their embedding), every edge of each child's ordinary three-dimensional convex hull in the chart used at this node, and one pair from each actual distinct-four-macro facet at this node. For a node of at most four descendant labels a complete graph also suffices and costs at most 3N_u. Every actual tetrahedral facet of an internal stock belongs to exactly one of the three classes: pure child, mixed with a repeat, or four different children. Sections 2,3,4 respectively ensure that the graph covers it. This inductive proof applies to the final root stock, including true facets not specified by any construction design.

The additional planar edges at a node total at most 3N_u; the four-distinct contribution is at most b_u²/2. Summing over internal nodes, \(\sum N_u\le HN\), since each leaf is counted once by each internal ancestor. A rooted tree with no unary internal node has at most N−1 internal nodes, and \(\sum b_u\) equals the number of tree edges, at most 2N−2. Thus \(\sum b_u^2/2\le (B/2)\sum b_u\le BN\). Overlaps between graph edges at different levels only reduce the count.

For any ordinary graph, selecting those vertices earlier than all their neighbors in a random vertex order gives an independent set with expected size \(\sum_v1/(\deg(v)+1)\ge N^2/(2|E|+N)\) by Cauchy--Schwarz. Every graph-independent set here is facet-independent, proving the displayed α bound.

For the stated hereditary refinement, fix any label subset S. Each planar graph contributes at most three times its number of selected vertices, so their total induced edge count is at most 3H|S|. A selected edge of the four-macro charge crosses two different children of its node. Only nodes whose child subtrees contain S in at least two different children can contribute such an induced edge. The number of these branching nodes is at most |S|−1 (compress all unary paths in the minimal subtree spanning selected leaves, or sum active child counts minus one). Each contributes at most B²/2. This gives the bound on every induced subgraph \(G[S]\), so iterative deletion of a minimum-degree vertex of degree at most \(6H+B^2\) gives a proper \(6H+B^2+1\)-coloring of G, which is a weak coloring of the actual facet hypergraph.

**Limits:** This theorem does not prohibit a different multi-level construction which chooses its inner separation scales only after coarse positions have already been fixed, or uses simultaneous high-order perturbations in which the small tangent-projection margins of the full descendant stock depend on the same outer parameter. The fixed-X compactness limit is essential. In particular we have not inferred a result for arbitrary top-down repeated binary splitting, arbitrary hierarchical numerical stocks, non-generic macro facets, or free inscribed four-polytopes. The obstruction is to multiplicative hardness by independent, fixed finite child shapes with sufficiently small enclosing scale selected last. It complements the earlier one-level four-distinct-lift uniqueness by providing a full-facet graph-cover estimate through arbitrary depth.

## 6. Independent physical controls

The companion Python checker constructs rational stereographic unit-sphere stocks recursively, from fixed true child points, using deterministic rational Householder frames and pole choices making each ordinary child chart affine independent through four labels. For each node it chooses an actual outer rational power-of-two scale and checks all unit-sphere identities, all five-label affine determinants for full-dimensional nodes, all actual affine support tetrahedra by integer homogeneous cofactors and all outsider signs. Ordinary chart convex hull edges are independently computed by three-point support enumeration. It checks every repeated-child mixed facet has a literal edge in one repeated child's true planar hull graph, every pure-child facet has an inherited graph edge, and every distinct-four pattern is an old macro facet and has at most its allowed number of lifts. The final graph cover is tested again against a fresh full actual facet enumeration of each root stock, without relying on cached root facet partitions. Five root banks have 16,27,16,20,19 vertices, with 60,125,56,88,70 actual tetrahedra respectively. The 12 full-dimensional nodes contribute 117,215 exact five-row determinant checks, 526 actual facet occurrences and 586,075 outsider support signs; 421 repeat, 91 pure-child and 14 four-distinct occurrences, including two true opposite-side lifts in each of two four-macro stocks. All roots independently recheck their actual facet inventory and the final graph cover, totaling another 582,990 score evaluations (the literal per-root values are in results.jsonl). The finite search for outer scales only selects exact validated instances; the analytic proof above, not these finite controls, ensures the arbitrary fixed-child theorem.
