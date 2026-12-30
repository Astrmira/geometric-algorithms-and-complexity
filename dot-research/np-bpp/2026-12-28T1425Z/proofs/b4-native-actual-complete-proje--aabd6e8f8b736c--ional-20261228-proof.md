# Exact full weighted odd partition from verified cut codes, surface parity matchgates, and mixed graphic/cographic sum trees

Status: constructive conditional theorem with exact algebra and fixed small synthetic replay. Not a uniform quasipolynomial algorithm for the native promise or NP inclusion. Full weighted partition, not just minimum, is recovered under the measured representation. Ordinary minimum-weight T-join on a recognized graph was already a known backend; the new combination here is actual signed dual enumerators, full physical private-mode elimination, surface matchgates, and mixed graphic/cographic port-tree gluing. This follows the actual row-basis low-boundary/exceptional-span proof and its triangulated-disk obstruction, bypassing exceptional rank on a family with unbounded ordinary dual-graph treewidth. Credit C3's graphic/cographic min-objective and sum-tree, Graph/C4's matching/Pfaffian resource/profile work, and standard binary Fourier/dimer algebra. Overlap checks with all three cleared the full partition scope.

## 1. Signed dual partition and exact graph representation

Let B be a verified binary parity matrix on m labelled coordinates, C=rowspan_GF2 B and K=ker B=C^perp. For rational w_i in (-1,1), the multivariate signed enumerator

    F_C(w)=sum_{c in C} product_i w_i^{c_i}

satisfies

    F_C(w) = (product_i(1+w_i)/|K|)
             sum_{y in K} product_i ((1-w_i)/(1+w_i))^{y_i}.        (1)

Use 1_C(c)=|K|^{-1} sum_{y in K} (-1)^{c.y} and sum independently over c coordinates. For w_i=-z_i with 0<z_i<1, put x=1+y. Then

    F_C(-z)=(product_i(1+z_i)/|K|)
             sum_{x in 1+K} product_i ((1-z_i)/(1+z_i))^{x_i}.      (2)

This is exact signed-cancellation elimination, not a claim that F_C(+z) approximates F_C(-z) relatively.

A graph representation C=Cut(G) on the SAME labelled coordinates (edge order) is checked by Gaussian elimination. Here G is loopless, parallel edges allowed; zero columns can instead be removed and their independent one-bit factors summed. Then K=Cycle(G), edge sets of even degree at each vertex. The affine coset 1+K is the set of T-joins, T the odd-degree vertex set of the full graph. More generally any verified reference x0+K yields boundary T=∂x0. Thus (2) is a positive weighted T-join partition. No FPRAS for arbitrary weighted odd-boundary joins on arbitrary graphs is assumed. Finding just the minimum weight T-join is classical and does not need low genus.

Mechanical representation: take a complete independent row bank B whose columns each have one or two 1s. Make one graph vertex per row and an exterior vertex *. A column with two 1s is an edge between those row vertices; with one 1, connect its row to *. The exterior incidence row equals the sum of the row-vertex incidence rows. The full binary vertex-edge incidence therefore has rowspan B. A zero column gives a free bit. This applies to arbitrary row sizes and parity RHS with verified reference. It is polynomial and does not assume a hidden sparse basis can be acquired. Alternatively verify any proposed labelled Cut(G) representation; no universal low-genus claim.

In the native cubic physical inventory with N materials and N rows, A x=1 mod 2 is the odd chart, with all-one reference. Put

    P_phys(Y)=sum_{x:Ax=1 mod 2} Y^{|x|},   Q3(x)=(3|x|-N)/2.

The Q3 identity counts selected incidences, each odd row having 1 or 3 selected. The temperature partition is Z(t)=exp(tN/2)P_phys(exp(-3t/2)). For C=rowspan A and rational Y>0,

    P_phys(Y)=(1+Y)^N/|C| F_C(-(1-Y)/(1+Y)).                     (3)

Expand character indicator of 1+K, noting (-1)^{c.1}. This makes the negative sign explicit. Exact P_phys yields signed F_C(-z) at Y=(1-z)/(1+z), and the full odd spectrum including exact-cover coefficient at N/3 when divisible by 3. Exact NO means no zero defect, not an arbitrary all-word fixed-gap lower; on the B2 promise it distinguishes exact YES from fixed-gap NO.

