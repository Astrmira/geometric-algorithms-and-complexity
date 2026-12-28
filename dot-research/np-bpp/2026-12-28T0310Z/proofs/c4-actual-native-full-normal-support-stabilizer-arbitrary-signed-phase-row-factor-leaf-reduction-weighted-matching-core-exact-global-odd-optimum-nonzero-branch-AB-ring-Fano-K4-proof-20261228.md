# Full-support stabilizer branching in an arbitrary actual native odd chart; signed affine plane cost exact matching core; strict nonzero-branch AB-ring/Fano cubic carrier

Frozen 2026-12-28 C4, immutable. This extends the mixed A/B true repeated support-stabilizer decoder to **arbitrary actual raw proper square cubic inventory** whenever a measured factor-core condition holds. It does not assume a known typed lift, base repetition, ranklight, nearhalf, or zero affine branch. The key exact invariant is that the translation stabilizer E of the full RAW homogeneous normal support has at most N elements, so all of its affine phase assignments can be enumerated in polynomial time, and signed coset row factors retain EVERY original physical odd-chart objective. On each branch, peel genuine leaf factors; if remaining shared label incidence is at most2, solve weighted matching exactly, using standard parity-triangle and arbitrary two-port matching gadgets. This last backend and leaf/path factor processing are established ideas; credit B4 intrinsic normal-plane factor-kernel and optional-vertex two-port matching work, and earlier C4 normal-line completeness/matching and parity-laminar chart backends. The novelty is full support-stabilizer branch acquisition, exact signed affine offsets and automatic true chart backfill, plus strict actual cubic carrier where the nonzero stabilizer branch wins. No generic small core, no arbitrary legal-word optimum, no high-girth or fixedgap claim for the new carrier.

Prior C4 companion mixed A/B support parser: c4-actual-native-mixed-AB-cubic-full-normal-support-stabilizer-blind-active-private-plane-parser-exact-global-odd-chart-Tjoin-verified-ranklight-loggirth-lift-proof-20261228.md (26,651B; independent Graph §§1–5 PASS). That proof shows genuine extra lift annihilator in a special family by base support triviality; here E is allowed to include genuine base symmetries, and no probabilistic fiber hypothesis is needed for the conditional raw solver. Prior B4 b4-intrinsic-rank2-incidence-core-weighted-factor-kernel-affine-rank-K3r-cubic-N40320-structural-proof-20261228.md and followup optional 2-port matching gadget credited; our degree2 matching criterion is not asserted a new graph matching result.

## 1. Actual normal dictionary, exact E acquisition, and all signed branches

Let A be the actual GF2 incidence matrix of a proper native square cubic inventory with N row IDs and N material IDs. A row selects three distinct actual material IDs, each material occurs three times. Set K=ker_F2 A. Allones is a particular solution of A y=1 mod2. For each physical material v, let a_v∈K* be its coordinate readout normal in any actual homogeneous basis. The finite S={a_v:v physical material} is actual FULL support (not multiplicity or heavy subset), nonempty and spanning K*. Every odd word is uniquely

    y_v = 1 ⊕ t(a_v),       t∈K**.                     (1)

Define E=Stab(S)={e∈K*: S+e=S}. It is a vector subspace because translations form a group preserving S. Compute E exactly by choosing any a0∈S and enumerating shifts a0+a for all a∈S, testing exact translation equality of S by hashing raw normal labels. This scans ≤N candidates and gives all E elements explicitly; |E|≤|S|≤N because e↦a0+e injective into S. Thus rank e≤log2 N and all affine characters λ:E→F2 number |E|≤N. No assertion about rank of full chart K or quotient K*/E; may be arbitrarily large.

For each quotient label z∈π(S)⊂K*/E choose one representative r_z of its coset, with r_0=0 for zero coset when present. Since S stable by E, every element of each represented coset is actually in S, and if zero coset present then r_0=0 occurs as a true normal. For every material v, uniquely

    a_v = r_{z_v} + e_v,        e_v∈E.

In branch t|E=λ, define b_z=t(r_z), b_0=0. True physical bit is

    y_v = 1 ⊕ b_{z_v} ⊕ λ(e_v).                     (2)

