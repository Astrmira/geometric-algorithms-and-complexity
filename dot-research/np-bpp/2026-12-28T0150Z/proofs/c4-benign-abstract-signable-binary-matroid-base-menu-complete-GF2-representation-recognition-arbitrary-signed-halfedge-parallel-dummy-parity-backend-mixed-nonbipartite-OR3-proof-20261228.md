# Complete binary base-table representation recognition and arbitrary signed halfedge gluing by ordinary linear matroid parity

Frozen 2026-12-28, C4. This extends the immediately prior complete signed matroid-base menu recognition/compatible-gauge common-base glue, with a simple explicit ordinary binary matroid-parity backend for arbitrary mixed actual signs (including incompatible global complement gauges). Crucial literature scope: the broader unweighted explicit-list even delta-matroid edge-CSP theorem of Alexandr Kazda, Vladimir Kolmogorov and Michal Rolínek already subsumes this feasibility class, including twisted ordinary matroid bases and nonrepresentable explicit-list cases. See their primary paper, *Even Delta-Matroids and the Complexity of Planar Boolean CSPs*, https://arxiv.org/abs/1602.03124, SODA 2017/TALG 2018. Ordinary matroid bases satisfy symmetric strong exchange, and coordinate twists preserve the even delta-matroid property. Thus this note is not a new general tractability class or a claim to improve KKR's broader algorithm. The specific contribution in this research lane is a fully explicit binary representation acquisition and elementary parity encoding, preserving actual local tables/physical labels and integrating with our signed recognition and later count/weight filters. Strict actual mixed-sign frustrated carrier and finite replay are included. No native cubic/exact5/high-girth or NP inclusion claim.

## 1. Verified signable matroid-base menus and complete binary recognition

The prior theorem starts with an actual explicit finite Boolean port relation R (true feasible boundary profiles with private witnesses). For profiles differing exactly in positions i,j, impose the XOR gauge constraint g_i XOR g_j = 1 XOR x_i XOR x_j. It proves that if any coordinate complement gauge makes R a matroid base family, every solution of those equations does, and all valid gauges differ by dualization of exchange-graph components. Thus solve those equations, verify nonempty equal cardinality plus base exchange, and obtain a base menu B in any one valid local gauge. If the recognition fails, it only fails to acquire this special representation.

Now suppose B is a verified finite matroid base family on actual a labeled elements, rank r. We give a complete recognition and construction of a binary representation from this explicit table.

Choose any known base B0 and order its r elements. Normalize the candidate matrix columns so those B0 columns are the r standard unit vectors. For every e not in B0 and b in B0, define its candidate binary coordinate by

    D[b,e]=1 iff B0-b+e belongs to the genuine menu B.           (1)

In any binary representation of B, apply an invertible basis-row change to make B0 the identity. Then swapping out b for e yields a basis exactly when the b coordinate of e is nonzero. Over F_2 this coordinate must be one. Hence any binary representation after normalization **must** be exactly the candidate [I|D]. This also correctly handles loops (zero columns), parallel columns, and coloops. If r=0 the sole empty base corresponds to all zero columns and is representable.

Verify completeness against the actual menu in polynomial table time:

1. Check each actual base in B is a linearly independent r-set of the candidate columns. If any fails, no binary representation exists by the necessity above.
2. Starting at B0, perform breadth-first search of candidate represented bases via one-element exchanges. At each visited basis, try every deletion of a member and addition of a nonmember; test rank over F_2. Whenever a new candidate basis is found, require it to occur in the explicit actual menu. If any represented base is not in the table, reject this candidate (and hence binary representability). Otherwise enqueue it.
3. Candidate vector matroid basis exchange ensures its full basis exchange graph is connected. Consequently if no extra basis discovered the BFS visits every represented basis. Since all actual listed bases passed step 1, their set equals the represented bases exactly. This is not only a check of swap coordinates around B0.

If an extra basis exists, a shortest exchange path to an extra basis reaches its first extra after visiting only actual listed bases; the BFS may therefore cap its non-extra visits at |B| and reject immediately on extra discovery. If no extra exists, all visited bases are in B, so total visits remain <=|B|. Each visit does O(a^2) candidate rank tests, with polynomial GF2 arithmetic and exact tuple indexing. Thus the recognition is polynomial in explicit table size, even when the binomial number of all r-subsets would be enormous. Polynomial exact binary matrix operations are sufficient; no field search, no arbitrary representation assumption.

The preceding signable recognition gives all gauges by dualization of independent matroid components. Binary representability is preserved by direct sums and duals (ordinary linear code/orthogonal dual representation), hence if one valid local gauge is nonbinary, all are nonbinary; if one is binary, all are. The algorithm can use any recognized base gauge without a hidden gauge optimization for representability.

## 2. Arbitrary actual signed gluing without a global complement gauge

