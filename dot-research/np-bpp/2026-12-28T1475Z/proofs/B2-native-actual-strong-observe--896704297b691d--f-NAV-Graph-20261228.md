# Strong mixed-Taylor backdoors need pin only current projection-only labels

2026-12-28. NAV/Graph continuation of the exact P7 projection-only acquisition theorem. New structural lift via three cyclic operation outputs, not merely parameter enumeration. This proves a canonical exact closure oracle and a reduction of the search space for strong backdoors. No universal small rank.

## 1. Setup and statement

Let the actual finite explicit Boolean factor bank have shared label IDs I. The preceding P7 proof mechanically acquires the set P0 of labels at which EVERY globally preserving idempotent coordinatewise operation, of any common finite arity, is a projection. Write A0=I\P0 for the active labels. It also constructs one SINGLE globally preserving ternary coordinatewise operation p which is symmetric (A,O,M or X) precisely on A0 and one of the three ordinary projections precisely on P0. The same local operation is used at all occurrences of each actual shared ID.

For a set C of actual labels, the strong conditioned bank means the full actual fixed-coordinate fibers of every original factor, for EVERY observed nonempty profile on its C labels, projected onto the remaining actual labels. Keep the same operation tag variables on the remaining original IDs across all observed fibers. This is the strong all-observed-fiber condition, not a promise about one unknown or one globally reachable fixed assignment. It is mechanically constructed by partitioning each original explicit table according to its actual values on the fixed labels. By idempotence, any originally preserving operation restricts to a preserving operation for all these fibers simultaneously.

A set C is a strong mixed-operation backdoor if there exists a single variable-specific symmetric ternary Boolean tag assignment q on the unfixed labels, preserving every such fiber. The following holds without assumptions on the original relation arity:

**Theorem.** If C is a strong mixed backdoor, its subset D=C∩P0 is also a strong mixed backdoor. Thus fixing active labels is NEVER necessary in an optimum backdoor of this specific strong form. This is not a claim about arbitrary phase-dependent operations or existence-only pins.

A stronger invariant is that fixing any subset B⊂A0 of active labels alone leaves the projection-only set of the remaining strong fiber bank exactly P0 (all of P0 remain unfixed). It may remove those active labels as variables, but cannot unlock an additional nonprojection at any previously projection-only remaining label. The notion of active/projection-only for a new conditioned bank is exactly the same arbitrary-idempotent-operation definition as for the original bank.

## 2. Cyclic projection lift

Consider first arbitrary D⊂P0 and B⊂A0, with C=D∪B. Suppose there is one common preserving P7 ternary operation q on the remaining labels I\C of the observed-C-fiber bank. It may be all symmetric or may have projected labels. We construct one common globally preserving P7 operation \tilde q on I\D for the observed-D-fiber bank.

For each actual label i in B define \tilde q_i=p_i, which is symmetric since B is active. At every remaining label i not in D∪B define, as an operation on three bits x,y,z,
\[
\tilde q_i(x,y,z)=q_i\bigl(p_i(x,y,z),p_i(y,z,x),p_i(z,x,y)\bigr).
\]
These formulas use one globally consistent tag operation at each original ID and have no dependence on a local fiber profile. All operations are idempotent.

To prove preservation, take ANY original factor e and ANY three actual tuples a,b,c in the same observed D-fiber of that factor. Lift them to the original full factor tuples with the common fixed D values. Apply the original global p to each of the three cyclic permutations of the input list, giving actual original tuples
\[
r_0=p(a,b,c),\quad r_1=p(b,c,a),\quad r_2=p(c,a,b).
\]
All three lie in R_e by its checked original preservation. On any coordinate in D their bits equal its fixed value, by idempotence. On every active coordinate their bits agree across r_0,r_1,r_2 by symmetry of p_i. In particular they agree on the full fixed-label set C_e=C∩scope(e), including B and D. Their common C profile is OBSERVED in the full actual original table (each r_j is there). Thus q preserves its actual C-fiber: applying q on the other coordinates gives an allowed remaining tuple in that fiber. Restore the common fixed C values and project onto the coordinates outside D. This is exactly the output of the displayed \tilde q operation on the initial three tuples in their D-fiber: on B, the restored active value is p_i(x,y,z). Therefore \tilde q preserves the full observed D-fiber. The proof works for every original factor and every such triple. It does not assume independent local phases globally; the observed-fiber quantifier is essential.

To identify the operation types, at any active i outside C the three inner p values are equal, so q's idempotence gives just \tilde q_i=p_i, still symmetric. At i in B it is symmetric by definition. At any original projection-only i outside D, p_i is projection onto one fixed input index, so the three inner results are the three original bits in a cyclic order. If q_i is symmetric then \tilde q_i=q_i on the original bits, symmetric. If q_i is a projection, its composition with that cyclic order is another projection. Thus \tilde q belongs to P7 on every remaining label, with no asymmetric residual type.

