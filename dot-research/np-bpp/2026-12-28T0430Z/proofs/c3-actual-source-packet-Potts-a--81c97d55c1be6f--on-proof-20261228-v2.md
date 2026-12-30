# Actual packet Potts agreement: verified finite overwrite/mask lattice closure gives nonlocal exact mincut alpha-expansion and target-free near/exact source acquisition

2026-12-28. Standard metric graph-cut alpha-expansion extended to HARD actual finite relation packets by explicit verifiable local mask closure. From arbitrary allowed packet tuples: exact source acquisition on YES under the stated language checks, Potts factor-two agreement on general such sources. Composes with NAV's exact canonical physical legal energy embedding. Distinct from NAV star/k-submodular BLP, C7/B4 arbitrary two-parent chart cuts, and C3 partial-Latin defect routing. Credit standard alpha-expansion, cut submodular pair representation and its approximation calculation; new scope is actual per-relation recognition and exact global move using local mask-lattice implication presentation. No generic hard source language premise or NP inclusion. One fixed N9 logical table control, no raw inventory.

## 1. Actual agreement objective and finite relation conditions

Each actual constraint owner e has nonempty finite allowed tuple table R_e on its ordered actual distinct category labels. A packet chooses one allowed tuple; different owners sharing a category may disagree in their occurrence states. Use a common finite alphabet (or actual consistent per-category state naming). For every actual category connect its occurrence copies by pairwise Potts discrepancies (for degree-three NAV image use all three pairs). The objective
              P(x)=sum_actual occurrence pairs uv w_uv [x_u differs from x_v]
is evaluated on the actual occurrence labels, with all local packets allowed. Unit pair weights give polynomially bounded integer total energy; more general nonnegative weights are allowed in the proof, polynomial iteration bound requires bounded total integral magnitude (or fixed denominator scaling). If every category's pair graph connected, P=0 iff occurrence values agree globally; in that case their common source assignment satisfies every actual packet. A true source satisfying assignment gives P=0. The unrestricted optimum here is over allowed packet tuple collections, not arbitrary physical legal words.

For a current allowed tuple x in R and state alpha, an expansion changes any subset S of positions whose current state differs from alpha, replacing them by alpha. Define measured active coordinates I and feasible expansion masks
       I={i:x_i!=alpha},
       F_{x,alpha}={S subset I : overwrite x on S by alpha gives a tuple in R}.
Empty is feasible. Require two explicit finite table properties on EVERY packet relation:
(L) For every x in R and alpha, F_{x,alpha} is closed under BOTH union and intersection.
(O) For every x,y in R and alpha, the target-induced mask {i:x_i!=alpha, y_i=alpha} belongs to F_{x,alpha}.
Thus the tuple formed by overwriting alpha positions of another allowed tuple y into x must be allowed. This is not arbitrary subset mixing. O already gives union closure by applying it to two allowed overwritten tuples relative to the same x, but we test both properties explicitly, including intersection. Mechanically enumerate each actual finite table (or cache same table), allowed tuples, alphabet, all masks and their pairwise unions/intersections, and all candidate y. For fixed arity/language this is polynomial in input. Arbitrary source relations need not pass: usual proper inequality can fail union closure, and arbitrary NAE does not satisfy these conditions. Actual per-category consistent state naming is required; if relabeling changed the table, test its measured version.

## 2. Exact finite mask implication representation and one global minimum cut

Let F⊆2^I contain empty and be union/intersection closed. Let U=union_{S∈F}S in F. Any coordinate not in U is impossible to switch (hard pin0). For each i in U define M_i=intersection_{S∈F:i∈S} S, an actual feasible mask containing i. Impose hard directed implications t_i=1⇒t_j=1 for every j in M_i. This represents F EXACTLY. Necessity follows by intersection. Conversely a set S⊆U obeying all implications contains M_i for every i∈S and equals their union since each contains its own i. Thus S∈F, including empty separately. Cyclic implications are valid equality requirements. A singleton/empty-only mask family merely pins its impossible coordinates. No relation is approximated.

For a fixed alpha use Boolean switch bits t on actual occurrences. Encode each packet's true mask feasibility by the preceding directed implications and pins. For any actual occurrence-pair Potts term where both old states a,b differ from alpha, the four costs are:
     E00=w[a!=b],  E01=w, E10=w, E11=0.
