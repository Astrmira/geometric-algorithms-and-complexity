# Mechanical paid clustering by metric LP and logarithmic region growth, with exact dual-basis clique optimization

Constructive gap-facing decomposition addendum to the actual signed literal independent certificate solver, dual omission basis kernel/free-parallel cluster recognition and weighted uniform-clique slot intersection. It acquires a physically cheap clique partition (up to a logarithmic factor of a measured small cut comparator), rather than merely testing whether the original ambiguity graph is a cluster graph. Standard metric-LP/region-growing approach credited; exact radius calculation and cost accounting proved here. A strict analytic actual positive Fourier weighting control demonstrates the guaranteed near bound and compatibility with literal dual dependencies. No generic small cut/weight distortion, NP reduction or solver lower bound. No physical raw or lift.

## 1. Actual ambiguity graph, dual basis and allowable clique edits

Use the verified actual local finite mode menus / full affine active-port profile support of the previous literal certificate theorem. Each selectable literal ID represents a prescribed actual pure endpoint representative bit making its signed actual clause endpoint false. A selected independent set in the effective local tangent matroid (direct sum over mode blocks) has surjective actual profile extension, hence a real local mode witness; combining modes gives a globally truthful actual cheap GF2 odd chart word. Original clause-owner rows are exact whenever at least one of their two false-literal choices is selected. Unary certificate rows similarly exact if their literal selected. Opposite sign literal choices of the same coordinate are parallel in the effective matroid. Other fixed/free/unmodeled physical rows accounted for by previous theorem's filters/permanent pay. All row multiplicities actual original physical IDs.

For nonnegative paid certificate cost, complement O of selected independent literal set may be restricted to a BASIS of the actual represented dual matroid: selected independence iff complement spans dual, and shrinking a spanning complement to a basis cannot increase nonnegative uncovered owner cost. Apply any previous exact forced-selected/omitted/loop/coloop kernelization, tracking constant paid costs and unary omitted weights exactly. On the resulting residual nonloop dual representation and required full basis rank, partition columns into parallel classes. Any residual dual basis contains at most one element of such a class, hence any edges within that class are free to edit in certificate graph/paid cost (can never have both endpoints omitted). Original physical owner records retained; these edges can never be uncovered by the returned independent literal certificate. All positive weighted edges between distinct parallel classes are meaningful. Form their simple graph on residual literal IDs V, g=|V|, edge weight w_uv actual physical owner rows of that literal pair (after fixed/free accounting; weighted unary costs kept separately). Missing pairs in distinct parallel classes are *incompatible* as graph-clique partners; pairs within one parallel class can be freely added/deleted for this dual-basis objective. No generic assumption that all meaningful edge weights equal.

An allowed partition into clusters must have every pair of vertices in its same cluster compatible: either an existing meaningful positive edge, or a pair in one dual parallel class. In its induced graph one can complete missing same-class pairs for free to obtain cliques. The paid cross mass R_cut of a partition is the sum of weights of all meaningful edges between its clusters. We will conservatively charge these physical cross row owners whether or not finally covered. Suppose an unknown allowed partition has R_cut≤η_cut. This is a measured low paid-clustering comparator, not guaranteed on arbitrary actual graphs.

## 2. Metric LP

On every unordered vertex pair introduce a rational distance variable d_uv∈[0,1], d_uu=0, symmetric and satisfying all triangle inequalities. Require d_uv=1 whenever u,v in different dual parallel classes and not joined by a meaningful edge. No such condition within a parallel class. Minimize

	C=∑_{meaningful edges uv} w_uv d_uv.

This is an explicit rational polynomial-size LP (O(g²) variables and O(g³) triangles), solvable by ordinary exact rational LP; use any verified feasible metric if sufficient. An allowed hidden cluster partition gives metric0 within a cluster and1 across, feasible by compatibility; its objective equals its physical cross mass. Thus optimum C≤η_cut. All quantities weighted actual row counts, C may be fractional. There is always a feasible all-distinct distance1 metric. If g≤1 partition trivial; no positive crossing cost.

If C=0, every positive meaningful edge has distance0. Triangle then gives distance0 for all vertex pairs within the same connected component of the meaningful graph. None can be incompatible (would require distance1). Thus its connected components are an allowed partition with cross mass0; complete within-parallel pairs for free. This includes isolated vertices, and no region-growing division by zero.

## 3. Exact logarithmic radius rounding with jumps

Assume C>0 and g≥2. Set β=C/g rational. Repeatedly, on the present remaining vertex set U, take any pivot p∈U and use the same LP metric restricted to U. For rational radius 0<r<1/2 define

	A(r)={v∈U:d_{pv}<r}.

