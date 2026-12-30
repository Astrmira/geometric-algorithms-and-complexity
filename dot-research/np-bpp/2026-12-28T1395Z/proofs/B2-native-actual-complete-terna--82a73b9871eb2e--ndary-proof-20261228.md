# Intrinsic incidence cycle rank of a complete ternary normal basis: exact weighted odd tree DP and ANY-basis expander obstruction

2026-12-28 C7. Deterministic exact FPT weighted phase solver from a measured intrinsic relation-space parameter, not target-specific row factors or a supplied treewidth order. In complete ternary normal presentations the parameter is basis invariant. Root's actual paired residual bank numbers give b=14 for measured NO and b=0 on further-saturated YES. Separate strict actual positive 3-color expander shows no generic small parameter/width even allowing ANY ternary basis, after ALL sound necessary unary/affine pins. This explains why measured local decomposition succeeds on the fixed stock but cannot be assumed universal. Nonlinear correspondence graph solver can bypass the counterexample. No raw rerun, no generic B2 result.

## 1. Actual complete relation bank and exact weighted odd objective

Start with verified affine odd chart of original actual proper square cubic A (N divisible3), parameter z in GF2^d independent, material bits x_i=a_i+ell_i·z. Current chart may have necessary target-preserving affine pins or verified existence-safe canonical restriction; clearly state coverage. All original physical rows parity odd for every phase. Aggregate DISTINCT NONZERO actual normals S={l_1,...,l_s} including labels of zero NET objective coefficient (still needed for complete dependencies). Zero normals are constants, repeated signed readouts retain actual counts. Actual normals span dual chart space dimension d. Let

    R = ker_GF2 [l_1 ... l_s] ⊂ GF2^s

be full linear relation kernel, dimension r=s−d. Every nonzero relation has support size>=3 (no zero/duplicate labels). Measured premise: R spanned by weight3 relations, with explicit ternary generator bank (e.g. projected actual row triples after pins, or all actual distinct normal zero-sum triples acquired by pair hash). Verify exact relation rank r and each generator's actual zero sum. This premise may fail after arbitrary restriction; do not assume it automatically. Select any linearly independent basis of r ternary relations by Gaussian. They are genuine circuits of the represented normal matroid.

Use label evaluation bits t_l=l(z), not actual x_i if offsets differ. Exact full-chart evaluation image is precisely

    {t in GF2^s : B t=0},

where B rows the complete basis of R. One direction every evaluation annihilates R; converse evaluation image dimension d (label span), R-perp dimension s−r=d, hence equality. Every feasible t gives unique chart functional and all actual readouts. Thus do not need impose extra separate higher row conditions for parity. ALL original actual rows stay odd automatically by verified original chart.

