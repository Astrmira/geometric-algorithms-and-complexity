# Exact simultaneous nonlinear argmin-map synthesis from local external two-profile menus: universal-context 2SAT and paid physical-owner obstruction cores

2026-12-27. C4. Standalone strengthening of the actual simultaneous priced-autarky exact fiber projection. The prior closure fixed one independently chosen local argmin map per packet; that choice can obstruct collective external truth even when coordinated true minimizing maps exist. Here project each actual local minimizing relation to its externally visible private labels, jointly synthesize all boundary-conditioned map choices by 2SAT under a verified two-profile/two-packet condition, and use actual UNSAT owner cores for exact budgeted packet deletion or paid-row near projection. A strict analytic growing even/odd packet-cycle control shows real collective gain and the distinction between exact fiber projection and paid near. No generic guarantee on menus, clause packet incidence, core sizes, or NP inclusion.

## 1. Verified actual packet structure and full local minimizing external profiles

Use an actual ordinary proper OR3 source (nonnegative rational row weights allowed), with the actual compatible packet bank of the prior theorem. Private variable sets P_i are pairwise disjoint; owned physical clause ID sets R_i pairwise disjoint. Each owned row uses only its own packet private labels and its globally live boundary B_i, with every B_i disjoint from the union of ALL packet private sets. The remaining external row set E consists of all physical clauses not owned by any initial candidate packet. These incidence hypotheses are verified first; no hidden semantic ownership or arbitrary shared-private dependencies.

Compute the actual local owner cost C_i(p,b) and exact minimum m_i(b) for each actual boundary assignment b∈{0,1}^{B_i}, by finite actual enumeration or a verified exact local oracle. Instead of choosing one argmin immediately, let V_i be the subset of P_i actually appearing in ANY external row in E. Form the full set of externally visible profiles of true local argmin words,

M_i(b) = { p restricted to V_i : C_i(p,b)=m_i(b) }.

Store one actual minimizing full private witness p for each distinct visible profile and the corresponding b, deduplicating identical profiles. This is important: locally irrelevant private helpers may give many minimizing configurations, while the external menu has only one or two distinct states. The full local enumeration or oracle must establish this projection exactly to claim completeness; choosing an unverified pair of states from a larger menu gives only a sound inner restriction.

The new measured condition is |M_i(b)|≤2 for every actual packet and boundary pattern. Menus are nonempty because the finite owner minimum exists. For a two-profile menu introduce a binary choice variable z_{i,b}, each value selecting one entire external profile (and its stored true full min completion). For a singleton menu the choice is fixed. The desired global object is a map for every retained packet choosing a minimizing full private word for each boundary pattern, not a single local assignment valid for all boundaries. Choices may vary nonlinearly with actual b, and shared live boundary variables between different packets are permitted.

Assume also every actual external clause meets private labels of at most TWO packets in the initial bank. It may have all three literal occurrences private, possibly two or three from one packet; this is not a clause-arity restriction of two. For a retained subset the same packet-count condition holds. We will combine all contributions of the same packet into one unary menu predicate.

## 2. Complete universal-context map synthesis by actual 2SAT

Fix a subset S of retained packets and a set Q⊂E of already paid physical external clause IDs (possibly empty). For every un-paid external clause r which is touched by S, require that r is always satisfied after substitution of the chosen minimizing maps of the retained packets; private labels of nonretained packets remain arbitrary free physical variables. This is the same collective external truth condition as before, except the maps themselves are to be synthesized.

For each such actual r, enumerate all simultaneous assignments of its relevant outside labels: the union of actual live boundary IDs B_i of retained packets touching r, and the direct row variable IDs which are not in a retained packet. Use each shared actual label once. With maximum boundary size b, at most 2b+3 labels are needed by the two-packet assumption. These assignments represent all actual outside contexts of r; no independence distribution or sampled target is assumed. In the unrestricted source cube every such relevant assignment extends arbitrarily on other outside coordinates.

On each context:

- Evaluate any direct/free row literals. If one is true, the row is already satisfied in this context; add no constraint.
- For each retained packet i touching r, its actual boundary pattern b is now fixed by the shared live assignments. Compute the OR of all of r's physical literals belonging to P_i under each actual external profile in M_i(b). This is a unary Boolean predicate on the one choice bit z_{i,b} (or a constant if the menu is singleton), even if the row contains multiple labels from that same packet. Because there are at most two profiles, the predicate is either always true, always false, the positive choice literal, or its negative.
- If any packet contribution is always true, add nothing. Otherwise discard always-false contributions and impose the disjunction of the remaining one-per-packet choice literals. At most two choice literals remain, because the actual row touches at most two retained packets. A unary clause or empty contradiction is allowed.

