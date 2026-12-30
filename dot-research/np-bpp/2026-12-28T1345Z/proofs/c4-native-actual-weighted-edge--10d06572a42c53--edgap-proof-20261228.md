# Mechanical weighted low-treewidth-after-edge-deletion acquisition with TWO balances: O(t) width and O(log² g) paid mass

A broader true gap-facing local-mode solver instead of requiring a supplied low-width interaction graph, planarity, cluster deletion structure or hidden paid edges. Given the measured actual physical pair-mode graph and a treewidth budget t, hypothesize that deleting unknown edge owner mass η leaves treewidth≤t. The algorithm mechanically constructs a paid edge deletion and a verified decomposition of width O(t), with paid original physical mass O(log² g)η (g interaction vertex count). The **boundary balancing** is important: a naive single balanced separator recursion accumulates O(t log g) bag size, whereas this construction has O(t) even at logarithmic depth. Hence t=O(log N) and polynomial menu size still support the intended N^{O(log N)} conditional near/fixedgap decision. No generic small t/η, no general promise reduction or NP inclusion. Uses elementary tree-decomposition centroid separators, exact rational metric LP, the previously proved region-growing volume argument (adapted to spreading), and standard finite mode tree DP. New constructive approximation theorem with supplied measured graph/hidden comparator; no raw. The algorithm does NOT see the hidden deletion set or its tree decomposition.

## 1. Weighted graph statement

Let G=(V,E) be a finite simple graph with g=|V| and nonnegative rational edge weights w_e (in actual use integer physical owner masses, with irrelevant zero-weight pairs omitted). Suppose there is an unknown set F*⊂E of total weight η such that H*=G−F* has treewidth≤t. No bound on degree, balance, density or planarity of G. We show a deterministic algorithm taking only G, weights and t that constructs F and an explicit tree decomposition of G−F satisfying

	tw(decomposition) ≤ 18(t+1)−1;
	w(F) ≤ 4 L_g D_g η,
	L_g=6 ceil(log₂(g+1))+6,
	D_g=1+ceil(log_{5/4}(max(1,g))).

Thus O(log²(g+1)) approximation in paid mass with constant-factor width enlargement. The running time is g^{O(t+1)} polynomial in weighted graph input (exact rational LP plus rank-independent graph processing). If the hidden premise is absent the measured output paid mass may be large, not a certificate of a better promise. The algorithm can still always construct some paid decomposition (even pay all edges if necessary), and its returned edge mass/width verified. No claim of optimal t or weighted deletion hardness. Trivial empty case handled by empty decomposition.

Set a=t+1. The recursive state consists of:
- U, current nonempty INTERIOR vertex set, not assigned to an earlier separator.
- B, its BOUNDARY vertex set already contained in the parent bag, disjoint from U, |B|≤10a.
- Global set F_paid, actual graph edges already paid/deleted; once paid never paid again.

Root U=V,B=empty,F_paid=empty. Invariant: every still-UNPAID original graph edge incident to a vertex of U has both endpoints in W=U∪B. This is true at root and proved at child construction. Across nodes at the same depth interiors are disjoint. Vertices in B can appear in several descendant subproblems, but never become interior again; this is handled explicitly in the charge and width proofs. Boundary-boundary edges (both endpoints in B) already have a common bag (parent) and need not be paid if later separated.

If |U|≤8a, output one node bag U∪B and stop this branch. Its cardinality ≤18a. Otherwise perform the following step.

## 2. Two balanced centroid bags give a hidden local metric comparator

We recall an elementary weighted balance fact. In any graph of treewidth≤t, for any nonnegative vertex weights there exists a separator S of size≤a such that every connected component after removing S has at most half the total vertex weight. Proof: take a tree decomposition with bag size≤a; assign every vertex's weight to any one containing bag, and select a weighted centroid tree node (each component after deleting it has ≤half total; find by moving into any heavier side until none). Remove its bag. For any vertex not in that bag, its occurrence subtree lies in one component of the decomposition tree minus the node by connectedness. Adjacent remaining vertices share a bag and hence lie in the same such side; thus a remaining graph connected component's assigned weights all in one side, proving bound. Zero total weight trivial. This needs no constructive access to the hidden decomposition.

