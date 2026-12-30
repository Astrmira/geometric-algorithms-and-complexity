# Star-policy SCC outside set is an actual autarky; complete converse and connected lean boundary

Frozen 2026-12-27. Strong structural supplement to `b2_native_actual_source_exact_p--b878ea298f4699--ition_20261227-proof.md` (C3 independent audit PASS). Standard 2SAT reachability/autarky ideas, new exact equivalence to acquiring physically helpful two-pair policy and direct assignment gluing. Parent checked core reachability argument PASS. Not a universal efficient autarky finder.

## 1. Scope: active physical source and hard rows

Live proper OR3 rows and optional satisfiable hard 2CNF H as in parent theorem. If original rows discharged because H implies them, the autarky terminology below applies to LIVE actual OR3 plus H together. Original discharged rows automatically true whenever H preserved; do not assert each such row touched by outside pins is necessarily independently satisfied by those pins alone. With H empty and no discharged rows, exactly original source.

A partial actual Boolean assignment on U is an autarky for a formula if EVERY clause touching U has some literal on U true under it. Thus setting U as specified preserves satisfaction of untouched clauses and satisfies all touched clauses, irrespective of arbitrary outside values. Include hard units/pairs of H in this same requirement. This is existence-safe, not necessary pin for all original targets. Assume actual variables (live or hard) retained; unconstrained variables trivially allowed in an autarky.

For each live original row choose all three pairs or any two distinct actual two-literal subclauses, union covers all row literals; their conjunction with H defines full 2CNF F. Bad SCCs B_j of F are self-complementary, exactly those containing any literal and its negation. Let B union of all their literal nodes; let Z be all actual variable IDs with neither literal in B. Nonbad literals are exactly both signs of Z; bad SCC underlying variable sets V_j partition complement Z.

## 2. All outside variables admit jointly constructible actual autarky

Let T be literal nodes outside B reachable by directed implication paths from some node of B (using full original F). No need choose any truth target.

Claim 1: T consistent (contains at most one sign of each variable). Suppose l and NOT l both in T. There are bad SCCs B_i,B_j with paths B_i -> l, B_j -> NOT l. Since each B_i self-complementary and implication paths reverse under literal negation, there are paths NOT l -> B_i and l -> B_j. Combining B_i -> l -> B_j -> NOT l -> B_i merges all nodes into one bad SCC, contrary l outside. This remains true if i=j.

Claim 2: no arc from T to ANY bad SCC. If l in T with B_i -> l -> B_j, contraposition gives B_j -> NOT l -> B_i, so l lies on closed strongly connected path with B_i, contradiction. Since any successor of T outside is still reachable from B, T is implication-closed and consistent in full F.

Every unit or pair touching a variable whose T-truth assigned, and containing a false assigned literal, has an implication from that literal's negation in T (tail true) to its other clause literal, therefore other literal also T-true; unit false impossible by closure/consistency. If any assigned-in-T literal already true clause satisfied. Thus assigning T true is an actual autarky of F (on those assigned variables). It changes only Z coordinates. In particular may overwrite T bits of any satisfying all-outside formula (below), preserving all clauses it touches.

For any chosen pair or hard H pair with one variable in any bad SCC and other variable in Z, its actual Z literal must be TRUE in T: implication from negation of its bad literal (also in that same bad SCC) to its Z literal. Hence every such crossing pair is satisfied by its Z endpoint alone, irrespective of all bad-variable assignments. Units live on either side directly.

Now restrict F to all clauses involving only Z variables. This ordinary 2CNF F_Z is satisfiable: implication graph a subgraph of F, and no original SCC on Z contains both signs of any variable, so deletion cannot create contradiction. Compute any F_Z 2SAT model, overwrite values of T variables to their T-truth. Because T is an autarky on this subformula, the resulting assignment to ALL Z still satisfies F_Z. This is polynomial (actual SCCs, reachability, 2SAT). Every chosen pair or hard clause of full F touching Z now has a true literal on Z: if other var also Z ordinary F_Z satisfaction, if bad then T-true Z literal just proved. All hard H clauses touching Z satisfied independently of bad assignments.

Each LIVE actual original OR3 row touching Z has at least one chosen pair containing a Z variable (support union covers all three actual literals); that pair satisfied by a Z literal, so original row independently satisfied from Z. Thus the full Z assignment is an actual autarky of live physical OR3+H together, not just a set of crossing pair-clause retentions. This is stronger than earlier global 2SAT subgraph backfill; both valid.