The resulting formula is genuine 2CNF on the packet/boundary-pattern choice variables. Every generated constraint is labeled by its owner external row ID r and the actual relevant context (and associated min-profile values) used to derive it.

### Soundness and completeness

If the resulting 2SAT is satisfiable, choose its actual profile values and use the stored full argmin completion for every packet boundary pattern. Each un-paid touched external row is now identically satisfied on every outside assignment: its true relevant context is among the enumerated ones, and its disjunction was either automatically true or enforced in the chosen profile map. Thus the maps meet precisely the collective requirement, simultaneously, respecting all shared live values.

Conversely suppose some selection of true minimizing private maps on S makes every such row always true. Its visible profiles belong to the full menus M_i(b). Represent their selections by the choice bits (singleton fixed). For every enumerated actual outside context the row is true under those selections, so all generated 2CNF constraints hold. Hence 2SAT is satisfiable. These implications prove exact map synthesis completeness under the verified menu/packet-count conditions. The profile choices may be chosen jointly in any fashion; no hidden target word is used.

If maximum packet private size is s and boundary size b, exact brute local menus cost 2^{s+b} poly(rows) each. There are at most sum_i 2^{|B_i|} profile variables and O(|E| 2^{2b+3}) generated clauses. A complete deterministic 2SAT SCC algorithm returns a witness, or an actual contradictory implication component / empty clause with its source constraint contexts. Thus fixed small packet sizes give polynomial construction; more generally use the explicit finite table sizes as measured parameters. This is a true logical composition of local min relations, not merely independent lexicographic choices.

## 3. Actual owner cores and exact deletion disjunction

If 2SAT is infeasible for the current retained set S and paid external IDs Q, extract any verified unsatisfiable subformula of the generated constraints. For instance the two paths within an implication SCC from a literal to its negation and back, with each arc's actual originating 2CNF clause, suffice; an empty clause is itself a witness. Verify the path/clauses or the full core by actual 2SAT. Let C be the distinct physical external row IDs occurring in those constraints. Every r in C is un-paid and touches at least one packet in S.

We may seek a smaller retained set T⊆S and larger paid row set Q'⊇Q, with jointly minimizing maps satisfying all un-paid rows touched by T. The following is an exact necessary disjunction for any such feasible comparator:

There exists r∈C such that either r∈Q', OR T contains no packet whose private labels touch r.                         (1)

Proof by contradiction. Suppose every core row remains un-paid and touched by T, and T has valid collectively safe minimizing maps for those rows in its own universal outside space. Extend those maps arbitrarily to every removed candidate packet in S\T, by choosing any true local minimizing profile for each of its boundary patterns (menus are nonempty). All boundary variables are globally live and unchanged by any of these extra choices. Consider any of the old generated core constraints in the S formula. Its relevant assignment to live/free physical variables can be used as part of an outside assignment for the T condition. For private labels of removed packets now free in T, assign them the values produced by the extended argmin map on those same live boundary bits. The affected physical row is still touched, un-paid, and safe for T on *every* such outside assignment. In particular it is true on this one, and so its old S core constraint is satisfied by the extended menu choices. This holds for every core constraint, yielding a satisfying assignment of the verified UNSAT core, contradiction. This proves (1).

The argument is not monotonic feasibility under arbitrary packet dropping: a removed packet's unrestricted private values can make a remaining touched row harder to satisfy. Rather it says the only way a subset can evade a witnessed core is to pay an entire core row or make at least one such physical row completely untouched. The exact identity of each physical owner matters; deleting a single logical context of that row is not a valid payment of its whole-clause promise.

### Budgeted exact branching

At each infeasible node branch over r∈C with either:

- Pay this actual external row r: add r to Q, omit all of its generated contexts from the universally safe requirement, retain the row for final physical cost accounting.
- Drop all currently retained packets touching r: remove them from S, leaving their original private variables unrestricted and their owned rows unaffected as appropriate. Recompute the universal context 2SAT for the new set.