Representatives need not form an independent basis or preserve sums in quotient; the offset λ(e_v) is retained for every actual material. We do NOT arbitrarily assume b_z independent in the actual chart. Instead the raw odd row equations + exact physical reconstruction will prove membership, below.

Every original row has XOR of its three original homogeneous normals zero (since every h∈K obeys that equation). After quotient, there are exactly three possible unordered support types:
* all three zero;
* {0,z,z}, z nonzero;
* {z1,z2,z3} distinct nonzero with z1+z2+z3=0 (basis of nonzero labels of a rank2 plane).

No other type possible over GF2. In the last type, define c_P=λ(r_z1+r_z2+r_z3), where representative sum belongs to E. For ANY actual row of this projected plane support P, its physical bits given by (2) have XOR one exactly iff

    b_z1 ⊕ b_z2 ⊕ b_z3 = c_P.                         (3)

Indeed original normal sum0 implies XOR of its e_v = XOR of representatives; allones origin contributes1. This parity is independent of which actual row copy or which material offsets occurred. On (3) only physical selected counts1 or3 possible, not 0/2.

For a row of type {0,z,z} the sum of representatives is zero identically; by original normal parity and b0=0, every b_z satisfies actual physical odd row constraint in this branch. Its actual count3 event is a unary table (or constant). For allzero projected row, actual odd also automatic by sum e_v=0, with fixed 0/1 count3 cost. Thus no hidden extra constraints are thrown away: actual rows give all branch factors.

Construct actual cost for branch λ:
* constant C_λ = number of allzero projected physical rows with count3 at their fixed offsets;
* unary g_z(b) = sum over all actual {0,z,z} row IDs of their count3 indicator using (2) and that b;
* for each distinct rank2 triple support P, factor f_P on the four assignments satisfying (3), equal to sum of true count3 indicators across ALL original row IDs of exactly that support, using their actual offsets (2). The other four assignments infeasible. This is explicit finite 8-entry table; physical copies not assumed identical or compatible in weight, only common parity from (3). Every entry is computed by scanning actual row IDs, not assigning synthetic weights.

For any candidate b respecting every (3), the actual word (2) is odd on ALL physical rows by direct row argument. Hence its y+1 belongs to actual K and corresponds to some unique actual t in (1). Further, it actually belongs to branch λ: for ANY e∈E choose a∈S and a+e∈S, and choose actual material representatives with those normals. Their quotient labels agree; (2) makes their y bits differ by λ(e), and (1) then implies t(e)=λ(e). This crucial proof uses full support invariance, not a guessed affine relation completion. Thus the constraints (3) on b are EXACT for physical odd words in branch; every feasible b has actual backfill, and all actual odd words in branch arise.

It follows true minimum original odd defect Q_λ in branch equals the finite factor problem

    min_b [ C_λ + Σ_z g_z(b_z) + Σ_P f_P(b|P) ],         (4)

with parity (3) hard per P. No additional arbitrary affine-dependency penalty is needed because physical original row parity plus coset offsets already certify true chart membership and branch. Branch feasibility itself always holds (a functional on E extends to K*); the raw backfill proof remains useful for exact objective verification. Even for arbitrary input, no hard constraint relaxation or hidden inverse map is assumed.

## 2. Exact leaf-plane factor reduction, and measured degree2 core

Unary tables may be arbitrary integer costs, all derived from physical nonnegative row counts. Initially coupling factors are only arity3 with fixed parity and 4 feasible assignments. Treat each variable z and its accumulated unary price g_z. The following ordinary exact variable elimination is especially simple because factor arity at most3:
* absorb any 0-port factor into constant, any 1-port factor into that variable's unary price;
* if z appears in no remaining coupling factor, choose minimizing unary value, record backfill;
* if z appears in exactly ONE remaining coupling factor of arity2 or3, take true local min over its two values including its unary cost. This reduces factor by one port; record argmin for every possible surviving port tuple. If it becomes unary or constant, absorb as above.

