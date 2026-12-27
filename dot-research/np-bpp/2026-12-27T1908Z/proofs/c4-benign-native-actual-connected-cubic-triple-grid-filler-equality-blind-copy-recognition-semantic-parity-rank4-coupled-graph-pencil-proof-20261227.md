# Scalable genuine native cubic parity compression: blind triple-grid copy recognition, actual rank-four coupled equations and verified scalar-pencil factorization

2026-12-27. C4. Extends the actual raw N45 parity-safe rank-four grid to an arbitrary connected simple cubic bipartite graph G. The resulting native inventory is proper, connected, cubic and has exactly 45 times the graph edge count physical rows/materials. An actual raw-only parser identifies the private filler equality groups, 3-by-3 row/column grid components, their free/derived equality signatures, the three whole copies and their true coordinate alignments. Copy synchronization is existence-safe by an explicit verified physical state-cloning map, not a guessed target constraint. Each actual grid is exactly replaced by one rank-four parity constraint. The remaining genuinely coupled nonlinear equations are f_i+f_j=1 for every graph edge, where f_i is the product of two true independent binary quotient bits. The full tensor centroid is scalar, but the auxiliary scalar-polar-pencil acquisition recovers useful domain blocks with overlapping output spans; local image menus and the coupled global equation are solved by Gaussian. The physical graph contains G as a minor, with no spectator-only connections. Exact affine dimensions and full exact-word counts are given. This is a growing but low-girth easy native family, not a hardness reduction, automatic highgirth transfer or general NP inclusion.

## 1. Actual proper cubic inventory construction

Let G be any connected simple cubic bipartite graph with m vertices and a edges, a=3m/2. Its two color classes each contain m/2 vertices (degree-three incidence counts agree). Give each edge e an orientation from its left endpoint i to its right endpoint j, solely to describe the construction. Use three copies c=1,2,3 of all edges.

For every pair (c,e) create a distinct 3-by-3 grid of nine fresh actual material labels. Add its three row triples and three column triples. At this stage every grid material has degree two. Denote the four top-left cells u,v,w,z in order

  u    v    d_02
  w    z    d_12
  d_20 d_21 d_22.

On an actual odd grid its five derived cells are exactly

d_02=1+u+v,   d_12=1+w+z,
d_20=1+u+w,   d_21=1+v+z,
d_22=1+u+v+w+z                                      (1)

over GF2. These are consequences of its six actual row/column equations; conversely any free four bits give its full unique odd grid.

We will enforce equality of certain cell groups using actual cubic deficit completion. Each group consists of EXACTLY three distinct grid material labels, and all grid materials are partitioned into these groups. For each group g=(p_1,p_2,p_3) add two fresh private filler labels y_g,z_g and the three actual physical rows

(p_1,y_g,z_g), (p_2,y_g,z_g), (p_3,y_g,z_g).             (2)

These enforce equality of the three cells in the raw odd chart. They also give each original grid cell its third incidence, and both new filler labels degree three. All groups use fresh distinct fillers.

The actual groups are the following.

* FREE vertex groups: for each copy c and each graph vertex i, make two groups, named X_i and Y_i for description, containing one free cell of each of its three incident edge grids. For an oriented edge i->j identify its four free cells by the intended shifted variables

u=1+X_i^c,   v=1+Y_j^c,   w=1+X_j^c,   z=1+Y_i^c.       (3)

In terms of raw groups this means the X_i group uses cell u when i is the left endpoint, or w when it is the right endpoint; the Y_i group uses z when left, or v when right. Equality is imposed for the ACTUAL cell bits themselves, so their binary complements are equal too. This is simply a partition of all free cells into groups of three since G is cubic. There are 2m groups per copy, 6m total, agreeing with 3 copies * 4a free cells = 18m incidences.
* DERIVED cross-copy groups: for each edge e and each of its five derived positions in (1), group the corresponding material labels from its three grid copies. There are 5a such groups. Every derived material appears in precisely one of these.

