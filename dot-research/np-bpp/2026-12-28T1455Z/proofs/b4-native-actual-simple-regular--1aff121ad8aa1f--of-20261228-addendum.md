# Simple actual regular normal charts: low-adhesion basic piece rank bounds and an expander single-core reduction

Status: exact structural and conditional solver theorem combining the preceding graphic-normal link-Moore bound and cographic-normal min-three-cut laminar obstruction with a verified low-adhesion decomposition. Not a universal regular-chart QP theorem. Need only actual homogeneous row relations; raw chart may be supplied after conditioning if still simple. No new raw/data run. This is separate from the earlier regular signed partition/topological port theorem: here the new feature is actual cubic highgirth row charging across low-adhesion interfaces and its quantitative restriction on basic pieces.

## 1. Verified actual decomposition and crossing rows

Take a nonempty proper square cubic physical inventory with N distinct physical material IDs and N actual ternary rows, each material in exactly three rows. Its Berge girth is g>=5. A binary normal dictionary t_i spans V and satisfies sum_i in row t_i=0 for every actual physical row. Assume it is SIMPLE on the actual material IDs: all t_i are nonzero and distinct. In particular every physical ternary row is a circuit of length three of the normal matroid (although the actual selected rows need not be its entire triangle bank). The condition can be checked by comparing normal IDs. Affine offsets do not alter this homogeneous statement.

Suppose a supplied verified tree on m nodes partitions the physical material IDs into sets T_i, one per node. Empty actual parts are allowed. Each tree edge e separates the actual material set into shores A_e,B_e. Put

  U_e = span(A_e) intersect span(B_e).

Assume dim U_e<=2 on every tree edge, verified directly by binary elimination. At each node the normal matroid restricted to its own actual material set is verified graphic, cographic, or triangle-free. No global matroid recognition claim is needed for the structural theorem. Standard proper regular 1/2/3-sum basic trees are a motivating way to acquire this setup, discussed in Section 4.

Call a physical row internal to i if all three of its material IDs are in T_i, and crossing otherwise. Let n_i=|T_i|, R_i = # internal physical rows of i, C=#crossing physical rows, and

  delta_i=n_i-R_i,   I_i=3 delta_i.

Since internal rows contribute three incidences and each material appears three times total, I_i is exactly the number of actual material incidences in T_i belonging to crossing rows. In particular delta_i>=0. Sum_i n_i=N, sum_i R_i=N-C, and sum_i delta_i=C.

A row that crosses a particular tree-edge cut has one material on one shore and two on the other. The singleton material normal t equals the sum of the other two, so t belongs to U_e. Because actual normals are nonzero distinct, this cut has at most 2^dim(U_e)-1<=3 possible such actual singleton IDs. Each actual ID is incident to exactly three rows. Thus

  C_e=#rows crossing cut e <= 3 |T_actual intersect U_e| <=9.   (1)

Every crossing row of the decomposition crosses at least one tree edge. More strongly it contains a material label in the union of these interface subspaces. So

  C <= 3 |T_actual intersect union_e U_e| <=9(m-1).            (2)

Here T_actual denotes the actual physical normal set, not an arbitrary virtual span. It is a set intersection with a UNION of subspaces: we are not replacing it by their span. The first bound often improves the second if interfaces share actual labels. No assumption about uniform distribution of rows is involved.

If a crossing row touches piece i, it crosses some cut corresponding to an incident tree edge of i, by following the tree path to another piece containing one of its materials. It contributes at most two local material incidences. Hence, denoting by deg_i the node's tree degree,

  I_i <= 2 sum_{e incident i} C_e <= 18 deg_i,
  delta_i <=6 deg_i.                                         (3)

All these statements depend only on actual row incidence, simplicity, and low cut-span rank, not on a semantic substitute for the physical rows.

## 2. Local highgirth rank bounds

Use the same cubic Moore constant m_g from the preceding actual cographic homogeneous chart proof:

  m_(2s)=2(2^s-1),   m_(2s+1)=3·2^s-2.

Recall its elementary proof via nonbacktracking tree expansion from an edge or vertex. Let a_g=2m_g/[3(m_g-2)]. For g>=5, m_g>=10 and a_g<=5/6.