They are submodular: E00+E11<=E01+E10. If either occurrence is already alpha or has impossible switch, restrict to unary as appropriate; still submodular. More generally a true metric d gives table E00=w d(a,b), E01=w d(a,alpha), E10=w d(alpha,b), E11=0, submodular by triangle inequality.

For completeness binary submodular table E00,E01,E10,E11 has exact representation
    E(t_i,t_j)=E00 + p t_i+q t_j+c t_i(1-t_j),
    p=E11-E01, q=E01-E00, c=E01+E10-E00-E11>=0.
Verify on four assignments. With t=1 on source side, use arc i→j capacity c. Nonnegative unary weight h t uses node→sink capacity h; negative h uses source→node -h and constant h. Thus all actual pair penalties are exact finite cut costs plus constants. Use hard arcs for mask implications (i→j) and impossible-coordinate pins (i→sink), with capacity 1 plus sum of every nonnegative finite soft arc capacity. All-keep is feasible and costs <= that soft sum in the arc metric, so no minimum cut crosses a hard arc. Every candidate minimum-cut assignment therefore keeps EVERY actual packet allowed, and is true global minimum among all feasible simultaneous alpha-expansions. No chart equation or relation dropped; evaluate the resulting occurrence energy directly. One polynomial mincut per alpha on actual occurrence vertices.

## 3. Target-free exact YES and factor-two Potts acquisition

Start with ANY allowed tuple per packet (first measured table entry suffices). Sweep every alpha by exact global mincut, accept only strict true energy decrease; repeat sweeps until none improves. For integer total energy bounded polynomially, strict decreases by >=1 give polynomial many accepted moves and sweeps. For fixed finite metric code with small denominator scale to integer energy. No generic strongly polynomial iteration assertion for huge binary weights. The resulting actual allowed tuple collection is locally optimal against EVERY alpha-expansion. No near or target assignment was used.

Let y be ANY other allowed tuple collection, e.g. a global optimum (proof only). For each alpha take the comparison move x^alpha changing exactly the occurrences whose y-state is alpha to that alpha, preserving every local relation by O. The solver's local optimality gives P(x^alpha)>=P(x) for all alpha, so total comparison gain is <=0.

For each actual occurrence pair uv with weight w and current cost c=w[x_u!=x_v], calculate the contribution to total gains:
* If y_u=y_v=alpha0, only comparison alpha0 changes the pair, making its cost0. All other alpha moves leave it unchanged. Total gain EXACTLY c.
* If y_u!=y_v, only the two expansions for those target labels can affect the pair, each changing its own endpoint (possibly already correct). Total gain exactly 2c-w[y_u!=x_v]-w[x_u!=y_v]>=2c-2w. The cost of that pair in y is w.

Summing all actual pairs, total gains >= P(x)+sum_{target-different pairs}current cost−2P(y)>=P(x)−2P(y). Since gains sum <=0, we have P(x)<=2P(y), hence P(x)<=2P*. This is the standard alpha-expansion approximation computation, with new exact recognition of the local hard relation overwrite and mask-lattice premises that make every compared move possible and polynomially optimizable. Without those premises the proof would not justify the attempted target moves.

In particular if the true source is YES, a globally consistent packet choice y has P(y)=0. Every nonzero-energy current state then has some alpha with strict improvement, found by the sweep. The algorithm terminates at P=0, returns globally consistent actual category values, and all original source constraints are verified true. This is an actual POLYNOMIAL exact source acquisition on the verified table subclass from arbitrary independent allowed tuples, not a repair of a supplied near state. On NO the factor-two guarantee is to agreement energy, not arbitrary physical legal optimum.

For fixed finite positive metric with smallest nonzero distance m and largest M between states, the same proof gives conservative factor 2M/m: in target-different pair subtotal the two new distances at most2M <=2(M/m)d(y_u,y_v), while target-equal gives exact c. Thus still exact YES, onehot half-Hamming gives Potts factor2, and three-state star code distances1/2,1 give factor4. Injective code sufficient; no invalid bitwise median used. Exact local table states maintained throughout.

## 4. Actual three-occurrence source/physical metric bridge

