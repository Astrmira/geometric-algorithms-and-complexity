# Exact positive-profit decision in a width-two true grant bank is NP-complete: serial rainbow path with two loops
C3, 2026-12-27. Parent-approved sharp boundary to the fixed-positive-density polynomial rainbow-bicycle theorem. The source realization is exact5, proper actual signed, connected, and uses a fixed eligible flip domain and allowed terminal-paid pool. It is a reduction to the RESTRICTED grant-bank/paid repair improvement problem, not to unrestricted source SAT or fixed-gap NO (indeed every physical source output below is unrestricted SAT). No ETH, no computational time lower bound, no raw run. Elementary explicit rainbow-path reduction from ordinary proper 3SAT; no reliance on an unverified rainbow-cycle complexity theorem.

## 1. Explicit width-two labeled bank decision

Given a finite undirected multigraph with actual paid vertices, each edge labeled by one actual bad reward label, interpret an ordinary edge {u,v} as true grant witness {u,v} and a loop at u as singleton {u}. Parallel edges allowed; repeated labels represent alternative grants, not additional rewards. For any paid vertex set P, let L(P) be DISTINCT labels of edges wholly in P. Define

    f(P)=|L(P)|−|P|.

Existence of P with positive f is in NP (actual P and original labeled edges can be checked in polynomial time). Equivalently one can select edges with all labels distinct and whose union has more edges than vertices: for a profitable P choose one contained edge per granted distinct label. Conversely the endpoints of a distinct-label connected positive-excess subgraph give profitable P. This matches the verified singleton/pair grant graph criterion of the earlier root-approved proof.

We give a family in which this exact positive-profit decision is NP-hard, while ANY positive value is exactly one, and its paid set is necessarily large. Therefore the fixed-positive-density assumption of the deterministic polynomial small rainbow bicircular circuit acquisition theorem is essential for that theorem's stated scope.

## 2. Serial rainbow path graph from ordinary proper 3SAT

Take an ordinary proper signed 3CNF F with n variables (all occurring, unused variables discarded), M≥1 clauses, each three distinct variables. Ordinary proper 3SAT is NP-complete. Introduce a distinct **occurrence color** for each of its 3M literal occurrences (including row and position, not just variable or sign).

Build an undirected graph as a serial chain of n variable gadgets followed by M clause gadgets. Start s=v_0, and use consecutive articulation vertices v_0,...,v_{n+M}=t, with each gadget connecting its entry/exit and fresh internal vertices disjoint from all others. A gadget is a bundle of internally vertex-disjoint simple paths; there are no edges between gadgets except their shared consecutive articulation. All actual edge identities and colors specified below.

For variable x_i, use TWO alternative paths representing x_i=0,1. Each path has one edge of the same fresh private variable-gadget color c_i, and then one distinct edge for every occurrence of x_i or ¬x_i whose literal is FALSE under the branch's assigned value. Give that edge its unique occurrence color. The order of these occurrence edges may be fixed arbitrarily, e.g. physical original row/position order. Each path has length 1+number of false occurrences on that branch, fresh internal vertices, so exactly ONE path uses each original occurrence color of this variable. The two branch paths share only gadget endpoints and the one common color c_i. A branch with no false occurrences can be a direct edge; absent variables were discarded, so not both branches length1 unless irrelevant.

For original clause r, use THREE alternative two-edge paths, one for each original literal occurrence. Each uses one edge of a fresh private clause-gadget color d_r (same color on all three alternatives), then one edge of that chosen occurrence's color. Fresh private internal vertex for each branch. A rainbow path through this gadget chooses one literal occurrence whose color has not been used elsewhere along the path.

All gadget colors c_i,d_r and all occurrence colors are mutually distinct except for the intended repetitions specified above. Every occurrence color appears exactly twice in the whole graph (once in its variable's false branch, once in its clause gadget's branch); c_i appears twice, d_r three times. Finally put one loop at s and one loop at t with two fresh distinct new colors, nowhere else. These are the only loops.

Exact graph counts:
- q=n+7M+1 vertices: n+M+1 articulations, a total 3M internal variable-branch vertices (sum of false occurrences across both choices), and 3M internal clause-branch vertices.
- J_e=2n+9M+2 edges including loops: 2n+3M variable-branch edges, 6M clause-branch edges, two loops.
- B=n+4M+2 distinct labels: 3M occurrences, n variable-gadget, M clause-gadget, two endpoint-loop labels.