If q was symmetric at every label outside C, \tilde q is symmetric at EVERY label outside D. This proves the stated redundancy theorem.

If D is empty and we pin only an active subset B, consider any original P0 label i. Were it active in the new strong B-fiber bank, the exact P7 acquisition theorem supplies a common preserving q in P7 symmetric at i (indeed symmetric at all its active labels). The lift above would yield an original globally preserving idempotent operation symmetric at i, contradicting i∈P0. Conversely each original active label not in B remains active because the original p restricts by idempotence to the observed B-fibers and is symmetric there. Hence the projection-only set on unfixed labels remains exactly P0. This proves the stronger invariant across arbitrary common arities, not just a single tested tag assignment.

The argument actually applies from ANY current strong conditioned bank as the starting finite factor family. The extra conditioning of its variables into all observed fibers yields exactly the fibers of the original tables at the combined fixed-label set (duplicates irrelevant). This supports iterative use.

## 3. Real acquisition consequence: virtual-span search only from projection-only normals

Suppose the actual labels are verified scalar affine Boolean readouts in a necessary target-covering GF(2) chart, written with actual normal directions l_i and offsets. A virtual pin span H means fixing the actual values of ALL label IDs
\[
 C(H)=\{i:l_i\in H\}
\]
through enumeration of its actual phases (with true offsets). The structural tag test under consideration is the explicit ALL-OBSERVED-fiber bank depending on this actual fixed-label set C(H). We are not imposing arbitrary additional hidden virtual-only restrictions inside those local tables; such a different interface convention would need its own proof.

If a comparator H* of rank k has the strong mixed tag property, let D=C(H*)∩P0 and take
\[
H'=\operatorname{span}\{l_i:i\in D\}\subseteq H^*.
\]
By Section 2 the strong property holds after fixing just actual D. Because all those normals lie in H', fixing C(H') is a further conditioning; preserving operations remain so by idempotence. Thus H' also has the strong property. The rank is no greater than k, and H' is generated by at most k ACTUAL projection-only normals. It may additionally fix other labels in its span, and this is allowed. It does not have to impose all original virtual phase information of H*: only the actual strong backdoor property is being transferred. True target phases remain covered by the exact actual phase enumeration for either span.

Consequently, to search for a rank-k strong backdoor in this observed-fiber sense, one need enumerate only spans formed by <=k actual normals of the mechanically acquired P0, rather than all actual labels' normals. This theorem remains true when there are duplicate directions, affine offsets, or a zero normal (already fixed by the zero span). For ordinary Boolean variables with no affine compression, just identify independent formal coordinate directions and the result is subset search on P0.

One may strengthen acquisition dynamically. At a current H, build the actual observed C(H)-fiber bank and compute its current projection-only set P0(H) by the exact polynomial P7 algorithm. If empty, the common mixed tag certificate is obtained. If nonempty and some additional span of remaining rank at most k' would succeed, apply the above argument within the current conditioned bank, projecting additional normal directions modulo H. Such an extension must contain the nonzero quotient direction of at least one current P0(H) label (otherwise only active labels would be additionally fixed, which cannot change the obstruction). Branch over distinct such quotient directions, add one to H and repeat. Any successful comparator extension has a covered branch and rank increases by one at each chosen nonzero direction. This is an exact search using at most |I|^{O(k)} nodes for rank cap k, often fewer by actual current P0 shrink, no guaranteed favorable shrink ratio. It can be combined with owner payment below in a separate global obstruction theorem.

## 4. Exact closure oracle, but neither matroid exchange nor submodular rank growth

For ordinary fixed-label sets C, let A(C) be the active labels of the strong observed C-fiber bank. Define
\[
\operatorname{cl}(C)=C\cup A(C).
\]
All variables in A(C) are unfixed by definition. This is an exactly computable closure operator on the actual finite label ground set, using the preceding polynomial P7 algorithm on actual fibers:
- Extensive is immediate.
- Monotone: if C⊂D then any preserving idempotent operation for all C-fibers restricts to all D-fibers. Therefore every label active after C remains active unless it is itself fixed in D; in either case it belongs to cl(D).
- Idempotent: conditioning the C-fiber bank further on all its active labels A(C) cannot make any of its projection-only labels active, by Section 2 applied to that bank. Thus cl(cl(C))=cl(C).

A strong mixed backdoor is precisely a generator C with cl(C)=I. Also any extra pins from A(C) alone leave this closure unchanged. This is an exact algebraically derived closure for actual factor inventories, not a matroid rank assertion. Do not confuse it with adding span closure of all active normals: taking that span might fix a previously projection-only label not itself among the active IDs, and that is a different rank operation. Section 3 carefully uses actual P0 labels already fixed by the comparator.