Every step is exact because eliminated z has no other unaccounted coupling constraint. The recorded conditional minimizing value later extends every feasible remaining tuple and achieves the exact eliminated objective; process backfills in reverse. Table size ≤8. Arity decreases, so polynomially many steps. Initially every triple relation has exactly four parity assignments, costs finite there, so elimination of one bit in such factor gives finite arbitrary 2-port table on remaining two bits. Any further 2-port reductions remain finite. If user extends to hard partial menus, missing entries can be handled as infinity, but original raw factors here all four parity states finite. A fixed elimination order can be used; no optimizer tuning. May additionally absorb an exactly separable pair table if verified, not required.

Suppose at the terminal core EVERY remaining label appears in at most two coupling factors. After the leaf removal it then appears in exactly two (unless no core). Each remaining factor is either untouched 3-port fixed-parity four-state table or 2-port arbitrary finite table from exact elimination. Variables are distinct within every factor, since initial projected distinct nonzero triples have distinct labels and reduction retains subsets. A label joining exactly two factors is one true shared bit, not two independent copies. Degree2 condition is measured on this actual reduced factor graph. Many arbitrary inputs fail it (one high-degree label can couple arbitrarily many factors). Nothing says support quotient or peeling always gives degree2.

We can now solve exactly by weighted matching. This is a standard gadget integration, with previous B4 arbitrary two-port optional-vertex table and C4 even-parity triangle / covered-required matching credited.

## 3. Weighted matching gadget glue, unary offsets and true branch optimum

For each remaining factor, choose one feasible reference assignment b^0 on its ports. Normalize local state x_p=b_p⊕b^0_p, so reference is allzero. Introduce required port vertices, one per factor-port incidence. Convention: x_p=1 means port covered by an INTERNAL factor matching edge, x_p=0 covered by EXTERNAL consistency link. Every port vertex required to be matched exactly once. Constant base cost f_P(b^0) is charged once per factor.

* 3-port fixed parity: normalized feasible states exactly 000 plus three 2-selection states. Put triangle on port vertices, pair edge pq cost f_P(b^0⊕1_p⊕1_q)−f_P(b^0). Internal matching is either empty (000) or exactly one pair edge, producing every true feasible state, exact cost with base.
* 2-port arbitrary table: introduce one OPTIONAL private vertex h, port vertices p,q required. Edges p-h,q-h,p-q respectively cost f(10)−f(00), f(01)−f(00), f(11)−f(00) in normalized coordinates. For 00 neither port internal and h may be unmatched; for10/01 only corresponding edge to h; for11 only edge p-q can cover both because h cannot match twice. Thus exact arbitrary 4-state table, parity not required.
* 1-port if retained for implementation: required p, optional h and internal edge p-h with correct cost difference; or absorb unary as above. Every optional vertex belongs only to its own local gadget.

These internal edge costs may be signed, allowed in exact weighted matching. No rounding of tables.

For each actual shared variable z, connect its two actual port vertices p,q. Their references b^0_p,b^0_q may differ. Equality of physical representative bit b_z requires

    x_p⊕x_q = b^0_p⊕b^0_q.

If refs equal u, use direct external edge p-q: chosen iff both x=0, not chosen iff both x=1. Attach unary g_z cost by adding base constant g_z(u⊕1) and external edge cost g_z(u)−g_z(u⊕1). This charges exactly g_z(b_z), in both states. If refs differ, insert REQUIRED dummy vertex d joined externally to p and q, with edge d-p cost g_z(b^0_p), edge d-q cost g_z(b^0_q). Exactly one external endpoint matched because d required; normalized statuses differ, so original b equal and exact corresponding unary price paid once. There are no other external links for a port. All reference and offset signs explicitly restored.

The graph requires all ports and consistency dummies to be covered, but local h-vertices optional. Any feasible actual core assignment extends to a matching covering every required vertex by choosing its exact internal gadget matchings and required external consistency links; any such matching gives actual factor states, equality of every shared original bit, and exact objective cost plus tracked constants. The graph size linear in number of actual remaining incidences, including optional vertices. All edges corresponding to actual factors/links are tracked for reconstruction.