Thus total equality groups 6m+5a=9a. Total grid materials 3*9a=27a; new fillers 2*9a=18a; physical material count N=45a. Grid rows 3*6a=18a, equality/deficit rows 3*9a=27a; physical row count also N=45a. Every material degree three, every row has three different actual labels, all physical triples distinct. The source graph is not literally used as a hidden row variable: these are actual ordinary native row triples.

Connectivity is genuine. Each isolated grid's six row/column triples form a connected incidence component. Within one copy the free groups join grid cells of all edges incident to a vertex, hence join those edge-grid components along the connected line graph of G. Corresponding grid copies then join through their shared derived groups. Every filler material belongs to those actual connections. Thus the full incidence is connected. This family is not linear and not highgirth: filler pairs co-occur over three rows. No claim that this construction is a B2 loggirth stock without an independent lift proof.

There is also a genuine G minor in the physical incidence. Use one copy, and at vertex i take a connected branch set consisting of one filler node of its actual X_i group, its three incident deficit rows, and its three X_i free grid cells. These branch sets are disjoint for distinct vertices. For edge i->j, its two X cells u,w lie in the same first column triple of that actual grid, which gives an edge path between the corresponding branch sets through the column row node. These connector rows are distinct per edge, so contracting a suitable endpoint connection yields the graph minor. For a concrete growing-width choice take left and right vertices L_{p,q},R_{p,q} of a t-by-t torus with edges from L_{p,q} to R_{p,q},R_{p+1,q},R_{p,q+1}, t>=3. This is connected simple cubic bipartite, and contracting the matching L_{p,q}--R_{p,q} gives the toroidal grid minor. Then m=2t^2,a=3t^2,N=135t^2. Physical width grows, and the nonlinear graph equations derived below remain genuinely coupled.

## 2. Exact raw odd chart, true copy synchronization and dimensions

On the raw binary odd chart of (2), subtracting its three equations shows p_1=p_2=p_3, and the filler relation is y_g+z_g=1+p_1. Hence each group has exactly one additional independent filler bit, with equality of its three third-cell bits forced. Conversely whenever all grid cells satisfy their odd grid equations and these equality relations, any one filler bit per group with its dictated partner gives a true raw odd word.

Within each copy the free groups imply exactly the independent vertex-variable parameterization (3), initially 2m bits per copy, with each edge's remaining five cells given by (1). Compare the free cell values of another copy c=2 or3 with copy1 for one edge. Equality of its five derived cells across copies yields

Delta u+Delta v=0, Delta w+Delta z=0,
Delta u+Delta w=0, Delta v+Delta z=0,
Delta u+Delta v+Delta w+Delta z=0.

The first four say all four free differences are equal; the fifth is then redundant. In terms of (3) this is

Delta X_i=Delta Y_i=Delta X_j=Delta Y_j.

Since G is connected, for each c there is exactly one global binary difference bit h_c with

X_i^c=X_i^1+h_c, Y_i^c=Y_i^1+h_c for all vertices i,
h_1=0.

Conversely any copy1 vertex bits and any two bits h_2,h_3 determine all other free bits this way; all derived cells are unchanged because the formulas (1) involve an even number of free bits, and all equality groups then hold. Every grid is odd. Thus the full ACTUAL core odd chart has dimension 2m+2, with all those coordinates independent. Adding one arbitrary filler bit per 9a groups gives full raw odd dimension

d_GF2 = 2m+2+9a,    rank A =45a-(2m+2+9a)=36a-2m-2.       (4)

This is exact, not merely a lower-bound family of repeated words.

There is an existence-safe repeated branch h_2=h_3=0. Indeed suppose any true exact word of the whole physical inventory exists. Its restriction to copy1 grids is exact, and satisfies its free equality groups. Replacing every other copy's corresponding grid cells by the copy1 grid cell values preserves exactness of all copied grid rows/columns and the free equality groups within each copy (the actual true equalities are corresponding copies). The cross-copy derived groups are now automatically equal. Each equality group can be correctly filled with y=0, z=1+p_1 (so all three of its rows have actual count one). Hence every exact word can be mapped to an exact word in the repeated branch. Conversely a true exact repeated word is a true exact whole word. No hidden satisfying word is required to assert existence equivalence or to compute a repeated-branch solver. We do NOT claim all original exact words are repeated.