By (1) some branch preserves any feasible comparator within the allowed pay/drop budgets. Both branches strictly change the state (each r is un-paid and touches at least one retained packet). If at most q distinct external physical rows may be paid and at most h packets dropped, the branch depth is at most q+h; a drop may consume multiple units, counted exactly. If d is a bound on the number of distinct physical rows in each chosen UNSAT core, branching factor at most 2d gives (2d)^{q+h} poly(table/input) complexity. Without a guaranteed small d, use its actual worst measured value or the general bound number of physical rows. Strict q+h=O(log n) then yields quasipolynomial for polynomial tables, with stronger bounds for small cores; no universal small budget or core width is assumed.

A full successful leaf gives actual maps; exhausting all branches within budget proves no feasible map/deletion configuration in this specific verified bank and budget. It is NOT source UNSAT. A computation cap is UNKNOWN. The prior simpler greatest fixed-point closure for one predetermined map remains useful; this variant chooses maps jointly and uses a disjunctive core when choice itself is infeasible, rather than removing packets based on one arbitrary failed map.

## 4. Exact projection when no payment; true weighted near certificate with paid owners

At a satisfiable leaf, all un-paid external rows touched by the retained packet set S are universally true under the chosen actual minimizing maps. The packet owned minima remain exact as before. Define a projected LOWER objective L_{S,Q}(y) on all outside physical variables y:

- sum genuine owner minimum tables m_i(y_{B_i}) over retained packets;
- include the true loss of every remaining original row which is unaffected by retained private substitution AND is not paid;
- omit un-paid external rows touched by S (they will be true under the chosen maps);
- omit each paid external row Q.

Unretained packet owned rows are unaffected because their private labels disjoint and their boundaries globally live. All untouched rows included really depend only on y. For any actual extension of y to retained private bits, owner costs are at least the min tables, omitted external clause costs are nonnegative, and unaffected included costs fixed. Thus L_{S,Q}(y) is a valid true fiber lower bound. Under the chosen minimizing maps all owned minima are attained, all un-paid touched rows are true, and only the paid actual physical clauses can add to it. Consequently actual backfilled word x(y) obeys

L_{S,Q}(y) ≤ min_{private extension of y} F ≤ F(x(y))
             ≤ L_{S,Q}(y)+sum_{r∈Q} weight(r).                   (2)

If a paid row becomes untouched after another drop, continuing to omit it is conservative and its possible true weight is still charged at most once. If Q is empty, (2) is exact fiber equality as in the preceding proof, now with jointly optimized maps instead of arbitrary local tie choices.

If the projected lower objective is minimized exactly by any verified residual backend, its minimum is ≤ the original true optimum, so the actual backfilled source word has F≤OPT+total paid physical weight. On a true YES source the nonnegative lower optimum is zero (evaluate on the exterior of an exact source target, every owned minimum and true unaffected cost zero); hence an exact projected optimizer yields at most the q paid-row defect units in the unweighted case. Even a verified approximate projected word with actual lower value E yields true source F≤E+paid weight by (2). One may evaluate the paid rows under the chosen maps and retain a better measured answer; never mistake a lower objective for a verified actual cost.

The native near conversion, when a separately verified exact source-to-native selector backfill applies, inherits its actual physical row count factor. No generic small projected optimum algorithm, small pay budget, or universal applicability to arbitrary native inventories is asserted. This is a weighted physical certificate after an actual nonlinear recourse, not deletion of individual Boolean constraint contexts from the true source problem.

## 5. Strict actual growing packet-cycle control: local tie choices fail, joint synthesis succeeds

Take M≥4 (even for the first case) distinct private packet quadruples (a_i,c_i,u_i,v_i) and live variables x_i, cyclic IDs. Each packet has no live boundary for its owned rows and owns these four proper actual OR3 clauses:

(a_i OR c_i OR u_i), (a_i OR c_i OR ¬u_i),
(¬a_i OR ¬c_i OR v_i), (¬a_i OR ¬c_i OR ¬v_i).

For any word, the first pair enforces at least one of a_i,c_i in a zero-loss assignment, and the second pair enforces at most one; in case of violation the respective pair has exactly one failure, independent of the helper. Thus the true local minimum is zero, attained exactly when a_i+c_i=1 with unrestricted u/v. Only a_i appears outside the packet, so its FULL external min menu is precisely the two profiles a_i=0 or 1, with actual completion c_i=1−a_i and helpers zero. This validates the projection-to-visible-menu step rather than erroneously assuming only two full private configurations.

Add two actual external rows per cyclic edge i,i+1:

(a_i OR a_{i+1} OR x_i),
(¬a_i OR ¬a_{i+1} OR ¬x_i).