## 2. Full physical counting after verified signature elimination

Use the complete raw binary kernel of A, all-one reference. Group material columns by identical complete kernel readout (offsets equal). Every odd physical word is constant on each class. Conversely any assignment to class bits satisfying each projected actual row, with repeated occurrences if present, extends to a full odd word by repeating class values: it literally satisfies all original rows. Thus alias quotient is exact on the WHOLE odd word set, not merely on exact targets. For arbitrary rational per-material unary factors multiply the factors within each class separately in each phase. Keep class multiplicity and row ownership.

Suppose the quotient has verified form: high classes e appearing in some pure-high affine parity rows; every other row uses one high class e and two low classes p_g,q_g with x_e+p_g+q_g=1; the low classes partition into disjoint such pairs, each tied to only one high class. Check the ENTIRE projected row inventory. Duplicate identical rows can be removed for parity constraints; material weights remain complete. Each low pair has exact responses

    A_g=L_p(0)L_q(1)+L_p(1)L_q(0)        (x_e=0),
    B_g=L_p(0)L_q(0)+L_p(1)L_q(1)        (x_e=1).                  (4)

Distinct pairs have independent choices conditional on high word. Multiply high class's original two unary factors by appropriate responses. The resulting two-weight function f_e gives exact full physical partition as the high affine parity partition with weight product f_e(x_e). Nonnegative factors may have zero responses, forcing a high bit; both zero gives zero partition. The pure-high code and RHS are checked directly. Construct §1 graph if each high class has occurrence ≤2 in a verified complete generator bank, or use a separately verified cut representation.

For positive 21-times occurrence-cloud compiler from earlier proofs: start with M proper logical ternary rows and variable e of d_e≥1 occurrences. Choose connected cubic bipartite multigraph on d_e+d_e group vertices, its 3d_e distinct edge IDs the clones. In each group (three incident clone IDs), create two fresh private labels p,q and one equality row {clone,p,q} per clone. Both shore group partitions cover every clone once. Add three disjoint copies of each logical row, using the three clones for each incidence, each clone in one payload row. Every physical material and proper distinct row has degree three. Counts: 3M payload rows, 18M equality rows, 9M clones, 12M private labels, N0=21M. Subtract equality rows to identify all clones of e, using connectedness. Each private pair satisfies x_e+p+q=1, with one free bit independent of other pairs. Every high odd logical word and all choices of these bits backfill all physical odd words, no extra relation. Same homogeneous dimension count over Q if original logical real and GF2 ranks agree (subtraction, p+q=1−x_e). All-one is odd reference, not the real particular.

At exact GF2 fiber-repeat width L, multiply physical weight exponents by L. For univariate Y per selected material, e of d=d_e has effective factors

    f_e(0)=(2Y^L)^{2d},
    f_e(1)=Y^{3dL}(1+Y^{2L})^{2d}.                              (5)

There are 2d private pairs and 3d high clones. At Y=1 both factors equal 2^{2d}, the full private multiplicity. The full odd partition is the base polynomial evaluated at Y^L, provided exact repetition rank is known, not a generic lift property. Canonical target backfill chooses exactly one private of each low pair when x_e=0, neither when x_e=1. Physical W=6M+sum_e d_e x_e=7M+2Q_log, Q_log counting all-three logical odd rows. Hence Q3_phys=3Q_log. Other private modes only increase W. Repetition multiplies these scores by L. The full counted spectrum and canonical target existence are consistent.

## 3. Exact rational surface parity partitions

A direct reduction to weighted dimers also supports the port-tree. On a loopless embedded graph, each edge has bit and unary weights f_e(0),f_e(1), vertices impose prescribed parity; selected degree-three vertices may instead impose specified even ternary signatures. Split each ordinary degree d>3 vertex into a path of d−2 degree-three parity vertices in its cyclic-order disk, preserving outer half-edge order. Choose new RHS parities with xor old RHS. Internal path bits uniquely determined iff old parity holds. New edges have weights (1,1). Degree zero is constant parity test. Degree one even is terminal matched internally to a private leaf, odd a terminal alone. Degree two even is two terminals joined by weight-1 internal edge, odd has centre joined to both terminals. Degree-three odd is a triangle of terminals, internal weights 1: selecting one external matching edge leaves two terminals matched, selecting three leaves none; even selection leaves odd vertex count. The following realizes degree-three even and all more general even signatures.

