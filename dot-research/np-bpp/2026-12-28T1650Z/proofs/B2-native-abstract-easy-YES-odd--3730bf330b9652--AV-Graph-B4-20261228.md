# Abstract rank-two odd phase-factor bank: NP-complete basis-line hitting and joint P4-compatible coordinate-basis acquisition, despite a known zero target

**Scope.** Pure finite GF(2) linear-algebra representation-search boundary, not an algorithmic lower bound for exact native B2 decision. These are abstract **specified odd affine row testers** on a given full phase space. Every constructed semantic Boolean factor bank has the explicit zero phase word as a common exact target, independently of the graph's colorability. The hard task is instead finding an invertible phase basis that hits every rank-two row plane, or more strongly finding such a basis with common mixed P4 preserving tags. No claim of a proper physical cubic incidence compiler, raw matrix chart, fixedgap hardness, or highgirth transfer is made. No raw data used.

The two reductions below use the standard NP-completeness of graph 3-colorability, e.g. Garey, Johnson and Stockmeyer, [Some simplified NP-complete graph problems](https://www.sciencedirect.com/science/article/pii/0304397576900591), Theoretical Computer Science 1 (1976), 237–267, DOI 10.1016/0304-3975(76)90059-1. The second, stronger reduction proves NP-completeness for joint P4-compatible basis acquisition and even for existence of a uniformly AND-preserving chart basis, not merely plane hitting.

## 1. Exact abstract row tester and decision problems

Let V be a finite binary vector space of phase normal forms, and phase assignments be linear evaluations z:V→GF(2). A rank-two plane W≤V has exactly three nonzero vectors u,v,u+v. Choose a nonzero linear evaluation chi_W:W→GF(2), and define the three actual affine readout functions

    X_l(z) = z(l)+1+chi_W(l),  l in W minus {0}.

Their sum mod2 is always one, since their homogeneous normals sum zero and the three chi evaluations sum zero. Thus this specified local positive row tester has count one or count three. It forbids precisely z restricted to W equals chi_W (all three readouts=1). Since chi_W is nonzero, at the zero phase exactly two chi values are one and one is zero; hence the row has count exactly one at z=0. Different tester occurrences may be distinct actual affine readouts even when a normal line repeats with different offsets; the input is this explicit abstract phase-factor dictionary, not an ordinary cubic physical material incidence matrix reconstructed from it.

A basis B of V *hits* a row plane W if it contains at least one nonzero vector from W. The **basis-hitting decision problem** asks whether a single basis hits every plane of the dictionary. The **joint P4 coordinate-basis problem** asks whether there is a basis B and a common coordinatewise P4 tag tuple (AND A, OR O, majority M, binary parity X) on the phase values of its basis axes preserving every rank-two local forbidden event. A third, more restrictive task asks for a basis with common uniform all-A tags. C4's exact rank-two single-forbidden-affine-event classification (previously frozen) implies that every P4-admissible rank-two row in a basis contains at least one of that basis's axes as a plane line: support-two rows span two axes; larger admissible supports must have a coloop basis axis in the plane. Thus any globally P4-compatible basis must hit all the planes. This necessity is geometric, not a semantic target existence claim.

All these representation-search decision problems are in NP for explicit plane dictionaries: certify by the d binary basis vectors, verify independence and hit conditions by Gaussian linear algebra, and when relevant include one tag per axis. Exact tag preservation of an individual rank-two forbidden event can be checked either by C4's local classification or by the literal reachable four-syndrome DP from the prior NAV–C4–Graph proof. For rank 2 it has at most 2^8 states: each coordinate contributes its four 2-bit syndrome blocks for the three inputs and output under the candidate tag; sum reachable contributions and test whether three allowed syndromes can give the one forbidden syndrome. This is polynomial in phase basis length and original number of plane rows. The uniform A task just fixes all tags in advance. The proof needs no general implicit relation verification oracle.

## 2. Simpler Fano gadget for basis-hitting alone

This first reduction illustrates the geometry and is independently useful, though the stronger rank-two construction in §3 handles the full tag compatibility task.

Reduce proper graph 4-colorability; it is NP-complete by adjoining one universal vertex to a graph 3-color instance (that vertex uses the fourth color, and the original vertices then only three). For each graph vertex i make an independent rank-three direct summand V_i of V. In its Fano point/line geometry (actual nonzero vectors and two-dimensional subspaces over GF(2)), there are seven nonzero lines and seven planes. Choose a distinguished plane L_i^0, and name the four nonzero vectors outside it c_i^0,...,c_i^3. Add to the input dictionary all six rank-two local planes except L_i^0.

A nonzero vector of V_i belongs to exactly three of the seven planes: these correspond to the nonzero linear evaluations annihilating that vector. Two distinct nonzero vectors lie together in exactly one plane, their span. Consequently at most two selected local vectors hit at most 3+3−1=5 local planes. Hitting the six required planes forces at least three global basis vectors IN V_i. Because the global space is the direct sum of n rank-three gadgets, any hitting basis has d=3n vectors, and exactly three in every gadget; no vector with nonzero support in multiple gadgets can be a basis element. Each V_i's three chosen vectors are an independent local basis.

For any rank-three basis b1,b2,b3, there is exactly one plane missing all three basis vectors: the kernel of the unique nonzero evaluation taking value one on each basis vector. Equivalently this is the even-sum plane spanned by b1+b2 and b1+b3. All other planes contain at least one basis vector. Thus the local basis hits the specified six planes iff its missed plane is precisely L_i^0. Its three axes must be chosen in the complement of L_i^0. Conversely any three of those four complement vectors are independent: the nonzero evaluation defining L_i^0 takes value one on all of them, ruling out a zero sum of one or three distinct vectors, and two distinct nonzero vectors cannot sum zero over GF(2). Hence the local choices are exactly the four ways to omit a single color line.

For each graph edge ij and color c∈{0,1,2,3}, add the cross plane

    span(c_i^c, c_j^c).

Its only three nonzero vectors are the two endpoint lines and their sum, which has mixed support across the two direct summands. A global basis already consisting entirely of local gadget axes cannot contain that sum. So the cross plane is hit exactly when at least one endpoint chose its color-c line, i.e. those endpoints did not both omit c. Thus omitting one line per gadget defines a proper 4-coloring exactly when the basis hits every cross plane. Conversely any proper 4-coloring gives those local bases, and their union hits the full dictionary.

The construction is polynomial in graph size and every row may be assigned any nonzero chi_W, so the entire semantic phase bank has the zero target. This proves abstract basis-hitting NP-complete even with known easy exact target. It does **not** itself prove joint P4 compatibility NP-hard: the omitted vector of a Fano complement gadget is the sum of three chosen axes, introducing a residual triple parity condition in cross planes. The next reduction addresses that distinction.

## 3. Stronger rank-two gadgets for graph 3-colorability

### 3.1 Color graph augmentation with edge-disjoint triangles

Start with an arbitrary simple graph G whose 3-colorability is to be decided. For each original vertex i, attach a private copy of the complete tripartite graph K_{4,4,4}, identifying i with one vertex in its first part. Its other eleven vertices are new and private to i. Retain the original graph edges between roots. Denote the augmented graph G^+.

Every proper 3-coloring of G extends to G^+: color the entire root's part with its existing color and the other two parts with the other two colors. Conversely any proper coloring of G^+ restricts to one of G. Thus the augmentation preserves 3-colorability exactly. It is linear size: if G has n vertices and m edges, G^+ has 12n vertices and m+48n edges. The private gadget edges never overlap each other or original edges because only the single root is shared per gadget.

Within a tripartite block index the three parts as a_p,b_q,c_s with p,q,s∈Z/4. Select the sixteen triangles

    (a_p,b_q,c_{p+q mod 4}) for all p,q.

These partition all 48 edges of that block into edge-disjoint triangles: an AB edge fixes (p,q); an AC edge fixes p and p+q hence q; a BC edge fixes q and p+q hence p. Every vertex belongs to exactly four of the selected triangles (one for each free index). Across the private blocks these selected triangles are also pairwise edge-disjoint. Every vertex of G^+, including roots and all private vertices, belongs to exactly four selected triangles. No assumption on triangles of the original input graph is needed.

For a connected-input variant, ordinary 3-colorability remains NP-hard on connected graphs: connect disjoint components by a chain of new edges between representative vertices; any proper colors on separate components can be permuted so that each joining edge is proper. Our augmentation and resulting plane bank are then connected in the natural sense. This is optional, not needed for membership or hardness.

### 3.2 Direct-sum rank-two plane dictionary

Let n'=|V(G^+)|. For each augmented vertex i take a distinct direct summand U_i=GF(2)^2 with its three distinct nonzero vectors labeled

    l_i^0, l_i^1, l_i^2,   l_i^0+l_i^1+l_i^2=0.

Let V be their direct sum, dimension 2n'. The local dictionary includes the plane U_i for every vertex. For every edge ij of G^+ and every color c=0,1,2 include the cross rank-two plane

    W_ijc = span(l_i^c, l_j^c).

All these are explicit subspaces of the direct binary phase space. Their labels can be represented by binary vectors of length 2n'; the input size is polynomial. The three nonzero vectors of each cross plane are exactly l_i^c, l_j^c, and l_i^c+l_j^c, distinct by directness. Call a vector *local* if all its nonzero support belongs to one U_i. In a cross plane the third vector is mixed, with nonzero block support exactly {i,j}.

For connected G^+, the normal matroid of the complete row-line dictionary is also connected: each local plane gives a three-line circuit inside one summand, and each cross plane gives a three-line circuit joining the two endpoint local circuits to its mixed line. All actual line occurrences lie in these circuits; the connected graph joins them. This is still an abstract chart bank, not a cubic physical compiler.

### 3.3 Deficiency-triangle lemma forces two actual local axes per vertex

Let B be ANY global basis hitting every dictionary plane (in particular any P4-compatible basis, by §1). The local plane U_i requires at least one basis vector inside that two-dimensional summand. There are at most two because B independent. Let D be the number of vertices whose local planes contain exactly one basis vector (deficient vertices). All the other vertices have exactly two. Since the summands are disjoint, the number of local basis vectors is exactly 2n'−D. The entire basis has size 2n', so it contains exactly D nonlocal/mixed vectors (some might have support beyond two blocks, but that cannot help hit the specific cross planes).

At a vertex, call a color *omitted* if its corresponding local line is not among the local basis vectors. A normal two-axis vertex omits one color; a deficient one omits two. Consider any one of the selected edge-disjoint triangles which contains a deficient vertex. Its three vertices together have at least four omitted-color incidences among three possible colors. By pigeonhole a color must be omitted at two different vertices (a single vertex's omitted colors are distinct). Those vertices are endpoints of an edge of the triangle. For the corresponding cross plane W_ijc, both local endpoint lines are absent from B. Hitting this plane therefore REQUIRES its third nonzero line l_i^c+l_j^c to be in B. This is a specific mixed vector, not a linear-span membership condition.

Each deficient vertex belongs to four selected triangles. Counting deficient-vertex/triangle incidences gives 4D. Every one of the selected triangles contains at most three deficient vertices, so at least 4D/3 selected triangles contain a deficiency. For each such triangle choose one omitted-color conflict edge as above. Distinct selected triangles have disjoint edge sets, hence these chosen edges are distinct. Their required mixed vectors are distinct because each vector has nonzero support precisely on its own unordered edge's two direct summands; within an edge we only picked one color. Therefore the basis must contain at least 4D/3 distinct mixed vectors. But it has exactly D nonlocal basis vectors. If D>0, 4D/3>D, contradiction.

Thus D=0. Every U_i has exactly two actual local basis axes, and the entire basis is their direct-sum union with NO mixed vectors. Omit precisely the third local color at each vertex. For every edge and color, its cross plane must be hit by one endpoint local line (mixed vector unavailable), so the endpoint vertices cannot both omit that color. The omitted colors are a proper 3-coloring of G^+, and therefore of the original graph.

This lemma is the key strengthening beyond the Fano gadget: it forces two chosen local lines in a rank-two block without presupposing its basis, and the omitted line is then the sum of exactly two chosen axes (rather than three). The selected triangle deficiency count and distinct mixed-vector argument are what rule out spending spare global basis slots on cross-line fixes.

### 3.4 Converse, with a simultaneous uniform AND-preserving basis

If G is 3-colorable, extend a coloring to G^+. At each vertex choose as local basis the two color lines OTHER than that vertex's color. Any two distinct nonzero vectors of U_i are independent, so their direct-sum union is a full basis of V. For every edge and color at least one endpoint includes that color, since the endpoints omit distinct colors. Thus it already hits all planes.

Now specify actual forbidden syndromes on the dictionary:
* For every local U_i assign chi_i(l_i^0)=0, chi_i(l_i^1)=1, chi_i(l_i^2)=1. This is a consistent nonzero linear evaluation because the three lines sum zero.
* For every cross plane W_ijc assign chi(l_i^c)=chi(l_j^c)=1, so chi(l_i^c+l_j^c)=0. This is also nonzero and consistent.

By §1 the corresponding abstract positive odd row testers are all exact at zero phase, regardless of graph colorability. We now show the chosen coloring basis admits the common **uniform A (AND)** operation on EVERY phase coordinate, preserving every tester.

For a local U_i, its rank-two predicate in the chosen two local basis coordinates forbids the two corresponding chi values. Since only one of the three line chi values equals zero, the forbidden binary word is nonzero: (0,1),(1,0),or(1,1). Coordinatewise AND on three allowed binary words cannot create such a uniquely forbidden nonzero word. If the forbidden pattern is (0,1), output second bit1 means all inputs have second bit1, while output first bit0 means at least one input also has first bit0, realizing the forbidden word. Contradiction. The dual (1,0) is symmetric. If forbidden (1,1), output both ones requires all input words equal that forbidden word. Thus local preservation holds for every color choice; equivalently the two strong/opposite signed capacities sum<=2 because there is at most one wrong guard.

For a cross W_ijc, if both endpoint lines are chosen axes, the forbidden binary word in those two coordinates is (1,1), preserved by AND as just proved. If exactly one endpoint line is omitted (the proper coloring guarantees at least one is chosen), the omitted line is the SUM of the other two chosen basis vectors of that endpoint's U_i. The selected endpoint line g is a separate basis axis (in a different independent local summand) and the plane is span(g,h+k) where h,k are that omitted endpoint's two chosen axes. The actual forbidden condition is g=1 and h+k=1. Suppose coordinatewise AND of three allowed phase tuples were forbidden. Output g=1 forces all three input tuples to have g=1. Each then has h+k=0 by its allowedness, i.e. h=k within that tuple. Coordinatewise AND on the two identical input-bit lists yields identical output bits on h,k, hence h+k=0, contradiction. This works on the actual three-coordinate support and the rest are irrelevant. In C4 language the selected g is strong guard, residual allowed parity zero (equality) is preserved by A/A. There is no case of both endpoint lines omitted.

Thus a proper coloring yields one common preserving **all-AND** tag tuple on the full basis. It is not a separate operation choice per local plane.

## 4. Exact reduction conclusion and boundaries

From §§3.1–3.4:
* If the original graph is 3-colorable, the constructed abstract odd phase-factor dictionary admits a basis with uniform AND tags preserving every row.
* If the dictionary admits any P4-compatible coordinate basis, it hits every rank-two plane by the local classification. The deficiency lemma then yields a proper 3-coloring of the augmented and original graph.
* Even just a basis hitting all planes yields that coloring; conversely the all-AND construction hits all planes.

Together with the NP membership verification in §1, all THREE abstract representation-search tasks are NP-complete on this family:
1. existence of a basis hitting every plane;
2. existence of some basis with a common P4 preserving tag tuple;
3. existence of a basis with uniform AND preserving all rows.

The source relation bank itself is always exact YES with known zero phase word because every forbidden syndrome we specified is nonzero. Therefore even an oracle that returns an actual exact semantic target immediately would not automatically solve the representation acquisition problem as stated. This is a direct hardness boundary for expecting universal polynomial acquisition of a favorable phase basis, rather than for the original Boolean feasibility task. In particular it neither proves NP not contained BPP nor an unconditional time lower bound. No unrestricted physical degree, raw odd-chart surjectivity or highgirth compiler was proved here; labels and affine testers live in the explicit abstract phase dictionary. The preceding conditional low-nonX comparator acquisition theorem is fully compatible with this result (its measured parameter may be large, and its goal on raw charts is separately scoped).

**Peer review:** Graph and B4 independently checked the deficiency counting across edge-disjoint Latin triangles, distinct mixed vectors and full local basis forced, graph-color equivalence, nonzero local/cross forbidden evaluations, and common uniform AND preservation in all basis cases. Graph also independently checked the simpler Fano hitting reduction. All constructions and arithmetic above are symbolic; no new physical stock sampled.
