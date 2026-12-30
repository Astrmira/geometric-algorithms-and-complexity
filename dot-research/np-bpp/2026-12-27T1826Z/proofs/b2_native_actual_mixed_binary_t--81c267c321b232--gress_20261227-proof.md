# Mixed binary/ternary recenter: shifted selector charges cancel exactly, binary component contraction, and ancestry-meeting acquisition
2026-12-27 | B4 | Pure mathematics | Scoped nonlinear acquisition theorem

This extends the actual two-layer energy/atomic geometry to arbitrary recentered words of a proper mixed OR2/OR3 source, such as a safely contracted physical clone-equality compiler. It also removes the artificial special-selected-selector penalty of the earlier pure-ternary sufficient progress bound by retaining the known integer selector charges in each actual comparison. The compressed ancestry witness enumeration depends on incoming degree, not the possibly enormous component outgoing degree.

Mother notes are the B4 tailored metric two-layer proof, full atlas proof, correlation-aware CE proof, and the gap-preserving clone-block force retraction proof of 2026-12-27. This note proves the mixed metric and exact comparisons afresh. No generic low acquisition charge or general SAT convergence is asserted.

## 1. Source, affine chart, true witness acquisition

Let F be an actual proper CNF consisting of physical binary and ternary clauses, every variable occurring exactly five times with two occurrences of one polarity and three of the other. (This is exactly the reduced clone source after private guards are safely fixed: each clone has its payload clause and four binary equality occurrences.) Properness here means distinct variables within each physical clause. Multiplicity of physical rows is retained. Work in the actual mixed selector/garbage affine chart
\[
 \sum_{k=1}^{r_j}s_{jk}=1,\qquad
 g_{jk}=\ell_{jk}(x_v)-s_{jk},\qquad r_j\in\{2,3\}.
\]
For a full proper ternary physical compiler with pinned false private guards, the binary selector is precisely its subchart with the private selector and garbage readout fixed to zero; all other already fixed private rows/readouts remain fixed and contribute only irrelevant constants. Thus this can be a verified actual affine restriction, not an invented physical source.

Let the current Boolean word w have h false physical clauses. A majority variable currently has three true and two false occurrences; a minority variable two true and three false. Choose one true selected witness in every good clause. One may minimize the number K_sel of minority variables selected in BOTH true occurrences by a standard min-cost matching: each actual good row needs one true witness, majority variable slots all free up to its actual true count, minority has two slots with costs zero and one. Full assignment always exists. Min-cost gives the exact stated double-use count (a singly used minority slot can take its free first slot).

Choose one false witness in every bad clause by an actual capacitated witness matching, using capacity one on majority variables and capacity two on minority variables. This is always possible. For every collection R of bad rows the number of actual false incidences is at least 2|R| (binary or ternary). The incidences at a majority variable are at most 2=2 times its capacity, at a minority variable at most 3<=2 times its capacity. Hence the sum of neighbor capacities is at least |R|, the capacitated Hall condition. This uses actual proper row incidences and no target. In particular each majority variable has an unselected false occurrence, irrespective of its good-row witnesses.

Set all occurrence coefficients alpha initially one. For each majority variable bump one unselected false occurrence to two; for each minority bump one true occurrence to two, preferring an unselected true occurrence. If both its true occurrences are selected, bump either one selected (there are exactly K_sel such bumps). The alpha sums on true and false occurrences of each variable are both three. No selected bad occurrence is bumped. Let y be the coherent integer profile (truth w, selected onehot selectors, actual g); only the selected bad g=-1 is nonbinary.

## 2. Mixed tailored metric and exact shifted-coordinate charge accounting

Define real affine p by p_x=1/2 everywhere. For every binary row set its two p_s=1/2. For every ternary row set selected p_s=1/2, other two p_s=1/4. Set p_g=1/2-p_s, nonnegative. All fixed private coordinates remain fixed. Use weights w_x=1, w_g=alpha/p_s, energy centers c_x=c_g=1/2. The selector weights and energy centers are:
* For every selector with p_s=1/2 and alpha=1, take w_s=1,c_s=1/2.
* For every selector with p_s=1/2 and alpha=2, take w_s=2,c_s=1. Call these shifted selectors. They include selected bumps (binary or ternary) and unselected binary bumps.
* For every unselected ternary selector p_s=1/4, take w_s=4(alpha-1),c_s=1/2.