It contains the pivot. Every such ball is an allowed cluster: for any two members d_uv≤d_up+d_pv<1, incompatible pairs require1, contradiction. We do not need to assume strict metric (zero distances between distinct vertices allowed).

Consider only meaningful weighted edges of the current induced residual graph on U. Define the nonnegative volume

	V(r)=β
	      +∑_{uv with both endpoints in A(r)} w_uv d_uv
	      +∑_{uv crossing A(r), u in A(r)} w_uv (r−d_{pu}).

Each crossing edge counted exactly once (its inside endpoint). Its contribution nonnegative. For a fixed edge let a=min(d_{pu},d_{pv}), b=max. Outside for r≤a contributes0; when a<r≤b crossing term grows as w(r−a); when r>b both inside contributes w d_uv. The latter is at least w(b−a) by triangle reverse inequality. Thus at the entry of the second endpoint the jump is nonnegative, never downward. If a=b then no crossing interval, just a nonnegative jump at entry. Volume is piecewise affine nondecreasing, positive (β), with only finitely many upward jumps. Between breakpoints its derivative is EXACTLY the current residual physical cut weight c(r)=∑_{cross}w_uv, because only crossing terms have derivative w. Also crossing term r−a≤b−a≤d_uv, so

	V(r) ≤ β+∑_{current edges incident to A(r)} w_uv d_uv ≤ β+C.

Integrate over r∈(0,1/2), excluding finitely many breakpoints. On each open interval derivative of log V is c(r)/V(r). Across jumps log V can only rise in addition. Summing intervals gives

	∫_0^{1/2} c(r)/V(r) dr ≤ ln((β+C)/β)=ln(g+1).

We need an exact rational radius certificate, not compute transcendental ln. Take integer L=2 ceil(log₂(g+1))+2, which strictly exceeds 2 ln(g+1). Therefore some nonempty open interval contains r with c(r)<L V(r); otherwise integral over length1/2 at least L/2>ln(g+1), contradiction. Mechanical exact search: sort rational breakpoint distances d_{pv} between0 and1/2, include endpoints. For each interval its ball membership and cut c fixed (evaluate any interior midpoint), volume affine V(r)=a r+b (a=c), rational coefficients from inside and crossing sets. Test lim at upper endpoint of that interval, using THAT interval's affine expression (left limit before possible jumps). If c<L V(upper^-), a rational interior point with strict inequality exists; choose any exact midpoint between upper endpoint and maximum of lower endpoint and equality threshold (c/L−b)/a when a>0. If a=0 cut0 is automatic. Do not evaluate volume after a radius jump for the wrong interval. There must be a passing interval by integration argument and monotonicity within intervals. All rationals have polynomial encoding size (LP distances polynomial bits, sums/products by integer owner weights, exact rational threshold/midpoint). Thus polynomial scan gives an actual certified radius and cut inequality, no random rounding and no irrational arithmetic.

Remove this ball as one output cluster and repeat on remaining U until empty. Every cluster nonempty, at most g clusters. At each removal,

	c(r) ≤ L V(r) ≤ L [β+sum of LP-weighted current edges incident to the removed ball].

Each original meaningful edge charged to incident LP sum at MOST once across all iterations: it is still current until its first endpoint removed, then disappears from subsequent induced graphs. Edges inside ball charged once too. Paid boundary edges likewise counted once (at first endpoint removal) and are exactly final between-cluster meaningful edges. Hence final physical cross mass satisfies

	R_cut ≤ L (gβ+C)=2 L C ≤ A_g η_cut,
	A_g=4 ceil(log₂(g+1))+4.

This is an explicit deterministic logarithmic-factor compatible cluster deletion approximation. It is not an assertion of constant-factor or arbitrary small paid cut, and does not optimize matroid selection itself; the separation between cut and coverage comparators below is deliberate.

## 4. Combine clustering with dual-basis certificate optimization

Keep all clusters as disjoint cliques of meaningful edges completed by free within-parallel-class pairs, discard/pessimistically pay EVERY original meaningful intercluster edge owner, total R_cut. Such paid edges may actually be satisfied by later modes; charge is a safe upper bound. No physical affine chart changes; actual rows still evaluated in final cheap word. Unary costs and fixed/permanent paid owner bookkeeping unchanged.

### Exact retained cover if there is a global independent literal certificate

If an independent selected literal cover of the original entire hard ambiguity graph exists, it also covers the retained clique graph (deleting edge constraints cannot destroy that certificate; adding free parallel edges is irrelevant on a dual basis). The preceding exact cluster-cover dual matroid intersection therefore finds a cover of all retained hard edges with actual forced/unary conditions. All paid meaningful edges outside clusters may need no cover, and R_cut gives true physical paid bound. This requires a certificate for the ORIGINAL retained-hard graph, not merely one for some different unknown deletion set; do not infer compatibility after rounder's different cut from existence on another cut.