Standard reduction optional-coverage weighted matching to ordinary weighted PERFECT matching: take two disjoint copies of the whole graph with same signed edge costs, and add zero-cost edge between corresponding copies of each optional vertex, with no cross edge for required vertices. Any matching covering required vertices extends to perfect in duplicated graph by taking same matching both copies and connecting unmatched optional twins. Conversely any perfect matching restricts in EACH copy to a feasible required-cover matching (cross edges only at optionals). Thus duplicated optimum exactly twice original optimum, even for signed weights; either restriction of optimal perfect matching is optimal. Invoke standard deterministic polynomial weighted general graph matching (not claiming novel matching algorithm). If no feasible matching, branch infeasible; all actual raw branches here have feasible odd word by t extension.

Unnormalize core statuses to b, reverse all local argmin eliminations, restore all constants and exact physical bits by (2). Verify every original selected row count odd, exact defect Q and branch λ via actual coset material parities (proof §1). This solves true minimum Q_λ exactly in polynomial time. Enumerating all λ∈E* (≤N), if every branch core condition holds and feasible solver verified, return minimum exact original full odd-chart defect:

    Q_odd = min_λ Q_λ,       3W=N+2Q_odd.              (5)

If some branch fails measured structure, can retain verified upper bound, or exclude it by genuine lower bound on weight such as prior actual alias-min test, but otherwise UNKNOWN on global optimum. No claim of arbitrary structural success. Q0 yields actual exact YES, positive global exact odd optimum yields true exact NO; fixed positive legal gap requires independent all-word proof. For N divisible3, legal output by removing 2Q/3 true material IDs has D≤2Q; for arbitrary N remove W−floor(N/3) actual selected bits giving D≤3[W−floor(N/3)] (≤2Q+2). No minimum over arbitrary legal nonodd words claimed.

## 4. Strict actual growing proper cubic carrier with NONZERO stabilizer branch better

We give a construction that uses real physical rows, not synthetic labeled normals. It demonstrates nontrivial full support symmetry of the **base itself**, which prior base-trivial E decoder could not assume zero branch, and a genuine projected degree2 coupled matching core of arbitrary actual simple 3-edge-connected cubic interaction graph Λ. No high-girth claim (short physical cycles), no general fixed-gap claim. The exact whole odd optimizer is polynomial despite chart dimension linear and no need for typed labels.

### 4.1 AB parallel-ring base

Use same actual A/B blocks as previous companion, now take a connected cubic bipartite **multigraph** Γ with t A/B each, t≥3: two parallel edge/color IDs p_i,q_i between A_i and B_i, and a connector c_i from A_i to B_(i+1 mod t). Parallel interaction edges are distinct actual color rows with distinct material IDs; physical native incidence remains proper and cubic. Each A uses slot0=c_i, slots1,2=p_i,q_i. B-good uses active slot0=c_(i−1), other two=p_i,q_i. Choose at least one B-forced, designate its slot0=p_i (internal), slot1=q_i, slot2=c_(i−1). Other B good. Let b number forced, g=t−b.

As earlier exact local GF2 block equations, each vertex has even homogeneous l triple. The two equations at A_i/B_i give l_{c_i}=l_{c_(i−1)}, hence all connector normals same h. Set l_{p_i}=p_i and l_{q_i}=p_i+h as actual independent readout forms. Active homogeneous cycle chart dimension t+1 (independent h,p_i). All t A private axes u_i and g B-good private x_i occur in pairs shifted by h because their slot0 is connector. B-forced has no private axis and includes actual zero normal twice. Full AB ring homogeneous chart dimension d_AB=2t+g+1, normal support exactly

    {0,h} ∪ ⋃_(w in independent axes p_i,u_i,x_i) {w,w+h}. (6)

All these axes independent with h. Verify actual proper rows exactly as prior native block construction even with parallel interaction colors: each shared row has two distinct A and one B material; distinct shared colors disjoint, nonstar private colors, local positive supports distinct. Physical incidence connected via ring and blocks.

For branch h homogeneous value λ, physical readout at h is 1⊕λ. If λ=0, every B-forced nondesignated connector h has physical bit1; its actual three duplicate-zero rows {0,h,h} have count3, forcing ≥3b defects. Choose physical p_i and p_i+h both0 and all private active-pair readouts0; every AB active/private triple then exact-one because h physical1. Forced other nondesignated internal edge has bit0; thus precisely3b defects, AB minQ on λ0. If λ=1, connector physical0, internal p_i and p_i+h physical opposite; choose at every B-forced the designated p_i physical1, other0. All active and private triples exactly-one, private shifted pairs automatically opposite, all repeated-zero rows exact; AB minQ0. This is verified via all projected physical row types (previous local formulas), regardless of A/B slots assigned here. So already nonzero branch essential.