**Graphic block.** Because the actual normal restriction is simple graphic, it has a graph representation G_i with its n_i actual material edge IDs as distinct nonloop, nonparallel edges. Delete isolated vertices. Each internal actual row is a three-element circuit of this graphic normal matroid, hence exactly a triangle of that graph. At each graph vertex v form its link H_v: local vertices are the material edges incident to v, and each selected INTERNAL actual row triangle through v joins its two incident material-edge IDs by a link edge. Separate physical row identities are retained. The link vertex corresponding to material edge e has degree exactly the number of internal rows containing e, at most three. Link loops cannot occur. Parallel link edges would use the same incident material pair in two physical rows and create a Berge 2-cycle; any simple link cycle of length j alternates distinct physical row/material IDs and is a Berge j-cycle. Thus H_v is a simple graph of girth at least g. Each link is nonempty because original isolated vertices were discarded.

If H_v has no degree deficit, it is cubic, so has at least m_g vertices. Otherwise the total deficit of that link, sum of (3-degree) over its local vertices, is at least one. Across all graph vertices each material edge occurs in precisely two links (loopless), and each internal row contributes exactly six to the aggregate degree (two incidences per triangle vertex). Thus the total link deficit is 6n_i-6R_i=6delta_i. Since total link vertex count is 2n_i, the number of complete cubic links is <=2n_i/m_g and the number of incomplete links is <=6delta_i. The simple graphic matroid rank is at most the number of original graph vertices. We have

  r_i = rank(T_i) <= 2 n_i/m_g + 6 delta_i
                    = 2 n_i/m_g + 2 I_i.                    (4)

This is the previous full cubic graphic-normal leaf-link proof with exact boundary degree payment. For empty actual pieces use r_i=0, no graphs needed. We do NOT require all graph triangles to be physical rows.

**Cographic block.** Use the preceding cographic-normal min-three-cut laminar proof on this simple local actual dictionary, with n_i material IDs and R_i internal actual rows. That proof did not need every material to occur three times among retained rows: each retained row is still a cut of exactly three edges in a simple cographic representation, so in the laminar cut tree every retained row edge is traversed by exactly its three materials. Empty tree nodes still have cubic transit graphs, built from actual paths traversing the selected cuts. The local physical Berge girth still applies. As the local cographic dictionary is simple, its nonloop edge-bearing graph components have no nontrivial cuts of size one or two, min nonloop degree>=3, and at most 2n_i/3 original vertices. If R_i>0 let c_i count components with at least one selected internal cut, otherwise take c_i=0. The identical laminar forest inequality is

  m_g (R_i+c_i-2n_i/3) <= 2R_i,
  R_i <= a_g n_i - [m_g/(m_g-2)] c_i.

In particular R_i<=a_g n_i, and for g>=5 this says

  n_i <= delta_i/(1-a_g) <=6delta_i,
  r_i <=6delta_i.                                            (5)

If no internal rows the inequality is immediate. There is no assumption about chart equality with the internal row kernel, only cut relation inclusion. Consequently every cographic block actual material count requires enough boundary incidences; by (3), n_i<=36 deg_i.

**Triangle-free block.** This has no circuit of size three on its actual normal labels, so no internal physical row. Then R_i=0 and r_i<=n_i=delta_i. For example a simple restriction of a parallel-extended/deleted R10 basic matroid is triangle-free: the standard 5 by 10 GF2 representation of R10 has columns all five-bit vectors of weight three; the sum of any three such distinct columns has odd coordinate parity, hence is never zero. An invertible basis change preserves this, as does deletion and selection of at most one label per repeated column. This is not a claim about arbitrary contraction minors of R10; if a supplied normalization introduces such a minor, verify the actual piece type separately before using this bound.

**Global conclusion.** The entire chart has rank d<=sum_i r_i. Summing (4),(5) and the triangle-free bound with a common conservative coefficient 6 gives the measured inequality

  d <= 2N/m_g + 6 C
    <= 2N/m_g + 18 |T_actual intersect union_e U_e|
    <= 2N/m_g + 54(m-1).                                    (6)

In particular if d is large compared with N/m_g, any such simple low-adhesion basic decomposition must have many actual physical crossing rows. This is a structural restriction, not an automatic low-d bound for all regular charts; m and C can be large. It is stronger to measure C (or actual interface label union) than merely m. The constants are conservative and all paid rows are exact actual rows. If the physical chart has zero or parallel labels, this simple-version theorem does not apply as written; use the previous cographic quantitative alias theorem or explicitly pay defective rows rather than pretending simplification preserves raw incidence.