Here is a strict tiny ACTUAL positive logical source showing why ordinary matroid exchange or greedy submodular closure growth cannot be inferred. Take two complete exact-one factors on (a,b,c) and (a,d,e). Every coordinate is initially projection-only because it appears in an unhit full exact-one row, and that three-variable relation has all projection-only labels, as proved earlier. For any C, an unhit row still requires projections on all its variables. Conversely assign one common ordinary projection (e.g. pi_0) to every variable lying in an unhit row and majority to every other unfixed variable. A hit row's observed fibers are either all remaining bits forced zero (if a fixed bit is one), or exact-one on at most two unfixed bits (if its fixed bits zero). A two-unfixed-bit exact-one fiber is the disequality pair. Does it admit the above mixed projection/majority on its two ports when one remains projection-only through another unhit row? NO in general: disequality forces the same or dual operation on the two ports, and majority vs projection are not dual. Therefore we must compute this control using the actual induced fibers, not assert an overbroad formula for all exact-one hypergraphs.

For the stated two-row example the exchange failure does not rely on that invalid general assignment. Pin a: each row has two remaining labels and its observed two-bit fibers are disequality or the singleton 00, all preserved by uniform majority on b,c,d,e, so cl({a}) is the entire set. Pin b alone: the full row (a,d,e) remains unhit, forcing all its three labels projection-only, so a is NOT in cl({b}); however b is pinned. Initially cl(empty)=empty. Thus b in cl({a}) but a not in cl({b}), violating matroid exchange. In fact c is projection-only after pin b because the observed b=0 fiber on (a,c) is disequality and a is projection-only; since all unary projections are arbitrary arity, any preserving operation on c must be the Boolean dual of that at a, and dual of a projection is the same projection. All unfixed variables are therefore projection-only and cl({b})={b}. Similarly cl({d})={d}. Pin b and d: the observed fibers of both rows on (a,c) and (a,e) are disequality or singleton 00, all preserved by uniform majority, so cl({b,d})=I. The cardinality gain of adding b to {d} is 4, exceeding its gain 1 from the empty set; non-submodularity is strict.

For a pure exact-one factor bank a COMPLETE strong mixed backdoor C is equivalent to hitting every original factor scope: if an unhit full row remains its P0 obstruction excludes all-symmetric tags; if every row hit, every remaining observed fiber is unary or binary and hence preserved by uniform majority globally. This is true for obtaining ALL-active remaining labels, even though the intermediate closure formula above needs actual mixed-operation consistency. The exact hitting-set viewpoint is related to prior actual row-plane pin covers, here used only to delimit this algebraic closure.

The two logical rows are proper, distinct, connected and have a known exact Boolean word e.g. a=1 and all other bits zero. The prior actual 21-fold occurrence-cloud completion gives a proper connected square cubic N=42 native inventory with those exact semantic rows, and this control is for the logical complete table bank with its verified canonical physical witness semantics. It does not claim the same closure on the unsimplified raw row IDs.

## 5. Connected active/projection control

For a strict control involving genuinely active labels in the SAME actual factor, let R on (a,b,c,x) be the complete joint Boolean relation exact-one(a,b,c) AND (a⇒x). Its projection onto a,b,c is exact-one (every exact-one tuple has some x extension), so any preserving coordinatewise operation of R restricts to a preserving operation on exact-one. Therefore a,b,c are projection-only. x is active: the operation (pi_0,pi_0,pi_0,O) preserves both conjuncts as previously verified, hence also R. Here P0={a,b,c}, A0={x}.

Pinning x alone cannot help the strong property: the observed fiber x=1 is the full exact-one relation on a,b,c. The x=0 fiber instead forces a=0 and b,c opposite, but the strong common operation must preserve BOTH. Pinning a alone obtains the strong property: if a=0, then b,c are opposite and x is arbitrary; if a=1, then b=c=0 and x=1. Both actual fibers are majority-closed on b,c,x. Pinning both a and x would likewise work, but the active pin x is redundant as Section 2 guarantees. The earlier N=126 positive source realizes these exact two predicates with shared actual port a and private implication slack/complement; treating their verified joint projection as this one complete factor is legitimate and no extra hidden row assumption is made.

The finite truth control can enumerate all small P7 tag tuples on these actual Boolean tables/fibers and inspect active sets, verifying the claimed closures and redundancy instances. This is a check on finite semantic tables, no new raw stock.

# Scope

The canonical P0 acquisition is stronger than simply guessing mixed tags: it supplies a polynomial closure operator and proves that active-label pins add no power to the all-observed-fiber strong mixed backdoor condition. Virtual span search can safely restrict its generating directions to projection-only actual labels. Exchange/submodular growth fail on a strict connected positive source, so no universal greedy guarantee or small rank is implied. The distinction between strong all-fiber tags and branch-dependent tags, and the actual target/witness coverage, remain essential.