### 4.2 Attach genuine Fano modules with one shared h and arbitrary cubic Λ coupling

Let Λ connected simple cubic graph on m≥4 vertices, 3-edge-connected (no cut size1/2), not necessarily bipartite. Use t≥m AB ring modules, one for each Fano attachment. Place at each Λ vertex a true Fano block with seven physical material labels corresponding to nonzero vectors of span(h_i,x_i,y_i). Write z_i=x_i+y_i, and g_i=h_i+x_i. Its seven actual row triples (local labels, distinct) are

    L1={h,x,h+x}, L2={h,y,h+y}, L3={h,x+y,h+x+y},
    L4={x,y,x+y}, L5={x,h+y,h+x+y},
    L6={h+x,y,h+x+y}, L7={h+x,h+y,x+y}.

Every material appears three times and every row distinct. Its complete homogeneous chart before graft precisely rank3 with free h_i,x_i,y_i and the named linear forms: row equations force all four sums, and named linear chart satisfies all seven. Full row rank4. Retain intact at each Fano block the three lines through g_i, namely L1,L6,L7. They are independent (distinct odd vectors, no odd3 sum zero), and XOR of all three is allones on its seven materials. Their span has exactly four odd vectors: the three lines and allones. The other four original row incidence vectors are odd and outside this rank3 span, but lie in original rank4 row space, hence all lie in the same nonzero quotient coset. **If the retained three rows are homogeneous zero, the old homogeneous residual of each of the other four rows is therefore the SAME bit r_i.** This equality holds even before imposing the four removed equations. Critical for multiple swaps.

Assign the three local port materials x_i,y_i,z_i to Λ's three actual incident edges in any permutation. Use four distinct incidence slots to exchange:
* h_i in L3;
* x_i in L5;
* y_i in L2;
* z_i in L4.

First, for each Fano i choose a distinct A module of AB ring, and its actual A positive row0 containing a2 (whose homogeneous normal h); swap that single a2 incidence with Fano h_i at L3. That A positive row is redundant in its original A block: XOR all four positive rows zero by each material incident to exactly2 of them. Removing only this row per chosen A still enforces its old homogeneous equation from the other three unchanged. Exchange just the two specified material incidence slots, not rows or whole material types. Second, for every actual Λ edge, swap its two corresponding designated x/y/z material incidence slots in the two Fano blocks (one row per port as above). All selected rows disjoint as row IDs because each Fano's four used lines distinct, each A chosen once. Each swap changes one material incidence per affected row and preserves every material's total degree.

Exact proof final actual kernel:
1. Every AB old homogeneous row equation except exchanged A row0 unchanged; that old row0 residual forced zero from three retained positive rows. Thus original AB kernel complete as (6), independent of new Fano variables.
2. At each Fano, retained L1,L6,L7 imply common old residual r_i on L2,L3,L4,L5. The modified A row0 equation from h swap is old residual0 plus h_i+h_AB, hence forces h_i=h_AB. The modified Fano L3 equation is old residual r_i plus same h_i+h_AB, hence r_i=0. Thus ALL seven old Fano homogeneous equations restored, not merely three.
3. The modified rows at each Λ port swap now each have old residual0, so impose exactly equality of its two exchanged homogeneous material readouts. Hence actual x_i,y_i,z_i tied across corresponding Λ edge; at each vertex x_i+y_i+z_i=0. These constraints are precisely binary cycle-space chart of Λ. Conversely any AB chart (6) plus any Λ cycle vector gives Fano local values with common h, satisfies all old rows and every swapped equation. No further constraints. This proves complete actual final homogeneous chart, not intended embedding only.

Therefore dimension of total actual homogeneous chart is

    d = 2t+g+1 + (|E(Λ)|−m+1)
      = 2t+g+1 + m/2+1.                              (7)