Every graph vertex incident to some edge, graph connected. Parallel-edge cycle cases if any preserved as distinct edges, and repeated colors not confused with identical endpoints. For the n used variables at most one branch can be direct, and clause paths use distinct internal vertices, so actual edge witnesses of a color are distinct endpoint sets (even if accidental identical witnesses were merged, it would not alter grant semantics). Endpoint-loop labels have just their single singleton witness, all other labels have two or three pair witnesses.

## 3. Why rainbow s-t path is exactly SAT, and positive profit exactly rainbow path

A simple s-t path of the nonloop serial graph must traverse each consecutive gadget by exactly one of its internally distinct branch paths. Indeed each shared articulation separates the left and right portions; within its gadget there is no connection between different branch interiors, so entering and leaving a branch without traversing it would revisit an articulation (not a simple path). This holds in the undirected graph and does not rely on arc orientations.

If F satisfiable, traverse in each variable gadget the branch corresponding to its satisfying truth value, thereby using exactly the colors of that variable's false literal occurrences. In each clause choose any true literal occurrence; its color was not used by its variable branch. No other clause uses that same occurrence color (they are actual occurrence IDs), and gadget colors are unique outside their own chosen branch. Thus the whole simple s-t path is rainbow, i.e. uses no color twice.

Conversely, any rainbow s-t path chooses one branch per variable, giving an assignment. Its selected clause branch's occurrence color cannot already appear on the chosen variable branch. Since each occurrence was placed exactly on its variable's FALSE branch, that occurrence is true in the assignment. Every clause selects a true literal; original F satisfiable.

Now consider ANY rainbow edge subset of the graph, possibly disconnected. Every simple cycle in the nonloop serial graph is confined to one gadget: an articulation separates consecutive bundles, and a simple cycle cannot traverse both sides of such a separation and return without a repeated vertex. In a bundle, any cycle is formed by two distinct full branch paths (all internal branch vertices have degree two within that bundle). Both paths contain the same gadget color c_i or d_r, so such a cycle cannot be rainbow. Parallel direct paths, if present, have the same common gadget color and the same conclusion. Thus every rainbow edge subset with the two endpoint loops removed is a forest.

If f(P)>0, choose one contained edge per distinct granted label L(P). This is a genuine rainbow edge set on vertex subset of P (include isolated vertices of P if necessary). The nonloop part is a forest; only the two fresh endpoint loops can contribute extra cycles. Any connected component with more edges than vertices MUST contain both endpoint loops in the same component: a connected forest on v vertices has v−1 edges, adding at most one loop gives at most v; adding both can give v+1. Thus s and t are connected by the selected rainbow nonloop edges, yielding a rainbow simple s-t path. Conversely if a rainbow s-t path exists, add the two fresh distinct-colored endpoint loops: path has L edges on L+1 vertices, so with loops it has L+2 distinct labels on L+1 paid vertices, f≥1.

Moreover any selected rainbow edge set on nonempty P has at most |P|−number_of_forest_components nonloop edges and at most two loops. Hence |L(P)|−|P|≤1 for every nonempty P. The empty P has profit zero. Thus bank optimum is exactly

    max_P f(P) = 1 if original F SAT, 0 otherwise.

This proves NP-completeness of exact positive-profit decision for explicit width-one/two banks. When positive, the paid set necessarily contains every one of the n+M+1 serial articulations (its contained rainbow s-t path crosses all). For any true comparator with distinct rewarded labels T and |T|>|P|, it follows |T|≤|P|+1 and

    |T|/|P| ≤ 1+1/(n+M+1).

Therefore on large satisfiable members of this reduction there is NO comparator satisfying the earlier fixed δ>0 density hypothesis, even though a strict unit gain exists. The conditional deterministic polynomial density theorem is not contradicted. The NP-hardness is a scoped classical decision reduction, not a proven runtime lower bound or evidence for/against P=NP/NP⊆BPP in general.

## 4. Actual true grant realization as a proper bounded-occurrence protected source

We now realize precisely this labeled edge bank by actual signed 3CNF, so the obstruction is about a genuine source grant policy, not only a colored graph relaxation. Every graph vertex g becomes an actual grant-root bit u_g with one originally good terminal row

    (¬u_g ∨ p_g ∨ q_g),