## 3. Conditional exact objective DP on a verified basic port tree

The previous verified normal matroid GOOD decomposition and mixed graphic/cographic partition theorem already gives source-safe composition over standard proper binary sum ports. Here we use only the simpler optimization setting and quantify the graphic local work by (4).

The needed supplied tree certificate can be explicitly formulated: every basic piece has its own actual material labels plus common virtual port labels with each neighbor, no other active labels; port span rank is at most two, with complete nonzero types (empty for 1-sum, one nonzero label for 2-sum, the three labels of a genuine triangle for 3-sum). Normal spaces are amalgamated along these matched port spans. Their actual material projection is verified to have exactly the original normal relation space, equivalently exactly the original global phase words. Extra invisible port phase directions are harmless for optimization: a true functional on the outside material span extends to the amalgam; tuples of compatible local phases restrict to true actual phase words. Standard supported-port sum proofs from our previous work verify precisely this property.

Optimize a rational signed linear objective on actual phase bits (in particular physical W on an odd chart, with offsets absorbed into coefficients and constant). Each actual physical label is owned once by its piece. On a rooted tree let a child message be the minimum cost of its entire subtree conditional on the phase of its port span. A port of rank <=2 has at most four phases. Any prescribed port functional extends to the child ambient span, and recursively can be made compatible in its tree, so with no extra hard external phase constraints messages are finite. If particular hard phase conditions are nevertheless required, treat infeasible profiles separately or use a verified dominating penalty; the ordinary unpinned signed objective has finite messages. Every finite rank<=2 child table has an exact Fourier expansion into a constant plus one unary character coefficient per nonzero port normal. These can be absorbed into the local piece's signed linear objective. At each piece, for each parent port phase, optimize the resulting local linear objective under that phase and store the optimizing local phase. Tree induction and later top-down reconstruction prove exact global minimum, not a product-phase relaxation.

For a cographic basic piece, its phase words are graph cycles. Optimize any signed linear edge cost with fixed parent port edge bits in polynomial time by the ordinary nonnegative T-join reduction: first flip the negatively weighted bits (turning objective into constant plus nonnegative weights and shifting odd-degree syndrome), fix prescribed port bits and delete those fixed edges while adjusting syndrome; find minimum nonnegative T-join of remaining graph via shortest path distances and minimum-weight matching of its odd vertices. Feasibility requires even syndrome in each component, with loop bits independently handled. Actual cographic graph representation and matching response checked. For a basic R10 piece with only parallel copies/deletion, rank<=5, just enumerate local phases. The graphic piece uses exact phase enumeration of its full local normal span, still allowing arbitrary signed weights and parent port conditions. Its full rank is at most actual rank r_i plus 2deg_i, as every added port span has rank<=2 and there are no other labels. Thus, using (4),

  full graphic piece rank <= 2n_i/m_g + 6 delta_i + 2deg_i
                            <= 2n_i/m_g + 38 deg_i.           (7)

With polynomial-size supplied checked tree the exact solver costs a polynomial overhead plus at most the sum over graphic pieces of 2 to the power of the measured bound (7), rounded up. The two non-graphic standard basic types are polynomial regardless of their size. This is deterministic QP if the maximum measured exponent is O(log^2 N), or polynomial if O(log N); no such bound is claimed universally. If a graph piece has another verified efficient backend (planar, signed cut exact class, low genus partition where appropriate), that backend can be substituted. The exact global physical W optimizer yields an actual exact-one word iff W=N/3 on the relevant odd chart; for any chosen output near word independently reconstruct and verify all actual rows and legal weight. This proof is an exact odd objective method, not implicitly an all-legal fixedgap lower certificate.

## 4. Why standard verified regular GOOD trees are a natural source of these conditions

Primary prior provenance: our earlier regular binary matroid GOOD decomposition note (Dinitz-Kortsarz arXiv:1207.5146, Lemmas3.1 and3.2, based on standard Seymour decomposition) gave a polynomial basic tree decomposition into graphic, cographic and R10 pieces, normalized using deletions and parallel copies, with supported disjoint full triangles for the 3-sum ports where this theorem applies. It also carefully required direct verification of port and relation realization and did not infer arbitrary relaxed intermediate properties. We reuse these standard proper sum tree facts with that scope, rather than a new regularity recognition theorem.