Physical selected weight is additive UNARY cost of these evaluation bits:

    W(t)=W_const+sum_{l in S} [(# material offset0 at l)*t_l
                                      +(# material offset1 at l)*(1−t_l)].

Counts original material IDs, not number of distinct labels. Equivalently signed Fourier singleton coefficients. Zero normal bits included in exact W_const. On full odd chart actual cubic identity 3W=N+2Q3, where Q3 actual count3 rows, so W>=N/3 and EXACT target iff W=N/3. Therefore exact minimize this unary weight under complete relation XOR basis solves original exact decision on target-covering chart. Additional actual nonlinear exact row constraints may generally not follow individually from selected basis, but no need claim they do: at minimum W=N/3 all original rows exact by identity. Any final minimizer re-evaluate original physical bits and every original row.

## 2. Intrinsic incidence cycle rank of EVERY ternary relation basis

Construct bipartite incidence graph of basis relations: s label vertices, r factor vertices (one for each selected ternary equation), each factor degree3 to its three distinct labels. Include isolated labels. Let c be number of full represented normal matroid connected components, with singleton coloops included. Then incidence connected components number exactly c for ANY complete ternary basis:
* every basis triple is an actual circuit (distinct nonzero sum0), so DSU overlaps of such circuits cannot connect different matroid components;
* conversely every full relation is sum of basis triples, each within one DSU component. Restricting relation coefficients to each DSU component is again a relation. Any actual circuit crossing distinct DSU components would therefore split into nonempty strictly smaller relation(s), contradiction to minimal dependence;
* hence no other matroid component joins them, and isolated labels are indeed singleton components.

This is intrinsic to complete normal bank, not choice of which independent ternary relations extracted. Incidence graph edges3r, vertices s+r, components c; cyclomatic number (number nonforest edges of any spanning forest) is

    b = 3r−(s+r)+c = 2r−s+c = s−2d+c >=0.                    (1)

All ternary bases have same b. Within a component C, analogous b_C=2r_C−s_C+1, rank r_C of its relation basis, labels s_C. Sum b_C=b. A singleton has s1/r0/b0; full independent triangle s3/r1/b0. This result need not hold for arbitrary bases of long nonminimal relations crossing components; scope ternary basis. With complete ternary bank all selected factors smallest possible support, but not claiming minimum treewidth among all conceivable chart encodings.

## 3. Exact 2^b tree DP and paid high-cycle components

Choose any spanning forest of this bipartite graph. For every nonforest edge, choose its LABEL endpoint; let U be union of those labels (<=b distinct, often smaller). Pin all U evaluation bits by branching their 2^|U| assignments (these are search branches, not claimed necessary pins). Substitute in basis XOR equations and in unary W costs. Delete all U variable vertices/incident edges, leaving incidence graph a subgraph of spanning forest (EVERY nonforest edge deleted via its label endpoint), hence forest. Some factor may become empty/scalar: check residual parity exactly. Other factors now XOR equations of arity<=3 and known affine RHS from substituted pins.

Minimize exact remaining unary W by min-sum tree DP: root each tree, message from label to parent factor conditioned on label bit t is its unary physical cost plus compatible child messages; factor to parent label conditioned bit minimizes sums of child-label messages over other bits satisfying its residual XOR equation. At most 2^3 local choices, impossible state cost +infinity. Leaf/root cases straightforward, keep witness backpointers. Isolated labels independently choose smaller actual unary cost. Include fixed pins' cost once, compute min across components. Each branch polynomial time, choose minimum feasible across branches. Since full chart nonempty and evaluation relations homogeneous, some branch feasible. Recover original z uniquely from chosen eval t via Gaussian, all actual odd rows checked and actual W verified. If W=N/3 exact physical target; otherwise exact target impossible in chart (if target coverage verified, actual exact NO).

Thus deterministic complexity 2^b poly(N,input bits). More strongly split original incidence graph by its true direct-sum components, optimize each independently: relation constraints disjoint, all combinations correspond genuine global functional by full relation kernel equality. Running time sum_C 2^{b_C} poly, so maximum local cycle rank controls exponent; huge global b may be fine. This differs from min-fill elimination width (which can be smaller even if b large) and from mere label count/rank enumeration. QP when each b_C=O(log^2 N). The chosen feedback label count itself may be smaller than b_C; actual measured count is valid. No generic small b or new relation basis recognition assumed.

Optional measured near use: solve components of small b_C exactly, skip others by any valid local functional (e.g. all-zero evaluations). For each skipped component pay total actual signed net unary weight p_C=sum_l |n0(l)−n1(l)| there. Its unary range <=p_C, so replacing global minimizing component state increases W by at most p_C; summing disjoint components yields W_output<=W_min+sum skipped p_C. On exact YES W_min=N/3, hence actual odd legal trim D<=3 sum skipped p_C (since 3W=N+2Q3 and prior D<=2Q3). This is measured cycle-core paid criterion, not generic low skipped mass. True original rows still parity odd, actual final legal word verified.

**Measured fixed raw stock context (root independent measurements, NO replay here).** On paired residual raw charts after actual rank2 necessary pin bank, s=531 distinct normal labels, d=307, r=224 independent ternary parity relations generating all dependencies. Root measured NO components c=97: 48 singleton components, 48 size5 components, one size243. For each size5 connected ternary-generating component, rank of relation kernel exactly2: need >=2 triples to connect five labels, and rank of label span >=3 (binary rank2 has only3 nonzero labels) so <=2 relations. Thus each such comp b=0, singletons b=0. Giant has r=224−48*2=128, d=243−128=115, b=2*128−243+1=14; total b=97−83=14. Hence 2^14 polynomial weighted odd DP bound independently applies to this exact measured symbolic NO chart; no raw execution claimed here. Root's actual width3 elimination gave exact infeasibility and is stronger on that measured graph. Further rank3 necessary-pinned YES chart root measured s=444,d=296,r=148,c=148 (148 planes) gives b=0, hence direct forest objective solve. Paired YES d307 component count not asserted without measurement. These are actual root-provided counts/certified chart facts only, not statistics of arbitrary inputs.

## 4. What other ternary relations can look like when b small

Let an arbitrary ternary relation (not necessarily a selected basis row) be represented as sum of a nonempty unique subset U of k basis triples (independence). Consider induced SELECTED-factor incidence subgraph consisting of those factors and all variables incident to them, all original incidences to selected factors. Let number of label vertices v, connected components c', cycle rank b'<=b. Then edges3k, total vertices k+v, so v=2k+c'−b'. Every label degree at least1 here. Number n1 of degree-one labels satisfies
    3k >= n1+2(v−n1)=2v−n1,
    n1 >= k+2c'−2b'.
Every degree-one label contributes to odd XOR support of sum relation. Moreover each connected component's sum nonzero (nonempty subset of independent basis triples), disjoint label supports across components, and it too is an actual relation, hence support>=3. Since global relation has support exactly3, necessarily c'=1. Therefore
    3 >= k+2−2b',
    k <= 2b'+1 <= 2b+1.

In particular if b=0 every ternary relation is one of the basis triples; no hidden alternative ternary row needed, and incidence graph genuine hyperforest. If b small, any additional ternary relation is sum of a small connected subset containing a cycle if k>=2. This is exact structural information, not necessary for weighted odd DP correctness and not a claim it bounds all nonlinear factors in arbitrary charts. Larger b can hide large factor width.

## 5. Strict full-affine-hull positive 3-color source: classify ALL ternary relations

Use C3/Graph/NAV earlier actual positive three-color source on a connected simple bipartite graph G, especially their subdivided fixed-degree expander version (mother 30,845B proof, literal independent PASS; no new graph run). Logical onehot row for each vertex v on colors X_(v,c), c=0,1,2; each actual graph edge e=uv and color c has fresh slack S_(e,c) and row (X_(u,c),X_(v,c),S_(e,c)). No Y/slack-triple row in this source. Exact targets proper three-colorings, slacks unique. Full odd h=1+X phase plane V_v independent rank2 per vertex, three distinct nonzero normals a_(v,c) with sum0. Logical slack normal
    s_(e,c)=a_(u,c)+a_(v,c).
Hence full logical rank d=2n (n=|V G|), no zero labels, distinct normals (pure vertex supports, mixed supports distinct simple endpoint pairs and colors). s=3n+3E, E=|E G|, relation rank r=n+3E. Original vertex and edge/color tie ternary relations independent: each tie relation unique private slack coordinate, then vertex triples disjoint. They span full relation kernel by count. Canonical actual 21x occurrence-cloud compiler N=21(n+3E), proper distinct connected cubic, preserves exact existence and projects to this complete heavy normal bank; all actual normals and weights verified by prior source proof. This theorem concerns intrinsic canonical phase bank, not unpinned private split directions.

Claim EVERY zero-sum triple of distinct actual nonzero normal labels in this bank is exactly one of:
* vertex triple V_v={a_v0,a_v1,a_v2};
* tie triple T_(e,c)={a_(u,c),a_(v,c),s_(e,c)};
* slack triple Y_e={s_e0,s_e1,s_e2}. This last is a real ALGEBRAIC relation in normal space (sum0), not asserted an original physical/logical owner in this source.

Proof classify by count of slack labels in the triple, using independent vertex plane supports:
- zero slacks: a sum0 of three pure vertex labels must have all from same vertex (otherwise some vertex singleton nonzero); only V_v.
- one slack on edge e: support nonzero at exactly endpoints u,v. To cancel by two pure labels need one at each of these vertices, precisely the matching color readouts. Only T_e,c.
- two slacks, one pure: if same edge with different colors, their sum nonzero at BOTH endpoints (distinct color labels sum nonzero on each), impossible cancel by one pure. If different simple edges, at least two vertices occur in only one of them, so nonzero there; one pure cannot cancel both. None.
- three slacks: if all same edge, their distinct colors are the whole triple Y_e, sum0. If exactly two same edge and third different, that other edge has an endpoint outside first edge (simple), nonzero singleton there, impossible. If all three different edges, every vertex touched would have to occur in >=2 selected edge supports else nonzero singleton; simple graph of three distinct edges with no touched degree1 is exactly a triangle, impossible bipartite G. None.

Thus full ternary dictionary exactly these n+4E triples, including every possible algebraic option beyond actual row equations. No hidden ternary relation choice.

All TRUE exact targets span full intrinsic affine chart (over GF2 and real): fix one shore color b, vertices of other shore independently choose either other color, producing individual onehot difference directions. Vary b to span each plane; swap shores. Consequently ANY sound universally target-necessary affine pin is an identity, no informative exact unary pin, rank2 bank unary closure cannot shrink this chart if sound. Distinguish this from a particular LP exhaustion criterion (an LP relaxation may fail to find even existing pins; no claim logical equivalence). Each original plane has its full three exact-compatible phase values locally; even slack triple Y_e has every nonzero phase among true targets by choosing the two shore colors to leave each remaining color. No local unary force on these label evaluations. Still easy YES by graph bipartition.

## 6. ANY complete ternary basis incidence graph contains G as a minor

Take an ARBITRARY basis of the full relation kernel consisting of r=n+3E ternary relations (may use algebraic Y_e triples). Classification §5 lists all possibilities. Project relation coefficient vectors onto the three coordinates of slack labels for an edge e. Full relation space projection rank3 because T_e,c unit vectors there. Only four ternary triples use these slack coordinates (three T_e,c and Y_e). Thus any generating basis must include at least3 of those4 for EVERY edge e. In that slack coordinate projection, any three of these four vectors (three coordinate units and their sum111) independent. Define F subset of graph edges for which all4 chosen, and R0 vertices whose V_v chosen. Other edges exactly3. Count basis size:

    3E+|F|+|R0| = n+3E,
    |F|+|R0|=n.

Eliminate slack coordinates in this basis symbolically. For each edge with exactly3, no nonzero combination of its selected triples has zero slack projection. For each edge with all4, unique nonzero local combo annihilating slack coordinates is sum all4, and in FULL label coefficient space it equals V_u+V_v (pure six vertex-label relation). Different edges' slack coordinate sets disjoint. Selected V_v already pure. Therefore the pure-vertex relation subspace of full kernel (dimension n, independent V_v supported in separate vertex label triples) has basis given by
    V_v for v in R0,
    V_u+V_v for e=uv in F.
They span it because full ternary basis spans every relation; number n implies independence (also directly basis relation combinations over disjoint selected supports).

Identify V_v with standard unit vector of abstract GF2^n. Independence of edge differences implies F forest (a cycle sums to0). Each F-component must contain a vertex in R0 to span its odd-parity units (edge differences even). It can contain at most one, because path edge differences between two such vertices sum to their two selected units, giving dependence. Hence F is forest rooted at exactly one R0 vertex per component, including isolated vertices.

Construct pairwise disjoint connected branch sets in the bipartite LABEL/RELATION incidence graph of the chosen ternary basis, one for each vertex of G:
* If vertex v is root (V_v selected), take its three pure label vertices a_v,c and factor vertex V_v, connected star.
* If v nonroot, let e be its unique parent edge in rooted forest F. All four T_e,c,Y_e factor vertices selected. Take v's own three pure label vertices, the three slack label vertices of e, and those four factor vertices. This set connected: Y_e factor joins the three s_e,c; each s_e,c joins its T_e,c factor, which joins v's a_v,c. Do NOT include parent pure labels in child's set.

Sets disjoint because each F edge assigned uniquely to its child, distinct private slack/factor IDs, each pure X vertex owned once, root factors distinct. For every F edge, child branch contains its tie factors adjacent directly to parent's pure labels, giving graph adjacency. For each non-F edge, at least2 of its 3 tie factors selected (only one possible omitted among four). None of its factor/slack vertices assigned to any branch (only F parent edges used above). Choose one selected tie factor and add it to one endpoint's branch, adjacent to that endpoint's own pure label, hence branch remains connected, and factor joins other endpoint pure label giving adjacency. These newly included factor nodes distinct across edges, no collision. Delete unused nodes/edges, contract each branch set. Every original graph edge represented, so G is a minor of ANY chosen ternary basis incidence graph.

Thus treewidth of every such incidence graph at least tw(G). For C3's subdivided bounded-degree expanding G with actual edge expansion gamma>0 independent n, tw(G)=Omega(n): standard tree decomposition weighted-centroid bag gives balanced separator S of size<=tw+1 leaving components size<=n/2. Apply expansion to each surviving component and sum: original edges from components all end in S, total>=gamma(n−|S|) and <=Delta |S|, forcing |S|>=gamma n/(Delta+gamma). This proves the claimed linear tw floor on that explicit source; no new expansion assertion for arbitrary G.

Here full label matroid connected (vertex/tie triangle circuits connect every edge), so s=3n+3E,r=n+3E,c=1 and intrinsic b=3E−n+1 linear in bounded-degree expanding G with min degree2. More importantly no alternative clever ternary basis can make incidence treewidth O(1) or polylogarithmic on this family, despite complete ternary generation, full true-target affine hull, and no sound informative unary pins. This refutes a proposed universal narrow-TERNARY-BASIS explanation, not arbitrary nonlinear compression or mixed larger-factor encoding. Elimination primal factor graph and incidence graph are distinct; bounded primal width would also give bounded incidence width by attaching each ternary factor to its scope bag, so this obstruction applies to that narrow elimination method too. We do NOT claim a lower on every symbolic solver or every affine coordinate basis.

Indeed the same actual C3 source has P=0 in our separately verified nonlinear correspondence-density graph solver (degree2–3 source, canonical vertex local lists three nonzero phases, edge/color singleton forbidden pair union identity matching, subcubic constructive graph solver), including its separately accepted exact-repeat highgirth blind images. That solves without a narrow ternary incidence graph. This distinction is the point: success on measured paired stocks with tiny b/width is useful and real but not a universal structural dichotomy. No raw, no inference about arbitrary highgirth/canonical source or general NP/QP.