For each actual category variable with exactly three occurrence copies, plurality needs minimal number d_v of changed occurrences to make all three agree. Its Potts pair sum P_v is precisely:
        all same: d_v=0,P_v=0;
        two same: d_v=1,P_v=2;
        all distinct: d_v=2,P_v=3.
Therefore 1.5 d_v<=P_v<=2d_v. From allowed local packet states, a common plurality source assignment can violate an actual owner relation only if at least one of its occurrences changed, so Q_src<=sum_v d_v <= (2/3)P(x). Our approximation gives <=(4/3)P* on that measured source. If P*=0 it is an exact source word without plurality changes.

On NAV's independently verified true onehot three-incidence metric energy construction, the exact canonical legal physical embedding of allowed packet tuples has D_legal=2 c L P(x), c actual occurrence-copy multiplicity and L lift width; pair half-Hamming of onehot labels equals unit Potts discrepancy. Thus the new target-free solver gives a fully verified raw legal word with D<=4 c L P* in that canonical landscape (true local witness and exact physical backfill/trim by NAV). Not a claim of factor2 to unrestricted arbitrary legal physical optimum. If source true YES, P*=0 and exact W=N/3,D=0. Actual raw source inverse and state naming are separate verified conditions, not assumed on arbitrary raw graph. For the general finite metric use the appropriate actual code energy identity and metric factor above where its construction verified. No initial near raw word required for this language subclass.

Separate C3 coordinatewise single-forbidden-slice partial-Latin transport theorem has a sharper STAR metric bridge noted by NAV: with three-state star code (one center, two leaves) any forbidden tuple has true menu distance exactly one in the star Hamming metric, because changing any chosen coordinate to a star-neighbor is allowed (its current state was the unique forbidden slice value; each star state has at least one neighbor). Allowed cost0, any forbidden positive integral star cost at least1. So the previously proved <=one defect per connected such source component directly gives actual canonical legal defect <=2 c L per component on that separately verified STAR code construction; earlier onehot <=4 c L remains valid. Do NOT infer those partial-Latin relations satisfy alpha L/O; the two acquisitions apply to different language checks.

## 5. Fixed actual N9 logical control with genuine relation implications (no raw inventory)

Use the same existing proper N9 Latin source topology, actual ordered owner (i,j) on a_i,b_j,c_(i+j mod3), occurrence degree3. Measured default allowed relation is the three-state table
                R={ (0,0,2), (0,1,2), (1,1,2) },
coupling first two actual labels by Boolean order while third fixed to2. Row (0,0) is the singleton pinned R_pin={(1,1,2)}. This is not just equality-supernode Potts: in R current (0,0,2), alpha1 has masks empty,{second},{first,second}, requiring first→second; current (1,1,2), alpha0 mask implications reverse. All tables obey L/O (binary meet/join on first two coords, fixed third label and unary restriction). Actual finite tests verified every table and alpha.

Predeclare the allowed starting tuples in row-major order
   (1,1,2),(0,0,2),(0,0,2),
   (0,0,2),(1,1,2),(1,1,2),
   (0,1,2),(0,1,2),(0,1,2).
Every tuple allowed but actual occurrence disagreement P=10. Use fixed alpha sweeps 0,1,2 with exact mincut and only strict decrease, no source target:
    alpha0: P10→4 (accepted),
    alpha1: P4→0 (accepted),
    alpha2: unchanged0,
    next sweep 0,1,2: unchanged0.
Each of these six exact integer mincuts independently matches brute enumeration of ALL actual feasible expansion combinations (72,2916,1,576,32,1 states respectively). The actual table L/O comparison count436 all pass. The final common states are
             (a0,a1,a2,b0,b1,b2,c0,c1,c2)=(1,0,0,1,1,1,2,2,2),
with all nine actual row tables true. Two distinct global expansion phases are actually required by the fixed procedure to reach zero from the predeclared allowed inconsistent tuples. This is a finite demonstration of the local implication masks and global energy changes, not a claim no other simple source solver can solve this easy example. Standalone replay uses exact integer maxflow and independent exhaustive move verification on precisely this fixed logical topology, no raw physical stock constructed or rerun.

This proves a genuine nonlocal acquisition algorithm on an explicitly recognizable source language class, not arbitrary source or fixedgap hardness, and does not imply NP subset BPTIME(n^{O(log n)}) or NP subset BPP. Peer mathematical audit requested.