This branch synchronization can also be mechanically acquired without the original copy labels, as follows.

## 3. Blind parser of the actual repeated structure and verified map

All steps use only actual raw row/material IDs, incidence, and exact finite graph/tuple checks. They are a sufficient verified recognition algorithm, complete on the constructed family. On failure no assertion about other inputs.

### 3.1 Actual filler twin groups and grid components

Find material pairs with identical complete three-row incident support. As proved in the N45 note these are the true private twin pairs: they always occur together, their three other cell labels must agree in the odd chart, and one twin may safely be set zero and its partner chosen as one plus the common cell bit to make all three rows exact. In a proper cubic inventory with distinct physical row triples, any such distinct pair cannot share a row with another distinct twin pair (a support class size three would force the three row triples identical). In this construction the detected twin pairs are EXACTLY the 9a filler pairs. No grid cells share both their own row and column IDs with one another; across different grid cores these row IDs are distinct. No filler shares a core grid cell's support. Hence the detected groups are unambiguous.

For every twin pair record its three third-cell IDs as an actual equality group. Mechanically strip its three deficit rows and its two private filler nodes from the core graph while retaining the equality condition and exact filler backfill. Every remaining material is in exactly two remaining rows (its grid row and grid column). The remaining incidence decomposes into connected components, each with 9 cells and 6 rows, with row-intersection graph K3,3 (each row meets three other rows in precisely one cell). Verify this actual shape and take its bipartition. It yields the two genuine grid partitions (rows and cols) up to transposing and permuting within them. No known grid labels; this is just graph bipartition and actual shared material IDs. Every equality group now records three grid component IDs of its three cells, distinct in this construction.

### 3.2 Equality support multiplicities distinguish free vertex groups and derived cross-copy bundles

For each recorded equality group take its unordered set S of the three grid component IDs, and bucket equality groups by identical support S. On this family every bucket has size exactly TWO or FIVE.

* Each free vertex X/Y pair in one copy gives two equality groups with the same three edge-grid components (the three edges incident to that vertex). No other vertex in the same copy has that same edge triple: two distinct vertices of a SIMPLE graph cannot share all three incident edges (they share at most one). Different copies' grid IDs disjoint. Thus these support buckets have size exactly two.
* Each edge's five derived groups all have the identical set consisting of its three grid-copy components. Different edges give disjoint such bundles. No free support bucket can equal such a three-copy bundle, because its cells are in distinct edges of just one actual copy. Therefore these buckets have size exactly five.

Thus one can identify the five-group edge bundles and the two-group genuine vertex pairs mechanically just by actual support multiplicity. No arbitrary threshold selection or latent rank guess. Verify also that in each grid component exactly five cells belong to one such five-group bundle (its derived cross), and four remaining cells belong to two-group buckets. The construction guarantees it; a parser running on arbitrary input must check it.

Form the actual hypergraph on grid components linking three nodes only through two-group FREE support buckets. Its connected components are precisely the three whole copies: within a copy these are the incident-edge stars of connected G, and no free bucket links across copies. Compute these connected components. Verify exactly three, and every five-group bundle contains one grid in each copy. This is an actual structural distinction between a whole copy and a single grid. The raw parser can now choose a reference whole copy, e.g. smallest physical row ID.

### 3.3 Align actual grid coordinates using the five marked derived cell group IDs

Within each detected grid, its five DERIVED cells form the cross consisting of one full row and one full column of the 3-by-3 arrangement. This uniquely recognizes the marked row and the marked column (one full marked member of each bipartition; if the two bipartition classes are swapped, swap their names). Their intersection is the central marked cell, and the other two marked cells of each give disjoint two-element arm sets of actual equality group IDs. Each of the three grids in the same five-group bundle has its five marked cells bijectively labeled by those same actual equality group IDs (each derived group has exactly one cell in each of the three components).

