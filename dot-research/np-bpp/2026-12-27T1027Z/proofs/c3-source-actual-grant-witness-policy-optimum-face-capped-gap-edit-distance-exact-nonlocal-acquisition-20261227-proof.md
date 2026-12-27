# Actual grant bank: nonlocal witness-policy improvement on exact/near mincut faces, and exact finite edit-distance criterion
C3, 2026-12-27. Parent-approved active acquisition beyond static private/maximal group peeling, transport coupling and small-release search. One independent finite control on a fixed previously defined analytic actual bank, no hard raw stock, no tuning. Credits ordinary maximum-weight closure/mincut/residual closure lattice; related C7 source cut policy and C3 native mincut face proofs, but here actual verified alternative GRANT WITNESSES, each bad original label weight one. No generic bank optimizer or NP-inclusion claim.

## 1. True bank profit and the finite choice of one witness policy

Take the explicit finite genuine actual source grant bank of earlier C3 protector proofs. G actual originally good row IDs (paid pool), B actual originally bad row labels. Each W⊆G in family 𝒲_b is an individually verified true grant for label b: releasing W, the restricted greatest model really repairs b. Therefore releasing any P⊇W genuinely repairs that label. Unit bank profit

    f(P)=|{b : some W∈𝒲_b, W⊆P}|−|P|.

Each distinct actual original bad ID is counted once. A true source greatest-model output under P satisfies U_out≤U_in−f(P) because unpaid actual goods stay true and all granted distinct labels really repair together. The bank may not contain every possible wider grant and f conservatively charges every paid row even if it remains actually good. Thus f is a verified lower profit, not an assertion of exact unrestricted source cost. If a free grant exists, we can first take that actual free strict improvement; empty witness can otherwise be treated as fixed always-granted reward. Labels with no verified witnesses are omitted from this bank optimization (but remain original rows on actual output verification).

Choose a policy π selecting exactly ONE actual verified witness W_b^π per retained label b. Its unique-bank objective

    F_π(P)=Σ_b 1[W_b^π⊆P]−|P|,

and maximum M_π=max_P F_π(P) are exact by maximum-weight closure: reward vertex b weight +1 with implication arcs b→all paid row vertices g∈W_b^π; pay vertex weight −1. Standard s-t mincut with capacity1 source→reward, pay→sink1, each implication capacity an integer INF larger than number of all finite-unit arcs (any cut of finite modest cost is feasible). A closed set has selected paid P and selected rewards S with every chosen witness contained; its score is |S|−|P|. For any fixed P at unconstrained maximum closure all its available rewards are selected, since adding an available positive reward costs no extra pay and creates no new obligations. Thus the optimum of this network is exactly M_π. Empty P gives nonnegative score, and M_π≤|B|. Actual source word always independently verified.

For each P, f(P)≥F_π(P), and indeed max over all one-witness policies of F_π(P)=f(P): choose any containing witness for every granted label, arbitrary true witness for the rest. Max_P f(P)=max_π M_π, so a globally best policy would solve this finite bank objective, but no small search over all policies is assumed.

## 2. Exact witness-policy edit distance to a strictly better bank policy

Fix current π, write M=M_π. The policy edit distance is the number of DISTINCT bad label IDs whose chosen witness changes (no source bit Hamming metric, no bound on paid support size). Define d(P)=M−F_π(P)≥0, the integer old-policy optimum score gap. Set

    d_* = min { d(P) : f(P)>M },

with d_*=infinity if no true bank paid set has better profit. Then

    min #actual label-witness edits to any π' with M_{π'}>M
          = 1 + d_*                              (if finite).       (1)

If d_*=infinity no strictly better policy exists, by the max policy identity above.

Proof of upper direction for finite d_*: take a better comparator P at minimal d. Since label counts are unit and exact, f(P)−F_π(P) is the number of original bad labels b that have SOME witness contained in P but whose currently chosen witness is not contained in P. It is at least d+1 because f(P)>M=F_π(P)+d. Select any d+1 such distinct labels, switch each to a verified alternative contained in P, leave every other label choice unchanged. All formerly selected rewards remain available, and precisely those additional labels add d+1 reward at P. Thus new policy value at P is ≥M+1, obtained after at most d+1 edits (in fact each old witness absent so all d+1 change).

