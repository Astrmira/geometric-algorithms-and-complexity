# Exact dual matching syndrome rank is complementary to actual binary nullity; expansion forces a rank barrier

## Scope

In the supplied and verified dual exact row cover model, the remaining cubic graph may be bipartite. For that case the unweighted perfect-matching color-syndrome variation span of the earlier SCC theorem has an exact relation to the actual incidence matrix's GF(2) nullity. We also show a high-girth rank lower bound under a verified edge-expansion condition on the remaining graph's components, by identifying the variation annihilator as a binary code and transferring the actual incidence Moore support lower bound. This is a structural limitation of the measured small syndrome rank route, not a lower bound for all algorithms and not a universal expansion statement. No new high-girth lift or raw stock. C7 independently conceptually peer checked the contraction, cut-space, dimension and distance arguments.

## 1. Actual colored graph and the syndrome cycle-space image

Use the physical construction of the supplied-dual theorem: N actual materials and N proper cubic rows, W=N/3, verified row set U of size W with A^T 1_U=1 over the integers. Every material gives one edge of a loopless cubic multigraph G on the 2W non-U rows, colored by its unique owner in U. There are W colors of exactly three actual edge IDs each. We assume G is explicitly verified bipartite; it can have c=c(G) connected components. Distinct parallel edge IDs remain distinct. A true primal target is a perfect matching of G with color counts all one, or equivalently with shifted GF(2) syndrome
  s(M)=1+sum_(e in M) e_(color(e)) = 0.
Every perfect matching has W edges so the color-parity condition indeed forces exactly one per color. Let M0 be any reference perfect matching, and L be the GF(2) linear span of all deviations s(M)+s(M0), with r=dim L. By the earlier reference SCC theorem, L is the span of label vectors of M0-alternating directed simple cycles.

For clarity, let C(G)=ker B_G, the ordinary binary cycle space, where B_G is the vertex-edge incidence matrix over GF(2) with two ones for each edge. Define the linear color projection T:GF(2)^E->GF(2)^W by
  (T z)_j = sum_(edges of color j) z_e.
We claim
  L = T(C(G)).                                                        (1)

A perfect matching variation is an even alternating subgraph, so L is contained in the right hand side. For the converse, contract all edges of M0 to matched-pair vertices. Over GF(2) restriction of a cycle vector to the nonmatched edges is a vector of even incidence at each contracted vertex: the parities of the nonmatched edge incidences at the two original endpoints agree, since the same matched edge incidence corrects them. Conversely, any even-incidence vector on the contracted nonmatched edges extends uniquely to a binary cycle vector of G by giving each matched edge the parity of the nonmatched incidences at its left endpoint; the parity at its right endpoint agrees by the contracted even condition. This gives a linear isomorphism of the two binary cycle spaces, including loops produced by nonmatched edges parallel to a matched edge.

Orient every nonmatched edge from the matched pair of its left endpoint to that of its right endpoint. Each contracted vertex has exactly two outgoing and two incoming arcs, by the cubic bipartite degrees and the one removed matching edge per endpoint. Thus each weak component of the contracted digraph is strongly connected: in its condensation DAG, a source SCC has no incoming arcs, and its total indegree-outdegree balance forces it to have no outgoing arcs either. Recursing (or using weak connectivity) leaves no cross-SCC arcs.

In every such strongly connected digraph, directed simple cycle edge vectors span the full underlying binary even-incidence space. One direct proof uses the same path-potential construction as the earlier SCC theorem, now with an actual arc-unit-vector label for every arc. From a root choose directed paths P_v to v and Q_v back. Let p_v,q_v be their arc incidence vectors over GF(2). For any arc a:u->v the vector e_a+p_u+p_v is the sum of the closed-walk vectors P_u+a+Q_v and P_v+Q_v. Each decomposes into directed simple cycles, so this vector is in their span. For any underlying even-incidence vector y, summing e_a+p_u+p_v over the selected arcs cancels the p-terms at every vertex, giving y in the directed cycle span. Loops contribute p_v twice and obey the same formula. No edge-disjoint decomposition of an arbitrary undirected even subgraph into directed cycles is asserted; this is a linear span identity.