All weights are nonnegative integers. Truth and garbage weights are positive and determine all tangent coordinates, so the weighted quadratic is positive definite on the actual tangent space despite possible zero unselected ternary selector weights. Let K_B be the number of shifted UNSELECTED binary positions. There are exactly K_sel shifted SELECTED positions. Define E(z)=sum w_i(z_i-c_i)^2 and E_min as the sum of independent integer coordinate minima: w_i/4 for centers 1/2, zero for centers 1; fixed private costs can be subtracted as constants throughout.

Exactly as in the pure-ternary correction, p is the weighted projection of c onto the affine chart. Indeed w_g(p_g-c_g)=-alpha for every occurrence. For selectors the chosen weights give w_s(p_s-c_s)=1-alpha in ALL three cases. The tangent relation u_g=sigma u_x-u_s therefore gives combined coefficient one on every u_s, whose clause sum vanishes, and truth coefficients cancel by the equal alpha sums on true/false occurrences. Thus
\[
 \langle p-c,u\rangle_w=0\qquad(u\in V).
\]

Each selected bad g=-1 has weight2; other Boolean truth and garbage coordinates are at their integer minima. Shifted selected s=1 is also at its minimum center1; the K_B unselected binary shifts s=0 cost2 above minimum. All other selector coordinates attain their coordinate minima. Consequently
\[
 E(y)-E_{\min}=4h+2K_B.
\]
For any integer affine profile whose truth clamps to a false row, all its integer literals are <=0, and some selector is >=1 because they sum to 1, giving an actual g<=-1 of weight at least2. Thus every false physical row costs at least4 above coordinate minima, with distinct garbage coordinates. Moreover any explicitly known shifted selector now equal to zero costs2 extra, on a coordinate disjoint from these charged garbage readouts. This stronger comparison, not merely the crude 4h bound, is essential below.

Write v=y-p. For any integer coordinate y with p_i in [0,1], the scalar expression
\[
 2v_i^2-|v_i|-(1-2p_i)v_i
\]
equals 2y_i(y_i-p_i) for y_i<=0 and 2(y_i-1)(y_i-p_i) for y_i>=1. It vanishes on Boolean readouts and at the current bad g=-1,p_g=0 equals2, with weight2. Summing and using projection orthogonality gives
\[
 2\|v\|_w^2-\|v\|_{1,w}
 =4h+2\sum_i w_i(1/2-c_i)v_i
 =4h-K_{\rm sel}+K_B.
\]
Each shifted selected coordinate has v_s=+1/2 and adds -1, each shifted unselected binary coordinate has v_s=-1/2 and adds +1. All other terms vanish.

The exact useful gain identity will cancel BOTH artifact counts, not just bound them.

## 3. Two layers and actual binary mandatory contraction

Every truth variable is active in both layers, with direction +1 on current bit one and -1 on bit zero. Thus its literal direction is +1 on a currently true occurrence and -1 on a false occurrence. For each binary clause perform its selected-to-other selector switch in BOTH layers; for each ternary clause perform the two selected-to-other switches once each, in opposite layers. Each individual switch has selector +1 at selected, -1 at head; garbage -1,+1 respectively. These two full layers sum to 4v coordinatewise on all truth/selector/garbage readouts and are conformal to v:
* selected true garbage has total zero in each layer, selected false total -2;
* an unselected true garbage has nonnegative direction, unselected false nonpositive;
* binary unselected participates in the switch in both layers, as required by p_s=.5.

A mandatory opposing cancellation endpoint is selected true or chosen false. A two-ended event is selected true to false head; a one-ended switch has equal current literal truth statuses at its two endpoints. Every switch has at least one mandatory endpoint because selected false occurs only on entirely false rows.

Each binary two-ended event is present in BOTH layers. Build their actual undirected graph on truth variables, keeping all these edges, and contract its connected components to base nodes (including all isolated variables). These are exact actual connectivity components, not an assumed semantic quotient. All their binary mandatory events can be kept together with zero cancellation. A ternary two-ended event whose two actual endpoint variables lie in the same base node can also be kept automatically in either layer, regardless of schedule.

