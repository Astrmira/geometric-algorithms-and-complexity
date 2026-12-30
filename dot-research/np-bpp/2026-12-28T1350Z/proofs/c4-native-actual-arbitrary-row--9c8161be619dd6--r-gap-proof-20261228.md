# Arbitrary actual row scopes: paid weighted/cardinal treewidth acquisition via hyperedge region growth

Strengthens the preceding C4 weighted edge-deletion low-treewidth theorem in two ways. (i) Each original actual row is treated as a whole hyperedge of its mode-component support, with physical owner weight charged exactly once, not expanded into weighted primal links. Row scope may be arbitrarily large. (ii) Tree decomposition width is measured using heterogeneous local mode-domain masses as well as a separate cardinal separator budget. The algorithm acquires a decomposition of weighted bag width O(T) after paying O(log² A) times a hidden low-weighted-width deletion mass, where A is total mode-domain mass. This is a genuine actual fixed-gap-facing approximation theorem conditional on verified finite local menus and a measured hidden deletion comparator, not a generic treewidth theorem for all raw inputs. No raw inventory/lift. Elementary generalization of prior balance/metric/linear DP, fully proved here for hyperedges and weighted widths.

## 1. General weighted hyperedge formulation and statement

Let finite graph-mode ground V have g vertices. Associate positive INTEGER vertex masses α_v≥1 (explicit binary integers). Let A=∑_v α_v. Let a finite list of owner hyperedges r have distinct IDs, scope E_r⊂V, and nonnegative rational weights w_r≥0. Hyperedge scope may be unbounded; coincident scopes remain separate owner IDs. Empty scopes may be handled as constants; only nonempty scopes used in decomposition. We seek to pay (delete from coordination, not physical input) some owner IDs and produce a tree decomposition in which every unpaid scope is contained wholly in some bag.

Suppose there is an unknown set F* of owner IDs with total weight η such that the **primal graph of remaining hyperedges** (edge for every two distinct vertices occurring in any remaining scope, all vertices retained including isolated) has a tree decomposition with BOTH:
- every bag cardinality ≤a=t+1, for given t≥0;
- every bag α-mass ≤T, for given positive integer T.

This is the hidden comparator. It may be any decomposition/owner deletion set, not supplied. If T<α_v for some vertex, no comparator possible (any valid tree decomposition contains vertex v in a bag); that is a structural rejection, not true target NO. One may still choose a larger width budget. If V empty, handle all owner constants without decomposition. For nonempty V with each α_v≤T the following algorithm, taking only weighted hypergraph and cardinal/weighted budgets t,T, produces a paid set F and verified tree bags satisfying

	max_bag α(Bag) ≤18T;
	w(F) ≤ 2 L_g D_A η,
	L_g=6 ceil(log₂(g+1))+6,
	D_A=1+ceil(log_{5/4}(max(1,A))).

The combinatorial cardinal bound t controls separator search, not output bag cardinality. Output weighted width is O(T), sufficient for heterogeneous domain DP. Time g^{O(t+1)} polynomial in input encoding length including explicit hyperedge scopes and α weights (exact rational LPs and finite radius scans). Thus no need to pay all primal clique edges of an owner row (which could introduce a factor scope²); cut cost is the actual hyperedge owner mass. If the hidden comparator does not hold, the actual resulting width and paid mass remain verified, but the approximation bound to such η is unavailable.

## 2. Recursive state, hidden two-weight centroids and metric comparator

Maintain as in previous edge theorem:
- current nonempty INTERIOR U⊂V,
- current BOUNDARY B disjoint from U, α(B)≤10T, all in parent bag,
- global paid owner IDs F_paid.

Root U=V,B=empty. Invariant: for every still UNPAID original owner hyperedge whose scope meets U, its **entire original scope** is in W=U∪B. Boundary-only scopes already contained in parent bag, need not be paid again or charged to new cuts. Interiors at a fixed recursion depth mutually disjoint; vertices once promoted from interior into separator bag leave interiors of all later descendants, to be used only as boundary (or disappear). Boundary vertices of any node are only from separators selected at strictly earlier recursion depths. In particular **no original vertex can be interior in one node at a fixed depth and a boundary vertex in another node of the same depth**. This will sharpen per-depth owner charging even for huge scopes.

If α(U)≤8T, make terminal bag U∪B (mass≤18T), stop this branch. Otherwise choose a separator S⊂W of cardinality≤2a and α(S)≤2T, by the algorithm in §3.