To align a reference grid with another grid in its bundle, match the common group IDs. They must match the center to center and the two arm sets to the two arm sets; choose the transpose if necessary to align the sets, then the within-arm permutations determined by IDs. This gives a unique consistent mapping of every row and column and hence all nine grid material cells, including the four unmarked free cells at intersections of corresponding unmarked rows and cols. Uniqueness follows because the center ID fixes the marked row/col intersection, each group ID on one marked line fixes its unmarked parallel coordinate across the other direction, and the two disjoint arm sets distinguish whether to swap the bipartition. Verify the actual resulting bijection maps every core row/column triple to one in the target and fixes correspondence of all five derived group IDs. If arbitrary input does not satisfy shape/ID checks, do not force an alignment.

Putting these bundle alignments together, there is a genuine bijective map from ALL core cells and rows of the reference copy to each other copy. Check the actual free-group correspondence: mapping the three cell IDs of each reference free equality group must give exactly one real free equality group in the other copy (and all target free groups covered). This is true here by (3) and the actual derived-coordinate alignment. It can be directly tested based on raw cell IDs with no graph labels. Importantly just matching each grid's derived values would be insufficient for global repetition unless these free equality correspondences were also verified; we explicitly check them.

After those checks the existence-safe repetition argument of Section 2 is valid directly from the recovered raw structure. Given any original exact word, take its reference-copy cells; map them via these actual verified bijections to the other copies. Each copied grid row is true exact, every copied free group has equal third bits because its corresponding reference group did, and each cross-copy derived group has equal third bits by matched IDs. All private equality rows can be exactly backfilled. This proves actual original exact feasibility iff the mechanically defined repeated branch has a true exact word. Thus one may impose the corresponding actual linear equality constraints between free cells of the three copies as existence-safe pins, or simply solve one copy and use the stored readout map. No hidden target values or arbitrary affine alias assumptions. The repeated chart after private filler elimination has dimension 2m by (4), recovered from groups.

This parser is polynomial time on actual raw incidence. Every identity and final row can be verified. It is not a promised recognizer of an arbitrary different compiler or of highgirth lifts of this lowgirth construction.

## 4. Actual parity-compressed coupled graph equations

The raw parser recovers every 3-by-3 grid as above. For each one, independently apply the N45 true parity-safe compression: its three row-defect events and three column-defect events have no exactly-two occupation (two full rows imply all three columns full), and row/column total defect counts agree. Thus one of the row-triple parity equations is equivalent to all six original grid rows exact. Verify actual row group shapes or actual joint chart profiles if desired; no invented events. On the repeated branch only one corresponding grid in each three-grid bundle needs this equation, since the stored copier preserves every row in all copies.

Identify the two actual free equality-group support buckets meeting a given grid in each copy. Each consists of two actual equality groups (the paired X,Y vertex roles). Verify those two free-cell positions for each bucket lie at opposite corners of the unmarked top-left two-by-two subarray (after marking the derived cross). This is true by (3). In any 3-by-3 grid, after shifting all four free cells by one, write those four shifted readouts U,V,W,Z in the 2-by-2 arrangement. Its actual compressed polynomial is 1+U Z+W V, as proved in N45, i.e. one product for each diagonal opposite pair. Thus independently of how the recovered two roles within a vertex bucket are numbered, the compressed equation of the grid between buckets i,j is

f_i+f_j=1,      f_i=X_i Y_i,                                (5)

where X_i,Y_i are one plus the corresponding actual free group bits. This identifies the genuine recovered simple cubic bipartite graph: vertices are the two-group support buckets within chosen copy, edges are its grids between the two opposite-corner buckets. Verify proper distinct endpoints, connectedness, cubicity and bipartiteness (all true for the constructed family). No need to know original orientation or labels; transpose/permutation of the grid might exchange the two diagonal products but does not change (5).

