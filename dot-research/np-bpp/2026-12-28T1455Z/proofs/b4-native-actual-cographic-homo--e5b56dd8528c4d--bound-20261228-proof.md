# Actual cographic normal charts: laminar min-three-cut tree and highgirth alias obstruction

Status: structural theorem on the actual physical ternary incidence, including arbitrary homogeneous subcharts/virtual-pin quotients. This is a genuine impossibility of one particular matroid representation when actual normal aliases are absent, and a quantitative alias requirement when the representation is cographic. It is NOT a solver-complexity lower bound or a prohibition of cographic representations after sufficiently many real collisions. No new physical inventory, source solve, or raw run. The earlier raw-rowspace **cycle**-space link theorem handled the opposite graph/matroid convention (graphic normal matroid); here the NORMAL matroid is cographic, so actual row relations are in a graph CUT space.

## 1. Statement and exact convention

Let an actual proper square cubic physical inventory have N>0 material IDs and N distinct ternary row IDs. Each material is in exactly three rows. Write g for its Berge girth (equivalently half the incidence graph girth); assume g>=4. A homogeneous binary normal chart means columns t_i in a binary vector space V, indexed by the physical materials i, that span their normal space and satisfy sum_{i in r} t_i=0 for every actual ternary row r. In the native full odd chart these are the coordinate readout normals of ker_GF2 A. Any homogeneous quotient of that chart (for example after arbitrary virtual linear pins or target-preserving affine restrictions) still has these homogeneous relations, regardless of its affine readout offsets. The proof only needs these inclusions, NOT full equality of row span with all relations of the possibly restricted chart.

Let M be the binary column matroid of the material-normal dictionary, with all physical IDs retained (not collapsed). Suppose M is cographic, i.e. M=M*(G) for some graph G with the materials as correspondingly named edges. Parallel graph edges are allowed. This is the opposite of saying that M itself is the graphic cycle matroid. Its homogeneous phase word space

  K = { (eval(t_i))_i : eval in V* }

equals the binary cycle space of G, hence its relation space K^perp is the cut space of G. This follows immediately from the standard binary representation of a cographic matroid as any matrix with rowspace Cycle(G); binary representation uniqueness identifies rowspaces with the same labeled normal matroid. For completeness, choosing a column basis in each representation fixes the coordinates of every nonbasis column by its unique fundamental circuit, so the labeled rowspace is unchanged by the resulting invertible row transformation. Consequently EACH actual physical row is the support of a graph cut, since its triple is a binary normal dependence. In the full chart the physical rows generate the cut space, but we will not use that extra equality.

Define B as the number of physical materials whose normal is zero OR whose nonzero normal occurs at least twice in the actual material dictionary. Thus count EVERY member of a repeated nonzero-normal class, not only its redundant copies. The remaining N-B materials are uniquely labeled nonzero normals, called clean for this proof. Let Q be the number of physical rows touching at least one of these B materials; cubic incidence gives Q<=3B. Retain the R=N-Q rows using only clean material IDs.

**Theorem.** Define the cubic Moore quantity for integer g>=4 by

  m_g = 2(2^s-1),       if g=2s,
  m_g = 3·2^s-2,       if g=2s+1,

and a_g=2 m_g/[3(m_g-2)]. If the actual homogeneous chart is cographic, then

  R <= a_g (N-B/2) - (m_g/(m_g-2)) c,                         (1)

where c is the number of nonloop edge-bearing graph components containing at least one retained row-cut in the simplified representation constructed below. In particular, every such chart satisfies

  B/N >= (1-a_g)/(3-a_g/2).                                   (2)

For g>=4, a_g<=1, with equality at g=4; as g grows, a_g tends to 2/3. If B=0, then R=N and c>=1, so (1) is a contradiction even at g=4. A simple actual cographic normal chart (with no zero or repeated normals) is therefore impossible on EVERY nonempty proper square cubic inventory of Berge girth at least four. On any growing-girth sequence where a cographic chart exists, necessarily B/N >= 1/8-o(1). The theorem does not require the original physical inventory connected; if connected the graph components are further restricted, but the component-count argument already handles arbitrary disjoint unions. It also applies to a cographic quotient after pins.

## 2. Graph simplification and clean row preservation

Delete from M all zero normals and all but one representative of each nontrivial repeated nonzero-normal class, keeping every clean material. The resulting simple normal matroid M' is cographic: deletion in the cographic matroid is graphic contraction in its dual, so take the graph G' obtained from G by contracting the deleted edge set (a graphic loop contracts as deletion). There is at most one retained edge for every repeated nonzero class of size at least two. Thus

  E' = |E(G')| <= (N-B) + B/2 = N-B/2.                       (3)

Each retained clean row originally was the cut support delta_G(S) of some vertex set S and avoids ALL contracted edges. Both endpoints of each contracted edge are on the same shore of this cut, so the contraction does not identify vertices across its shores. Its cut support in G' is precisely the same three clean material edge IDs. In particular no row here uses a graph edge that becomes a loop by contraction, and distinct retained physical rows are still distinct triples in G'. This preservation is why we have paid every row touching a defective normal; we do not rely on the generally false claim that replacing arbitrary parallel IDs preserves all original row incidence.