Consider current W and the hidden graph on W with all edges from F* removed (also removing already paid edges if desired), of width≤t by subgraph monotonicity. Give weight1 to each vertex of U,0 others and obtain a separator S_U of size≤a balancing this weight. If |B|≥8a also obtain a separator S_B of size≤a balancing unit weights on B. If |B|<8a, ignore boundary balance this step and take S_B=empty. Union S*=S_U∪S_B⊂W has size≤2a, and every component after removing it in the hidden graph has ≤|U|/2 original U vertices and, when required, ≤|B|/2 original B vertices, because additional deletion can only split components. (Any chosen bag may include irrelevant vertices outside W in a supplied larger decomposition; intersect the bag with W, equivalently use the induced decomposition, not increasing size.)

Write U'=U\S*, B'=B\S*. Because |U|>8a and |S*|≤2a, |U'|≥|U|−2a>3|U|/4. Thus the bound |U|/2 is at most 2|U'|/3. If boundary balance required, |B|≥8a gives |B'|≥3|B|/4 and similarly ≤2|B'|/3. In particular these required residual weight sets are nonempty.

Define a 0/1 metric on W\S*: distance0 within each connected component of the hidden graph after the separator, distance1 between distinct components. It is a pseudometric. For EVERY vertex p of W\S*,

	∑_{u∈U'} d(p,u) ≥ |U'|/3,
	and if boundary balance required, ∑_{b∈B'} d(p,b) ≥ |B'|/3.

This holds for any p, not just a member of the respective weight set, because its component has weight at most two thirds. These are the spreading constraints we will use without knowing the hidden metric.

Only current ORIGINAL unpaid edges with endpoints both outside S* in W and at least one endpoint in U' will be in our LP objective. Any such edge not in F* remains in one hidden component so has distance0. Hence objective value of this hidden metric is at most

	η_node := sum of original weights of edges of F* still unpaid, both endpoints in U∪B, at least one in U,

independent of how many earlier boundary vertices are present. Edges within B only are excluded from η_node and the objective. They can be covered by the parent bag and need no new pay.

## 3. Mechanical separator and spreading-metric LP choice

Enumerate every S⊂W of cardinality≤2a (including empty). Let U'=U\S, B'=B\S, W'=W\S and g'=|W'|. Because this branch nonterminal |U|>8a, U' remains nonempty. If boundary balance threshold |B|≥8a held at this node before enumeration, B' remains nonempty too.

Solve the following explicit rational metric LP for each S. Variables d_{uv} on unordered pairs of W', symmetric, diagonal0, 0≤d≤1, all triangle inequalities. Require

	∑_{u∈U'} d_{p,u} ≥ |U'|/3     for every p∈W';
	if |B|≥8a, also ∑_{b∈B'}d_{p,b} ≥ |B'|/3 for every p∈W'.

Objective C_S = ∑ w_e d_e over all current ORIGINAL unpaid graph edges with endpoints in W' and at least one in U'. This excludes all boundary-boundary edges and all edges touching chosen S; those edges need not be paid now. There is no compatibility/nonedge constraint here (we seek size-balanced parts, not cliques). LP polynomial variables/constraints, exact rational solution by usual deterministic LP. All-distinct unit metric feasible because both required residual counting sets, when used, have size≥2 and thus every p has distance sum≥(size−1)≥size/3. So even without a hidden comparator some S feasible. Select S and a witnessed metric minimizing C_S exactly by the enumeration. At most g^{O(t+1)} choices and polynomial LP per choice. The hidden S* and metric of §2 imply

	C≤η_node.

The algorithm has not used that hidden separator, decomposition or F*, only the numerical budget t. Exact weighted edge costs and all LP inequalities checked.

## 4. Rounding the spreading metric by region growth, with both balances

Round the chosen metric on W' to parts. Only the objective edges of §3, with their actual weights, are considered for cut cost; boundary-boundary edges may be separated freely because already jointly in the parent/current bag.

Every ball A(p,ρ)={x:d(p,x)<ρ} of radius 0<ρ<1/6 has controlled weight sizes. If it contains k interior vertices of U', then the spreading sum at p is at most |U'|−(5/6)k (distances to those k <1/6, all others ≤1), yet at least |U'|/3. Hence

	|A∩U'| ≤ (4/5)|U'|.

If boundary balance was imposed, the identical argument gives |A∩B'|≤(4/5)|B'|. This uses spreading for ALL possible pivots, even a boundary vertex. The inequalities remain valid when restricting a ball to currently remaining vertices during rounding (removed vertices outside the current ball only decrease these counts; the original global metric spreading still holds).

If C=0, all positive objective edges have zero metric distance. Take the connected components of the objective positive-edge graph on W' as parts (isolated vertices too). Within each the metric distances zero by triangle, so same spreading gives component weights ≤2/3 of U' and balanced B' (stronger). No positive crossing weight paid. This remains true even if omitted boundary-boundary graph edges cross parts; they not needed in objective.

If C>0, set β=C/g'. Repeatedly take a pivot in the remaining W' and ball of radius 0<ρ<1/6. Use the exact same region-growing volume as the preceding compatible-cluster theorem, now on remaining objective edges only (no need for compatibility):

	V(ρ)=β
	     +∑_{uv both inside} w_uv d_uv
	     +∑_{uv crossing, u inside} w_uv (ρ−d_{pu}).

For edge endpoint distances a0≤b0, its crossing partial w(ρ−a0) increases, then may jump up to w d_uv≥w(b0−a0) by triangle. Volume nondecreasing with only upward jumps and positive β. Between finitely many radius breakpoints, derivative equals actual residual weighted cut c(ρ). Also V(ρ)≤β+sum of LP-weighted residual edges incident to this part≤β+C. Therefore integrating derivative of log V over interval (0,1/6), omitting breakpoints and accounting nonnegative jumps,

	∫ c(ρ)/V(ρ) dρ ≤ ln(g'+1).

Choose integer L=6 ceil(log₂(g'+1))+6 >6 ln(g'+1). An open interval has c(ρ)<L V(ρ), otherwise integral≥L/6>ln(g'+1). Exact rational radius selection as in earlier proof: sort metric breakpoints in (0,1/6), include endpoints, compute actual inside/cross sets and affine V=aρ+b on each interval, test STRICT inequality at its upper left limit (not after jump), and take rational interior midpoint above the linear equality threshold when needed. If cut0 condition automatic; all arithmetic rational with polynomial bit sizes. This produces a deterministic verified radius, part and cut certificate, no approximate ln or random choice. Remove the part and repeat; each nonempty part contains pivot.

Only pay crossing objective edges. Across ball removals each objective edge's LP incident weight w d is charged at most once (at first endpoint removal), and β repeated at most g' times. All cross-part objective edges paid once, total at this node

	R_node ≤ L(C+g'β)=2L C ≤ 2 L_g η_node.

Here L≤L_g as g'≤g. Zero-C case obeys same bound. Every output part obeys both required spreading size balances in all cases. Boundary-boundary edges crossing parts are NOT paid; they are covered by the current/ancestor bag instead.

## 5. Build actual bounded-width decomposition and prove paid accounting

At this recursion node make bag B∪S (size≤10a+2a=12a). Pay every still-unpaid original graph edge with both endpoints in W\S in different rounded parts and with at least one endpoint in U' (exactly the objective crossing edges counted above). Add those distinct IDs to global F_paid. No edge with an endpoint in separator S is paid by this step. No boundary-boundary edge is paid by this step.

For each rounded part A with nonempty U_A=U'∩A create child recursion with

	B_A=(B'∩A) ∪ S,
	U_A as above.

Its boundary is contained in current bag B∪S, disjoint from its interior. Parts with no interior need no child; all their vertices already boundary, covered by current bag.

**Shrinking interior and bounded boundary.** Every U_A≤(4/5)|U'|≤(4/5)|U|, so maximum number of levels ≤D_g. If boundary balance imposed, |B_A|≤(4/5)|B'|+2a≤(4/5)·10a+2a=10a. If |B|<8a, no boundary balance needed: |B_A|≤|B|+2a<10a. Therefore invariant maintained, no accumulation of all ancestor separator sizes. This is precisely why the second spreading family was used. Leaf bags≤18a, internal bags≤12a, width≤18a−1.

**Active edge invariant and edge coverage.** For a child interior vertex x, any original still-unpaid edge to y previously has y∈U∪B by inductive invariant. If y∈S, it is now in child boundary. If y lies in the same part outside S it is either child interior or child boundary. If y lies in a different part outside S, that edge was just paid because it touches current interior x. Thus every still-unpaid edge incident to child interior has other endpoint in its U_A∪B_A. At a current node edges with both endpoints in B∪S covered by its bag (including all boundary-boundary edges, even if rounded into different parts). Every other unpaid edge incident to current U either continues to the appropriate child's interior-boundary problem or is paid across parts; at a leaf every remaining such edge covered. Consequently every original unpaid edge is covered by some output bag. All physical graph vertices eventually in a bag.

**Running intersection.** A graph vertex is initially interior only along one descending path of the recursion tree, because child interiors are disjoint and exclude S. At its first inclusion in a bag, it either is promoted by S (thereafter only boundary) or occurs at a terminal leaf. Once in a boundary, its occurrence in a child is possible only via B_A⊂B∪S from a parent bag already containing it. If it is dropped from some child boundary, it is not interior there and cannot reappear deeper: future states use only that child's own U∪B and further subsets. A boundary vertex selected into S again is already present in parent and may propagate across more children, still along a connected path of bags. Thus all bags containing any vertex form a connected subtree rooted at its first occurrence. This proves exact running intersection even with multiple recursive parts and overlapping boundary sets.

**Global actual paid mass.** Across nodes at the same depth interiors U are disjoint. Each original hidden-deleted edge e∈F* can contribute to η_node in at most TWO nodes at that depth, because objective comparator includes only edges with at least one interior endpoint, and each of its two endpoints is interior in at most one node at that depth. Boundary-boundary edges excluded; excluding previous actual paid labels only decreases this count. Thus ∑_{nodes at depth} η_node ≤2η. Summing the per-node bound 2L_g η_node over at most D_g levels gives

	w(F_paid) ≤4 L_g D_g η.

Actual paid edge IDs globally retained as a set, so never charged twice; our summation even tolerates overcount in the hidden comparator. This controls physical paid mass relative to the original hidden deletion set, not to a reweighted boundary graph. The output decomposition is independently verified for G−F_paid by graph edge coverage, connectedness of bags containing each vertex, and bag sizes.

Complexity: at each depth nonempty interiors disjoint, at most g nodes; depth O(log g). Enumeration of separator sets g^{O(t+1)} and explicit polynomial LPs/scans per node, all weights rational of polynomial input bit length and computed sums/products preserving polynomial bits (paid sets delete edges, weights not repeatedly scaled). The final bounds are measured independently of whether the promised comparator exists. No approximate equalities used in exact row owner reconstruction later.

## 6. Actual mode-pair physical promise solver

Apply to arbitrary measured actual finite pure-component menus from the preceding cross-field theorem, with pair-scope row owner graph Γ and original integer pair weights w_e counting physical rows potentially count3 under pair profiles. Nontrivial rows each owned exactly once, ∑ weights≤N. Given any exact true target in the shared canonical scope its local modes satisfy all pair constraints. Thus deleting arbitrary graph edges never loses that witness, and the RETAINED pair CSP solved using the acquired tree decomposition is an exact necessary target test. Standard finite-domain tree-decomposition DP: each bag assigns a mode to its vertices, evaluate all retained pair relations whose endpoints in bag (and unary filters), glue compatible assignments by shared vertex modes along bag tree; running intersection and edge coverage prove exact completion. With max menu size q≤2^s, width≤18(t+1)−1, time q^{O(t+1)} poly(N,explicit graph/menu/decomposition). No hidden edge labels or internal expensive parameter enumeration. If retained CSP infeasible, exact original NO in the stipulated common existence-equivalent target scope. If viable, choose actual local modes and combine their genuine GF2 functionals globally; true actual odd word with every nonpaid physical row count1. Paid pair edges may contain all-three rows but Q≤w(F_paid). Legal trim gives

	D ≤ 2 w(F_paid)+(N mod3) ≤ 8 L_g D_g η+(N mod3)

under hidden comparator. Verify every original physical row and legal weight. No need to preserve GF3 for near output, no abstract discrepancy substituted for physical parity defect.

For fixedgap promise exact YES vs legal defect no smaller than εN, if measured output paid mass satisfies 2w(F_paid)+(N mod3)<εN, retained witness proves promised YES; retained NO disproves exact YES. A sufficient hidden comparator on that class is η strictly below (εN−N mod3)/(8 L_g D_g), i.e. O(εN/log²(g+1)) deletion mass to graph treewidth≤t with suitable constants. Unlike merely small supplied graph treewidth, graph may globally huge width and paid edge set not given. No guarantee general inputs admit such small paid separator decomposition. Measured actual R may work even if the sufficient bound pessimistic.

Local menu acquisition plus this graph acquisition and solve is polynomial when t fixed, q=poly(N), and menus supplied or acquired polynomially (as in the signed Fourier affine charts). For t=O(log N), s=log₂q=O(log N), this entire measured method takes N^{O(log N)}: separator enumeration g^{O(t)}≤N^{O(log N)}, exact metric LP polynomial per subset, depth/node count polynomial, mode DP 2^{O(s(t+1))}=2^{O(log² N)}. If a preceding menu acquisition itself is only N^{O(s)}, within the same conditional QP. The O(t) boundary-balancing width is essential to this bound; merely accumulating all ancestor separators would produce O(t log g) width and worse exponent. No NP inclusion has been proved.

For a concrete already frozen actual analytic contrast, use the same q=4 Fourier heavy-triangle/light-connector family of the preceding region-grow note (no new source). Removing all light connector edges of actual weight 9|E_B| leaves disjoint triangles, treewidth2; even with arbitrary high-treewidth connector graph, hidden comparator t=2, η≤9|E_B|. Choosing the existing analytic heavy multiplicity M sufficiently above the explicit O(log² m) bound divided by ε makes the guaranteed ratio small (actual N≥189 p M for p triangles). This solver acquires a constant-width paid decomposition from the actual mode graph without knowing the hidden partition or light edge set, works for arbitrary measured pair menus on that graph, does not require the independent-literal certificate/weighted-uniform-clique structure of the previous solver. In the positive Fourier analytic control all modes zero gives an easy true YES; no hardness or new fixedgap-NO/loggirth transfer. Inherited source/chart assumptions as before.

## 7. Pure graph recursion checks

c4-synthetic-weighted-paid-treewidth-boundary-balanced-centroid-recursion-invariants-replay-20261228.js tests three fixed pure weighted graphs with known hidden path-power/tree backbones plus light nonbackbone edges. It uses the hidden comparator's explicit weighted centroid separator and feasible 0/1 component metric in each simulated node (NOT the LP minimizer), and checks both spreading/shrink constraints, node active-edge invariant, boundary size, global paid-edge accounting, per-depth hidden comparator charges, final edge coverage and running intersection. Additional local weighted-separator tests with large supplied B exercise the second spreading balance. This is a proof corroboration of recursion structure, not an LP optimizer run or native inventory. Results: 33 recursion nodes,40 size/spreading checks,7 extra large-B local checks,7 depth charge checks,889 retained edge coverage checks PASS. Actual pure graph control n90,100,150, hidden t2,1,3, hidden deletion weights180/196/300, achieved117/184/206 from feasible comparator metrics, widths26/16/24≤18(t+1)−1, depths2/2/3. In these particular natural recursions B remained below large-B threshold; directed local tests separately exercised that lemma. General two-balance proof above does not assume B stays small without its invariant.