Let prescribed even ternary function have A at 000, B at 110, C at 101, D at 011, zero elsewhere. Three terminals 1,2,3 lie on outer triangle, centre inside. Set centre-terminal weights D,C,B respectively, so if two terminals are consumed externally the remaining centre edge has the desired weight. If one centre edge weight s≠0, set the triangle edge between its complementary terminals to A/s and other two triangle edges to 0. When no external edge is chosen, internal matching sum is exactly A. If B=C=D=0 and A≠0, use three disjoint terminal-private leaf edges with weights A,1,1. This realizes only all-zero. If all four values vanish partition is identically zero. Thus ALL rational even ternary signatures are planar gadgets, including negative values and zeros; no square roots/positivity assumption. Ordinary ternary even parity uses A=B=C=D=1.

Connect corresponding terminals along every original edge. Presence of its matching edge is the bit. If f_e(0)≠0 set edge weight f_e(1)/f_e(0) and multiply global factor f_e(0). If f_e(0)=0≠f_e(1), force that matching edge, consume its two distinct terminal vertices, delete incident internal edges, multiply factor f_e(1). Original edges have disjoint terminal incidences even when sharing original vertices. Both zero gives zero. Same rules valid signed. The matching sum times global factor is exactly original parity partition by conditioning on all external choices. Embedding preserved by disk substitution, degree splitting and port gadgets in verified faces. After deletion, induced rotation system can be thickened and capped to cellular embedding of no greater total orientable genus (or verify new genus). Handle disconnected components independently.

Primary backend: Cimasoni and Reshetikhin, Dimers on Surface Graphs and Spin Structures I, Commun. Math. Phys. 275 (2007), 187–208, Theorem 5.3, https://arxiv.org/abs/math-ph/0608070 (PDF https://arxiv.org/pdf/math-ph/0608070). On a cellular graph embedded in closed orientable genus-g surface, weighted dimer partition is an explicitly signed sum of 2^{2g} Kasteleyn matrix Pfaffians with common factor 2^{-g}. A reference perfect matching D0 is found by ordinary matching (otherwise zero). Kasteleyn orientation face equations are binary linear; equivalence classes form an affine copy of H^1(surface;GF2). Coefficient signs are reference matching orientation signs and Arf invariant of its quadratic form on H_1, computable on symplectic homology basis by binary linear algebra and cycle incidences with D0 using the primary formula. Rotation faces, Euler genus, binary homology, intersections computed from verified embedding. Parallel edges contribute sum to skew entries. The formula is a polynomial identity in weights, valid also for negative/zero rational weights; do NOT take unsigned absolute value of a signed-weight Pfaffian. Exact rational Pfaffian elimination has polynomial bit complexity by common denominator and determinant/minor bounds (or fraction-free elimination). Runtime 4^g poly(input size, weight bit length). For g=0 this is one planar Pfaffian with the reference sign.

Given a complete high cut representation, apply this to observed affine parity RHS. Planar embedding mechanically acquired by polynomial planarity testing on constructed graph; higher-genus supplied cellular rotation system checked exactly. No generic acquisition of low genus. Interpolate degree≤N actual P_phys at Y=1,...,N+1: evaluations nonnegative integers ≤2^N(N+1)^N, bit size O(N log N). Responses (4) and matchgate weights polynomial encoding. Exact rational interpolation polynomial bit cost. Recover exact count of every odd physical weight, not just minimum/thermal value. An arbitrary physical bit pin replaces its class unary factor by zero on rejected phase; repeat exact coefficient test for target self-reduction, conditional counts and rational marginals (if partition positive). All final candidates checked on actual rows.

Surface homology variant: suppose verified orientable genus-g cellular embedded graph P on actual high labels has face-boundary space C_F⊆C=rowspace constraints⊆Cycle(P). The dual graph realizes C_F as Cut(P*). For connected closed orientable cellular surface, dim Cycle(P)/C_F=2g (Euler/homology), hence ell=dim C/C_F≤2g. Verify inclusions and extra independent parity-check bank by Gaussian elimination. Impose extra ell checks by exact character filter 2^{-ell}sum_{a∈GF2^ell}(-1)^{a.rhs}(-1)^{(sum a_j row_j).x}. This changes selected edge factor signs only within graph parity partition. All terms exact rational via signed Pfaffian, final sum nonnegative for original nonnegative weights. Cost 2^ell 4^g poly, not exponential in number of short relations whose face witnesses are long. Measured embedded representation only.