Because the cographic normal dictionary after simplification has no zero normals or parallel normals, the graph G' has no bridges and no two-edge bonds. This is the cographic circuit convention: a graphic bridge is a cographic loop; a size-two bond is a pair of parallel cographic elements. A connected nonloop edge-bearing graph component can therefore have no nontrivial cut of size less than three: with no bridges any two-edge cut already contains a size-two minimal bond. Delete any graph loops for purposes of cuts (they never belong to any cut). This does not change the cut system. Delete isolated vertices or loop-only components. In every remaining graph component the nontrivial cuts have size >=3, and each vertex has nonloop degree at least three (the singleton cut). Graph parallel edges may remain; we count multiplicities throughout. In particular, the number of original graph vertices in any collection of such edge-bearing components is at most 2/3 times its total nonloop edge count, hence at most 2E'/3.

A retained row-cut has support size three, so it lives in exactly one such component: a cut split among multiple nontrivial components would have size >=6. Within its component it is a minimum cut of size exactly three. Ignore components with no retained rows, and let c be the number of components left. If R>0 then c>=1. No connectedness assumption on original inventory or resulting graph components is needed now. If the original chart is simple and the physical incidence connected, one may also note directly that every physical row is confined to a single graph component, all materials are in rows, so the graph has just one edge-bearing component, but the proof will not need this.

## 3. Odd minimum three-cuts are laminar; actual selected cuts form a tree

In one such connected graph component, choose a root vertex rho. Orient every retained three-cut as a vertex set S not containing rho. The orientation is unique: in a connected graph cut supports equal exactly when the defining vertex subsets are equal or complementary. The sets are nonempty proper. They are distinct because retained physical row supports are distinct.