### Weighted near with uniform or measured-overestimate clique cost

More generally suppose each output clique's meaningful internal physical edge weights are uniform w_C, or choose w_C equal to their maximum (0 if none) and replace within-clique meaningful weights by this value. Free within-parallel pairs also assigned artificial w_C. Any residual dual basis contains at most one element of each parallel class, so artificial within-parallel weights always cost0. All distinct-class pairs within cluster have genuine edges by compatibility. Define exact measured overestimate

	∆=∑_{meaningful edges inside an output clique} (w_C−w_uv) ≥0.

It is zero in the uniform case. For any actual residual dual basis O, surrogate uniform-clique internal paid cost is at least and at most ∆ above its true meaningful internal paid cost: only edges whose two endpoints are in O charged, each true difference nonnegative and ≤ its full difference in ∆. True unary costs unchanged. The previous slot-copy weighted dual matroid intersection optimizes surrogate exactly: per clique cost w_C binom(|O∩C|,2), plus unary omitted weights. Full dual basis ensures independent selected literal assignments, so real local menu extension and actual odd backfill hold.

Assume a hidden independent-literal partial certificate with total actual original paid owner mass ≤η, including permanent/fixed pay; its omitted set may be reduced to a dual basis (all genuine paid costs nonnegative). On this basis, after removing cross edges its true internal+unary cost plus fixed permanent pay is ≤η. Its uniform surrogate cost increases by at most ∆. The optimized surrogate basis thus gives a true internal+unary certificate cost plus fixed pay ≤η+∆. Add R_cut pessimistic actual cross pay:

	Total guaranteed physical paid ≤η+∆+R_cut
	                             ≤η+∆+A_g η_cut.

No requirement that the hidden certificate aligns with a hidden or rounded cluster partition, since removing arbitrary edge costs only decreases its internal objective. This is a true measured additive bound for arbitrary graph structure where both a small paid-independent-certificate comparator and a small compatible partition cut exist and output uniform distortion ∆ measured small. The latter is a condition of this solver, not inferred from small cut alone. For exact uniform weights ∆=0. An exact optimal uniform-clique count optimization is used, not an unjustified nonuniform weighted clique matching.

Choose actual modes satisfying all selected independent literal values in the verified affine active-port support, direct sum their actual cheap functionals, true original physical word odd. All guaranteed row owners exact, true all-three Q_3≤total paid. Legal trim D≤2Q_3+(N mod3) yields original legal near witness and check actual physical rows. If D<εN by the verified certificate, this resolves promised YES (a promised fixedgap NO cannot admit such legal word). A true exact target alone does NOT imply a favorable independent literal certificate η or low cut/distortion; the algorithm is conditional on them for guaranteed small paid mass. If measured budget not favorable, near output insufficient and no false exact feasibility claim. There is no generic low-cut result for arbitrary raw problem, no NP inclusion.

## 5. Strict actual analytic near control: heavy Fourier triangles with light connector edges

Use q=4, s=2 of the prior positive actual Fourier arbitrary-interaction mode source. Take t≥2 vertex-disjoint triangles, each with designated connector vertex. Add an arbitrary connected simple graph B on the t connector vertices (for example bounded-degree expander B, no new sampling here). Logical interaction graph G now has m=3t vertices; connected and degree max≤2+Δ_B. For EVERY internal triangle adjacency and each of the three nonzero Fourier forms a, create M>1 actual positive cross rows (same ordered pair of final readouts, FRESH slack per row). For every connector adjacency from B, add ONE cross row per a with fresh slack. All proper distinct positive rows, each endpoint uses all forms; extra copies simply determine their own slack readout, adding no constraint on the independent affine selector blocks. Canonical 21× source chart and blind grouping unaffected (mixed normal lines dedup same actual rank2 plane despite repeated fresh slack labels/physical row copies, and every form still retained). No new native raw or lift.

In each mode q4, internal positive Fourier source has 12 rows and independent normalized three-dimensional selector tangent over GF2/GF3. Cross row slack affine formulas preserve full direct sum, despite repeated identical slack normal aliases. True exact modes are allzero and arbitrary single nonzero mode, and more generally nonzero independent set in interaction graph; single changes span all canonical chart tangent directions in both fields, so full true affine saturation. Easy true YES, not an asserted hard NO or fixedgap reduction. Logical row count

	R_log=36t + 9t M + 3|E_B|,