Use the actual two-port region framework of the prior theorem. Every physical shared bit has exactly two local incidences a,b (possibly within the same region), with actual consistency x_a XOR x_b=s_e. True private backfills of each local menu are independent outside the specified ports. Every region's true menu has been recognized in some valid local gauge g, and every resulting matroid base menu has a verified GF2 column representation from §1. No global gauge compatibility is needed here.

Collect all actual local binary representations as a direct sum of dimension R=sum_v r_v, one actual labeled column c_a per port a. For each shared variable e with two ports a,b, transformed bits z=x XOR g obey the known relation

    z_a XOR z_b = tau_e := s_e XOR g_a XOR g_b.                  (2)

If tau_e=0, either both transformed port elements are selected into their local bases or neither. If tau_e=1, exactly one is selected. Let H be the set of all tau_e=1 edges, h=|H|.

Add h independent dummy coordinates d_e, one per actual tau_e=1 edge, in a direct complementary vector block. Construct the following ordinary matroid-parity items (pairs of **disjoint labeled column IDs**, even when vectors are parallel):

* For tau_e=0, there is one pair item (c_a,c_b), using the two distinct original port column IDs. It can be selected or not.
* For tau_e=1, create two actual distinct dummy column labels d_e^a,d_e^b, both equal as vectors to the new unit coordinate d_e. Create the two pair items (c_a,d_e^a) and (c_b,d_e^b). Their column IDs are disjoint; their dummy vectors are parallel so independence forbids selecting both pair items.

The same original port ID belongs to exactly one item, and every dummy ID belongs to exactly one item. Thus the ground column set is genuinely partitioned into pairs in the standard ordinary matroid parity sense. Parallel duplicated columns are permitted by linear representation. No item shares a column ID with another.

The extended vector column span has rank R+h, since every original local column appears somewhere, and each dummy coordinate appears twice over its two parallel copies. If R+h is odd, an actual solution is impossible: a physical solution would select R total original local base elements and exactly h dummy values once each, which would give an even number of columns by whole pairs. If R+h is even, set k=(R+h)/2.

**Equivalence.** There is an actual globally consistent family of local base profiles iff there is an independent set of exactly k pairs in this ordinary binary represented parity instance.

* From an actual solution, take each tau=0 edge's pair if its two transformed bits are selected; for tau=1 take the pair corresponding to its unique selected port. The original selected port columns form actual local bases and hence a full direct-sum basis of rank R. Exactly one dummy per tau1 edge gives h independent appended unit directions. The resulting columns are independent and total R+h=2k, partitioned into those selected pairs.
* Conversely, an independent k-pair set is a full basis of the extended vector space, because its 2k columns equal R+h in number. At every tau=1 edge, the only columns carrying its dummy coordinate are its two parallel copies. Full span requires at least one of them; independence permits at most one. Exactly one corresponding original port is selected. Every tau=0 edge contributes either its whole pair or neither. After removing all dummy coordinates, the selected original port columns are independent and have rank R: they span all original directions, and across the direct sum each region must reach its local full rank. Hence each selected original port set is one actual local base in the verified menu. This proves relation (2) at every actual shared edge. Invert the gauges to restore the actual x alias signs, then backfill each true private region and check all original constraints.

This is a complete exact logical correspondence. Incompatible global complement-gauge equations from the prior method no longer block this binary backend. If some local menu is not signable/binary or has missing true backfills, the representation may fail; no generic source infeasibility follows from such failure. If R+h=0 then the empty pair basis is directly tested/valid under the complete correspondence.

A useful distinction: the previous arbitrary-matroid common-base theorem can work without binary representation if a globally complementary gauge exists; here arbitrary orientation/frustration is allowed but a verified binary representation at every local menu is required. For arbitrary unweighted explicit-list even delta-matroid menus, the broader existing KKR theorem is relevant as noted at the beginning.

## 3. Ordinary binary matroid parity decision and witness

The produced ordinary pair instance already has ambient rank n=R+h=2k and each paired column vector is embedded in F_2^n. Thus no dimension-reducing projection is necessary for the full paired basis question. Over a sufficiently large finite binary extension K, choose one marker t_i per actual pair item and form the alternating n by n matrix

    M=sum_i t_i (u_i v_i^T - v_i u_i^T).

The characteristic-two Pfaffian minor expansion is

    Pf M = sum_{|I|=k} det(C_I) product_{i in I} t_i.             (3)

Here C_I contains the original actual extended paired columns (not reinterpreted over an odd-characteristic field). Each independent full paired basis has a nonzero determinant, and different pair subsets carry distinct marker monomials even if their dummy vectors coincide. Dependent subsets give zero. Therefore (3) is not the zero polynomial precisely when an actual full paired basis exists. Its total marker degree is k. A random marker evaluation over K has false zero probability at most k/|K| when nonzero; it is always zero if no feasible paired basis. Compute by ordinary field elimination of det M, noting det M=(Pf M)^2 and field Frobenius square root is unique. Testing det M nonzero is sufficient. This is the elementary usual linear matroid parity polynomial backend in full rank, not a new matroid parity algorithm.

