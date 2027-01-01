# Strengthening: full multiplicity and rich-facet tail bound

In precisely the hypotheses of proof.md, the same uniform-radius statement holds with the stronger estimate

Σ_(old F) (|vert G_F|−4) ≤ Σ_i m_i e*(N_i).

Consequently the number of actual full-parent descendant facets with at least h vertices, h>4, is at most Σ_i m_i e*(N_i)/(h−4). For generic cyclic macros m_i=2 this gives O(N/h) such rich facets (for h≥5 one may use h/(h−4)≤5). In this architecture this family alone has a transversal of that size, by selecting one arbitrary vertex of each rich full-parent facet. No claim is made about descendants having fewer than four old parents or arbitrary rich actual facets of a general polytope.

## Proof

Repeat the contradiction and compactness extraction of proof.md, fixing by a subsequence the entire contact-label list of every old F. We replace the ordinary edges of each node's tangent hull by a graph on its distinct limit representatives. The graph has at most e*(r) edges, where r is the node's number of children, and every relevant exposed face induces a connected subgraph containing *all* representatives on that face.

To construct it, if the hull has dimension 3, keep every representative on its boundary. Refine each hull edge into a chain containing every representative on that edge, and triangulate each convex polygonal facet compatibly with those chains, inserting all its interior representatives. For example start with a fan on its extreme corners, subdivide a boundary edge as needed, and insert remaining points one at a time by splitting the containing triangle or the two triangles of a containing internal edge. The graph is a simple planar graph on the sphere (the boundary of the convex 3-hull) and therefore has at most 3r−6 edges. It connects all points on every proper exposed face, including every interior point of a coplanar face. Representatives lying strictly inside the 3-hull do not need vertices of this graph. The only relevant faces are proper: if an old facet F incident to i has normal n_F, its projection onto T_i is nonzero, because a sphere supporting hyperplane normal parallel to u_i cannot contain both u_i and a distinct original vertex. A nonzero functional cannot be constant on a full-dimensional hull in T_i.

If the hull has dimension 2, triangulate the entire polygon with all representatives, refining every collinear boundary point; every exposed face, including the whole hull if the functional vanishes on its plane, is connected. In dimension 1 simply join every representative along its line in order. The edge counts are bounded by e*(r) in each case. Dimension zero cannot occur at a nonsingleton hierarchy node because it has at least two distinct limit representatives.

For any old facet F and incident parent i, let A be the subset of daughter leaves touched by G_F in that parent. Each involved hierarchy node S (one containing a member of A) has a_S≥1 child groups that contain such a member. Every one of their distinct limit representatives maximizes n_F·v on the whole node stock by the normalized supporting inequalities of proof.md. All these representatives lie in a single exposed face, whose graph is connected. Hence that face contains at least a_S−1 graph edges: it is permitted to use other maximizing representatives not belonging to a contact child. All those edges have nonzero direction in T_i perpendicular to n_F.

In the finite tree reduced to the nodes and branches containing members of A, summing a_S−1 over internal nodes gives |A|−1, including unary nodes with zero contribution. Thus the sum over nodes of the face-graph edge counts available for F is at least |A|−1. For a fixed graph edge of a fixed hierarchy node, the number of incident old facets F whose corresponding maximizing face contains that edge is at most m_i, by its perpendicular direction. Summation first over F, then interchanging the sums over F and hierarchy graph edges, gives

Σ_(F incident to i) (|A(F,i)|−1) ≤ m_i · (total hierarchy graph edges) ≤ m_i e*(N_i).

The last tree budget follows exactly as in proof.md, since each refined node graph has the same bound e*(r). Sum over all parents: each descendant G_F has exactly the four original parents of F, so its excess vertex count |vert G_F|−4 is precisely the sum of |A(F,i)|−1 over i∈F. This proves the stronger estimate, and the uniform radius follows by exactly the same fixed-count contradiction argument.

The refinement through collinear and coplanar nonextreme limit points is essential here: the ordinary tangent hull edge bound sufficed to charge a failing facet once, but not its number of additional actual daughter vertices.

## Control

The independent rational equatorial control now also includes a genuine 8-vertex upper facet. The winning first-level branch has five distinct second-level rotations in its horizontal circle, at rational half-angle parameters c/L with c=−2,−1,0,1,2. Their normalized tangent limits are collinear, so the ordinary limiting segment has one edge, but its subdivision into four edges accounts for the four excess daughter vertices. Supporting-plane enumeration verifies the exact upper facet and all rational sphere equations. This illustrates why the refined graph is needed. It is a local geometric example; it does not assert any global equality of the budget.