## 4. Verified mixed graphic/cographic 1/2/3-port sum-tree partition

Handles arbitrarily many pieces, CUT and CYCLE together. This is an exact verified binary code decomposition, NOT a claim all binary matroids have it or all Seymour regular-matroid 3-sum decompositions satisfy port geometry.

A tree of local binary linear codes K_i has named coordinates (a) original coordinates owned by exactly one piece, (b) disjoint port sets, one per incident tree edge. Adjacent ports have fixed label bijection. Port size 0,1,or 3. Let E be linear tuple space z_i∈K_i with matching port bits across all tree edges. Check π(E)=actual homogeneous code K on original labels by Gaussian elimination, projecting the complete tuple basis and comparing with actual K. This handles dependencies between ports and measures d=dim E−dim K. Every original y∈K has exactly 2^d lifts (kernel cosets). Thus desired original partition equals tuple partition divided by 2^d, with unary weights owned once. For affine target x0+K use factors f_e(y)=weight_e(x0_e+y).

Each piece has verified graph representation K_i=Cycle(G_i) or Cut(G_i) on all named edge labels and verified orientable genus g_i. For each size-three port T require supported vector 111 only on T in BOTH endpoint local codes, checked exactly. At a CYCLE piece also require T is actual triangular facial cycle bounding a disk (three distinct edges/vertices in the verified rotation); at CUT piece require T is precisely the degree-three star of one vertex. Distinct ports have disjoint edges. At CYCLE piece distinct triangular faces have separate interior disks even if some vertices coincide; at CUT piece stars cannot share incident edges. No arbitrary 3-circuit geometry assumption.

Root tree. Child subtree table M_T(t) sums all its consistent tuple weights with top port fixed to t. Size-zero is scalar, size-one unary, size-three has eight values and satisfies M_T(t)=M_T(t+111). Indeed toggle just the supported T vector in the child's top local code; it affects no original coordinate or other port, a weight-preserving bijection. Holds with zeros and arbitrary original pins. This is exact property, NOT assumption arbitrary table is parity signature.

At a piece, fix proposed parent port state by unary equality pins on its edge labels (size≤3). Multiply child scalars, absorb singleton messages as unary. Remaining factor scopes are disjoint edge-label groups except local code constraint. Compute conditional sum as follows.

**CYCLE piece.** For each child triangular port T, remove its three triangle edges. Bits t contribute degree parity b=∂_T t on its three vertices, map onto even three-bit patterns with kernel {000,111}. Total child weight for each b is

    H_T(b)=sum_{t:∂_T t=b} M_T(t)=2 M_T(t_b)                     (6)

for even b, zero odd. Attach one new edge bit at each of the triangle vertices into a new even ternary signature H_T in its facial disk, new edge factors (1,1). At original vertices continue to require even parity including these attachment bits. This imposes precisely missing triangle contribution. §3 gadget implements H_T with no extra handle. Multiple ports/shared triangle vertices pose no problem: parity adds all contributions, gadgets lie in distinct face disks. Other actual or virtual factors, including fixed parent port and child singletons, remain unaries. One surface Pfaffian partition per table entry; no simultaneous child-state enumeration.

**CUT piece.** For cut code K_i on m_i edges, dimension r_i, character orthogonality gives

    sum_{z∈K_i} F(z)=2^{r_i-m_i} sum_{y∈Cycle(G_i)} Fhat(y),      (7)

where Fhat(y)=sum_z F(z)(-1)^{z.y} (unnormalized). Disjoint factor scopes give independent Fourier transforms of child tables and unaries. Original factors, singleton messages and parent pins become arbitrary signed unary pairs. For size-three child star, complement invariance gives Mhat_T(y)=(-1)^{111.y} Mhat_T(y), so Mhat_T vanishes on odd y. The star vertex is precisely degree three. Replace its ordinary even parity function by arbitrary even ternary function Mhat_T; neighboring parities unchanged. Use §3 signed gadget in the star disk including all-zero/only-000 degeneracies. Multiply exact factor 2^{r_i-m_i}. Signed cancellation internal to exact arithmetic, original nonnegative tuple sum recovered. Parent port is separately fixed via unary transforms, not child-star transform.