Now consider only cross-base-node ternary mandatory events. Acquire a maximum-weight subset assignable to their own two base endpoints of capacity two, with each event weight gamma_e=w_g(selected owner)/2 in {1,2}. This is an ordinary weighted b-matching on actual event nodes and base-node slots. Let C_0 be the sum of gamma over its unmatched cross events. (Internal ternary events and all binary mandatory events are not put into this matching, since they already lie inside a base node.)

Construct the degree-two bipartite graph of actual ternary clause IDs versus the assigned base endpoints. Each retained cross event is an edge. A clause has at most two assigned events, an assigned endpoint at most two. Optionally split some degree-two endpoint nodes into two copies as in the earlier CE theorem, prepay one of its two distinct assigned events (exclude it from the retained candidate graph but leave its edge in the scheduling graph), and let P_0 be the actual sum of gamma of all such prepaid events. No split is needed for correctness. Proper two-edge-coloring of the resulting paths/even cycles gives one independent fair orientation bit per nonempty component. In a physical ternary row with two assigned events they have opposite layers; with one, the other switch gets the opposite layer; with none, a fresh independent fair bit selects the two layers. Thus every physical ternary switch's layer is a single affine orientation-bit literal. Binary switches are simply present in both layers.

In each layer the retained cross ternary event graph on base nodes, oriented toward its assigned endpoint, has indegree <=1. Its weak components are pseudoforests. In the uncolored candidate retained graph the bound is indegree <=2, no bound on OUTDEGREE is necessary. The final variable components in a layer are actual unions of binary base components linked by these retained cross events. Cross events not matched or prepaid shall be treated as possible cuts; internal ternary events are automatically kept within a final component.

## 4. Local-to-global acquisition by pairs of predecessor ancestries

For each optional one-ended switch e (binary or ternary) let its endpoints be base nodes a,b and eta_e=w_g(unique mandatory endpoint)/2 in {1,2,4}. Its collision in layer ell means that the switch occurs in that layer and a,b belong to the same weak component of retained cross events. If a=b, this is determined simply by whether the switch occurs in that layer, so the collision charge for that pair is directly represented by this indicator (constant one for a binary switch, probability1/2 for ternary).

If a!=b, fix L>=1 and enumerate candidate directed walks ending at each endpoint in the retained base-node graph. All walk directions are the actual orientation toward assigned endpoints, not necessarily the physical owner-to-head direction. Repeat edges/vertices where possible; this is needed to witness predecessor cycles. Use two families:
1. Any walk of length exactly L ending at either a or b.
2. Any pair of walks of lengths at most L-1 ending respectively at a,b, with the same START vertex (allow length zero).

Impose that the optional switch e occurs in layer ell and all edges in a listed walk or walk pair occur in that layer. These are conjunctions of the actual independent orientation bits, with the binary switch imposing no bit demand because it occurs in both layers. If a bit is required both ways, drop that impossible conjunction. Otherwise its exact probability is 2^{-d} for d distinct demanded bits. Repeated edges and repeated orientation labels are handled exactly; no approximate independence assumption is made.

These conjunctions pointwise cover the true collision event. In the chosen layer, if either endpoint has a predecessor walk of length L, family 1 covers. Otherwise both finite unique predecessor chains terminate in fewer than L edges. A common weak component cannot be unicyclic: indegree <=1 and edge count equal to vertex count would force indegree one everywhere and infinite predecessor walks. It must be a tree with a unique indegree-zero root. Both chains start at this root when read forward, so give a pair in family 2. This is the same ancestry lemma as the earlier CE proof, but its implementation is different and avoids enumeration of many outgoing undirected paths.

Let Q(e,ell) be the sum of probabilities of all consistent listed conjunctions. Let p_e,ell be probability the physical switch occurs in that layer (1 for binary, 1/2 for ternary). Before assigning any bits, choose the smaller expectation between the sum of conjunction indicators and the switch-occurrence indicator as a pointwise upper bound on the collision indicator. For a=b choose the exact occurrence indicator. Keep the choice fixed. Summing all such weighted expressions defines F_bits, pointwise upper bounding total actual collision charge and with expectation
\[
 U=\sum_{e,\ell}\eta_e\min\{p_{e,\ell},Q(e,\ell)\},
\]
where the a=b term simply means eta_e p_e,ell. Assign orientation bits sequentially to minimize the exact conditional expectation of this fixed F_bits. Each conjunction's conditional expected value is zero if contradicted, otherwise 2^{-remaining demanded bits}; this is exact dyadic arithmetic. This yields a verified schedule of collision weight <=U.