Under the above cycle-space isomorphism, the color projection of an original cycle vector z is the sum over its chosen nonmatched arcs of
  e_(color(nonmatched edge a)) + e_(color(matched edge at a's source)).
Indeed that source is the left matched-pair endpoint, and the parity of those outgoing incidences is exactly the bit assigned to the matched edge in the unique extension. This is precisely the earlier directed alternating-cycle label definition. Therefore (1) follows from the full binary cycle span of the directed simple cycles and the SCC theorem. It uses cubic bipartiteness (balance) of this verified G, not a statement about arbitrary nonbipartite matching variation.

## 2. Cut-space annihilator and exact actual nullity identity

Define P:GF(2)^W->GF(2)^E by (P b)_e=b_(color(e)); this copies a color bit to all its three actual material edges. It is the transpose of T. By (1),
  b in L^perp
  iff P b is orthogonal to C(G)
  iff P b belongs to the cut/vertex-potential rowspace of B_G.
The second equivalence is the ordinary binary identity (ker B_G)^perp=rowspace B_G. In concrete terms this means
  there exists a in GF(2)^(vertices of G) with
  a_v+a_w=b_(color(e)) for every edge e=vw.                          (2)
That is, the union of all material edges of the selected colors b is an actual GF(2) cut (a coboundary), not just a small vector in an abstract syndrome representation. The edge identities are preserved for every parallel edge.

Index a vector on the N physical rows as (a,b), where a indexes the 2W non-U rows and b the W U rows. Each actual material has its two graph endpoints and its unique U color owner. Thus
  A^T(a,b)=0 over GF(2)  iff  a_v+a_w+b_color(e)=0 for every actual material e,
which is exactly (2). Hence projection of the actual binary left kernel onto the U coordinates has image L^perp. Its kernel consists of pairs (a,0) with a constant on each connected component of G, a c-dimensional vector space. Every b in L^perp has at least one compatible a; the compatible choices differ by just those component constants.

Let d_2=N-rank_GF(2) A be the actual binary nullity (equal to the left nullity because A is square). Rank-nullity for that projection gives the exact identity
  d_2=dim L^perp+c = W-r+c,
  equivalently r=W-d_2+c.                                             (3)
This connects the two parameters in opposite directions: small color-syndrome variation rank means high raw binary nullity in this particular supplied-dual bipartite graph; small raw binary nullity forces r near W (up to the component term). As in the earlier dual theorem, the shifted syndrome affine hull contains zero automatically by the decomposition of the cubic bipartite graph into three perfect matchings. Thus L is also that affine hull, not merely a direction with an unknown offset. Identity (3) is exact on the FULL unweighted matching ensemble of G. A restricted cost cap or paid-row near-dual graph changes that ensemble/matrix structure, so this identity is not asserted for those different models.

## 3. Actual high-girth left-kernel support lower bound

Let g be the actual physical incidence-graph girth, with material and row shores alternating. Any nonzero row vector h in ker_GF(2) A^T has support of size at least a conservative Moore bound
  m_g = 3*2^R-2,       R=max(0,floor((g-4)/4)).                        (4)
Indeed every actual material equation sees exactly zero or two support rows, since it has three distinct owner rows and their selected-bit parity is even. Build a multigraph on the support rows, with an edge between the two support owners of every material that touches them. This is cubic: each selected row has all its three material incidences in that graph. It is loopless, with edges distinguished by actual materials. A length-l cycle lifts to a physical incidence cycle of length 2l. Thus its girth is at least g/2. Its radius-R rooted ball is a tree when 2R+1<g/2 (and radius-zero is always trivial). The cubic tree layered count gives (4). This is the left-kernel version of the earlier support Moore arguments; it does not require a real kernel or an analytic eigenvector. Under logarithmic physical girth g>=c0 log N, m_g grows as a positive power of N.

## 4. Verified component edge expansion forces large syndrome rank

Suppose each connected component of the verified bipartite graph G has edge expansion at least gamma>0 in the usual unnormalized edge boundary sense:
  |boundary_G S| >= gamma |S|
for every vertex subset S of a component with at most half that component's vertices. This is a separate measured hypothesis on G, not on an unrelated incidence graph, and we do not infer it automatically from high girth. A verified component Laplacian gap could be used to certify a suitable bound by standard expansion inequalities, but no such certification is needed for the stated implication.

Let b nonzero lie in the binary code L^perp. By (2) choose a compatible potential a. Adding a constant independently on each component leaves its cut unchanged; choose the smaller side in each component, so the support S_j of a in that component has cardinality at most half. Its cut consists precisely of the edges whose color bit b is one restricted to that component. Across components the total cut size is exactly 3|b|, since every color has three edges and the color groups partition material IDs. Expansion gives
  |a| = sum |S_j| <= sum |boundary S_j|/gamma = 3|b|/gamma.
The actual row vector (a,b) is in ker_GF(2) A^T and is nonzero because b is nonzero. Combining with (4),
  m_g <= |a|+|b| <= (1+3/gamma)|b|.
Hence the minimum distance d_min of the binary code L^perp, when it is nonzero, obeys
  d_min >= m_g/(1+3/gamma).                                           (5)
Its length is W and its dimension is W-r. The elementary Singleton bound gives
  r >= d_min-1 >= m_g/(1+3/gamma)-1.                                  (6)
For completeness, puncturing any d_min-1 coordinates is injective on the code, because two distinct codewords differ in at least d_min positions. Thus its 2^(W-r) vectors fit into length W-d_min+1 binary vectors, which proves (6). The sphere-packing bound also gives
  r >= log_2 sum_(j=0..floor((d_min-1)/2)) binomial(W,j),
since those radius balls around distinct codewords are disjoint. These are ordinary code bounds, not a claim of achieving either. If L^perp is the zero code, then r=W directly and the small-r issue is settled separately. In particular for component expansion bounded away from zero and logarithmic actual girth, r is bounded below by a positive power of N (or is W), so a logarithmic/polylogarithmic projected syndrome rank cannot be universal through this method on such a supplied dual family. It is a conditional method obstruction; not a lower bound on other primal-solving methods. The expansion hypothesis may fail, and the dual set itself may not be available.

A useful converse diagnostic without an expansion premise follows from the same actual cut proof. If r<W, a nonzero b in L^perp of weight at most r+1 can be found by Gaussian elimination: take a parity-check matrix consisting of a basis of L as rows, and any r+1 columns have a nonzero linear dependence. Solve (2) for a, orient the potentials componentwise to the smaller sides, and compute their actual boundaries. They have total size at least m_g-|b|>=m_g-r-1 by the Moore bound on the nonzero (a,b), and total boundary exactly 3|b|<=3(r+1). Whenever m_g>r+1 this produces a measured cut in the graph (or collection of cuts on its components) with total boundary-to-size ratio at most
  3(r+1)/(m_g-r-1).
For connected G it is a single nonempty smaller-side cut, while for multiple components at least one nonempty side has ratio no greater than the displayed weighted average. A large size in an individual component is not inferred merely from a union-size lower bound. This provides an explicit structural explanation of why low rank and expansion cannot both hold at high girth. It does not establish a generic decomposition into solvable pieces.

## 5. Fixed exact checks and limitation

The independent replay on the previous 224 proper K_(3,3) color partitions and four growing doubled-ring controls computes the binary actual row-incidence rank, the perfect-matching syndrome variation rank, and for every possible color bit mask the exact equivalence of annihilator membership and solvability of vertex potential equations (2). It then verifies the full actual left-kernel equations for those potentials and the elementary Singleton check on the resulting finite code.

All 228 explicit controls agree with (3), including 2136 cut-membership tests and 564 nonzero actual potential/kernel witnesses. The 224 K_(3,3) proper partitions have W=3,c=1,r=2,d_2=2. The doubled rings W=3,4,6,8 have r=0,c=1,d_2=4,5,7,9, respectively; their annihilator codes consist of all color words, minimum distance one. They are short-girth analytic controls, not examples asserted to satisfy a growing expander/girth distance bound. The structural implication (5)-(6) is an exact proof under its separate verified expansion and girth conditions.

The high-girth support-distance argument reveals why the supplied-dual matching rank subroutine is no universal small-r theorem. It can be useful on favorable low-rank or nonexpanding/decomposable components, while expanding dual graph components force a large rank at high girth. The universal fixed-gap solver and generic dual acquisition remain open.