Compute bottom-up, at most eight parent states per piece, root unconditional. Each piece absorbs arbitrary many child ports into ONE graph per state. Finally divide by 2^d from complete verified tuple projection. Runtime

    poly(total encoded tree/graph/generator/weight size) max_i 4^{g_i}. (8)

Up to ≤8 evaluations and sum over pieces. Polynomial at bounded maximum genus, QP if max genus O(log^2 N) and representation polynomial size. Not sum of genera. No global port-count/rank dependence in exponent. Representation, facial/star geometry, supported port vectors, full code equality all verified prerequisites. Supplied embedding or mechanical planarity check per piece. No generic acquisition claim.

Bit bound: conditional subtree table sums ≤2^{sum local coordinate counts} products, each original factor used once; clearing product of original input denominators bounds numerator/denominator bit length polynomial in total input, independently of depth. Thus Fourier transforms, signature ratios, prefactors produce polynomial bit encodings at each step; signed intermediate Pfaffians handled exactly. Zero signatures are exact zero. All code checks GF2. Final factor positive integer power of 2. Coefficient interpolation and conditional pins work as §3 (including after actual signature/private elimination), without new decomposition. No generic topology/width or hardness assertion.

## 5. Strict actual positive carrier: large exceptional rank AND diverging ordinary dual treewidth

The prior triangulated disk obstruction used one nested chain. Here the constructive topo method does not rely on bounded ordinary dual graph treewidth or small exceptional span.

For k×k square grid of (k+1)^2 lattice vertices, use diagonal (i,j) to (i+1,j+1) in each square. Base 3k^2+2k edge labels, 2k^2 triangular faces. Select triangle (i,j),(i+1,j),(i+1,j+1) of every square. These k^2 triangles are pairwise edge-disjoint: bottom horizontal and right vertical sides, internal diagonals. Inside each selected triangle independently make h nested stellar subdivisions: add interior vertex, split triangle into three, retain two siblings, recurse one child. Final

    q=k^2 h, V=(k+1)^2+q, E=3k^2+2k+3q, M=2k^2+2q.

Every row proper distinct, each edge label in one or two rows. Face-adjacency with exterior connected (split replaces face node by connected triple, preserves boundary connections). Face incidence row bank independent over GF2 AND Q: boundary edge forces incident face coefficient zero; interior edge forces sum of two neighbouring coefficients zero; connected dual propagates. GF2 even kernel equals all vertex phase gradients, dimension V−1 by connected primal and E−M=V−1. Distinct edge endpoint pairs give distinct nonzero homogeneous readouts. Odd high chart x_e=1+gradient_e.

YES: initial checkerboard colours (i+j mod2) make every triangle nonmono. For stellar subdivision choose new vertex opposite majority colour of parent triangle; all three child faces nonmono. x_e=1 iff endpoints share colour, hence exact-one each face. Use 21-times positive occurrence cloud of §2 (d=1,2). Connected cubic bipartite multigraph groups exist: d=1 three distinct parallel edge IDs; d=2 two perfect matchings and parallel copy of one. Physical rows distinct because each group has private labels and three distinct clones; groups' low pairs distinct; payload clones fresh per incidence. Square proper cubic, connected via connected logical disk and equality clouds. Base real and GF2 nullities both V−1+6M by logical row independence and independent cloud bits.

**Many long witnesses in actual complete projected bank.** Every removed historical triangle boundary is weight-three GF2 relation, xor of all final descendant faces inside it (interior edges cancel). At split i=1,...,h its unique face witness size is 2(h−i)+3 because independent final face rows. Within each disk nested descendant sets independent: successive strict differences contain two terminal siblings; across disks supports disjoint. For cap b all but ≤ceil(b/2) historical faces per disk have witness >b. Exceptional weight-three relation span dimension therefore ≥k^2 max(0,h−ceil(b/2)) in the literal complete face bank. The projected physical 21-times equality rows deduplicate to one row per low pair, each containing private material labels occurring in no other deduplicated equality generator. Including these independent equality rows in the complete projected bank cannot shorten a pure-high witness: a private material column forces its generator coefficient zero. Thus bound holds on deduplicated complete physical signature bank. Not a claim about every alternative generator basis.