Complexity importantly depends on candidate indegree rather than outdegree. At most 2^r directed predecessor walks of length r end at a fixed base node. The total lengths <=L-1 count is <2^L; their pairs count <4^L. Long ending walks count <=2*2^L. Thus the actual family size is at most O(m4^L) up to polynomial indexing and compatibility costs, regardless of arbitrarily large base components or base-node outdegree. There are polynomially many actual physical switches, and the bit count is polynomial in input. The exact CE implementation is polynomial for L=O(log n), quasipolynomial for L=O(log^2 n). No supplied source girth is used. There is no assumption that the computed U is uniformly small.

## 5. Actual signed-unit atoms, including binary cuts and optional collisions

In the acquired schedule take all final weak components in each layer (unions of actual binary base components). A kept two-ended switch goes within its final component. Any unmatched/prepaid cross ternary mandatory event whose endpoints are separated goes to its false-head component; if endpoints actually lie in one component it goes there with no lost cancellation. All binary mandatory events are internal by construction. A one-ended switch goes to its unique mandatory endpoint component unless its optional other endpoint lies in the same final component; in that actual collision case detach the switch into its own selector-only atom. Every physical switch occurrence in a layer is assigned exactly once.

For each final variable component form its full integer truth direction and all assigned selector-switch directions, using the actual affine relation to give its garbage readouts. For each detached switch take a selector-only direction. Call each such actual integer tangent d_C. Every row has at most one truth and one switch contribution inside an atom (one switch per physical row per layer). For binary rows this holds as well because the binary switch appears once in that layer. Whenever both contributions are in one atom they cancel: the only co-located pairs are mandatory, since same-truth optional pairs were detached and separated cross events contribute from just one endpoint. All other coordinate entries are 0 or +/-1. Thus every d_C is signed-unit, with an explicit integer parameter preimage. The larger component bank could be sign-gauged to TU as in prior proofs, but these direct rank-one atoms suffice.

The entire layer directions are conformal before splitting. Summing the actual atom vectors u_C=d_C/4 gives exactly v. Separating a two-ended cross event loses only the selected true cancellation because the switch is assigned to the false-head component; normalized extra L1 is its gamma, charged at most C_0+P_0 across both layers (each ternary head switch occurs in just one layer). Binary mandatory events are never separated. Detaching a one-ended collision loses exactly its mandatory cancellation, normalized eta, charged <=U by Section 4. All other contributions have compatible signs. Therefore the exact weighted atomic cancellation satisfies
\[
 C:=\sum_C\|u_C\|_{1,w}-\|v\|_{1,w}
 \le C_0+P_0+U.
\]
Binary optional switches appear in both layers; their two possible collision charges were counted separately in U, so no hidden multiplicity is omitted. If one becomes detached in just one layer, only that actual cancellation is charged.

## 6. Exact shifted-selector artifact cancellation in the actual physical gains

Define
\[
 \delta_C=2\langle v,u_C\rangle_w-\|u_C\|_{1,w}.
\]
As in earlier two-layer proofs, its sum is 4h-K_sel+K_B-C by Section 2. Because d_C=4u_C is signed-unit, its energy comparison is exact:
\[
 E(y-d_C)-E(y)
 =-2\langle y-c,d_C\rangle_w+\|d_C\|_{1,w}
 =-4\delta_C.
\]
Here the squared norm and L1 norm agree on the actual signed-unit tangent. The unit truth step flips precisely the variable component and keeps all others fixed; the assigned selector switches change the selected onehot witness to exactly one other head in each affected row. Thus the actual source truth and selectors are Boolean, even if some garbage becomes a bad g=-1 or other value. Standalone selector-only directions leave truth fixed. All physical rows can be evaluated directly.

