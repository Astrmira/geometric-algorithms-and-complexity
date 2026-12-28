# Complete recognition of all-simple-cycle unit color transfers by total-unimodularity tests; saturated matching count sets and true native cubic optimum

Frozen 2026-12-28, C4. This is a new verified combinatorial/algebraic acquisition on an actual colored bipartite graph underlying a native positive-row matching chart. It recognizes in polynomial time the strong property that **every simple graph cycle changes color counts by zero or a single unit transfer**; not just a supplied small count rank or matching basis. The property implies genuine simultaneous integer exchange of all attainable perfect-matching counts, saturation, and exact convex separable integer color objective optimization by an explicit bipartite matching LP and self-reduction. Strict actual native simple/proper cubic connected family has linear actual active-color variation rank, so the gain is not count-rank compression. No generic raw row-partition, cycle-property, growing-girth or complexity inclusion assertion. A distinct weighted local response-menu theorem will be separate.

Attribution: the positive-row matching chart and tight dual are established in earlier native matching/dual notes; the unit-exchange/saturation setting is classical M-convex/discrete base-polytope theory (Kazuo Murota, *Convexity and Steinitz's Exchange Property*, Adv. Math. 124 (1996), DOI https://doi.org/10.1006/aima.1996.0084). We give a direct finite exchange and variance proof for the exact saturation and convex cost statements. Polynomial TU recognition is established, e.g. Klaus Truemper's primary paper, *A decomposition theory for matroids. V. Testing of matrix total unimodularity*, J. Combin. Theory B, 1990, DOI https://doi.org/10.1016/0095-8956(90)90030-4, building on Seymour's fundamental regular matroid decomposition. The new bridge is the exact O(q^2) augmented-incidence maximal-minor reduction of all-unit-cycle color transfer, not a new TU algorithm.

## 1. Actual colored bipartite matching interface and the strong cycle property

Let H=(L∪R,E) be a finite bipartite multigraph, each edge with one actual color in [q]. Parallel edges retain distinct actual material labels; loops absent in a bipartite graph. The theorem may operate on any such graph (including disconnected). Orient every edge from L to R. For a perfect matching M let the integer color vector c(M) have coordinate c_j(M)=# selected actual edges of color j. Its total equals |M|, the fixed matching size, and coordinates are genuine counts.

For an actual simple undirected cycle C (including a length-two multigraph cycle of distinct parallel edges), traverse it in either direction and let its signed color gain be

    Delta_C = sum_{e along traversal} sign(e) e_{color(e)} in Z^q,

where sign(e)=+1 if traversal follows the fixed L-to-R orientation, -1 otherwise. Signs alternate on a bipartite cycle; reversing traversal negates Delta. Thus sum_j Delta_C[j]=0. This is exactly the color-count difference between the two alternating half-edge sets of that cycle, up to choice of orientation.

Our strong verified property U is

    every simple cycle has Delta_C=0 or Delta_C=e_j-e_i
                               for distinct actual colors i,j.          (U)

It is stronger than requiring this only on cycles occurring in the symmetric difference of actual perfect matchings. That distinction is explicit: our polynomial recognition below checks **all simple graph cycles**, not just nice/extendible cycles. Rejection of U gives no inference that the attainable count set is not M-convex, that the native source is NO, or that any solver fails.

## 2. Complete polynomial acquisition of U by augmented incidence tests

### 2.1 Reduce vector root condition to scalar color subsets of size at most two

For an integer vector Delta with total zero, the following are equivalent:

* Delta is zero or a coordinate root e_j-e_i;
* for every subset S of colors with one or two distinct members, |sum_{j in S} Delta_j|<=1.

One direction immediate. If the second holds, each singleton yields coordinate in {-1,0,1}. If not zero or a single plus/minus pair, there must be at least two +1 coordinates (and equally many -1) because total zero. Their pair violates the bound. Conversely any coefficient of magnitude>=2 already violates a singleton. This gives exactly O(q^2) tests; no exponential subsets of colors.

For a fixed S define actual scalar marking w_S(e)=1 if color(e) in S, else0. Its signed circulation gain on cycle C is precisely sum_{j in S} Delta_C[j]. It remains to decide whether every simple cycle's scalar gain has absolute at most one. We give exact polynomial acquisition on arbitrary finite directed orientations, specialized above to bipartite orientations.

### 2.2 Augmented oriented incidence maximal minors

Let D be the oriented vertex-edge incidence of H (entry -1 at tail,+1 at head). Remove one actual root vertex row per connected component to obtain D' with full row rank r=|V(H)|-c, where c is number of components (including isolated vertices). This is an integer matrix; a spanning-forest column basis gives a square r by r matrix of determinant ±1, by the usual leaf elimination of oriented incidence forest.

For the actual scalar w=w_S form A=[D';w], appending one row. If rank A=r, w lies in the rational row span of D'. Every signed cycle vector is in ker D', so its gain w z=0. This is the conservative case; pass without further test. Conversely, if every simple cycle gain zero, simple cycle vectors span ker D' (e.g. fundamental circuits of a spanning forest), so w annihilates it and lies in row span. Thus rank test handles exactly conservative gains.

Otherwise rank A=r+1. We prove that its maximal (r+1)-column minor absolute values, including zeros, have maximum precisely the maximum absolute scalar gain over actual simple cycles in H.

Take any (r+1)-element set J of actual edge columns. If D'_J rank<r then A_J rank<=r, so determinant zero. If D'_J rank=r, the selected spanning subgraph (on all original vertices) is connected within each original component: incidence rank of the selected subgraph equals number of vertices minus its connected-component count, and removing one row per original component does not change that incidence rank because its removed row remains the negative sum of the other original component rows. Reaching r thus requires no additional disconnected component. With r+1 edges it has cyclomatic number exactly one across all components, i.e. one component has exactly a single simple cycle, every other component is a tree (or isolated original component). This remains correct for parallel two-edge cycles. Let C be that unique cycle and remove one of its edges e0. The other r edges are a spanning forest, giving D' determinant ±1. The signed cycle vector has coefficient ±1 on e0 and on every other edge in C, zero elsewhere. Replace the e0 column in A_J by its signed sum with the others to produce that actual cycle circulation: determinant changes at most by the sign of its e0 coefficient, and top incidence block of the replaced column is zero. Expanding along this column therefore gives

    |det A_J| = |w signed-sum along C|.

Conversely every actual simple cycle C extends to such a spanning unicyclic J: first take C minus one edge, which is a forest, extend it to a spanning forest of the original components, then add the removed cycle edge. The selected graph has exactly that one cycle, and the same determinant identity holds. Thus

    max_{|J|=r+1} |det A_J|
               = max_{simple cycle C} |gain_w(C)|.             (2)

This covers disconnected and isolated vertices, signs, parallel edges, and conservative rank case separately. We do not need to enumerate simple cycles or all maximal minors in the algorithm.

### 2.3 Normalize one actual unit basis and decide TU

Find any r+1 independent columns B of A by exact rational Gaussian elimination. Its determinant is a nonzero integer. If absolute value >1, reject the scalar bound immediately by (2). Otherwise det B=±1; B^{-1} is integral by adjugate formula. Normalize

    G=B^{-1} A,

which contains an (r+1) by (r+1) identity basis on those actual columns. Maximal minor determinants of G have the same absolute values as those of A, because det B=±1.

**All maximal minors of G have absolute at most one iff G is totally unimodular.** TU implies the maximal condition. Conversely, take any square submatrix of G on row set I and equally sized column set J. If a column in J is one of the chosen identity columns whose unit position lies outside I, its restricted column vanishes and determinant is zero. Otherwise append all identity columns for row positions not in I; none already occur in J. The square submatrix extends to a full-row square minor with those unit columns. Expansion along the added identity columns gives its determinant up to sign exactly the original subminor. Thus the maximal bound implies every square subminor bounded by one. This proof handles also empty minors and unit columns already inside I.

Use the established polynomial exact TU recognition algorithm on G (after first checking integer entries outside {-1,0,1} can reject). Exact row basis encoding and all inverse entries have polynomial bit bounds by standard determinant/Hadamard estimates for the input integer matrices. Therefore for each scalar marking S, at most one polynomial TU recognition call decides the simple-cycle gain bound. In the conservative rank-r case no TU call needed. Combining §2.1 yields deterministic polynomial recognition of property U on the actual colored bipartite graph, with O(q^2) scalar tests/normalizations/TU calls. It is a complete recognition of this **strong all-simple-cycle property**, not necessarily of the weaker matching-only exchange property, which could hold on a rejected graph. No claimed universal satisfaction on raw high-girth inputs.

## 3. Genuine perfect matching count simultaneous exchange and saturation

Suppose U holds. It suffices for the following proof that all alternating cycles in symmetric differences of actual perfect matchings have zero or unit gain; U certifies that computationally. Let M,N be any actual perfect matchings in H. Their symmetric difference decomposes into disjoint actual alternating cycles (including possible parallel two-edge cycles), and toggling any subset of these cycles preserves both perfect matchings. Ignore zero-gain cycles. For every remaining cycle let its color count change when toggled from M toward N be -e_i+e_j. In a directed multigraph on actual colors put one arc i→j for each such actual disjoint cycle. Then

    sum arcs(-e_i+e_j) = c(N)-c(M).

For any surplus color i with c_i(M)>c_i(N), its outgoing-minus-incoming color-arc divergence is positive. There is a directed path from i to some deficit color j with c_j(M)<c_j(N). To prove, let S be colors reachable from i; if none is a deficit, all divergences on S nonnegative and i positive, but there are no outgoing arcs from S, so total divergence of S equals minus incoming crossing arcs and is <=0, contradiction. Choose a simple directed path to one such j. Its arcs correspond to distinct actual disjoint alternating cycles; toggle all those cycles in both M and N. The net gain telescopes to -e_i+e_j in M and the opposite in N. Thus two actual perfect matchings M',N' exist with

    c(M')=c(M)-e_i+e_j,
    c(N')=c(N)+e_i-e_j.                                       (3)

This is genuine simultaneous M-convex integer exchange of the attainable count set C={c(M):M actual perfect matching}; no invented intermediate count vectors or hull approximation. It is the standard strong exchange form of a discrete base polyhedron/M-convex set.

### 3.1 Direct saturation proof and stronger box-mixture property

We give a short elementary argument rather than rely solely on a named discrete convex theorem.

For any z in conv(C) (not necessarily integer), choose a law on the finite C realizing mean z and minimizing expected squared Euclidean distance to z among such laws. The feasible law simplex intersection is compact, so a minimizer exists. Suppose two positive-mass actual count vectors x,y in its support differ in some coordinate i by at least two, say x_i-y_i>=2. By (3) there is deficit j with y_j-x_j>=1 and two count vectors x'=x-e_i+e_j, y'=y+e_i-e_j in C. Move equal small positive mass from x and y to x' and y'. Total probability and mean preserved. The change of the two squared terms is

    ||x'-z||²+||y'-z||²-||x-z||²-||y-z||²
       = -2[(x_i-y_i)+(y_j-x_j)-2] <= -2.

This strictly improves the law, contradiction. Therefore, in a minimizing law each coordinate varies across support by at most one. Since all counts integral and mean z, every supported x has

    floor(z_i)<=x_i<=ceil(z_i) for each i.                     (4)

If z_i integer, that coordinate must be exactly z_i (a convex combination of two consecutive distinct integers with positive weights cannot have an intermediate integer mean). Thus every integer z in conv(C) is itself an attained count vector. This is exact saturation. More generally (4) proves the box-mixture property, with an actual law over attainable counts. No low-dimensional assumption.

### 3.2 Actual separable convex cost with integer breakpoints

Let phi_i be any real convex piecewise-linear function with breakpoints only at integers on the actual finite count range, e.g. nonnegative weighted absolute deviations from a specified integer target. A sum Phi(c)=sum_i phi_i(c_i) is affine on the product of the coordinate intervals [floor(z_i),ceil(z_i)]. The exact support law (4) has mean z, so expected Phi(x)=Phi(z). Some actual x in C therefore has Phi(x)<=Phi(z). Hence optimizing this convex extension over conv(C) has the same minimum as optimizing over actual integer matching counts. This is a consequence of the box-mixture property, not the false general claim that convex functions attain their minima at vertices. It gives actual convex soft objective optimization on the same measured cycle structure.

## 4. Deterministic LP oracle and actual matching self-reduction

For a bipartite graph H, the usual perfect matching polytope is described exactly by x_e>=0 and sum_{e at v} x_e=1 for every actual vertex, with integral vertices. This follows from the oriented bipartite incidence TU system (or classical bipartite matching theorem), valid for parallel labeled edges. The actual linear color map x→c projects it onto exactly conv(C). If no perfect matching, detect infeasible vertex system; the following assumes nonempty.

Given a specified integer target vector z, solve this explicit exact rational LP with added actual linear color equations c=z. Under verified U, saturation above gives an actual perfect matching with those counts iff the LP is feasible. This does not claim that the extended LP's whole feasible polytope in edge variables is itself integral; existence of one true matching follows from color saturation and bipartite hull exactness.

For convex separable color cost with integer breakpoints and explicit rational marginal slopes, use the standard explicit epigraph LP (for absolute deviation, t_i>=c_i-z_i, t_i>=z_i-c_i, minimize weighted sum t_i). Its optimum equals the exact matching color optimum by §3.2. This may be useful when target not attainable in general colored graphs satisfying U with nonuniform demands. It also handles exact target as a feasibility test.

To produce an actual matching rather than a fractional solution, use edge-deletion self-reduction. Keep original color map and target or optimal objective bound. Try deleting each actual labeled graph edge, solving the corresponding LP again on remaining edges. If still feasible at the target/bound, permanently delete that edge. Property U is inherited by any edge deletion or component split, since remaining simple cycles were original ones with the same colors and signs. Thus each feasible reduced LP still certifies an actual matching at the specified count/optimum. At termination the remaining edge set is inclusion-minimal preserving existence, and equals one actual perfect matching: if any surviving edge did not belong to some preserved genuine matching, deleting it would have remained feasible and hence would not survive. This argument is valid after subsequent deletions because underlying true feasibility is monotone. Verify vertex coverage and true color counts/actual cost on the returned matching. There are at most |E|+1 polynomial exact LPs. No low color rank and no enumeration of all color profiles. All signs in U use the original bipartite orientation; removing edges keeps them.

## 5. Actual native cubic B2 positive-row chart and decisive YES certificate

Suppose the original verified physical inventory has N material variables and N distinct proper rows, each row contains exactly three distinct material IDs and each material occurs in exactly three distinct rows. Suppose additionally a verified actual row partition Z,R+ puts **exactly one** incidence of every material in Z and its other two in R+. Each material becomes one labeled edge of H between its two positive rows, colored by its one Z row. Verify H bipartite. Its positive rows have degree3. Each actual color class (Z row) comprises exactly three actual edges. Counting incidences gives |Z|=N/3, |R+|=2N/3; each actual perfect matching of H selects N/3 material edges. This is the known positive-row dual chart (uniform dual weight1/2 on R+,0 on Z; each material incident dual sum1). Exact original physical word is precisely a perfect matching of H with every color count one. No claim all raw inventories admit such a recognizable row partition; it must be given or mechanically acquired and verified by some independent method.

The verified all-cycle property U has a particularly strong consequence in this genuine cubic setting: the uniform fractional matching assigning 1/3 to each actual H edge satisfies every degree-three positive row exactly one, and every three-edge color row count exactly one. Therefore target color vector 1 is always in conv(C) by bipartite perfect matching hull exactness. If U passes, saturation **guarantees a genuine exact YES word**, independent of color rank. The algorithm §4 produces it in deterministic polynomial time from the verified actual row chart. Hence there cannot be an exact NO native member under all these verified premises; rejection of U is not evidence of NO. This is a genuine structural sufficient YES acquisition, not a universal raw solver.

For more general accepted matching charts with target/color penalties other than the cubic uniform case, §4 supplies exact convex cost optimization as stated. For any actual perfect matching of this cubic H, the true physical excess only occurs on Z rows, since all R+ rows exact. Its deviation F=sum_Z |c_g-1|=2E_exc, where E_exc=sum_g(c_g-1)_+ equals the number of empty color rows (total counts |Z|). To legalize, delete exactly c_g-1 selected materials from every overfull color row g. Each selected material belongs to its own unique actual color row and to two positive vertices, which had its unique selected incident matching edge. These deletions therefore create exactly 2E_exc newly uncovered positive rows and leave exactly the original E_exc empty Z rows, all other rows legal. Final physical uncovered D=3E_exc=3F/2, with selected count N/3-E_exc. No generic legal packing optimum claim; this exact trim relation is for this positive-row matching chart. In the U-accepted cubic case F=0 by above.

## 6. Strict actual proper/simple cubic connected family, linear active-color variation rank

We construct two finite bipartite multigraph blocks explicitly. In each, edges are actual distinct material labels; parallel edges are allowed in H but no physical row repeats the same scope. Physical high girth is not claimed (some parallel pairs create short Berge cycles).

### Block A

Two left vertices 0,1, two right vertices 2,3. Six ordered actual edges and their local color slots:

    edges:  (0,2),(0,2),(0,3),(1,2),(1,3),(1,3)
    colors:   0     0     1     2     1     2.

All three colors are active and occur twice each. Every vertex degree3. There are exactly five actual perfect matchings: four choices pairing the two parallel edges on each diagonal, and one cross pair. Their color-subset responses are exactly {0,1},{0,2},{1,2}. No local duplicate color in any such matching. There are six simple multigraph cycles: the two parallel 2-cycles and four 4-cycles selecting the cross edges and one edge from each diagonal. Their signed color deltas, up to orientation, are

    (0,0,0), (1,0,-1), (1,-1,0), (1,0,-1), (1,-1,0), (0,1,-1).

All roots/zero.

### Block B

Three left vertices 0,1,2 and right vertices 3,4,5. Nine ordered actual edges and their local colors:

    edges:  (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)
    colors:   0     0     1     0     2     2     3     4     2.

Colors 0 and 2 deliberately private (each three edges but neither is a vertex star); colors 1,3,4 active (each one edge). This avoids the duplicate-physical-row problem that would occur if a private Z color were the entire star of a positive vertex. Every vertex degree3, and no two positive vertices have identical whole edge scopes. There are eight actual perfect matchings. Among those selecting each of the two private colors exactly one, every singleton active choice {1},{3},{4} is attainable; these are exactly the boundary choices because remaining selected count one. The replay enumerates all eight actual matchings, not infer from a latent graph type.

All ten actual simple cycles in this multigraph have signed color deltas, up to orientation,

    (0,0,0,0,0),
    (1,-1,0,0,0),
    (-1,0,0,1,0), (0,-1,0,1,0),
    (-1,0,0,0,1), (0,-1,0,0,1),
    (1,-1,0,0,0),
    (1,0,0,-1,0), (1,0,0,0,-1),
    (0,0,0,1,-1).

These are explicit finite cycle controls (the script enumerates every simple vertex cycle with distinct actual edge IDs, including parallel length2; duplicate orientation/rotation identified by edge set). Every listed gain satisfies U.

### Assemble arbitrary large connected color interaction

Take any connected simple cubic bipartite interaction graph Gamma between t A-nodes and t B-nodes. For an unbounded-width family, take A_{i,j},B_{i,j} on an m by m torus, m>=3, with three edges from each A_{i,j} to B_{i,j},B_{i-1,j},B_{i,j-1}; t=m². It is connected simple cubic bipartite; contracting each A_{i,j}−B_{i,j} recovers the ordinary torus grid, so interaction width unbounded. The interaction graph is an incidence construction, not the positive-row graph H itself.

At each A-node place one block A, assigning its three distinct local active colors to the three actual incident Gamma edge IDs. At each B-node place one block B, assigning its three active singleton colors to precisely its three incident Gamma edge IDs; keep its two private colors unique to that block. Globally each active color comprises exactly two actual material edges of its A-block and one of its B-block, total3. Each private color comprises three edges of its own B-block. Construct actual physical inventory with all H positive vertices as rows and one actual additional Z-row per color: every material edge has its two distinct H endpoints and its own color row.

Counts: positive rows 4t+6t=10t, colors/zero rows 3t active+2t private=5t, total rows15t. Material edges 6t+9t=15t. Every material exactly three distinct row incidences, every row exactly three distinct materials. Positive rows proper distinct within each block (no two vertices share all three edges), and across blocks disjoint. Active zero rows have material incidences across two different blocks, hence cannot equal a positive row. Private Z rows are the explicitly non-star color triples in B, so also cannot equal any positive row. Distinct zero colors partition material IDs, so never duplicate. Hence the full inventory is true simple/proper cubic at the base level. Actual incidence connected because each H block connected and shared color rows connect their corresponding A/B blocks along connected Gamma. It has short cycles from parallel edges; no growing-girth claim, and a later lift may create long alternating cycles with larger gains, so no unproved lift transfer.

Every simple cycle of H lies wholly in one finite A or B block (H here is disjoint union of the positive-row blocks). Its color gain is a relabeling of the finite root/zero list above. Thus the complete U property holds globally. The uniform 1/3 matching LP and target saturation already prove exact native YES. One can also construct an actual exact word directly: select any perfect matching in Gamma (exists for cubic bipartite). At each A-block omit the active color of that Gamma matching edge and choose the other two in an actual perfect matching of the block; at each B-block choose the active singleton of its Gamma matching edge and exactly one of each private color. All active colors then chosen exactly once globally, all private colors exactly once, all positive rows exact. This direct family is not used to weaken the general polynomial acquisition proof; it supplies true independent physical examples and indicates the component response structure.

**Actual high color variation rank.** Restrict to actual H perfect matchings choosing each private color exactly once and boundary colors locally distinct (true nonempty response family). Within each A or B block all of its three active-label response choices are attainable and differ by any unit transfer between its incident active colors. Hold all other blocks' local matchings fixed while making such an exchange; this gives true global count differences on active colors with every private count unchanged. The graph on the 3t active color labels joining colors incident to a common Gamma node is connected (Gamma connected; this is its line-graph adjacency). Thus these actual root differences span the full zero-sum subspace of dimension 3t-1 on active colors (spanning-tree differences furnish independent directions). All such restricted counts have total active count3t, so the active response variation rank is exactly 3t-1, linear in physical N=15t. The complete count family can only have higher total rank. This is not a low-color-rank approximation or a family with only a bounded number of variable colors.

This explicit base family is an actual connected native simple/proper cubic accepted structure (low girth). The algorithm assumes verified positive/color row partition; it is supplied by construction here, not claimed blind acquisition from generic raw native rows. This is a nontrivial high-rank structural condition for exact matching count saturation; the next weighted local menu route may cover cases failing it.

## 7. Immutable exact finite controls

Standalone exact JavaScript replay:

    c4-abstract-native-colored-bipartite-matching-all-simple-cycle-unit-transfer-augmented-incidence-maximal-minors-TU-cubic-135-exact-replay-20261228.js

For each of the fixed A,B blocks, enumerate every actual simple cycle with distinct edge IDs; compute all color deltas. For every actual color singleton/pair marking S, construct the reduced oriented incidence and append the scalar row; exhaustively evaluate all maximal minors by exact integer Bareiss determinant. Compare maximum absolute determinant to the maximum absolute scalar gain over the independently enumerated simple cycles. If a nonzero unit basis acquired, normalize by Cramer determinants and exhaustively test **all square subminors** for TU as an independent tiny realization of the general normalization step. (The general theorem calls the established polynomial TU recognizer rather than enumerating subminors.) Also include one fixed bad B color variant on the same actual graph with colors [0,0,1,1,2,3,0,4,1], private labels0,1, active2,3,4. It has maximum gain3 and fails 11 scalar tests, showing our recognizer rejects a real altered color dictionary; no source NO inferred.

Exact results:

|block|simple cycles|maximum scalar gain across singleton/pairs|normalized square-subminor comparisons|U|
|---|---:|---:|---:|---|
|A|6|1|1254|PASS|
|B|10|1|70056|PASS|
|bad B variant|10|3|75060|REJECT|

All 6+15+15=36 scalar maximal-minor/cycle gain equality comparisons and all performed subminor checks agree with the theorem. A and B have 5 and8 actual perfect matchings, with actual distinct private-satisfied boundary menus of sizes3 and3. The bad B variant boundary menu is a singleton, useful later as an example of a local matroid response despite rejection of strong U.

Finally build one fixed m=3 interaction torus, t=9, actual native inventory N=135 with 90 positive rows,45 color rows (27 active colors). Verify all 135 actual rows are proper triples, distinct as material sets, each actual material degree3 and exactly one color incidence, full incidence connected. Verify active color co-occurrence graph connected and the proven family construction gives actual active variation rank26. A direct verified local matching choice using the specified Gamma matching covers all 135 actual original rows exactly with 45 selected materials. The replay is a finite independent control, not a general implementation of exact LP/TU polynomial algorithms or a blind row-partition solver. No high-girth claim; no hardness or NP inclusion.

## 8. Limitations

The all-simple-cycle U property has a deterministic complete recognizer for that strong condition, by O(q²) actual augmented incidence normalization/TU tests. It implies true simultaneous M-convex color exchange among perfect matchings, exact integer target saturation and convex separable cost optimization via ordinary bipartite matching LP and verified self-reduction. On the actual verified native 1-Z+2-positive cubic chart, it certifies and produces YES with no small color variation rank requirement. It is stronger than necessary and can reject physical YES instances (some color delta cycles may not be extendible or the count set could still be saturated by other structure). No generic acquisition of the row partition or U on arbitrary B2/high-girth inputs, no growing-girth transfer from the strict low-girth family, no generic NP inclusion or solver lower bound.