and actual physical N_0=21R_log≥189 tM. All force/private canonical choices shared, earlier verified compiler applies. Each positive cross row payload has three actual owner copies. Every individual form's cross payload row can count3 for some local binary mode pair (both evaluate1); canonical cloud rows always exact. Thus literal clause graph on actual false representative requirements (one positive-form bit false per mode/form) consists of THREE copies, one per form, of interaction G, internal edges weight3M and connector bridge edges weight3. Active-port support is the binary linear profile image of t_mode∈F₂² on its three nonzero forms, rank2, full affine. Its effective matroid per mode is the rank2 uniform matroid on three distinct nonzero GF2 forms. The direct-sum dual has per-mode rank1 on three parallel columns. All have same physical endpoint sign false; no extra opposite literal IDs in this positive source. No dual loops or coloops initially, parallel classes exactly the three form literals belonging to one mode.

The measured partition comparator clusters each form layer's three mode vertices in each original triangle separately. This is compatible (actual graph triangle per form), and only connector edges cross. Total hidden cluster-cut weight η_cut=9|E_B| across all three forms.

There is ALSO an independent literal certificate paying at most η=9|E_B|: in each original triangle choose distinct omitted form index at its three mode vertices; select its other two false-literal requirements at each vertex. They are independent because any two distinct nonzero forms in GF2² are independent, and these chosen zero bits extend to a true mode (indeed mode index0). For a fixed form, exactly one vertex of each triangle omitted, so EVERY internal triangle edge of that form covered by at least one selected false literal. Connector edges are the only possible uncovered owners; total their physical mass 9|E_B|. This is a valid hidden comparator and can be strictly smaller than both-port independent retention: within any triangle, at most6 selected form-coordinate ports across its 3 vertices (rank2 each); if k_a are selected vertex counts of the forms, sum k_a≤6, each ≤3, so both-endpoint retained heavy edges at most∑ binom(k_a,2)≤6 of the9 heavy form-edges (maximum by concentrating k=(3,3,0)). Thus at least one-third heavy internal owner mass paid by that particular both-port comparator, regardless of near defect it may actually realize. No lower bound on actual D or other algorithms.

Crucially ANY allowed compatible cluster returned by the metric rounding has UNIFORM meaningful weights here, so ∆=0. A cluster containing vertices from two different mode parallel classes must use actual same-form edge between them (only meaningful edges are same form graph edges). It cannot include two different forms from one of those modes, since the other mode's fixed form would lack a cross-class edge to at least one. Hence such a cluster consists of one form on a set of mutually adjacent mode vertices. A clique of modes containing an internal original triangle edge lies entirely inside that triangle: at least one endpoint of that heavy edge is a nonconnector vertex, with no adjacency outside its triangle. Otherwise any multimode clique with intertriangle adjacency consists only of connector vertices and its actual edges are all light weight3. Single-mode clusters have only parallel free pairs. Therefore every compatible cluster has all meaningful weights3M or3 (or none), independent of which clustering the algorithm returned; arbitrary parallel fill free. This meets the strict weighted-slot assumption without knowing the hidden triangle partition.

Take g=9t active literal IDs; A_g=4 ceil(log₂(g+1))+4. The proved metric acquisition plus exact weighted dual clique slots yields certified total pay

	Q_3 ≤ R ≤ A_g·9|E_B| + 9|E_B|,
	D ≤ 18 |E_B| (A_g+1),
	D/N_0 ≤ 2 |E_B| (A_g+1)/(21 t M)
	       ≤ Δ_B (A_g+1)/(21 M)  if B max degree Δ_B.

Choose the analytic multiplicity integer M>max(1, Δ_B (A_g+1)/(21ε)) to get verified legal D/N_0<ε. This is a measured near-certificate contrast: original literal graph noncluster when B has edges and triangles, but cheap clustering succeeds with no supplied triangle partition by actual metric LP; bounded-degree expander connectors may give growing grouped/global graph width. The family itself easy allzero-mode YES; the paid disk proves actual physical normalized control, not superiority in solving exact targets or a fixedgap NO transfer. No new raw generated, no generic small cut/distortion inference.

## 6. Fixed pure rounding controls

c4-synthetic-weighted-compatible-cluster-region-growing-exact-radius-metric-rounding-replay-20261228.js uses four small abstract weighted graphs with exact supplied rational metrics (not an LP optimizer). It verifies every triangle and incompatible-distance condition, exact rational interval/radius choice before upward breakpoints, cut/volume inequality and incident charge, final compatible clusters and physical weighted cut against log bound, including C=0 free-parallel completion. 1,097 metric triple checks,22 compatibility checks,14 accepted radius/interval checks,4 output cut checks PASS. Objectives/cut masses 15/2→15,60/8→30,6/2→3,0→0. The third pure control is a heavy triangle group with light links, not the physical Fourier source. These are pure metric-algebra corroborations; the LP/theorem and actual source proof above are the guarantees.