Choose |K| at least k/eta or use amplification for stipulated error; an extension polynomial field-size in actual input length and inverse error is sufficient. For self-reduction restrict available pair items by exclusions, using fresh amplified samples so that per-query false-zero probability is <=eta/(L+1) for L pair items. Maintain the original ambient n and all dummy coordinates, because the aim stays the same full paired basis. When exclusion gives nonzero, exclude it; otherwise retain it. If all adaptive tests are correct (union bound with fresh conditional samples), the final inclusion-minimal feasible support is exactly k items and forms a paired basis. Verify actual binary column rank, all dummy requirements, all true local menu profiles, actual shared bit consistency, and full original physical row/private-backfill constraints. If sample errors mean the final set cannot be verified, return UNKNOWN/retry. The numerical sampled polynomial need not be monotone under removing items; the proof uses fresh correct decision tests and actual feasibility monotonicity. A nonzero evaluation is always one-sided sound. No invalid witness is returned.

Everything from true finite tables through local binary recognition and pair assembly is deterministic polynomial in its explicit input sizes. The parity backend as given is randomized polynomial and independent of interaction width. It does not make a claim about acquiring such a table partition in arbitrary raw SAT.

## 4. Strict mixed-gauge frustration actual ordinary OR3 carrier

Use a connected simple cubic graph. One actual Boolean variable y_e is shared along each graph edge, with equal physical bits at its two endpoint port occurrences. Every vertex has three distinct physical ports. The uniform rank-1 and rank-2 matroids on three elements, U_{1,3} and U_{2,3}, have genuine binary representations; e.g. all three nonzero vectors of F_2^2 for U_{2,3}, and one row of three ones for U_{1,3}. Their base exchange graphs are complete: any two elements occur as a single swap. Local physical menus will be coordinate complements of one of these base menus.

For an explicit structural family, let each vertex have degree-two selected edges in a given physical word y (so selected edges form a 2-factor). Initially choose g=0 at all ports, local rank-2 menus. At one chosen vertex and one selected incident edge, complement just that port in its actual local gauge; the transformed selected count at that vertex becomes one, so use local U_{1,3} under that one-bit gauge. At every other vertex use the unchanged U_{2,3} menu. The stated physical word is a genuine solution of these local menus. Original physical shared equality remains unchanged. In the chosen local gauge, one edge has tau1, all others tau0. Another recognized local gauge may complement the whole vertex component, changing this pattern by a vertex cut, without changing exact physical feasibility. The arbitrary parity backend handles either.

On a graph with some triangle whose vertices/ports have not been modified, no globally complementary gauge exists. Each local exchange graph is one component, so all valid local gauge changes are whole-vertex complement bits eta_v. On any untouched triangle, all three original chosen gauges are zero, and desired opposite transformed bits per edge impose eta_u XOR eta_v=1 on every triangle edge. XORing the three relations gives the contradiction 0=1. This obstruction is independent of which base gauge the local recognition initially picks, because it describes the complete gauge space. Hence the prior compatible-common-base route is genuinely unavailable on this family, while exact parity remains applicable.

### 4.1 Growing high-width graph family with a 2-factor

Take m>=4, a square m by m torus. Replace each cell vertex v by two vertices a_v,b_v, connect a_v to its two horizontal neighboring a's, b_v to its two vertical neighboring b's, and a_v to b_v. This is simple connected cubic on 2m^2 vertices; contracting the internal a_v-b_v edges recovers the ordinary torus. Now replace each cubic vertex by a triangle of three ports, with one external edge incidence assigned to each triangle vertex. For each original cubic edge connect its two respective ports by one external edge. This graph is simple connected cubic with 6m^2 vertices and 9m^2 edges; the external edges form a perfect matching. The internal triangle edges alone select two incident edges at every vertex. There are many triangles, so one modified port at one vertex leaves an untouched triangle. Contracting triangles and then the original splits gives the torus, hence the interaction treewidth is unbounded (the rectangular grid lower bound was given in the prior note). The construction's distinguished 2-factor is for existence proof, not needed by the general solver.

### 4.2 Exact physical clauses and blind parser

A three-port U_{1,3} or U_{2,3} base relation, possibly twisted by a gauge, has exactly three allowed patterns and five forbidden patterns. For each forbidden pattern x on the three actual edge variables, write one proper OR3 clause whose three literals are all false exactly at x (positive when the forbidden bit is zero, negative when one). The conjunction of these five actual clauses has exactly the intended three-pattern menu. No private variables are needed.