where p_g,q_g are fresh private INELIGIBLE variables, fixed zero. The allowed paid pool A consists of ONLY these q actual terminal row IDs. Every other good row in the construction must remain satisfied in the restricted progress problem. The incumbent is all-zero. Every grant-root/copy/AND/OR/demand bit below is eligible; all listed private helpers/dummies/fillers ineligible.

Construct temporary copy variables in a binary fanout tree for each graph grant root. For every occurrence of graph vertex g as an endpoint of a witness edge, give it one actual leaf use (a loop needs just one). If only one leaf use, the root may serve directly; otherwise choose a full binary tree with that number of leaves, root u_g, every nonroot a fresh actual copy variable. For every copy x with parent y add an actual good clause

    (¬x ∨ y ∨ z_x),

with private ineligible z_x. This is exactly the one-successor implication y_x⇒y_y within our eligible domain, since z_x stays zero. It also has exactly one oldtrue literal (negative x), so the fixed sufficient protector rule is precisely that actual implication. Because no copy rule can be paid in the allowed pool and greatest closure permits all feasible descendants, each copy is available in the greatest model exactly when its root terminal is released.

For each witness edge e (pair or singleton), create one actual AND gate s_e, with one prerequisite for each member grant leaf x of e:

    (¬s_e ∨ x ∨ z_{e,x}),

private ineligible helper z. Each retained prerequisite exactly says y_{s_e}⇒y_x. Thus greatest closure makes s_e available iff all required member roots are available. One member for an endpoint loop, two for ordinary witness edge. Each graph endpoint's leaf use is unique to that incidence of a witness.

For each color label b create an actual demand v_b with one old-bad row

    (v_b ∨ c_b ∨ d_b),

where c_b,d_b fresh private ineligible helpers. Combine its d_b^* witness gates (one for endpoint-loop label, two for occurrence/variable-gadget colors, three for clause colors) into its actual retained prerequisite:
- one gate s: (¬v_b ∨ s ∨ z_b) with fresh ineligible z_b;
- two gates s1,s2: (¬v_b ∨ s1 ∨ s2);
- three gates s1,s2,s3: introduce one fresh eligible intermediate OR bit o_b and rows (¬v_b ∨ s1 ∨ o_b), (¬o_b ∨ s2 ∨ s3).

At all-zero these are all true via a single negative protector. Within the actual eligible domain the rules are exactly the displayed unary/OR implications (no extra false helper can independently repair a demand). With every such row retained, greatest model makes v_b available iff at least one of its witness edges has all grant roots available. This follows by the acyclic gate/tree dependencies (root availability fixed by terminals, copy parent, AND inputs, OR inputs). More directly, if v_b flips it has one available successor gate and therefore one complete available witness; conversely set all such available gates/demands to one and retain other eligible bits zero to get a feasible support that is contained in the greatest model.

Thus for any allowed release set P⊆A, precisely its root grants flip in the greatest model (other roots constrained zero). Every witness gate and demand is available exactly as its actual edge/label semantics specify. The repaired original bad labels are exactly L(P), not just a lower bound. The old-good terminal row of each released root then fails because its private helpers fixed zero; all other original good rows true. This version counts actual loss exactly |P|, not conservatively charging unfailed paid rows. Padding below preserves this. The entire true minimal grant bank relative to allowed pool A consists exactly of the width-one/two labeled edge witnesses (remove any duplicate identical sets if present). No unverified semantic target assumptions.

More generally any eligible flip support satisfying every nonterminal originally good row must obey these actual implications (all helper bits zero), so a repaired demand requires one true edge whose member roots are flipped. Terminal rows fail exactly for the flipped roots U. Hence its actual gain≤|L(U)|−|U| and greatest closure after U terminal releases realizes equality. This means the reduction applies even to the restricted task of finding ANY eligible actual improving word preserving all nonterminal originally good rows, not merely a particular greatest-model implementation.

## 5. Exact five-occurrence proper connected physical source and size accounting

Let J be the total number of grant leaf uses over all witness edges, counting a pair twice and an endpoint loop once. From §2,

    J=2(J_e−2)+2=4n+18M+2.

All q roots have at least one use. For a root with t≥1 uses, its full binary tree has 2t−2 nonroot copy variables (zero for t=1). Sum all roots:

    C=2J−2q=6n+22M+2