Hidden comparator: in the graph induced by W from the primal graph of unpaid-after-F* rows (removing any already algorithm-paid rows is also allowed), a tree decomposition of cardinal/weighted bounds is inherited by intersecting bags with W and preserving running intersection. For any nonnegative vertex weight assignment, there exists a separator bag balancing component weight ≤half total: assign each weight to a containing tree bag, choose weighted centroid node, remove that bag. Every remaining connected graph component has all its vertex occurrence subtrees in one component of decomposition tree minus centroid (subtrees connected, adjacent vertices share a bag). Hence it receives at most half assigned weight. This standard argument has no restriction on the weights themselves. Our separator bags also have α mass ≤T by the hidden width condition.

Apply centroid using vertex weights α_u restricted to U, obtaining S_U. If α(B)≥8T, also apply to weights α on B obtaining S_B; if not, second separator empty. Take S*=S_U∪S_B, cardinal≤2a, mass≤2T. Each remaining hidden component contains ≤α(U)/2 and, if boundary balance required, ≤α(B)/2 of the respective masses, since further deleting the other separator can only split components. Set U'=U\S*, B'=B\S*. Because α(U)>8T, α(U')≥α(U)−2T>3α(U)/4. Thus each component contains at most 2α(U')/3 interior mass. For boundary balancing α(B)≥8T, similarly α(B')≥3α(B)/4 and each component ≤2α(B')/3. This proves the spreading constraints below feasible after such a combined hidden separator.

The hidden comparator metric on W\S* is distance0 within each of these hidden primal graph components, and distance1 across them. For ANY still-unpaid original owner row r not in F*, its residual vertices E_r\S* (if any) in W\S* are a clique in the hidden retained primal graph: every two are endpoints of an edge contributed by that retained hyperedge, even when other vertices of its scope were in S*. Thus every such residual scope is wholly within one hidden component; its metric diameter0. This is where retaining whole hyperedges, not arbitrary pairwise constraint projections, matters.

## 3. Exact separator enumeration and hyperedge diameter LP

Enumerate all subsets S⊂W with |S|≤2a and α(S)≤2T (including empty). For each denote U'=U\S, B'=B\S, W'=W\S and g'=|W'|; U' nonempty because α(U)>8T. B' has positive mass when boundary balance required. Solve explicit rational LP with symmetric distances d_{uv}∈[0,1], diagonal0, all triangle inequalities, and weighted spreading for every p∈W':

	∑_{u∈U'} α_u d_{pu} ≥ α(U')/3;
	if α(B)≥8T, ∑_{b∈B'} α_b d_{pb} ≥ α(B')/3.

Use an additional LP variable y_r∈[0,1] for each still-unpaid active owner r whose scope meets U'. By invariant, E_r⊂W and its residual scope Q_r=E_r\S is nonempty in W'. Require

	y_r≥d_{uv} for every pair u,v∈Q_r;

singleton scopes need no inequality beyond y≥0. Minimize the **whole-owner** cost

	C_S=∑_{r:unpaid, E_r∩U'≠empty} w_r y_r.

Rows with no interior vertex outside separator (their scope contained in B∪S) already covered at current bag and need no cut cost; empty scopes handled beforehand. We do not sum w_r over all its primal links. Choose S with minimum feasible C_S and an exact feasible optimal solution (or certified optimal rational LP), no hidden separator/deletion info.

In contrast to unit-cardinality counts, all-distinct distance may be INFEASIBLE with a very heavy single vertex in a residual weight set. Skip infeasible candidate S; do not assert all feasible. Under hidden premise at least S* guaranteed feasible by §2 with its component metric and y_r=diameter(Q_r). For all active owner rows not in F*, diameter0, so objective at most

	η_node = ∑_{r∈F*, still unpaid, E_r∩U≠empty} w_r.

By invariant their full scopes in W. Only η_node can charge this hidden metric; rows whose interior all in chosen S* don't even participate. Hence selected C≤η_node. If no feasible candidate exists in an execution, reported measured width premise fails/UNKNOWN (not physical exact NO); no low cut guarantee outside premise. Enumeration g^{O(t+1)} exact LPs with polynomially many variables d, y per active owner, and constraints O(g³+∑ scope²), polynomial in explicit scopes. All α coefficients and weights exact rational/integer of input bit length. This LP and bound apply for arbitrarily large residual scope sizes; no scope-dependent approximation factor.

For completeness there is also no inherent feasibility issue when α_v≤T for all vertices and α(U)>8T etc: the all-distinct metric has for a required set U' total remaining mass >6T, each α_p≤T, so spreading succeeds trivially, similarly B' when needed. However we do not rely on this outside the hidden premise; skip infeasible LPs by safe rule above.

## 4. Hyperedge region-growing rounding with weighted balances

Round chosen pseudometric on W'. For radius 0<ρ<1/6 and pivot p, ball A_p(ρ)={v:d_{pv}<ρ}. If it contains interior α mass k, the first spreading sum at p is at most α(U')−(5/6)k (each inside distance<1/6, each outside≤1), yet at least α(U')/3. Hence α(ball∩U')≤(4/5)α(U'). Same ≤(4/5)α(B') when boundary balance imposed. This pertains to whole W' metric; taking a ball in a remaining subset during iterative removal can only reduce these masses. Pivots need not belong to the balanced sets.

