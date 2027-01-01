# C6: Global staircase palette charge for convex planar shadows

Status: new exact structural theorem in the convex-planar-shadow subclass, with a separate full-rank tangent-cluster corollary. This is not a solution of the unrestricted 4-polytope independence problem. "Facet" below is an actual original simplex facet unless explicitly stated otherwise.

## 1. Statements

Let P be a full-dimensional simplicial affine-general-position convex 4-polytope with N distinct vertices and a linear two-dimensional projection whose N images are the vertices of a strictly convex polygon, in cyclic label order. Partition the labels into L nonempty contiguous blocks A_i, where L≥2, k_i=|A_i|. Let M_i count actual facets containing precisely three labels of A_i and one outside; M=Σ_i M_i counts each such facet once. A repeated mixed facet has block multiplicity 2+2, 2+1+1, or 3+1. It is neither a four-distinct-block transversal nor a facet wholly in one block.

For each block there is a simple graph G_i on its labels such that:

1. Every facet with exactly two labels of A_i contains an edge of G_i. Every facet with exactly three labels of A_i contains all three pair edges in G_i.
2. M_i is even and |E(G_i)| ≤ k_i−1+3M_i/2.
3. The disjoint union G of these graphs hits every repeated mixed facet. In particular the repeated-mixed hypergraph has independence at least
   α_rep ≥ N²/(N+2|E(G)|) ≥ N²/(3N+3M−2L).
   Here and below a real lower bound can be rounded up.
4. If the exact-two-contact palette of A_i is K_{k_i}, then M_i ≥ 2 ceil((k_i−1)(k_i−2)/6). This is an unavoidable actual 3+1 facet cost even if the construction only specifies some desired 2+2 or 2+1+1 facets and never mentions additional ones.

Thus any repeated-mixed-only construction with α_rep≤C N^{1−δ}, δ>0, must have M=Ω(N^{1+δ}); ordinary pair-palette complexity cannot grow for free.

## 2. Coherent circular triangulation sweep

Use coordinates (x,y,z,w) so the projection is (x,y). For every nonzero h=(h_z,h_w), take the projected lower subdivision of the lifted planar vertices with scalar heights h_z z+h_w w. A lower cell corresponds precisely to a supporting affine plane of this scalar height lift. It is therefore the projection of an exposed face of P with a supporting normal whose transverse component is a positive multiple of h (for our lower-side convention). Outside finitely many directions, the lower subdivision is a triangulation of the convex polygon. At a direction exposing an original tetrahedral facet, its four projected vertices are in strictly convex position and give one quadrilateral flip. Conversely such a flip comes from an original tetrahedral facet. This is the coherent flip circle established previously in the polygon-shadow/secondary-polytope packet.

We may impose the genericity that the at-most-one lower quadrilateral at an event is the only nonsimplicial cell. Indeed, fix the planar projection and perturb the two transverse coordinates sufficiently little. All original affine five-point determinants are strict, so every facet and nonfacet status is retained. For each distinct quadruple, the unique affine dependence vector of its planar images has nonzero entries on exactly the four labels. Any two distinct such vectors are not proportional; the determinant of their two transverse linear evaluations is not the zero polynomial. Avoid all those finitely many zero sets. (This perturbation need not preserve the sphere in the later corollary; the strict facet list is unchanged, which is all the staircase proof uses.) The direction parameter then yields a full circular finite succession of triangulations, changing by one flip at each actual facet. Every actual facet is visited exactly once: its transverse supporting normal is nonzero because every line in the plane contains at most two labels, and hence determines a unique positive direction.

## 3. Staircase lemma for a fixed triangulation

Cut the polygon into A=(a_1,...,a_k) and its complementary contiguous B=(b_1,...,b_l), each in the global cyclic order starting at the cut. List cross edges a_i b_j of any polygon triangulation including polygon boundary edges, in increasing i and, for equal i, decreasing j. Identify such an edge with (i,j).

The two boundary cross edges (1,l) and (k,1) occur. For any two cross edges with distinct endpoints, (i,j),(i',j'), if i<i' and j<j', their four endpoints alternate in circular order, so the chords cross, impossible. Hence the list is monotone in coordinates i↑, j↓.

Consecutive entries share one endpoint. Otherwise let (i,j) then (i',j') with i<i', j>j'. The first edge is not the final boundary edge; use the incident triangle on the polygon side containing the later edge (arc a_i,...,a_k,b_1,...,b_j). Its third vertex is either an A label at index greater than i, or a B label at index less than j. The other cross edge in that triangle is respectively (s,j), s>i, or (i,t), t<j. Noncrossing with the later edge forces s≤i' or t≥j', respectively. The found edge is distinct from both given edges and lies between them, a contradiction. Thus the cross edges form a staircase, although coordinate jumps may skip inactive polygon labels. The active A and B lists are exactly the distinct first and second coordinates in this path, in their monotone orders. The end labels of each block are always active.

## 4. Effect of the four flip types

