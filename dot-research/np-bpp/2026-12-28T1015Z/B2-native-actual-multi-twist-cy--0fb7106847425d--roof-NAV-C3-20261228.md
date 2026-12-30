# Multi-twist favorable cyclic decks from actual left/right normal intersection and bi-kernel circulation

2026-12-28 NAV. Credit C3 exact-rank cyclic girth amplification/linear matroid rank construction, prior NAV odd-L rowwise-coherence quotient theorem and six-row module chain. New: a mechanical actual incidence linear-matroid-intersection condition for selecting multiple cyclic twist edges; left simultaneity forces coherence of a prescribed right-normal span while permitting many nonrepeat modes. Connectivity follows from explicit bi-kernel circulation, not merely a hoped-for voltage property. Strict growing connected loggirth carrier has t independent twists and blind actual color-refinement quotient acquisition despite nonrepeat kernel. Standard matroid intersection and color refinement not claimed new. No new raw sampling, no generic favorable set or source solver.

## 1. Actual left/right normal matroid intersection on incidences

Given proper connected square cubic base A on n labels/rows, rational right K=ker A and left H=ker A^T, both dimension d. For each actual material j let u_j its real coordinate normal in an exact basis of K; for each actual row r let v_r its real coordinate normal in an exact basis of H. Row standard unit e_r mod im A corresponds to v_r under natural left evaluation, so linear independence equivalent. Choose actual material subset X hitting every actual row (at least one X label per row); let r_X=dim span{u_j:j in X}. We require r_X>=1 for nontrivial connected twist construction.

Ground set is actual incidence pairs (r,j) with j in X. Two represented linear matroids: right vector u_j and left vector v_r assigned to each edge. Ordinary polynomial linear matroid intersection tests/finds independent S of size r_X. This is measured condition, not automatic for arbitrary X/A. Distinct rows and material labels in any such independent S (repeated vector would be dependent); every selected vector nonzero. Selected right normals form basis of span X (all in that span), and selected left normals independent. Given X and A, actual Gaussian bases/independence/certified max cardinality mechanical. No universal cheap X acquisition.

## 2. Cyclic cover exact real kernel decomposition / coherent rows

Choose odd prime L>r_X (e.g. by Bertrand a prime O(r_X+1); exact trial division polynomial in n suffices). Make actual cyclic L-sheet cover: every incidence parallel between sheet s row and sheet s material except incidences e=(r,j) in S, shift those to sheet s+1 material. All actual incidence bijections, proper degree/row scopes preserved.

For any physical real homogeneous vector x=(x^s), its sheet s equation is

    A x^s = sum_{(r,j) in S} e_r (x_j^s-x_j^{s+1}).

Project modulo im A. Independent left normals v_r force each coordinate difference zero. Consequently every x^s belongs to K, and all selected material coordinates equal across sheets. Since selected right normals span X readouts, ALL X-material orbits coherent on full raw real kernel. Conversely every tuple of K-vectors with common selected right-coordinate values satisfies all twisted physical equations. Exact raw real nullity

    d_raw = r_X + L (d-r_X)

because selected r_X functionals independent, their common value arbitrary vector in R^{r_X}, each sheet fiber dimension d-r_X. No assertion same GF2 rank; proof real. Extra real dimensions (L-1)(d-r_X) can be large.

Every quotient row touches actual X, hence previous odd-L rowwise-coherence exact majority criterion applies. Raw exact YES iff base exact YES (reverse repeated lift immediate), and raw fixedgap-NO promise descends at same normalized epsilon. Does NOT imply a base fixedgap NO always lifts to fixedgap NO: here exact descent but arbitrary near majority not established. If using this as raw->base certified reduction, NO direction just actual repeated legal candidate exact normalized D. The construction is useful for favorable decks, not general near gap amplification.

## 3. Actual bi-kernel circulation guarantees cyclic connectivity

Orient base incidence edges from row vertices to material vertices. For any ell in H and h in K define actual edge flow f_(r,j)=ell_r h_j. At row r outgoing sum ell_r (Ah)_r=0; at material j incoming sum h_j (A^T ell)_j=0. Thus f real circulation on actual incidence graph (signed values allowed).