If C=0, every positive active y contributes zero, so all vertices of each positive-weight active residual scope mutually distance0. Components of their primal hyperedge connectivity have metric pair distance0 by triangle; isolated vertices also components. Each such component contains α weights at most2/3 required mass by spreading (stronger). Use these parts; no positive active owner crossing cost. Any zero-weight crossing owner can be paid at zero and removed from constraints. Boundary-only rows irrelevant here.

If C>0, set β=C/g'. Round by repeatedly removing a ball from remaining vertices Z⊂W', starting Z=W'. Maintain active residual owner scopes Q_r for rounding only while their entire scope lies in Z; if a part first touches a scope, that scope is removed from the local rounding objective thereafter (whether all inside or cut). It remains in actual original chart; we only compute its pay/retention classification. All y_r,d values from the fixed chosen LP. For pivot p∈Z, radius 0<ρ<1/6 define ball on Z. Volume of current residual scopes:

	V(ρ)=β
	    +∑_{Q wholly inside ball} w_r y_r
	    +∑_{Q crossing ball} w_r (ρ−a_r),
	a_r=min_{v∈Q} d(p,v).

A crossing hyperedge is one meeting both ball and its complement within Z; counted ONCE, not number of crossing vertex pairs. Write b_r=max_{v∈Q}d(p,v). Its contribution outside is0; on crossing interval a_r<ρ≤b_r it grows linearly w_r(ρ−a_r); when fully inside it jumps to w_r y_r≥w_r(b_r−a_r). The inequality is verified from triangle absolute distance difference and y_r≥d between min/max-distance vertices. If all distances equal there is simply a nonnegative full-inside jump. Therefore V is nondecreasing, positive β, piecewise affine with finitely many UPWARD jumps. Between breakpoints its derivative is EXACT actual hyperedge crossing owner weight c(ρ)=∑_{cross}w_r. Further,

	V(ρ) ≤ β+∑_{current scopes incident to ball} w_r y_r ≤ β+C.