Claim: these rooted cut sides are laminar (any two nested or disjoint). Assume crossing sides A,B. Their four regions I=A∩B, J=A\B, K=B\A, L=V(G')\(A∪B) are nonempty (L contains rho). Every nonempty proper region has boundary at least three. Cut cardinalities satisfy the two elementary identities

  |delta(A)|+|delta(B)|
    = |delta(I)|+|delta(A∪B)| + 2 edges(J,K),
  |delta(A)|+|delta(B)|
    = |delta(J)|+|delta(K)| + 2 edges(I,L).

The left side equals six. All four cut terms on the right sides are at least three. Therefore no edge lies between J and K or between I and L, and all four region boundaries have exactly three (the boundary of A∪B equals that of L). Let a,b,c',d be the nonnegative integer edge counts I-J, I-K, J-L, K-L respectively; these are the only possible inter-region edges. From |delta(I)|=|delta(J)|=3 get a+b=a+c'=3, hence b=c'. But |delta(A)|=b+c'=2b must equal 3, contradiction. This is the odd minimum-cut laminarity proof specialized to the exact physical size three; it holds for multigraphs.

Build the finite laminar tree by taking as nodes the retained cut sides and the full vertex set of the component as root. The parent of each cut side is its smallest strict containing node. Each retained cut S corresponds to the tree edge from S to its parent. Associate original graph vertices to atoms of this tree: a node contains the vertices of its own side not belonging to any child side. These atoms are disjoint and cover the component. A node is occupied if its atom contains an actual graph vertex and empty otherwise. An atom may contain multiple vertices; this is allowed. In the full simple raw chart whose selected cuts span the entire graph cut space, no two graph vertices can be in the same atom (the selected cuts would not distinguish them, nor would their span), but we deliberately do not require this stronger fact. The number of occupied nodes is at most the number of original graph vertices.

For an actual graph edge u-v with endpoints associated to two tree nodes, the selected retained cut edges it crosses are exactly the unique tree path between those nodes. This follows since the node subtree below the cut side S consists exactly of vertices in S. In particular each retained row edge in the tree is used by exactly the three actual graph/material paths corresponding to its three clean IDs. Because dirty graph edges cannot belong to a retained cut, they traverse no retained tree edge. Each clean physical edge can traverse no more than its three actual row incidences and a cut-only path is simple. The argument needs no prescribed matching of physical row IDs; it is an exact consequence of cut membership.

Combining the c component trees yields a forest with exactly R edges and R+c nodes, with at most 2E'/3 occupied nodes and hence at least R+c-2E'/3 empty nodes.

## 4. Empty atoms have cubic local transition graphs of Moore size

At an EMPTY tree node v, no original graph/material path can start or end there: its endpoints live at occupied atoms. Each path that traverses any incident tree edge must exit on a distinct incident edge, and it does so only once because a tree path is simple. Form a local transition graph H_v whose vertices are the incident tree-edge IDs (actual retained rows), and whose edges are the passing actual clean material IDs, each joining the two incident rows used by that material path at v.

Every incident row edge has exactly three actual clean material paths using it. Therefore every vertex of H_v has degree exactly three, counted with multiplicity. There are no loops because a tree path has distinct incoming/outgoing edges. If two local edges had the same endpoints, two distinct physical material IDs would both occur in the same two distinct actual rows, giving a Berge 2-cycle (incidence 4-cycle). This contradicts g>=4. Thus H_v is simple. Any simple cycle of length j in H_v alternates distinct row IDs and distinct material IDs in the real physical inventory, and is a Berge j-cycle there; each material path contributes just one local edge at v, so the material IDs in this cycle are genuinely distinct. Hence the girth of H_v is at least g. The node has positive degree because its component tree has at least one retained cut edge. In particular H_v is a nonempty cubic graph, not an empty vacuous case.

The usual elementary cubic Moore bound yields |V(H_v)|>=m_g with the constants in Section 1. For g=2s even, expand nonbacktracking paths of length at most s-1 from each endpoint of any edge without using that edge as the first step. On each side the sets of reached vertices are pairwise distinct and the two sides are disjoint, since any collision would form a cycle of length <=2s-1. Each side has 1+2+...+2^(s-1)=2^s-1 vertices, giving the stated number. For g=2s+1 odd, expand nonbacktracking paths of length <=s from any root; no collision is possible before cycle length 2s+1. This counts 1+3(1+2+...+2^(s-1))=3·2^s-2 vertices. Disconnected local graphs only increase the bound; use any nonempty component. In particular g=4 gives m_g=6 already.

Consequently the degree in the laminar forest of EVERY empty node is >=m_g. Summing these degrees and using the forest total 2R gives

  m_g (R+c-2E'/3) <= 2R.

This inequality is valid even if the elementary empty-node lower bound is negative (then it is vacuous). Rearranging,

  R <= [2 m_g/(3(m_g-2))] E' - [m_g/(m_g-2)] c.

By (3) this is exactly (1). For R=0 one may take c=0, and (1) is trivial. Otherwise c>=1. For B=0, R=N>0 and E'<=N, while a_g<=1; the negative last term implies R<N, contradiction. This proves the simple impossibility with no asymptotic assumption.

In general Q<=3B gives R>=N-3B. Dropping the nonpositive c term in (1) and combining with that lower bound,

  N-3B <= a_g(N-B/2)
  (1-a_g)N <= (3-a_g/2)B.

Since a_g<=1 and denominator is positive, this is (2). At g=5 the lower fraction is 2/31; at g=6 it is 4/47; as g tends to infinity its limit is (1/3)/(8/3)=1/8. This is a raw material-alias density statement: it counts all duplicate-normal members and actual zero readouts at the queried chart, not net signed objective weight after cancellation, and not number of duplicate labels after aggregation. Exact-repeat lift charts with many physical aliases are entirely compatible with the theorem. This is why the condition is genuinely narrower than forbidding all cographic structure, including earlier verified reduced charts.

## 5. Measured virtual pin implication; honest method scope

A useful corollary connects this to target-free structural acquisition. Begin with an actual homogeneous dictionary having distinct nonzero normals, satisfying all actual rows. For a subspace W of rank k, the quotient identifies t_i and t_j exactly when t_i+t_j lies in W, and kills t_i exactly when t_i lies in W. Suppose the maximum multiplicity of any nonzero difference of two distinct original actual normals is mu (number of unordered pairs). This is a mechanically measurable dictionary property, independent of any true phase. The number of actual zero labels after quotient is at most 2^k-1 because original t_i are distinct. The number of actual materials in nontrivial parallel classes is at most twice the number of unordered colliding pairs, at most 2 mu(2^k-1). Overlap with killed labels only makes this bound more conservative. Thus

  B_after <= (1+2mu)(2^k-1).

If the quotient chart is cographic, Theorem (2) gives

  (1+2mu)(2^k-1) >= N (1-a_g)/(3-a_g/2).

In a growing-girth family with measured mu bounded or small, any route consisting solely of a low-rank quotient to a cographic normal matroid must therefore spend at least the corresponding logarithmic-in-N rank (up to the measured collision multiplicity). For B_after=0 and g>=4 it is impossible outright. The theorem remains true under arbitrary affine offsets because it uses only homogeneous row relations, which survive any linear quotient. It is not a claim that favorable quotient directions do not exist, not a prohibition on a chart that instead is graphic or regular mixed, and not a lower bound on finding actual exact solutions. Nor does a low collision multiplicity follow universally from highgirth. The earlier raw graphic-normal triangle-link result uses the opposite representation; this proof fills the other side using odd cut laminarity rather than face links.

The graph realization here must be the cographic representation on the SAME raw physical material IDs before the specified exact simplification, or the corresponding actually verified homogeneous quotient. A reduced aggregated weighted objective with other variables omitted is not automatically such a representation. No raw instance tested, no numerical stock tuned, no new gap-preserving lift. This is a rigorous structural boundary for one representation/acquisition strategy.