## 3. Direct assignment gluing, physical factorization

Any chosen pair whose two variables are in DIFFERENT bad SCCs is impossible: implication arcs connect those complete literal sets both ways, merging. For each live physical row all of whose variables are bad, its chosen two or three pairs form a connected graph on its three variable IDs. Every pair connects two bad variables within SAME SCC, hence all three row variables in one B_j. Exactly such rows are local owned R_j of earlier theorem. Conversely every row touching Z is protected by §2.

Similarly each hard H pair whose variables both bad lies entirely within one B_j (units own variable), else is satisfied by Z autarky. Thus after actual pins on Z, remaining physical OR3+hard formula decomposes directly into disjoint original local (V_j,R_j,H_j). ANY local H_j assignments can now be glued **unchanged** by the explicit chosen Z assignment, unlike prior theorem where only satisfied-pair certificates glued via a global 2SAT solve. Crossing physical rows automatically true, local defect count exactly sum of local actual defect counts; original H-implied discharged rows also true. Hence physical opt additive and near upper as before, now stronger witness retention. No assignment of bad coordinates is used to acquire Z. Can still use global retained 2SAT backfill if preferable; it may improve paid rows but isn't required.

Recursive algorithm: if nonbad Z nonempty, remove that actual autarky and touched physical/H rows, solve residual components independently. Further policy changes inside components may acquire new autarkies. If exact or verified near local witnesses found, direct gluing yields actual source optimum/upper. Across recursion each touched row protected by its ancestor autarky and never counted again. With H added from target-safe exact consequences, existence of a true exact target preserved by all such autarkies; no unrestricted near optimum equality outside H.

## 4. Complete converse: policy-outside acquisition exactly autarky acquisition

Let (U,assignment) be ANY actual autarky of the active physical OR3+H (not necessarily matching, linear, or aligned with any prior reference). For every touched live original row, choose center of its two-pair star to be some actual true literal on U guaranteed by autarky. Both chosen pairs contain this literal and are therefore satisfied by U alone. For untouched rows choose arbitrary centers or all3. All hard H touched clauses also satisfied by U; hence U assignment is autarky of resulting full 2CNF F.

Its set of assigned true literal nodes is consistent and implication-closed in F: if tail true and its corresponding first literal false, exact touched pair/unit requires other literal on U true; no arc can leave the true-literal set. Therefore for each v in U its chosen true literal cannot reach its false complement, so v cannot belong to any self-dual bad SCC. Thus U subset of the mechanically determined Z for this chosen policy. No need original exact solution on unassigned coordinates.

Combining both directions:
   maximum possible |Z(policy)| over actual two-pair star policies
      = maximum possible support size of actual autarky of active OR3+H.
Also individually every autarky support U is contained in the outside set of some policy, and each such outside set itself supports an actual autarky. This is a structural equivalence, not a polynomial maximum-autarky algorithm. Searching a globally satisfiable star strengthening corresponds to full autarky, i.e. exact solving. Additional full3 rows optional but not needed for maximum.

## 5. Connected lean boundary and honest fixed-control interpretation

Call active formula lean if it has no nonempty actual autarky. By §2, for any chosen star policy of a lean formula Z must be empty (otherwise mechanically constructed nonempty autarky). Thus every actual variable is bad. For every actual physical row, connected support-union of chosen pairs forces all of its variables same bad SCC. Every hard pair likewise forces both variables same bad SCC. If actual active variable interaction graph (physical OR3 co-incidence plus hard pair edges) is connected, ALL actual variables then lie in a SINGLE self-dual bad SCC, all original live rows internal. Every star policy irreducible, recursive decomposition no first shrink. This is a genuine structural boundary for policy splitting, not a lower bound on solving via different methods. If formula satisfiable, full exact assignment itself an autarky, so no claim satisfiable source genuinely lean; difficult YES may have only very large/nonobvious autarkies.

In particular previous fixed actual n120 majority-autarky0 plus all400 one-center alternatives giant do NOT establish unrestricted lean: there may be a non-majority-aligned autarky discoverable by coordinated changes. Root independently reproduced that single-pass control. The new theorem identifies desired genuinely nonlocal acquisition as general actual partial assignment autarky (or paid-near variant); searching centers without exploiting such structure may simply recover the same hard core. Classical special autarky finders (reference-aligned, matching, linear) can be applied as safe preacquisitions without needing explicit policy search; maximum general remains not established here. No new raw run.