actual copy variables and same number of copy-rule rows. There is J_e AND gate count (one per edge witness), J retained AND rows, one private helper per AND row. Color OR requirements have two one-gate labels, 3M+n two-gate labels, M three-gate labels. Thus M intermediate OR eligible variables and R=n+5M+2 OR prerequisite rows, only two of which need a private ineligible z helper. There are B demand variables and B bad rows.

Eligible variables = q+C+J_e+M+B = 10n+43M+7.

Ineligible original helpers = 2q terminal + C copy + J AND + 2 unary OR + 2B bad =14n+62M+12.

Original pre-padding variable count n_base=24n+105M+19, and clause count

    m_0=q+C+J+R+B=13n+56M+9.

All roles use distinct actual variable IDs and all actual clauses proper distinct signed triples. Fanout roots degree ≤3 (one terminal plus at most two child copy occurrences, or one direct leaf incidence); internal copies degree≤3 (one own copy clause plus at most two child incidences), leaves degree2 (own copy clause and one AND input); AND gates degree ≤3 (one/two own input clauses plus one parent OR incidence); intermediate OR and demand variables degree2; private ineligible helpers degree1. No degree exceeds five. No actual repeated signed clause because own copy/gate/demand IDs or distinct private helper IDs distinguish every such row.

Add two fresh unused ineligible dummies so n_0=24n+105M+21 divisible by three (n_base≡1 mod3). Total degree deficit:

    Q=5 n_0−3 m_0=81n+357M+78.

Use exactly the independently audited allnegative exact5 padding: for each missing slot at old x create a distinct row (¬x∨¬f∨¬f'), two fresh INELIGIBLE filler variables. Split 2Q fillers into three equal classes of size 2Q/3≥4, give each four further incidences using the four circulating allnegative triple patterns. Degree of every original and filler variable becomes exactly five, signed rows proper and distinct. Every padding row always satisfies an ineligible filler literal in our restricted policy (fillers remain zero); select such an oldtrue literal as its sufficient designated protector. Thus padding cannot change any grant availability or actual repaired/failed row charge.

Final actual counts:

    N=n_0+2Q=186n+819M+177 variables,
    M_out=5N/3=310n+1365M+295 actual clauses.

Size linear in the actual proper source, exact five variable occurrences. Connected physically: underlying serial graph connected, every ordinary edge's two-member AND gadget connects its endpoint root copy networks through actual source rows; loop ANDs attach one endpoint, label OR gates attach all corresponding witnesses, demand/bad/helper rows attach. All filler rows form the usual connected padding component via j=0,j=1 circulations; attach to actual previous deficits and dummies. Ineligible variables are actual ordinary source variables (not omitted rows), but fixed in this restricted repair domain. All-zero baseline has exactly B originally false demand rows, all other oldgood including padding true. Actual unrestricted output need not respect the eligibility pins.

## 6. Exact restricted source improvement decision and limits

Given an eligible word preserving all originally good nonterminal rows, actual good losses occur exactly for its flipped grant roots; call those U. Its repaired bad demand labels are contained in L(U), by the actual gate constraints. Thus its actual net improvement ≤f(U). Conversely for every P, greatest closure with paid terminal IDs P gives exact true repair count |L(P)| and exactly |P| actual terminal failures. Consequently

    best restricted actual improvement = max_P f(P),

which is one iff original SAT, zero otherwise. Verification polynomial (actual word, allowed eligibility/nonterminal preservation and original row truth). Hence positive gain in this genuine actual proper connected exact5 restricted problem, even with all minimal witnesses known to be size≤2, is NP-complete by the explicit ordinary 3SAT reduction. It is not a fixed positive-density bank comparator promise; on SAT the unit improvement necessarily spans all serial articulation grant roots. Any fixed δ>0 density assumption fails for sufficiently large SAT input.

Crucial scope: this does NOT reduce to unrestricted source SAT/hard gap. In fact EVERY generated physical formula is unrestricted SAT regardless of original F: set one of each bad demand row's private positive ineligible helpers to one, keep all other variables zero (including all fillers). All those bad rows become true; all gate/copy/terminal rows are true via their negative literal; all padding rows remain true via zero fillers. Thus the hardness is precisely for the allowed eligible-terminal repair model/finite true grant bank. No generic complexity lower bound, no ETH, and no implication about unrestricted source optimization or NP⊆BPP. The reduction explains why neither exact bank private pruning, residual fractional density, nor width-two positive OR-choice bank should be assumed universally easy without structural margin/additional hypotheses.