Exactly as previous edge proof, integrate c/V over interval (0,1/6) excluding jumps; increasing log jumps do not hurt:

	∫ c(ρ)/V(ρ) dρ ≤ ln((β+C)/β)=ln(g'+1).

Take integer L=6 ceil(log₂(g'+1))+6 >6 ln(g'+1). Some nonempty open breakpoint interval has c<L V. Mechanical radius selection: sort rational d(p,v) within interval, include 0 and1/6. On each open interval ball membership fixed, crossing exact c constant, V affine with slope c and an exact rational intercept. Test strict c<L V at its upper **left limit using that interval's expression**, not a later upward jump. If passing, choose interior rational radius, e.g. midpoint between its upper endpoint and maximum of interval lower endpoint and equality threshold (c/L−intercept)/slope when slope positive. If V constant and cut0 automatically passes. Existence ensured by strict integral bound. All arithmetic exact rational polynomial bit length from LP and weights. This is the same region technique, generalized by min/max hyperedge distances, with no factor |scope|.

Upon selecting a ball, remove its vertices to form one part. EVERY current residual scope touching that part is removed from further local rounding accounting:
- wholly inside: not crossed, stays retained for that part;
- partly outside: mark that ORIGINAL owner ID paid once, crossing weight counted once.
The incident y charge in V thus charged at most ONCE per original active owner at this node; even if a hyperedge spans many resulting parts, it pays and retires on FIRST touched part. Number of balls≤g' (pivot included). Total cut cost at node therefore

	R_node ≤ L(g'β+C)=2 L C ≤2L_g η_node.

A row with residual scope crossing multiple final parts and containing some interior outside S was indeed one of these active LP owners, so paid. All balances maintained by radius property; if no interior in a part, no child needed.

## 5. Weighted boundary recursion, actual row-scope invariant and single owner charge per depth

Make current bag B∪S, mass≤10T+2T=12T. Add the paid original owner IDs from rounding to global F_paid. For each part P with nonempty interior U_P=P∩U', recurse with

	U_P,     B_P=(P∩B')∪S.

Boundary disjoint from interior and contained in current bag. Its mass:
- when boundary balanced, α(B_P)≤(4/5)α(B')+2T≤(4/5)10T+2T=10T;
- when α(B)<8T, α(B_P)≤α(B)+2T<10T.
Interior mass≤(4/5)α(U), hence at most D_A levels and leaves α≤18T. The state uses positive vertex masses even for singleton mode menus. Unweighted t still limits separator enumeration, whereas the second invariant is weighted by true mode-domain exponents. Width may have high cardinality (bounded by mass), but that is the relevant heterogeneous bound.

**Original row-scope invariant and coverage.** At child P take any still-unpaid original hyperedge r meeting U_P. By parent invariant its full original scope lies in W. Its residual Q=E_r\S contains an interior vertex of P. If Q met another part, it was an active LP owner, marked paid when first region touched it. Since unpaid, ALL Q lies in P. Scope elements in S are in child boundary; Q elements in parent B' lie in child boundary, other Q elements in child interior. Thus full E_r lies in U_P∪B_P. If an original unpaid active row at a node has no interior remaining outside S, its entire scope lies in current bag B∪S, so covered there. Otherwise it either is paid across parts or, if unpaid, descends intact to the unique child containing its interior residual vertices. At leaf all its scope covered by leaf bag. Rows on boundary only were already covered; zero/empty scopes handled separately. Therefore every ORIGINAL unpaid row has entire scope contained in some actual output bag, not merely separate pair links. A physical row paid at any node is retired globally; no repeated row weight.

**Running intersection.** Each vertex belongs to one interior branch until promoted into S or covered in a leaf. Interior sets disjoint among siblings; promoted vertices removed from ALL future interiors (they had a unique interior position before promotion). Boundary vertices come exclusively from previously promoted separators; B_child⊂B_parent∪S_parent. Therefore at every depth, all boundary vertices across nodes are globally outside all current interiors. A promoted vertex appears in its first bag and propagates only along child branches whose boundary contains it; if dropped along a branch cannot reappear, since all subsequent S and states drawn from current U∪B and it was neither anymore. Leaf-only vertices appear once. This proves standard bag running intersection for every mode vertex and the stronger global interior/boundary disjointness claimed in §2. Output decomposition is verified on all unpaid row scopes and their primal graph.

**Single hidden owner charge at each depth.** For a current unpaid hidden-deleted row r∈F*, η_node counts it only if meeting that node's interior U. Suppose it counted at two distinct nodes at a fixed depth. Then it has some interior vertex u in the first node and a different interior vertex v in the second. By unpaid row invariant in second, its entire scope including u must lie in U_second∪B_second. This is impossible because current interiors disjoint and u, being interior in first, belongs to NO boundary at that same depth. Thus an unpaid hidden owner counted in at most ONE node per depth, regardless of scope cardinality. Earlier paid rows not counted at all. So ∑_{nodes depth d} η_node≤η. Summing R_node≤2L_g η_node over ≤D_A levels gives actual physical owner pay ≤2 L_g D_A η. This argument directly avoids a factor of scope size (even the edge special case's conservative factor-two depth bound can be improved by this invariant). Parent bag coverage is why boundary-only owners excluded; otherwise shared boundary rows could be counted many times. Algorithm tracks actual distinct paid owner IDs and verifies total.

Complexity: at each depth interior sets nonempty/disjoint, at most g nodes; depth O(log A). Metric LP choices ≤g^{O(t+1)}, each polynomial, ball scans polynomial. All α arithmetic uses explicit integer bits (bit length polynomial in input); depth O(log A) likewise polynomial in those bits. No assumption A itself polynomial numeric unless discussing actual explicit modes below. Verify final α bag max≤18T and all uncovered/covered row scopes, physical paid sum. If a LP candidate search fails, a good hidden comparator cannot have existed; this is a structural refusal only, not exact target NO.

## 6. Actual odd finite-mode scope and weighted state complexity

Use the preceding measured actual GF2 component menu framework. Each component vertex v has explicit nonempty finite menu M_v of genuine cheap-chart linear functionals; combining any choices yields a single actual binary ODD material word. Every intended common exact target represented. Actual support of any physical material normal across the direct-sum components known by Gaussian. For every original physical row owner, set E_r to union of the supports of its three material normals (may be arbitrarily large because individual material can involve many components). In contrast to the pair-scope solver, **we need not assume union size≤2 or precompute all local row truth tables**. Given actual mode choices on E_r, evaluate the three material bits directly by their genuine cheap affine formulas with all involved functional components. Original parity row identity gives actual integer count1 or3. Empty scopes constants check; unary filters may be applied safely beforehand. Physically distinct original row IDs each weight1, or weights representing explicitly disjoint identical owner copies with retained IDs; total physical row mass ≤N. Any auxiliary graph scopes must not silently be counted as extra physical rows.

Define α_v=max(1,ceil(log₂ |M_v|)) positive integer. For any tree bag B the total number of actual mode tuple assignments is

	∏_{v∈B}|M_v| ≤ 2^{∑_{v∈B} α_v}.

With acquired α bag mass≤18T, enumerate assignments ≤2^{18T} per bag. Assign each retained ORIGINAL row to one bag containing its entire scope (verified above). Evaluate its actual row integer count1 predicate directly on that bag assignment, using correct cheap offsets and selected genuine local functionals. No enumeration of an exponentially larger complete high-scope row table. Standard exact tree DP over bag assignments, matching modes on common vertices, running intersection and row coverage prove exact retained-owner satisfiability. Store actual backfill modes; true shared exact target gives feasible choice because all retained row predicates are true necessary conditions. Retained NO certifies exact-target NO in the shared existence-equivalent scope, not merely failure of a separator heuristic.

For retained SAT, combine the genuine selected mode functionals globally to actual cheap odd word. Every retained original physical row exact count1, so actual all-three Q_3≤paid row owner mass (including any pre-existing explicitly paid constants/owners measured separately). Legal physical trim gives D≤2Q_3+(N mod3), verify original actual rows, assigned bits and weight. Thus for true YES vs fixed-gap NO promise and N divisible3, hidden retained primal decomposition with both t,T and η small enough (2·2L_g D_A η<εN, plus any permanent paid mass) implies actual verified legal near witness below gap on retained SAT, and exact NO if retained infeasible. An unpromised input may be exact NO yet have such near witness; do not call it exact solution. If measured paid mass too high, this procedure not guaranteed to resolve promise; UNKNOWN or other backend. No hidden canonical recourse, favorable deletion, t or T supplied or inferred generically.

Runtime graph/decomposition acquisition g^{O(t+1)}poly(N, explicit scopes and menus), then actual weighted bag DP 2^{O(T)}poly. Local menu acquisition cost separately counted according to its prior measured theorem; arbitrary actual raw unsupported. This yields intended deterministic N^{O(log N)} when t=O(log N), T=O(log² N) and explicit mode menus/cost computations polynomial or QP as separately witnessed. It is sharper than cardinal width multiplied by global largest domain size: a bag with many small-domain vertices can be cheap despite a distant high-domain component. For constant t and T=O(log N) polynomial. Boundary α balance is what keeps 2^{O(T)} rather than 2^{O(T log A)}. No assumption that all row scopes small, unlike previous pair graph backend. No factor quadratic in row scope for cut cost, unlike expanding paying every primal edge.

## 7. Pure weighted-scope recursion and fractional-volume controls

c4-synthetic-hyperedge-weighted-menu-width-paid-centroid-recursion-minmax-volume-owner-accounting-replay-20261228.js runs pure static weighted graph/hyperedge controls, not actual inventories. Three fixed synthetic hypergraphs have known hidden low-width path/tree backbone hyperedges and extra broad paid scopes (up to many vertices), heterogeneous positive integer α weights. It uses the hidden feasible 0/1 component metric and weighted centroid witnesses locally (does NOT run LP optimizer), checks full active row-scope invariant, weighted balances, boundary masses, exact one active owner per depth, paid owner identity, final all-unpaid-row-scope coverage and vertex running intersection. Additional local large-B tests exercise second weight balance. Two pure fractional metric hyperedge controls test exact min/max-distance volume/radius algebra and one-charge-per-owner rounding, no actual source or LP optimization.

Results: 3 recursive controls n180/180/240, hidden t2/1/3 and weighted T26/22/32, hidden paid owner masses60/60/73, all those paid by these particular feasible 0/1 recursions, output bag masses161/181/216≤18T, depth3 each. 45 recursive nodes,2,393 actual-scope invariant and exact unique-depth-owner checks,54 weighted spreading checks,8 directed large-boundary local tests,594 unpaid scope cover checks PASS. Fractional hyperedge controls with scopes up to4 vertices: objective78/12→actual cut16 (6 parts),36/12→3 (4 parts), exact radius/incident volume/pay bounds PASS. These corroborate the pure decomposition/volume invariants, not empirical performance of the separator enumeration/LP optimization or general favorable measured t,T,η. No raw.