Every assignment of these 2m actual vertex bits determines all free cell values in the reference copy, the derived cells by its true odd equations (1), and hence the entire synchronized raw odd chart with safe fillers. Conversely every such chart profile corresponds to those vertex bits. This is the actual complete reduced nonlinear equation system, not a subset of necessary equations. Each equation (5) is rank-four polar before global constraints are solved. It genuinely couples two different vertex product states; the physical graph connections were not solely spectator factors. All original row constraints still enforced by true parity equivalence and copier/filler backfills.

## 5. Exact word solving, counts and true algebraic separation

The direct graph solver is simple: choose either checkerboard image profile f on the recovered connected bipartite graph. For each vertex independently choose a genuine binary pair with product f_i (three choices for f=0, one for f=1). Use those to fill the actual reference grids, derived cells, copies and private fillers; check EVERY original integer row sum is one. The purpose of the following algebraic analysis is to verify what the true parity compression now enables across the previous rank-two boundary, not to imply the graph needs a difficult solver.

### 5.1 Exact full true-word count including nonrepeated branches

On any original raw chart profile, define f_i=X_i^1 Y_i^1. Exact copy1 core requires f_i+f_j=1 on every graph edge. Connected bipartite cubic graph has exactly two checkerboard f profiles, and each has m/2 vertices of f=0, m/2 of f=1. Thus exactly 2*3^(m/2) choices of the true 2m copy1 quotient bits solve its core equations.

For another copy with global difference h_c=1, its product is

f_i^c=(X_i^1+1)(Y_i^1+1)=f_i+X_i^1+Y_i^1+1.

If both that copy and reference are exact, subtract their equations (5) on each edge: s_i+s_j=0, s_i=X_i^1+Y_i^1. Hence s_i is globally constant by graph connectivity. If s=1 then all f_i=0, violating any edge equation. Thus s=0, i.e. X_i^1=Y_i^1 at every vertex. Then f_i=X_i^1, so exactly two checkerboard assignments to these equal bits are possible, and they indeed also make all shifted-copy products satisfy (5) (they simply complement f on all vertices). If either h_2 or h_3 is one, these are precisely the allowed two reference assignments; each of the three nonzero h patterns works for them. If h_2=h_3=0, every reference exact choice extends. Thus exact core profile count of the full three-copy odd chart, including all nonrepeated exact words, is

T_core = 2*3^(m/2)+6.                                      (6)

In every exact core assignment each of its 3a grids is a permutation matrix and hence has exactly three selected grid materials. There are 9a selected core material occurrences total. Their equality groups each consist of exactly three equal cell bits, so exactly 3a of the 9a groups have cell bit one and 6a have cell bit zero. For a group with selected common cell bit one, its filler pair must be both zero; for one with common cell bit zero, exactly one filler selected, two choices. All pairs independent as they occur only in their own three rows. Therefore each exact core profile has exactly 2^(6a) genuine full physical filler choices. The full physical exact word count of the actual inventory is

(2*3^(m/2)+6) * 2^(6a).                                   (7)

For the repeated branch alone it is the same with T_core=2*3^(m/2), before optionally choosing canonical twin-zero representatives. This distinction matters: copy synchronization is existence-safe, not all-target equality. Similarly canonical private pin removes multiplicity while preserving existence and true backfill.

For the smallest convenient connected cubic bipartite G=K3,3 (m6,a9), the actual inventory has N405, raw odd nullity95 and rank310 by (4), exactly 2^14 reduced core odd profiles, 54 repeated exact core profiles and 60 full exact core profiles. Full exact count 60*2^54. These are analytic control values for independent replay; no numerical result inferred without actual checking.

### 5.2 Direct native rank-two centroid remains coarse, but true compressed chart has overlapping domain factor structure