Every Λ active edge normal a_e is distinct nonzero on its cycle space (no one/two cut), independent of AB axes and h in direct-sum chart. Fano material readout support adds exactly the pairs {a_e,a_e+h} (plus already present h) for each Λ edge. Actual physical kernel readout equality on exchanged labels exactly proved, so their physical y=1+t(a) also equal in every odd word. Thus even after physical rewiring, original row integer count on any odd word equals the corresponding old local row integer count (substituted labels actual equal); objective decomposes AB/Fano as stated below. This is not claimed for arbitrary nonodd binary words.

Physical inventory after swaps: N=15t+7m actual rows and material labels, all row supports three distinct (swapped label from other block), degree3 all material IDs. Distinct rows in a Fano block because each retains ≥2 original local materials, and any pair of original Fano material labels appears together in unique row; across distinct blocks two rows cannot both contain two different original block-local labels in the same size3 support. In AB A chosen modified row retains a0,a1 and gains unique Fano h material; no other row of same A contains that external label. Unmodified original physical rows distinct as checked. Physical connectedness: each Fano's retained three concurrent lines cover all seven local material IDs and share g material, so remaining local incidence graph connected, all modified rows keep two local incidences. Each affected A positive block remains connected after losing a2 endpoint at row0; other diagonal double edges and a3 cross edge give connected positive-row graph, a2 material retains another local positive endpoint and its shared color row. All original color rows retained (h swaps at positive rows). AB ring physical connectivity remains, and each Fano has actual cross incidences to A through h swaps; optionally additional Λ cross swaps. Therefore final actual proper simple native incidence inventory is connected, square and cubic. Short cycles allowed here.

### 4.3 Exact full support stabilizer, projected core and branch optima

By complete kernel, full actual material normal support is

    S = {0,h}
        ∪ ⋃_(w in independent AB axes) {w,w+h}
        ∪ ⋃_(e∈E(Λ)) {a_e,a_e+h}.

Translation by h preserves it. In quotient by span(h), support is {0} plus the set of individual independent AB axes and the Λ edge normals in its independent cycle-space dual summand. Its translation stabilizer is zero: since 0 present, nonzero stabilizer shift must be one of these support labels. If in Λ summand, adding a nonzero AB axis gives a mixed vector outside support; if an AB axis, adding another distinct AB axis gives a two-axis AB label outside support. There are at least two AB axes. Thus E of actual S is EXACTLY span(h), rank1. This is genuine base symmetry, not extra lift annihilator.

After quotient, AB rows project only to {0,w,w} or allzero, since active planes {h,p_i,p_i+h} and private {h,u_i,u_i+h} merge h→0 and shifted pair equal. At Fano blocks, three original Fano lines containing h project to {0,a_e,a_e} for its three incident Λ edges, and the other four lines project to the same distinct nonzero plane {a_e1,a_e2,a_e3}. (Swapped labels equal old readouts proved; actual projected row supports same.) Each projected Fano active plane distinct across Λ vertices because simple graph and its incident edge labels distinct, and each active label shared exactly two such planes. Thus raw signed branch parser §1 recovers a genuine cubic degree2 variable/core-factor incidence graph Λ. No hidden role labels or known center; AB axes unary and eliminated, Fano core can be arbitrary simple 3-edge-connected cubic graph (including expanders). All costs actual row copies.

On λ=0 (homogeneous h0, physical h1), each Fano local rank3 functional either zero or nonzero. If zero, all seven selected bits1 and Q_local=7. Any nonzero linear functional on F2³ has four of its seven nonzero inputs with value1, hence physical y selected on precisely three, W_local=3. Since all seven old rows odd, 3W=7+2Q ⇒ Q_local=1. Therefore local min≥1. On λ=1 every Fano local functional necessarily nonzero irrespective of Λ cycle values, so exactly one original row/local block has count3 and all others1. As noted, swapped rows have same count in any odd word.

Thus global odd optimum on λ1 exactly m (AB ring can reach Q0 with independent choice of phases and Fano cost always m); on λ0 at least m+3b (AB min3b, Fano min≥m). Strict inequality for b≥1, even if λ0 core feasible all nonzero functionals. Importantly no overweight rejection of λ1: it is the TRUE best odd branch; λ0 alone fails optimization. Actual branch solver computes all signed table entries and their true global costs. Full chart rank and core width can both grow. For m,t unbounded genuine connected lowgirth proper cubic examples, no claim fixed legal gap or highgirth. If N not divisible3 no exact simply by count, but strict odd minimum branch computation remains meaningful. One may choose m multiple6, t=m for divisible3 growing carrier; still no all-word fixedgap theorem asserted.