Voltage vector z_e=1 if e in S, else0, with oriented traversal reverse -1. Since left readouts of chosen rows independent, choose ell in H whose selected row coordinates are 1 at one chosen edge e0=(r0,j0), 0 at all other chosen rows. Right chosen u_j0 nonzero, choose h in K with h_j0=1. Then dot(z,f)=sum_S ell_r h_j=1. If all actual cycle voltage sums were zero over integers, z would be vertex-potential difference (define potential along spanning tree, non-tree edges checked by fundamental cycle). Any gradient has zero dot with a conserved circulation, contradiction. Therefore some actual simple fundamental cycle has nonzero integer voltage sum; its magnitude<=|S|=r_X because each chosen edge traversed at most once. As L prime>r_X, that voltage nonzero mod L and generates cyclic group.

Path lifting: in connected base, reach this cycle from any base vertex, traverse and return to shift sheet by generator. All sheets of starting vertex accessible, then all fibers by base paths. Thus cover connected. This is rigorous automatic connectivity for any successful incidence matroid intersection S at this prime width, no separate random assumption. If base actual girth g, raw girth >=g by locally-bijective projection of nonbacktracking cycles. For base loggirth and L=O(r_X+1)<=O(n), N=Ln polynomial n so raw girth Omega(log N), Moore upper O(log N). Strict carrier below uses growing prime. No generic girth amplification from this twist alone.

## 4. Strict growing actual module carrier with many independent twists

Reuse explicit six-row module chain: module j=1..t (t>=2), i mod3 materials R_{i,j},C_{i,j}, rows

    S_{i,j}=(R_{i,j},R_{i+1,j},C_{i,j}),
    U_{i,j}=(R_{i,j},C_{i,j},C_{i-1,j}).