Let h_C be the actual false source row count after this unit move. Let L_C count shifted UNSELECTED binary coordinates whose head is switched into by this atom, so that s goes from 0 to1, and let S_C count shifted SELECTED coordinates whose witness switches away, so s goes from1 to0. The former removes its known integer selector penalty2, the latter adds penalty2. All other shifted unselected binary selectors still equal zero, and all shifted selected not switched still equal one. These are actual coordinates, not inferred from the true/false status of the row. Hence the improved integer lower bound of Section 2 gives
\[
 E(y-d_C)-E_{\min}
 \ge 4h_C+2(K_B-L_C+S_C).
\]
The false-row charge is on its own negative garbage readout, never one of these selector coordinates. Combining this with current energy \(4h+2K_B\) and the exact step difference yields
\[
 \boxed{\quad h-h_C\ge\delta_C+(S_C-L_C)/2.\quad}
\]
This is a true physical comparison for each component, even when its right hand side is negative.

Now count selector shifts across the FULL deterministic atom bank. Every shifted selected witness is switched away exactly once in each of the two full layers (whether binary or ternary), and every switch belongs to one actual atom; hence sum_C S_C=2K_sel. Every shifted unselected binary head is switched into in both layers, so sum_C L_C=2K_B. There are no shifted unselected ternary heads. Thus the two artificial coordinate-center terms cancel **exactly** in the sum of the actual physical gains:
\[
 \sum_C(h-h_C)
 \ge (4h-K_{\rm sel}+K_B-C)+(K_{\rm sel}-K_B)
 =4h-C.
\]
In particular
\[
 \boxed{\quad 4h>C_0+P_0+U
 \quad\Longrightarrow\quad
 \text{a strict genuine source-defect improvement.}\quad}
\]
There is no K penalty in this actual improvement theorem, even at arbitrary recenter. The shifted centers were a geometric accounting device; their known integer penalties must not be mistaken for real source defect. This also sharpens the earlier pure-ternary arbitrary-recenter proof by removing its conservative K_sel penalty, retaining the same measured actual cancellation thresholds.

The algorithm simply evaluates the actual component flips and accepts one with strictly better source defect if found; the inequality guarantees existence when the measured condition holds. It does not need to solve a component LP or even choose by delta. Sum of positive actual gains is at least 4h-C_0-P_0-U when positive, since deleting negative-gain terms only increases the sum. For independent batch, use the actual physical conflict graph on profitable variable-component moves: two moves conflict if they touch a common actual row. Each row touches at most six variable-component moves (three variables, two layers; binary at most four). If all components have size <=b, each touches <=5b source rows, hence degree <=25b and greedy coloring yields a batch gain at least the positive lower sum divided by 25b+1. With large components, simply use the actual measured conflict graph or the best single move. A selector-only move has truth unchanged and cannot strictly improve true defect. A conflict-free collection has exact additive true gains because its affected physical row sets are disjoint.

Repeat at arbitrary recentered words, rebuilding actual witnesses, shifted metric, binary mandatory contraction, event matching and the CE schedule. Every certified successful round lowers integer h, so at most m successful rounds. An observed failed sufficient condition is UNKNOWN, not a NO certificate. This explicitly applies to the reduced binary/ternary clone-equality image after its initial majority law, but does not imply that its hard semantic residual has small C_0/P_0/U.

## 7. Scope

Mechanical nonlocal acquisition here contracts genuine binary mandatory connectivity before scheduling any ternary cross event, so huge source regions may count as one actual node; the ancestry-meeting enumeration remains polynomial for L=O(log n) independently of node outdegree. The earlier no-source-girth CE proof on individual truth nodes is a special case with no binary rows. The exact shifted-selector cancellation is a new physical gain comparison, not a claim that an arbitrary L1 projection is a global SAT solver.

The previous actual gap-preserving clone construction has a special initial mixed-chart conformal law: all cross switches are collision-free, so progress is immediate. After equality phases align, binary base components can encompass complete original variable fibers, and ternary cross interactions reproduce original SAT. There is no generic reason for their measured event assignment/collision charge to be below 4h. No numerical gap for original B2, no universal QP/BPP inclusion, and no unseen low-distortion assumption is asserted.

Independent audits requested; this is pure mathematics with no new stock or tuned experimental control.