## 5. Fixed genuine N88 K4 signed-branch replay (one predeclared stock)

Standalone immutable code:
c4-actual-native-full-support-stabilizer-nonzero-signed-branch-AB-ring-Fano-K4-N88-matching-core-replay-20261228.js (7,755B).

Take t=m=4, forced B indices0,2 designate internal p_i, other two B good, AB ring as §4.1, Λ=K4 with each Fano ports x,y,z assigned incident neighbors in increasing order. Ten actual incidence swaps (four h graft and six Λ edge port exchanges). Exact zero-based tuples (row,material,row,material), independently recorded:

    [0,2,62,60], [4,8,69,67], [8,14,76,74], [12,20,83,81],
    [64,61,71,68], [61,63,78,75], [63,65,85,82],
    [68,70,75,77], [70,72,82,84], [77,79,84,86].

Actual raw rebuilt and checks:
* N88 proper distinct actual row triples, degree3 all physical materials, connected. Actual GF2 rank74, homogeneous dim14 exactly (7). Raw full support34 distinct labels, translation stabilizer size2 (computed basis actual raw mask 0x3000), projected support17. This nonzero mask independently equals actual h readout; all h/exchanged Λ port equalities checked from raw kernel.
* Both λ branches raw actual projected row-type counts: allzero6, repeated-unary66, distinct nonzero triple rows16, exactly4 distinct plane supports each physical multiplicity4; six active labels each degree2 in plane graph K4. Ten independent nonzero AB quotient labels appear only unary. Raw parser receives only actual row IDs and computed normals (not known type/graph assignment); reconstructs actual branch costs.
* λ0 signed plane tables in binary mask order0..7 each [4,∞,∞,0,∞,0,0,∞]; base min constant/unary-only labels6. λ1 plane tables each [1,∞,∞,1,∞,1,1,∞]; base min constant/unary-only labels0. Unary active prices from three containing-h physical rows retained in both branches. These exact offsets show local cost table changes with stabilizer phase.
* Each branch independent direct enumeration all64 core edge assignments, true min Q0branch=10 (3 optimal core profiles), Q1branch=4 (8 optimal core profiles). Actual local triangle matching construction + external consistency links (12 required vertices,18 edges in both branches, finite subset perfect pairing DP35 states) matches exact optimum; its full physical backfill checked. λ0 W36,row histogram [0,78,0,10]; λ1 W32,[0,84,0,4].
* Independent enumeration ALL 2^14=16,384 actual raw odd words; each branch8192, original 1,441,792 physical row checks, exact branch minima10 and4, full optimum word counts3 and2048 respectively. This verifies actual strict benefit of nonzero λ and no spurious matching core word.
* Replay matching gadget uses finite exact DP for this tiny graph, not implementation of general weighted matching; theorem invokes standard polynomial backend. No new random stock, no topology or gap claim. Optional 2-port gadgets proved mathematically above, not needed in this strict Fano core. N88 not divisible3 (legal trim bound applies via floor, but not rerun), so exact YES not expected. The distinct goal is genuine full odd objective optimum with nonzero stabilizer phase and actual degree2 cube-plane coupling in a growing analytic family.

## 6. Scope summary

On ANY actual raw proper cubic inventory, support stabilizer rank at most log2 N captures a polynomial-size exact phase decomposition. Signed projected row factors and all physical weights are exact (including disparate offsets on rows of same projected plane). True backfill to the ORGINAL affine odd chart follows from all actual row parity plus support stability, not from line-dependency guesses. Conditional terminal coupling degree2 grants exact weighted matching solver, after elementary leaf peeling only; no universal small core. This complements previous mixed T-join family but allows arbitrary base stabilizer and actual phase optima outside zero, as strict N88 proof shows. Existing matching and local elimination theorem mothers credited. No general NP inclusion, no inference highgirth from lowgirth raw, no arbitrary legal optimum or fixedgap lower asserted for this carrier.