Each graph vertex contributes five distinct proper OR3 rows. Each shared variable appears at both endpoints, once in each of five clauses, hence actual occurrence degree ten. The graph is connected and the row incidence connects all ports in each group. Distinct vertices in a simple cubic graph share at most one edge label, so their three-port scopes are distinct. Thus grouping raw actual signed rows by their identical three-variable unsigned scope mechanically recovers the true local region tables: decode forbidden profiles from literal signs, verify five distinct and the remaining three feasible patterns. Verify each variable belongs to precisely two packet scopes. No vertex orientation, chosen 2-factor, named gauge, or graph deck given by the parser.

The growing family has 30m^2 physical proper OR3 rows,9m^2 visible variables, all occurrence degree ten, no private variables. It is not native cubic B2, not exact5, and no growing-girth assertion (triangles are essential to this control). This is a true bounded-occurrence ordinary source family with both global gauge frustration and exact binary representation acquisition.

## 5. Immutable finite controls and independently verified mixed signs

Standalone exact JavaScript replay:

    c4-abstract-signable-binary-matroid-base-menu-arbitrary-signed-halfedge-parallel-dummy-parity-K4-mixed-gauge-ordinary-OR3-replay-20261228.js

First test complete binary base-table recognition on all actual labeled matroid base families for arities 0 through 4, independently collecting the representable basis menus by enumerating all binary matrices of shape r by a for 0<=r<=a, retaining full-row-rank matrices, and computing their actual bases directly. Compare the menu recognition result to this independent exhaustive set. Exactly:

|a|all base matroids|binary matroids|
|---:|---:|---:|
|0|1|1|
|1|2|2|
|2|5|5|
|3|16|16|
|4|68|67|

The one excluded on four elements is U_{2,4} (normalizing around any actual base makes the two other columns parallel while their pair should be a base). All 92 checks pass. This verifies the finite acquisition code, not the general proof by enumeration.

Second, use one fixed actual K4 graph (four vertices, six edges) and the stated mixed-gauge construction with a selected 4-cycle and one flipped selected port. There is an untouched triangle (the three other vertices). Encode all twenty original proper OR3 rows. Parse by actual unsigned scopes/signs, derive true local menus, completely acquire signed base gauges and binary matrices. The actual global complement XOR system is independently tested and rejects. The parser's chosen gauges happen to make two tau1 edges and four tau0 edges (duality at the modified vertex); all four local transformed ranks are two. Thus extended rank is 10, there are eight labeled pair items with parallel dummy copies, and seek k=5 pairs. Exhaust all 56 size-five subsets of the eight pair items; exactly three are independent full paired bases, each inversely backfilled and verified on all twenty original rows. Independently exhaust all 64 physical Boolean assignments; exactly three satisfy, confirming the full correspondence on this fixed mixed-sign case.

The fixed GF32 marker sample produces Pfaffian value 28, matching direct sum over the three actual paired bases. An amplified fixed-seed test sequence performs eight exclusion checks using fresh markers, recovers pair item IDs [1,3,5,6,7] (zero-based), and backfills physical word 000111 in increasing shared-edge label order. This differs from the construction's chosen selected 4-cycle. All twenty physical rows pass. No hidden target provided to the parser/solver. Finite random arithmetic replay is a control, not proof of the general error bound.

Third, construct exactly one larger member m=4 of the growing triangle-split torus analytically, 96 graph vertices,144 visible variables,480 actual proper clauses. Perform the same blind grouping and complete local sign/binary representation verification and test global complement XOR failure. The parser again acquires two tau1 and142 tau0 edges, extended rank194, paired basis size97. To avoid an unnecessary large randomized optimizer replay, only construct the corresponding paired selection from the analytically given physical internal-triangle 2-factor, verify its complete actual binary rank194 and inverse backfill all 480 original rows. This last finite check is explicitly a known-witness correspondence/parser control, not a new blind large parity solve. The K4 test is the actual blind parity witness run.

## 6. Limitations and relationship to established algorithms

This proves a simple ordinary linear matroid parity representation for arbitrary signed two-incidence gluing of verified signable **binary** matroid base menus, with complete binary representation recognition from explicit lists and actual physical backfill. It complements the prior common-base route for arbitrary nonrepresentable matroids under compatible complement gauges. The broader explicit-list unweighted even delta-matroid edge-CSP problem was already solved by Kazda-Kolmogorov-Rolínek; this is not an advance on their general tractability theorem. Rather, the explicit local recognition, disjoint labeled parity items with parallel dummies, simple binary backend and mixed actual source/table controls make a direct interface with our count and weighted algebra. No claim of generic binary menus, two-port-degree physical decomposition, native B2/high-girth transfer, exact5 constraints, general NP inclusion, or arbitrary solver lower bound.