For clarity about the actual piece restriction condition, the proper binary sum relation-space rule writes a global cycle (=normal relation) as the outside coordinates of local cycles with equal common port coordinates. For a standard 2-sum, the one-element port is not a loop, so its supported-cycle space is zero in both pieces. For a genuine triangle 3-sum, the supported-cycle space is the same one-dimensional full-111 line in both pieces. If a global relation is supported entirely on one shore, the other local cycle is supported on the port, so that port-supported cycle can be cancelled from the first local cycle as well, without changing outside labels. Thus restriction on actual labels within a proper sum shore is the original restriction there. This argument iterates on a verified proper binary sum primitive tree; in the GOOD normalized form independently check the supported port condition or reconstruct the actual restriction if uncertain. Graphic/cographic restrictions preserve their graph type. A simple actual restriction of a modified R10 with only parallel copies/deletions is triangle-free as above.

Similarly a proper sum separates actual normal spans by at most one or two dimensions respectively, corresponding to the common port span. This is immediate in the amalgam realization of the normal spaces along the matched nonzero port span: any shared outside normal can only come from a shared port direction. The tree edge separations satisfy this by the same construction, or simply compute each actual U_e directly. Thus the verified standard regular basic tree is a natural acquisition of Sections1-3, without assuming every low-width chart is such a tree or every actual normal chart is regular. Simple raw normal labels are an additional essential hypothesis in (1)-(7). The earlier fixed derived YES rank296 normal chart being regular and graphic/cographic in pieces is not evidence of a generic simple raw representation; it was a distinct aggregated chart and no new analysis of it is undertaken here.

## 5. Strong further reduction on measured physical incidence expanders

Assume in addition the actual row-material bipartite graph on 2N vertices has edge expansion gamma>0, meaning every vertex subset S with |S|<=N has at least gamma |S| graph edges to its complement. A verified lower bound gamma suffices. On any tree-edge partition of actual materials choose the smaller material shore A, with |A|<=N/2. Form the graph vertex set S consisting of these material vertices and all physical row vertices wholly inside A. Their count is at most |A|+|A|=2|A|<=N by degree3. The only crossing incidence edges of this S are actual incidences from A to physical rows crossing the material cut. By (1) their count is at most 2 C_e<=18, since a crossing row touches at most two materials of A. Hence

  |A| <= |S| <= 18/gamma.                                    (8)

So EVERY verified rank<=2 material separation in such a simple normal chart cuts off a bounded actual material shore, independently of virtual port dictionary size. Choose a weighted centroid of the basic tree, weights n_i (sum N). Such a node can be found by following a side of weight>N/2 until none exists. Every component attached to this central node has <=N/2 total actual material IDs; by (8) in fact <=18/gamma.

For the verified port tree of Section3 each neighbor subtree thus has at most 18/gamma actual material normals and a rank<=2 port, regardless of its number of zero-material basic nodes. Its complete response table can be computed by enumerating only the span of its actual labels TOGETHER with the two (or fewer) parent port directions in its actual verified subtree amalgam: rank <=18/gamma+2. Every functional on this smaller span extends linearly to its subtree phase space, and all costs depend only on these normals. This is why enumeration need not include virtual-only internal modes. Mechanical GF2 amalgam derivation and subset span verification suffice. Check every relevant port phase and retain a corresponding actual witness, or use top-down extension on the full subtree linear space. Thus all attachments can be collapsed to exact rank<=2 Fourier cost tables in polynomial times 2^(18/gamma+2) work per attachment. The entire remaining optimization is a SINGLE central basic piece with arbitrary signed port/actual costs. If that center is cographic or R10 of rank<=5, this is a deterministic polynomial exact solution for constant measured gamma. If central graphic, one still needs a valid graphic cut solver; use (7), planar or other verified favorable structure if available. No claim that a graphic center is easy, or that highgirth alone implies the expansion or a particular center type. All actual reconstruction and original row verification remain mandatory.

This is the strongest structural positive consequence here: in a genuinely expanding SIMPLE regular normal raw chart, any verified proper basic-tree decomposition has only small material-containing peripheral subtrees around one exact central basic optimization. Low adhesion cannot hide two macroscopic physical regions, because actual triangle crossing load gives an explicit 18-edge separator bound. It does not require a small total number of low-rank cuts. Growing highgirth exact-repeat lifts generally have material aliases and therefore are not automatically eligible for this simple version; do not use an aggregated normal graph as though it were the physical incidence expander. No new raw run or universal NP/QP/BPP claim.