Take h=k→∞, b=O(log N0). Exception rank Θ(k^3)=Θ(M)=Θ(N0), yet all pure-high weighted partitions computed exactly by one planar graph with exterior. No ordinary row-polymer expansion assumption. Genuine YES family, not gap dilution.

**Ordinary dual width.** Contract the connected face block inside each subdivided original triangle to original face vertex, retaining old connections. Delete exterior, contract the two triangles in each square; obtain k×k grid minor. Its treewidth ≥k−1: in any tree decomposition bags meeting each connected row∪column cross form a subtree; all crosses pairwise intersect, so tree Helly gives a bag hitting every cross. A set of fewer than k vertices misses a row and a column, hence their cross. Treewidth minor monotone. Ordinary dual graph width thus diverges, while planar Pfaffian remains polynomial. No lower for every alternate algebraic decomposition.

**Blind signature parser/log-girth transfer.** High forms distinct nonzero; each low pair has fresh private independent bit and mate that bit plus high form, distinct from each other/other pairs/high. At verified exact GF2 fiber-repeat width L, raw signature multiplicities are L for each low, 3dL for each high (d=1,2). Compute full raw signatures, minimum observed multiplicity L. Test low frequency L/high≥3L, actual rows all-high or one-high/two-low checked pair form, verify each low pair has one high owner and no other appearances, retain all actual multiplicities. Dedup identical pure-high row triples for parity: here distinct logical faces with actual row multiplicity 3L. This is a verified complete actual quotient, no hidden compiler labels. Reconstruct high row graph with exterior directly and find planar embedding. If verification fails on arbitrary input, no guarantee.

Prior C3 deterministic exact-rank cyclic lift theorem (internal proof c3-native-actual-deterministic--1c1d0f4e00753c--nsfer-proof-20261228.md) applies growing connected proper square cubic bases, exact full GF2 repeat kernel with polynomial total width at log girth. All-one reference/repeated YES survive; here base Q/GF2 rank equality also gives exact real repeat by rank sandwich, although partition needs only GF2. Conditional on such verified rank-preserving lift, blind raw quotient and substitution Y→Y^L exact. Polynomial L gives log N=O(log N0), h=k≫log N, projected long-witness count still Θ(M) at logarithmic caps and width grows. Constructive family transfer from proved lift theorem, not new saved-stock generation or arbitrary high-girth/fixedgap claim.

## 6. Fixed finite exact replay (no raw experiments)

Companion replay uses only symbolic synthetic controls, not saved raw inventories, numerical optimizer, or tuning. Fixed grids (k,h)=(1,0),(1,1),(1,2),(2,1): builds final triangles and historical boundaries, enumerates complete independent face rowspace to recover unique witnesses, checks all gradient phases/odd chart dimension, counts exact logical words, and computes full private-reduced physical partition at Y=1,2 independently via positive gradient phases with (5) and signed rowspace expansion normalized 2^M. Results:

    k,h     V,E,M      N0   odd high phases   exact high count
    1,0      4,5,2     42          8               5
    1,1      5,8,4     84         16               6
    1,2      6,11,6   126         32               7
    2,1     13,28,16  336       4096              78

Historical sizes [3], [5,3], and four [3] on corresponding controls. Y=1 physical odd counts 2^15, 2^28, 2^41, 2^108 as predicted by V−1+6M. All signed rowspace numerators equal 2^M times positive partition at both values.

Replay tests all eight terminal states of four arbitrary exact even-signature controls, including signed weights, only-000 and zero, by direct weighted matching with rational fractions. Mixed tree: graphic K4 cycle code with facial triangle and cographic K4 cut code with degree3 star. Full eight child messages under fixed nonuniform positive original weights complement invariant. Direct tuple partition 17192; four projected external words each exactly two lifts, projected partition 8596. Root at CUT piece: Fourier child signature [318,0,0,202,0,-6,46,0] genuinely signed; exact brute matching of transformed gadget graph numerator 137536=8*17192 with prefactor 2^{-3}. Root at CYCLE piece: other child syndrome [12,0,0,48,0,252,28,0], weighted matching 17192 directly. Thus both orientations, sign normalization and multiplicity division are tested without relying on a large-genus Pfaffian implementation in tiny control.

All algorithmic claims rely on explicit measured complete-code representation and embedding. The generic NP⊆BPTIME(n^{O(log n)}) target remains unresolved. No universal sparse basis, low topology or mixed tree established.