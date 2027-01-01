# C6: no universal apex-link facet-edge cover, with counterexamples for every N>=15

## Theorem

For every N>=15 there is an actual rational affine-GP neighborly four-polytope P such that **for every vertex v, there is an actual tetrahedral facet K_v not containing v with no pair {a,b} of K_v forming an actual triangle {v,a,b} of P.**

Equivalently, the planar one-skeleton of the vertex link of any one apex fails to contain an edge of some original facet. This refutes a natural sufficient mechanism for universal linear facet independence: one might hope some apex's planar link graph covers all facets by edges and hence a proper 4-colouring of that graph provides a facet-independent class of size at least (N-1)/4. Already N=15 disproves existence of such an apex, and we amplify to all larger N. It does NOT disprove universal linear independence, universal weak two-colourability, or the substantially different conjecture of a facet-hitting Hamiltonian path in the *complete* neighborly edge graph. There is no inscribed claim for the sewn stocks.

The same construction also refutes any claim that each original facet K has a fixed positive fraction of vertices v outside K with a link edge in K: a fixed facet can have arbitrarily many additional bad apices.

## Self-contained sewing operation used here

This is the usual 4D universal-flag sewing of Shemer (1982), also the lexicographic form in Arnau Padrol, "Many neighborly polytopes and oriented matroids", arXiv:1202.2810, https://arxiv.org/abs/1202.2810 , section 3. We spell out the exact surgery and its preservation of real neighborliness, so no abstract realization step is hidden.

Let P be an actual GP neighborly four-polytope. An edge e={u,v} is universal if every triangle {u,v,a} with a outside e is a face. Its link is the circular cycle C on *all* remaining vertices. Choose any actual facet F0={u,v,w,x} containing e, so {w,x} is an edge of C. For any y outside F0, with positively homogenized rows H_i, add

   H_p = B^4 H_u + B^3 H_v - B^2 H_w - B H_x + H_y

for sufficiently large positive B. Divide by the positive first coordinate to recover an affine point. The new point tends to u. In a determinant with any four old rows, at least one of the five displayed independent basis rows gives nonzero determinant (since F0 plus y is a GP basis); thus the highest nonzero coefficient decides the strict sign for all sufficiently large B, and the extended stock is GP.

For each old facet, orient its normal positive on old outsiders. Its value at p has the sign of the first nonzero term above. Consequently p is beyond exactly the facets containing {u,v} other than the retained F0. Every other old facet is beneath. The visible complex consists of the tetrahedra {u,v,a,b} over edges {a,b} of the cycle C minus its one edge {w,x}. This is a path of tetrahedra. By ordinary visible-horizon convex hull addition, remove these facets and replace them by cones from p over their boundary triangles:

  - for each path edge {a,b}, new facets {p,u,a,b} and {p,v,a,b};
  - two end facets {p,u,v,w}, {p,u,v,x}.

All other old facets, including F0, remain. The horizon description follows since each triangle of the form {u,a,b} or {v,a,b} is in exactly one visible tetrahedron, while {u,v,a} is in two visible tetrahedra except at the two endpoints w,x.

The resulting real polytope is neighborly. Every old edge other than e must lie in a nonvisible facet: if an edge is disjoint from e, at most one tetrahedron contains both (their four-label union); if it shares one endpoint with e, at most two facets contain their three-label union, because a triangle of a simplicial 4-polytope is in exactly two facets. An edge has at least three incident facets (link circle), so in either case not every incident facet was visible. Edge e itself remains in F0. Every old vertex appears in some new facet with p, because the path spans all outside labels and its endpoints give facets with u,v. Finally {p,u} and {p,v} are universal: each outside label appears in a path edge, giving the required triangle, and the remaining triangle {p,u,v} appears in an end facet. This proves the exact general real operation and its repeatability.

## A genuine 15-vertex bank with all apices bad

Start at the real inscribed neighborly N11 type 0 of Moritz Firsching's rational author file, Git blob e908cc96dcf1d3a8fa24459959fbbff3522c3a59 (same data as the finite weak-colouring and Hamiltonian packets), public source https://github.com/mo271/polytope-data/blob/main/inscribe/neighborly/neighborly11_4inscribed.txt . Use four sewings, each with the displayed universal edge and retained actual facet:

  e={0,5}, F0={0,2,4,5};
  e={0,11}, F0={0,7,10,11};
  e={11,12}, F0={7,8,11,12};
  e={11,13}, F0={0,10,11,13}.

They produce labels 11,12,13,14. The counts of vertices whose link graph covers all tetrahedral facets decrease 7,4,2,1,0. At N=15 there are exactly 90 real tetrahedral facets and every pair is an edge, by complete determinant checks.

The file bank.json gives original homogeneous rational integer rows, exact lex parameters B and new rows at each step, the final 15 rows, full actual facets, and one explicit bad facet for every apex (label v indexes the witness). The checker computes every five-point determinant, checks all strict facet inequalities, checks complete edges and the surgery at every step, and verifies all 15 bad facet/nontriangle witnesses. A concrete safe repeat choice follows.

## All larger N, without a geometry assumption

In the actual N15 bank there is a universal edge e={1,10}; take the retained facet {1,7,9,10}. The 15 certified witness facets are

  apex 0: {1,4,7,9}
  apex 1: {7,8,11,12}
  apex 2: {0,7,10,11}
  apex 3: {0,7,10,11}
  apex 4: {0,10,11,13}
  apex 5: {2,6,8,10}
  apex 6: {0,3,8,9}
  apex 7: {0,2,4,5}
  apex 8: {0,2,4,5}
  apex 9: {2,6,8,10}
  apex 10: {0,2,4,5}
  apex 11: {2,6,8,10}
  apex 12: {5,7,9,10}
  apex 13: {5,7,9,10}
  apex 14: {5,7,9,10}

None contains the whole edge {1,10}, so all remain facets after sewing e. Every old bad witness remains bad: adding a vertex cannot create a face consisting entirely of old vertices that was not an old face (restrict its support hyperplane to old vertices). Let the next new vertex p be sewn near u=1. The facet K_1={7,8,11,12} contains neither endpoint of e. More generally any K_u bad for u with universal edge uv cannot contain v either, since any pair in K_u involving v would give a triangle with u by universality.

The new p is also bad for the same fixed K_1. Indeed a triangle {p,a,b} with {a,b} subset K_1 would need to lie in a new facet. Since a,b avoid u,v, the surgery shows this would require {a,b} to be an edge of the link cycle of uv, hence {u,a,b} was already an old triangle, contrary to the badness of K_1. Thus no limiting or non-strict assumption is needed.

Now {u,p} is universal. Sew again near u along this new edge, retaining any actual facet containing it. All historical witness facets use only labels from the original N15 stock, hence none contains p, so none is removed by this next surgery. The fixed K_1 remains bad for u and for the next new vertex by the same argument. Inductively all old and new apices retain a bad witness, and all extended polytopes are actual rational GP neighborly. Thus the counterexample exists for every N>=15. The single fixed K_1 gets one further bad apex per extension, so the fraction of good apices outside it can tend to zero.

We also independently executed the first repeat at N=16 by exact integer lex coordinates and verified 104 true facets, all edges, no good apex, and universal edge {1,15}. The replay checker explicitly verifies this first induction step as an additional finite sanity control.

Replay:

  node check.js bank.json > actual.json
  cmp actual.json control.json

This rules out only the one-apex planar link edge-cover mechanism and the uniform random-apex frequency explanation. The general C6 independence problem, and the Hamiltonian facet-edge cover conjecture, remain unaffected. 