Before parity compression, the direct native rank-two boundary applies. In the repeated branch with fillers canonically receded, all active raw grid readouts remain rank-two row polar planes. Within an edge grid's four free variables, the first two raw grid row planes connect X_i with Y_j and X_j with Y_i; the first two column planes connect X_i with X_j and Y_j with Y_i; these four planes alone tie all four free normal directions in the actual normal-plane component graph. Since G connected these raw plane components join all 2m free normal directions. Thus the direct matroid plane decomposition is one component and the raw full tensor centroid scalar, and no simultaneous polar-orthogonal domain split refines that raw component by the prior exact rank-two theorem. This statement is about the actual synchronized core branch only; we need not analyze arbitrary extra branches.

After the true parity replacement, the independent polynomial equations are exactly (5), of degree two with genuine rank-four per edge. Let D be the binary graph incidence row matrix on the f_i bits. Since G connected its kernel is span of allones, rank m-1, and its columns g_i in any actual independent output row basis are nonzero distinct with unique full dependence sum_i g_i=0. The target image equation D f=1 is consistent because G is bipartite, so the compressed actual polynomial span has independent rank m-1 (distinct x_i y_i monomials, row dependencies annihilate the constants). The full vector-valued polar is

B(u,v)=sum_i g_i B_i(u_i,v_i),

with each B_i a nondegenerate alternating scalar form on the true two-dimensional vertex tangent domain. Output span full, common radical zero. The prior full-circuit D4 pencil analysis applies EXACTLY to this actual direct native compressed chart: any linked tensor centroid element preserves each vertex block (cross test B(Au_i,v_j)=0 and local nondegeneracy), acts by its own scalar, and the unique full output column dependence forces those scalars all equal. Hence full centroid is scalar only. We do not claim centroid idempotent splitting alone solves it.

Nevertheless a verified scalar-reference pencil over F of polynomial cardinality acquires the genuine vertex polar domain spaces with overlapping output columns. A random actual combination lambda of scalar polars is nondegenerate as long as every lambda(g_i) is nonzero; each g_i!=0, so union bound gives success >=1-m/|F| for |F|>=4*2m. Conditional on this, the actual self-adjoint operators B_0^{-1} B_j restrict to scalar (g_i)_j/lambda(g_i) on each vertex space. Their joint scalar profiles distinct because the binary g_i are distinct nonproportional columns. The verified simultaneous-eigenspace algorithm (or full associative-center version) recovers these vertex spaces over F, and they descend to binary (or use the automatic Frobenius/adjoint orbit theorem). This holds after any actual binary affine coordinate mixing in the compressed chart. Each true local image menu is exactly {0,g_i}, rank-one affine, and global sum Gaussian recovers the same actual checkerboard condition. Reconstruction uses all original physical rows.

This is a strict illustration of an algebraic backend improvement enabled by TRUE PARITY replacement on a scalable actual raw native family. The earlier raw-rank-two boundary is not violated: its full individual row constraint span was deliberately changed by a verified Boolean-equivalent compression, which can raise original scalar polar ranks and alter domain factor possibilities. For this easy graph family, the direct recovered checkerboard solver is of course simpler; no claim of speed over every known solver. The point is genuine native acquisition of higher-rank actual equivalent equations whose hidden factor language is not the raw normal-plane language, even with physical graph width growing.

## 6. Scope, verification and limitations

The physical inventory has exact counts and complete actual odd-chart/word backfills, and the raw-only parser verifies its twin support, grid shape, support multiplicities, copy components, marked cross alignment and whole-copy equality correspondence before using existence-safe synchronization. True grid parity equivalences and all original row sums are checked on acceptance. No hidden target, no guessed source graph labels or unverified equivalence.

This is a connected proper cubic pair-sharing lowgirth family. No assertion that its raw parser continues after arbitrary lifts (which may erase literal twin incidences), that any rank-safe loggirth lift has the requisite full odd chart/fiber properties, or that arbitrary highgirth native inventories admit helpful parity-safe groups. Such transfer needs independent true lift and blind quotient proof. No generic rank compression, fixed-gap reduction, SAT hardness claim or NP inclusion follows.