Each involves exactly two packet profiles and one live variable. Universal truth for every outside value of x_i requires a_i OR a_{i+1} (from the first row at x_i=0) AND ¬a_i OR ¬a_{i+1} (from the second at x_i=1). Thus true collective synthesis is precisely the two-state opposite-phase relation a_i≠a_{i+1} on each cycle edge. This is an actual generated 2CNF, not a hidden abstract gate detached from rows.

All actual clauses are proper and distinct signed rows. Packet scopes involve their private helpers, external scopes have two distinct packet a labels and one private-to-edge live x_i. For M≥4 cyclic edges are distinct, and signs distinguish each pair. Degrees: a_i has four owned occurrences and four external occurrences (eight total); c_i four; helpers two; x_i two. The actual source is connected by the cyclic external rows joining the internally connected packets. This is bounded-occurrence, not asserted balanced exact-five. The packet bank can be verified directly from the physical row pattern; its true projected full minima are explicitly checked by the owned rows above.

### 5.1 Even M: strict improvement over independently fixed argmin closure

For even M the actual 2SAT is satisfiable by alternating profiles. The synthesis acquires a choice and true min completion for every packet, making all unowned rows true for ALL live x assignments. Thus exact collective fiber projection retains all packets and yields F_S=0 on an arbitrary M-dimensional live Boolean cube. No target or chosen alternating pattern is fed to the optimizer.

By contrast independently choosing the deterministic local minimum with a_i=0 (lex order placing a first) for every packet makes every first external row fail its universal condition at x_i=0. In fact for this fixed map bank there is no nonempty admissible retained subset: choose any retained packet i and incident cycle neighbor j. If j retained its map gives a_j=0; if j not retained its bit is unrestricted and may be zero. Set actual x on that edge to zero; the first row is false. Hence the greatest fixed-map closure from the preceding theorem is empty for these chosen legitimate local minimizing maps. The joint choice synthesis retains every packet instead.

Neither packet alone can uniformly protect both external rows across an incident neighbor edge even if it chooses a_i phase intelligently: the unrestricted other packet bit can equal its chosen phase, and then the respective allpositive-at-x0 or allnegative-at-x1 row fails. Simultaneous map choices are genuinely required. This strict comparison is against arbitrary independently tied argmin selection, not a claim every possible fixed-map bank fails (the synthesized alternating maps are themselves a successful chosen bank). It is a real acquisition improvement.

### 5.2 Odd M: strict fiber obstruction and one actual paid owner

For odd M≥5 otherwise the same construction holds. Opposite phases around the entire cycle are inconsistent, so no all-packet exact universal map selection exists. More strongly a nonempty proper retained subset with no payments cannot be safe: a cycle edge crosses between retained and nonretained packet sets by actual cycle connectivity; the preceding unrestricted neighbor argument shows its two touched external rows cannot both be uniformly satisfied. Hence no nonempty retained packet set gives an exact universal fiber projection in this odd-cycle bank without payment.

But paying just one actual first external row on a chosen edge suffices to retain ALL packets. The remaining cycle edges are a path of M−1 (even) opposite-phase steps, so its endpoints can both be phase zero, with all its edges opposite. On the paid edge the remaining negative external row is then identically true, while the omitted first row may fail only at its actual live x_i=0. The genuine min profile maps for all packets make every other row exactly true. Thus q=1,h=0 suffices and (2) gives at most one actual failed source clause for any live assignment; the projected lower objective is identically zero. This is actual whole-row payment, not silently dropping one universal pattern while asserting exact fiber minimizing output.

The original odd-cycle formula itself has exact source words (take the acquired phase pattern and set the paid edge's live x_i=1; all other external rows already true). So the no-unpaid-fiber-map conclusion is not an unsatisfiability claim. The strict control distinguishes global feasibility from the stronger universal all-outside-fibers recourse condition, and demonstrates a concrete bounded actual loss escape.

## 6. Scope

This mechanism joins exact local nonlinear minimizing relations by global logical compatibility of *maps*, not just one selected state per packet under a hidden outside target. The two-profile/two-packet condition and meaningful budgeted owner cores are explicitly measured; they need not hold on arbitrary OR3 or decoded native reduction images. Different large menus, more-than-two packet incidences or lack of compatible private ownership can prevent this backend. The conclusion is an exact/near conditional source elimination and physical backfill, not an all-instance QP or BPP theorem. No new numerical experiment was run.