In a flip with 2+2 labels, write the quadrilateral's labels a_i,a_{i'},b_j,b_{j'}, i<i', j<j'. Its two cross sides a_i b_{j'} and a_{i'} b_j remain. Its changing diagonals are a_i b_j and a_{i'} b_{j'}. The three cross edges before or after form consecutive path entries. For instance any extra entry between the first persistent side and a changing diagonal, or between that diagonal and the second persistent side, would involve an intermediate A or B index and cross one of the quadrilateral's intra-block sides. No such entry is in the triangulation. Thus the flip swaps adjacent horizontal and vertical steps of the staircase (with their lengths unchanged). In particular a_i,a_{i'} are adjacent in the active A list before and after; the B pair likewise. Neither activity list changes.

For a 3+1 flip with a_i,a_j,a_k,b_t in circular order, i<j<k, the cross sides a_i b_t,a_k b_t remain; the diagonal exchanges a_j b_t with a_i a_k. No other cross edge can be incident to a_j: if b_s lies before b_t, then a_j b_s crosses a_k b_t, and if it lies after b_t it crosses a_i b_t. Also every cross edge with an intermediate A index strictly between i and j or between j and k must cross one of the persistent intra-A sides a_i a_j or a_j a_k, except for the common endpoint case, which is not intermediate. Equivalently the staircase segment has exactly (i,t),(j,t),(k,t) or (i,t),(k,t). This flip toggles precisely the middle active A label a_j, with no change to B activity. The three pair adjacencies occur in the lists immediately before or after this toggle. A 1+3 flip is symmetric and affects only B activity. Four labels on one side imply unchanged cross-edge sets.

## 5. Circular accounting and graph independence

Define G_A as the union, over all ordinary triangulations in the circular sweep, of undirected pairs adjacent in the active A list. Initially there are at most k−1 adjacencies. An insertion of a label into the ordered active list creates at most two new adjacencies, a deletion at most one. Only 3+1 flips with A heavy insert or delete an A label, exactly once per such facet. Since the sweep is circular, there are exactly M_A/2 additions and M_A/2 deletions; in particular M_A is even. Thus |E(G_A)|≤k−1+3M_A/2. The 2+2 and 3+1 observations give the asserted coverage. To handle a repeated mixed facet of type 2+1+1, use the cut A_i versus its ENTIRE complement, not the induced two-block substock; the other two labels are simply both B for that cut. This point is necessary for the global accounting.

Summing over the partition gives |E(G)|≤N−L+3M/2. A uniformly random permutation of the labels admits every vertex earlier than all its graph neighbors; the admitted set is independent and its expected size is Σ_v 1/(1+deg(v)) ≥ N²/(N+2|E(G)|) by Cauchy–Schwarz. It is independent for the repeated mixed hypergraph. For a complete local exact-two palette, binom(k,2)≤|E(G_A)|, so the even integer M_A is at least 2 ceil((k−1)(k−2)/6).

## 6. Full affine-rank tangent-cluster corollary on S^3

Fix finitely many distinct macro-centers p_i on the unit sphere S^3. For each block, fix tangent vectors v_{ij} in p_i-perp, such that every subset of at most four vectors is affinely independent (a full-dimensional three-dimensional bank if k_i≥4). Suppose a sufficiently small real family of actual sphere vertices has
    x_{ij}(ε)=p_i+ε v_{ij}+o(ε), as ε→0+
for every label, is affine GP, and has a convex planar shadow with the prescribed contiguous block order. The projection may depend on ε; only that order is used. Then for sufficiently small ε, every actual 3+1 facet with three contacts in block i uses a triple which is a triangular face of the local tangent convex hull of v_{ij}.

Proof by compactness: If not, take a sequence ε→0 with a bad actual facet. Finiteness lets us fix its labels, and a subsequence of its unit outward normals converges to a unit n_0. The support values at the two involved macro-centers agree, n_0·p_i=n_0·p_j. Its restriction to p_i-perp is nonzero: if n_0=±p_i, equality would force distinct unit p_j=p_i. Divide the normal support equalities between the three local labels, and weak inequalities against every local outsider, by ε. The leading result is a nonzero linear functional on the tangent three-space with all three labels maximizing and no outsider strictly better. Affine GP forces no other local label to maximize because any four tangent vectors are affinely independent. The triple is thus precisely an exposed triangular face. This argument is uniform over the finitely many label choices (but not over arbitrary growing banks). For k_i=3 the sole triple is handled directly, and k_i≤2 has no such contact.

Every fixed triangular ridge of the actual simplicial 4-polytope is in exactly two tetrahedral facets, so each possible tangent triangle accounts for at most two of the 3+1 facets. For a full-dimensional simplicial 3-polytope on at most k_i vertices, the number of triangular faces is at most 2k_i−4, by Euler and twice-edge incidence. Consequently:
    M_i≤4k_i−8 for k_i≥4,
    M_i≤2 for k_i=3, and M_i=0 for k_i≤2.
Together with the previous theorem this implies |E(G_i)|≤7k_i (indeed ≤7k_i−13 if k_i≥4) and
    α_rep ≥ N/15.
This is an actual linear independent-set barrier for mixed repetition in full-rank tangent-cluster refinements with contiguous convex planar projections. It does NOT control pure within-cluster facets or four-distinct-block facets; it does not rule out the known main thin hierarchical construction, which deliberately loses full first-order local rank. It makes that thinness structurally relevant rather than a harmless visual choice.

## 7. Exact controls and scope

The supplied Node.js checker independently uses integer homogeneous determinants to enumerate ALL actual 4D facets and their circular supporting directions, constructs every between-event lower triangulation, and checks the staircase and activity transitions for every cyclic proper contiguous cut. It checks the graph bound and all mixed actual facets for every nontrivial linear-cut partition. It also constructs three exact rational S^3 near-cluster banks; the sphere identity for every point, all planar orientation signs, all five-point determinants, every relevant local tangent support sign, all staircase changes, and the counts above are checked. The controls are regression evidence; the proofs do not rely on these finite sizes.

Replay: node check.js > actual.json ; cmp actual.json control.json