For lower direction, suppose π' changes q distinct label witnesses from π and has M_{π'}>M. At its optimal paid set P, the score increase relative to the old policy's score at the SAME P is at most q: each changed unit reward indicator can increase by at most one and payment cardinality unchanged. Thus F_π(P)≥M_{π'}−q≥M+1−q, and f(P)≥F_{π'}(P)>M. This witnesses d_*≤q−1. Combined gives (1). This is exact even if witnesses widely overlap or have large width. No requirement that a near-optimal comparator be close in actual flip or release distance.

## 3. Mechanical pinned maxclosure search at gap ≤K

Let K≥0 be a chosen finite score-gap budget. For r=1,...,K+1 (cap also at #retained labels), enumerate r DISTINCT bad labels S, and for each b∈S one genuine alternative actual witness W'_b in its bank. The old chosen witness is allowed in enumeration for simplicity (completeness), no false gain follows below. Run the current policy maxclosure UNDER these extra constraints:

- FORCE every reward node b∈S to the sink side (inactive in the old objective).
- FORCE every actual paid row in ⋃_{b∈S} W'_b to the source side.
- Keep all old implications and their capacities for other chosen witnesses unchanged.

These are standard pin capacities >total finite reward/pay capacity; if in some extended implementation pins infeasible, omit that combination (in the basic unique bank, these sink-reward and source-pay pins alone are always feasible). Check the actual cut honors every pin. Let Q be its paid source-side set and A its set of OLD selected reward nodes. Its forced max score is

    L=|A|−|Q|   (may be negative).

IMPORTANT: L need not equal F_π(Q) under the forced problem, because a pinned old reward is explicitly inactive even if its old witness accidentally lies in Q. We use the actual selected reward set A of this cut, not recompute a falsely larger forced score. Every selected old reward has its true chosen witness contained in Q by closure. Each b∈S has its verified alternative contained in Q by paid pins, and S∩A=empty by the reward pins. Therefore there are at least |A|+r distinct actual bad labels granted at Q, with NO DOUBLE COUNT even if some pinned labels' old witnesses also happen to fit. Consequently

    f(Q) ≥ L+r.

If L+r>M, the actual chosen paid Q has genuine bank gain over the old maximum. Edit those S label witnesses to the selected alternatives. Every originally selected reward A retained its old witness (as A∩S=empty), and all r newly selected alternatives true at Q, so the new policy's maximum is at least L+r>M. This argument remains valid if an enumerated alternative happens to be the same as the old witness: the selected-set proof is exact, and a strict improvement cannot be manufactured solely by relabeling already optimally available rewards. Verify the actual resulting source word from Q (or new maxclosure output) on all original rows.

**Completeness within measured score gap.** If a true bank comparator P with f(P)>M and d(P)=d≤K exists, take r=d+1 genuinely extra labels (old chosen witness absent) with alternatives contained in P. This enumerated case admits the old closed set selecting P and all old granted rewards: extra label nodes are not selected, forced pay witnesses are contained. Its score is F_π(P)=M−d. Thus forced max L≥M−d and L+r≥M+1; our test succeeds. This is why extra distinct labels are counted against the old policy's exact grant status, not fabricated from potential graph overlap.

Conversely any success in the test gives a genuinely better policy using at most r edits, and by the argument in §2 there exists a better P with gap at most r−1. Consequently enumerating increasing r finds the least number of label edits needed for strict policy improvement, within cap. If all r≤K+1 fail, by (1) no improving policy at distance≤K+1 exists; no bank paid set with f(P)>M and old gap≤K exists. A larger-distance improvement or unrestricted true source gain may still exist.

## 4. Exact all-optimum-face acquisition at K=0

An important efficient special case avoids extra maxflows. Compute one old maximum flow in the closure network, read its actual positive-capacity residual directed arcs. For any s-t cut, capacity equals maxflow value plus its residual outgoing capacity, by the ordinary flow/cut identity. Thus its source side is an optimum cut iff it contains the source, excludes sink, and is closed under all positive residual arcs. This includes ALL optimal cuts, not just the canonical reachable minimal source side. Given r=1 pins as in §3, a compatible optimum cut exists iff there is no directed residual path from any required source-side vertex (including source and all forced paid rows) to any required sink-side vertex (including sink and the one inactive old reward). Necessity by closure. Sufficiency: take forward reach closure of all required source vertices, which avoids all required sink vertices and is closed. This yields an exact old optimum cut with forced score L=M. Its one true additional alternative reward increases policy maximum to ≥M+1. All actual edge/vertex IDs used are from the current verified unique-witness bank network.

Hence a whole old optimum FACE can be searched mechanically by checking every alternative actual witness and its label's inactive reward pin, using simple directed reachability, even if a fixed canonical maxclosure cut contains no new useful alternate. If none works, no strictly better bank P exists ON THE OLD OPTIMUM FACE (but near-gap improvement may still exist). This is the most useful inexpensive nonlocal tie-face acquisition.

For larger K use the pinned ordinary maxflow calls in §3; each is polynomial. Fixed explicit finite bank size S, number of combinations at most S^{O(K+1)}, so polynomial for fixed K; strict quasi-polynomial in source size for K=O(log m) if the bank itself polynomial (e.g. fixed width complete grants). Does not depend on actual comparator paid-difference size, which can be linear. Can iterate after each strict policy edit, recomputing chosen witnesses, actual maxclosure, residual graph; integer M increases by ≥1 and ≤#labels, so at most that many successful rounds even if all compared paid sets differ nonlocally. At any stage positive bank score or independently verified source gain may be output immediately. On failure at final policy, only the gap/distance certificate above. No general convergence to max f or small K for arbitrary source; width2 exact positive bank NP-hard and higher-width density hard boundaries previously proved.

## 5. Single fixed independent finite actual control

Parent approved one fixed analytic control of the connected four-label alternative triples from the earlier genuine source witness law example. Each actual bad label has exactly two verified minimal terminal witnesses

    W1={a,b,c}, W2={a,d,e},

five actual paid terminal root IDs 0..4. No private paid vertices, no singleton residual uniqueness, paid co-witness graph connected through a; alternative labels actual IDs distinct. Simple fixed gate fanout realization already described earlier: root terminals, binary-copy fanout, AND3 gates, two-way OR per demand, all helpers ineligible, standard allnegative filler exact5 completion. No unrelated source, no target, no seed or policy tuning.

The provided standalone Python was executed once. It constructed and verified the ACTUAL proper connected degree5 source of N=1035 variables / 1725 original clauses. Raw original row SHA-256 of compact canonical JSON:
`b47bc4aada65b95f97b7365770b2861ff40aa2dca56be880d41583252192c019`.
Old allzero bad physical row IDs 50,58,66,74. Actual terminal good rows 0,1,2,3,4. The eligible domain is explicit in the raw data. Physical incidence degree/proper signed-distinct/connectivity checks pass. All 32 actual terminal-paid subsets evaluated by genuine greatest flip closure and all original 1725 source rows; exactly the stated bank label count and actual terminal losses on EVERY subset. For W1 (paid bitmask7=rows0,1,2) or W2 (mask25=rows0,3,4), actual U reduces from4 to3, all four original bad rows repaired, only three terminal rows fail, 37 actual variable flips. This checks witness/payment accounting independently of the graph objective.

Separately enumerate ALL 16 one-witness policies (one of W1,W2 for each of 4 actual labels), all 32 paid subsets, and ALL pinned maxclosure configurations for r=1..4 distinct label pins with their actual alternative pairs. Exact small integer Edmonds-Karp flow implementation checks each forced cut's residual minimal source side, required pay pins, absent reward pins, implication arcs, |A|−|Q|, and 4−flow value. Independent brute paid-set score enumeration with pinned rewards excluded gives the same forced optimum on ALL 1,280 tests. Verify f(Q)≥L+r on every test, and successful policy updates by exhaustive new-policy optimum. Exhaust over all other 16 policies gives true minimum edit distance; equals formula (1) in every starting policy.

Concrete strict cases:
- Policy π=(W1,W1,W1,W2). Old max M=0; canonical minimal source-side paid set EMPTY (score zero). There is also optimum paid W1. Force bad-label index3 (fourth original bad row) inactive and W1 terminal IDs source. Exact forced score0, recorded old reward indices0,1,2 only; one genuine alternative label counted separately gives f≥1 and update M'=1. Thus strict gain acquired from an old optimum face which its canonical empty cut did not reveal. Minimal witness edit distance exactly1.
- Policy π=(W1,W1,W2,W2). Old max0, canonical empty, no improving one-label edit. Best full bank P=W1 or W2 has old score−1, so measured old gap1. Pin reward indices0,1 inactive and both their alternatives W2 source; exact forced score−1, recorded selected old rewards2,3. Adding two DISTINCT genuinely granted pinned labels gives gain1; updated max1. Exact minimal edit distance2, agrees with (1). This is strict beyond only the old optimum face.
- All four labels choosing the same witness have full bank optimum1, no strict improving policy. No generic statement about finding these conditions on arbitrary source stocks.

All result artifacts are part of this single predetermined control, not an additional raw benchmark or rerun. The verified actual source realization is the same analytic family used in the earlier tree-overlap note. It is not claimed difficult for other coupling or component algorithms; it simply independently validates the finite forced-reward score accounting and sharp edit-distance relation.

## Artifacts

Same exact stem as this proof:
- `-standalone-control.py`: exact executed generator, source truth verifier, independent exhaustive policy enumeration and small integer maxflow; no other source input.
- `-raw-control.json`: all actual signed rows and eligible IDs, terminal IDs, bad IDs, original word, raw hash, complete exact5 stock.
- `-observed-control.json`: all 32 actual physical paid release outputs/checks, all 16 policy values/edit distances and pinned witness results, 1280 forced checks.

No new tuning, no universal K, no actual source optimum or complexity conclusion beyond the stated restricted bank progress and earlier explicit conditional density reduction.