For each adjacent j,j+1 swap incidence C_{1,j} of U_{1,j} with C_{1,j+1} of U_{2,j+1}. All proper distinct degree3, connected (unchanged S rows connect each module's materials and every U retains local materials; cross links path). Actual n0=6t. As previously proved, original rows after eliminating C give r0+r1+r2=0, C_i=r_{i-1}. Original left kernel U row coefficients u0,u1,u2 arbitrary sum0; S coefficients -u_i-u_{i+1} by C columns, R columns then zero. At both socket rows U1,U2 evaluations independently arbitrary. For swapped module any homogeneous solution original module residual supported on used sockets, isolate those by original left kernel => each cross coordinate difference0; thus all original module equations, common r0 across modules. Conversely these satisfy swapped rows. So real and GF2 right nullity t+1, parameters shared h0 and independent h1_j, h2_j=-h0-h1_j. Each row contains precisely one each of actual phase readouts h0,h1_j,h2_j (cross swaps only h0). Actual exact YES by choosing common phase h0 selected, others0.

Actual left kernel after swaps: start with block original left vectors, impose u_{1,j}=u_{2,j+1} for each adjacent swap. These cancel each actual modified C1 column difference individually, hence actual left vectors. Constraints independent on block free coordinates u1_j,u2_j (disjoint tied pairs), dimension 2t-(t-1)=t+1, equal actual left nullity because right computed. Thus these are full left space. Evaluations u1_j for all j=1..t are independent: assign arbitrary, set u2_{j+1}=u1_j, choose u2_1 free, set u0=-u1-u2 and S as above. This establishes actual row evaluation independence, not inferred from graph.

Take X all phase-h1_j material types R_{1,j},C_{2,j}. Hits every actual row; right span rank t. Choose actual incidence (U_{1,j},R_{1,j}) for each module; these are unchanged by C1 swaps, right readouts h1_j independent, left u1_j independent. Thus size t common independent incidence set meets condition exactly.

For genuine loggirth use prior C3 deterministic digitwise cyclic rank-preserving girth amplification on this growing connected proper cubic base, repeating until girth >= log(n0) with polynomial total odd width L0 (product 3-powers, exponent geometric sum of previous girths). Exact GF2 nullity t+1; repeated real left and right spaces dim t+1 both included by actual type bijections, odd minor bound real rank forces equality. Therefore actual lifted row evaluators on a chosen row copy type U1_j and its actual R1_j incidence have exactly those independent left/right readouts. X all actual copies of X types; hits all actual rows. Choose one such actual incidence per module type. Now apply Sections1–3 with odd prime L>t, O(t+1). Highgirth base n=n0 L0 has d=t+1, raw N=L n has exact real dimension t+L, extra L-1. All phase h1_j material copies coherent across L sheets, and indeed across composite original fiber (their type readout repeated within each prior exact-rank sheet). Every row has that coherent phase. Raw connected and loggirth via cyclic connectivity/girth proof; no new sampled lift or fixedgap claim. Exact YES repeated. Nonrepeated actual exact words also possible by common h1_j value0 on all modules, select either h0 whole common phase or all h2_j per each new sheet, because shifted incidence h1 remains0; every actual row one. Thus genuine nonrepeat modes not only spurious kernel.

Prior exact-rank deterministic theorem locator:
dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md.
Uses exact/girth only, not fixedgap preservation.

## 5. Mechanical blind color-refinement cover acquisition (conditional general; verified strict carrier)

General recognition principle: start bipartite actual incidence graph and color material/row vertices. If initial colors constant on all fibers of some true uniform cover, ordinary iterative 1-dimensional multiset neighbor color refinement preserves fiber constancy by local incidence bijections. If stabilized classes exactly actual fibers (or some independently verified uniform cover partition), verify each actual color group size and quotient/actual incidence bijections, properness and degree. Then check actual rowwise real coherence, odd sheet count/tie criterion. No generic guarantee refinement separates fibers or initial colors fiber-constant; only passing physical cover and coherence certificate accepted. One heuristic: initial distinct colors for certain actual real-normal equality groups (e.g. high multiplicity) and neutral others; this is safe to TRY but need full cover verification (cannot assume any group homogeneous on hidden fibers). Polynomial actual refinement and checks.

On the displayed strict carrier the acquisition works blind even though two levels of covers not supplied. Real kernel parameters after t twists are common h1_j for j=1..t and independent h0_s for each cyclic sheet s=1..L; per-sheet h2_{j,s}=-h0_s-h1_j. All distinct actual nonzero normal vectors (independent parameter coordinates). Multiplicities in full real kernel chart:
- each common h1_j: 2 L0 L (two original material types per module, L0 former copies, L current sheets);
- each h0_s: 2 t L0 (all modules, two original types, one current sheet);
- each h2_{j,s}: 2 L0.
Since L>t, maximum multiplicity classes are exactly t common h1_j classes, distinctly identifiable without labels. Give each such actual normal class distinct initial material color, every other material neutral, rows neutral. Compute by actual rational normal equality/frequency, no unknown true word. These colors constant on composite fibers of original module base (actual composed incidence cover width L0 L).

First row refinement: every original row type in module j has exactly one h1_j material, so row color identifies module j. Then unmarked boundary materials C1_j have unique multisets of incident row-module colors: internal {j-1,j,j+1}, left end {1,1,2}, right end {t-1,t,t}. These distinct for every j (t>=2, endpoints distinct even t=2). They follow from exactly the two adjacent C1 socket swaps, and unchanged S1 occurrence. Other unmarked materials R0_j,R2_j,C0_j each see {j,j,j}, distinct across modules, not boundary kinds. Coherent colored R1_j,C2_j retain their h1_j group.

Next row refinement identifies whether row touches any now-distinguished boundary C1 type: S1_j,U1_j,U2_j do (possibly neighboring module C1 in U rows), S0_j,S2_j,U0_j do not. Next material refinement counts incident boundary-touching rows:
- previous coherent pair R1_j,C2_j respectively 2,1 (R1 S1/U1; C2 U2);
- previous unmarked local triple R0_j,R2_j,C0_j respectively 0,2,1 (R0 S0/S2/U0; R2 S1/U2; C0 U1);
- boundary C1_j already distinct.
Hence every original material type distinct after these exact refinements, across modules distinguished by prior colors. Next row refinement separates all original distinct row triples. Because true composite cover fibers remain monochromatic inductively, actual stabilized groups exactly original material/row fibers, uniform width M=L0 L. (L0 odd product 3-powers, L odd prime, M odd.) Mechanical quotient verification accepts; actual real coherent groups of phase h1_j still coherent across all M copies, every quotient row touches one, so exact odd majority criterion. No need identify intermediate highgirth base, cyclic twists or series cuts; only actual full-real readout frequencies and graph neighbor refinement, then independently verified cover. This strict example has t growing coherent-normal classes, large global rank and nonrepeat modes; simple exact assignment can also be acquired from phase patterns, no claim unique method.

No general success guarantee: if actual normal multiplicity classes mixed across fibers or refinement leaves collisions, do not infer fibers; test only actual verified partitions or UNKNOWN. The mathematical acquisition theorem is conditional on exact structural certificates, not an arbitrary NP solver.
