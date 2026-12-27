# Actual source simultaneous nonlinear priced-autarky packet closure: exact fiber minimization despite coupled external clauses

2026-12-27. C4. This is a positive nonlocal recourse mechanism, not another uniform fixed-XOR shift variant. It gives an exact source objective projection when multiple private packets have local owned-row argmin maps and their possibly inter-packet external physical clauses are collectively always satisfied after those maps. A polynomial greatest-closure operation acquires the safe simultaneous subset from a verified packet bank. On the actual C7 balanced exact-five majority-expander energy-barrier family, the private force bank is discovered from raw signed clauses rather than supplied semantic labels, and simultaneous exact recourse escapes the proven uniform fixed-shift/local barrier. A separate genuine nonlinear control needs collective substitution with no constant private assignments. No generic source coverage, NP containment, or new numeric run is asserted. Classical autarky/local argmin ideas are credited; the simultaneous owned-cost/external-truth exact fiber projection and monotone bank closure are the specific argument.

## 1. Actual owned packets and verified local minimizing maps

Let the input be a finite ordinary proper signed OR3 formula with actual Boolean material variable IDs and physical clause IDs. Let F count unsatisfied clauses, optionally with nonnegative rational owner weights. All source assignments are actual binary words. The following is a conditional structural backend; arbitrary source formulas need not contain useful packets.

A candidate packet i specifies a private variable set P_i, an owned physical clause set R_i, and boundary variable set B_i consisting of all other variables of its owned clauses. Require as directly verified incidence properties:

- the private sets of distinct packets are pairwise disjoint;
- the owned clause sets of distinct packets are pairwise disjoint;
- no boundary B_i contains *any* packet private variable, not merely its own. Thus every owned row uses only its own private labels and globally live boundary labels;
- there may be arbitrarily coupled remaining physical clauses involving private labels from several packets. Those are external clauses E, namely all original clause IDs not owned by any packet in the initial bank.

These hypotheses are checked from actual physical variable and row IDs before using the theorem. The third is essential for independent recourse at unchanged exterior bits; an owned row may not silently depend on a different packet's subsequently altered private assignment.

Let C_i(p,b) be the actual weighted failed-clause count of its owned rows R_i. For every actual boundary pattern b∈{0,1}^{B_i}, compute the genuine local minimum

m_i(b)=min_{p∈{0,1}^{P_i}} C_i(p,b),

and choose one deterministic minimizing private pattern c_i(b) (e.g. lexicographically first). When private/boundary sizes are small, enumerate all their actual patterns and evaluate actual rows. One may also use a separately verified exact local oracle with true backfill. The chosen map can be nonlinear in the boundary, and the minimum may be positive. No need for an autarky satisfying every owned row: owned minima are actual cost tables retained in the objective.

All maps are computed once for the given bank. Multiple argmin choices may exist; the following closure applies to the actually chosen maps, not the unknown best choices across all possible minimizing maps.

## 2. External-clause substitution test and greatest monotone closure

For any subset S of candidate packets, consider simultaneous replacement of each retained private block P_i by its true local argmin map c_i(b), holding all variables outside the retained private blocks unchanged. Because boundary labels never belong to any packet private set, all b values are unchanged under this operation, and every local map is well-defined simultaneously. Private labels of packets not in S remain arbitrary actual variables.

An external clause r∈E is touched by S if at least one of its physical variables belongs to a retained P_i. For each touched r, substitute the retained packets' chosen map component into each such literal, leaving all other literals as their actual unrestricted bits. Declare r safe for S if the resulting Boolean OR clause predicate is identically true for every assignment of the outside variables on which it depends. A clause may be safe by true correlations between local maps sharing live boundary labels; no requirement that one of its substituted literals is identically true in isolation.

This is mechanically checkable. A proper row has three actual literals; if each packet boundary has at most b variables, the union of actual relevant live boundary labels and remaining direct/free labels has size at most 3b+3. Enumerate their consistent actual bit patterns (shared labels are enumerated only once), evaluate the chosen map tables, and check the true clause. For a supplied bank with small boundaries, this is polynomial or the explicitly measured finite size. Failure yields a concrete false substituted pattern. This is not a check only on sampled source assignments.

Call S admissible if every external clause touched by S is safe. Start with the entire candidate bank. Whenever an external clause r touched by the current set is not safe, remove ALL current packets whose private sets touch that actual row. Repeat until no failure remains.

### Exact greatest-subset proof

The crucial direction is monotonic despite the fact that a clause may require several packets' maps jointly.

Suppose r is unsafe for S, and take one actual outside assignment witnessing that its substituted clause is false. For any subset T⊂S that still touches r, use exactly those same values on globally live boundary labels and the previously unrestricted bits. For private labels of packets removed in passing from S to T, now unrestricted, set them to the values their old chosen maps produced on that same boundary assignment. This is a legitimate assignment because those removed private labels are no longer replaced and may take arbitrary values; no remaining map's boundary has changed. Thus every literal of r has exactly the same value as in the false witness for S, and r is still false under the substitutions of T.

Consequently no admissible subset of the current S can keep ANY packet touching this failed row. The prescribed deletion of all touched packets cannot discard a packet belonging to an admissible subset. Inductively every admissible subset of the initial bank is contained in the current set throughout the algorithm. At termination the retained set is itself admissible by the actual checks. It therefore contains every admissible subset and is the unique greatest one, independent of the order in which failed rows are processed. The empty set is always admissible. A resource-capped run need not claim to have reached this greatest closure.

There is no moving ownership ambiguity. If a packet is removed, its owned clauses are not included in E for the test; but none of those clauses can be touched by any retained packet, because its private labels are disjoint and its boundary contains no packet private variable at all. Thus such rows simply become unaffected rows of the projected objective below. Static E suffices.

The closure takes at most the number of packets deletion rounds; in each round one can scan all actual external rows and perform their finite substitution tests. With explicit small boundary tables it is polynomial in the bank and the measured truth-table sizes. No combinatorial search over packet subsets is needed after choosing the maps and verifying the bank compatibility hypotheses.

## 3. Exact true fiber minimization, not just one-sided improvement

Let S be the resulting admissible retained set, P_S its full private-variable union. Let y be ANY actual assignment to all variables outside P_S (including unretained packet variables). Every retained owned row depends only on its own private p and the fixed y_{B_i}, so its local minimum is m_i(y_{B_i}). Let E_S be the set of touched external clauses. All these are identically satisfied after the joint replacement by admissibility. Every remaining actual row outside the retained owned sets and E_S contains no retained private labels: either it is an untouched external row, or belongs to a nonretained packet with disjoint privates and globally live boundary. Its loss is thus fixed by y.

Define the projected genuine objective on the outside assignment as

F_S(y) = sum_{i in S} m_i(y_{B_i})
       + sum_{actual rows outside (union_{i in S} R_i) union E_S} cost_r(y).       (1)

For any actual extension of y on the retained private variables, each retained owned group costs at least its genuine local minimum, each external touched clause costs nonnegative weight, and all unaffected rows have exactly their fixed y cost. Hence every extension's true F≥F_S(y). Conversely assign all retained private variables by their chosen map c_i(y_{B_i}). These mutually compatible assignments attain all owned minima, satisfy all touched external rows, and leave unaffected rows as before. The true F equals (1). Therefore

min_{actual private extension of y on P_S} F = F_S(y)                            (2)

for EVERY outside assignment y, and an exact actual minimizer is mechanically backfilled by the stored local maps. This is stronger than existence-safe fixed pins or nonincrease at one current source state. In particular the simultaneous recourse replacement weakly decreases the true F from ANY given original assignment, and global minima of the original source and of the projected table-factor objective coincide. If some true exact solution exists, the projection preserves its outside assignment and gives a true exact extension, though it need not retain all original private satisfying patterns.

The resulting objective is an actual finite table-factor sum (owned minima and unchanged row costs), not necessarily ordinary OR3; any exact verified backend on this projected objective may be used. In the constant-map special case it is an actual existence-safe affine pin chart. In the general case the maps may be genuinely nonlinear, so it is an exact semantic elimination rather than a full affine chart of all original variables. Do not claim unrestricted affine transfer directions survive. Every final returned source word is backfilled and all original physical clauses checked.

This is a collective costed-autarky idea: the owned rows are allowed to have unavoidable positive loss for a boundary, while *external* touched rows must become fully satisfied under the joint maps. Standard single-block pointwise nonincrease over all touched rows would miss cases where another packet's private output is needed for external safety.

## 4. Blind raw force-bank acquisition on the actual C7 balanced exact-five barrier family

Use the previously fixed actual C7 majority-expander merge/force source family (B2-ordinary-source-balanced-exact5-majority-expander-merge-force-pad-completion-linear-defect-energy-barrier-all-bounded-nonincreasing-blocks-20261227-proof.md). The prior true physical response proof gives on its expansion event a linear defect and a linear energy barrier to nonincreasing bounded-root moves, even permitting arbitrary auxiliary changes. The earlier C4 arbitrary affine-guard support bound and C7 barrier therefore rule out any low-rank uniform fixed-XOR progress cover helping at its full-cube allzero baseline. Here we show a different actual nonlinear/cost projection route, acquired from its raw signed clause structure.

We recall enough physical layout for mechanical verification. There are r root variables R, 2r merge variables M, and 5r padded implication arrows with distinct private pads p. Each arrow a→b has an actual proper row (¬a OR b OR p), with boundary a,b both actual root/merge variables. For each pad p, distinct fresh A,B,C, private to that arrow, have five actual force rows:

(¬p OR A OR B),
(¬p OR A OR ¬B),
(¬p OR ¬A OR B),
(¬A OR ¬B OR C),
(¬A OR ¬B OR ¬C).

Every such packet owns its own six rows (implication plus force), no different packet's privates. The remaining completion rows are the actual cyclic type A (p_i OR C_i OR ¬C_{i+1}), type B (¬M_j OR ¬M_{j+1} OR ¬C_j), type C allnegative triples of the remaining C, plus the positive root-paid triples. All these labels/rows are physical and the prior construction checked exactly 2+/3− occurrences per variable, proper distinct signed clauses, connected incidence, n=23r,m=115r/3. Abstract predecessor arcs may loop or be parallel; physical implication rows always have distinct actual a,b,p because a/b are the specified different root/merge roles and every p private.

### 4.1 Mechanical packet recognition solely from actual raw signed rows

There is a direct polynomial acquisition rule, not requiring the origin names or source type labels:

1. Group actual clause IDs by their unsigned variable triple. Find any unsigned scope with exactly three distinct actual signed rows whose sign set is precisely (¬p,A,B), (¬p,A,¬B), (¬p,¬A,B), up to exchange of A and B. Here p is the unique literal whose variable is negative in all three rows, and A,B change signs. Check this pattern exactly.
2. Read the full actual occurrence lists of A and B. In this family each has exactly two remaining occurrence rows, and these two lists coincide. Check that those rows have the same third actual variable C, distinct from p,A,B, with both A,B negative and the two C signs opposite. This recognizes all five force rows and the four actual private labels.
3. Perform this over the full raw inventory, then verify the found private sets are pairwise disjoint and all force row sets disjoint. For each true candidate p, the remaining two occurrences are both positive. Among them find the unique row whose other two variables lie OUTSIDE THE UNION of all discovered private labels, with one negative and one positive literal. Make it the owned implication row. This distinguishes it from the completion row involving C_i and C_{i+1}, both already recognized private labels. Check all owned row sets pairwise disjoint, and that their entire boundary sets are outside all discovered private labels.
4. If an arbitrary input does not meet these verified conditions, one may reject the proposed bank or select and reverify a compatible subset; no universal recognition claim. On the constructed family these tests find exactly the actual 5r force packets: the only unsigned scopes with exactly three rows are their first-three force scopes. The final-two force scopes have exactly two signed rows. All other row types have distinct unsigned scopes within this construction: arrows have their own one unique p, paid triples root-only disjoint, type A unique p with its two C, type B unique C with its two merges, type C disjoint C triples. Different families of roles have disjoint scope type patterns. Thus no hidden reliance on source names or an accidental competing three-row scope is used here.

For each acquired private block {p,A,B,C}, boundary {a,b}, verify its local true argmin table by the constant finite enumeration of four boundary patterns and 16 private patterns, checking all six actual rows. The fixed private allzero pattern is a deterministic minimizing map for every boundary. Here is also the direct algebra: at p=0 first three force rows automatically true and A=B=C=0 satisfies the final two. At p=1, satisfying first three forces A=B=1 (otherwise either A=0 forces contradictory B signs or B=0 forces contradictory A signs), then last two cannot both hold, so at least one true force row fails. The implication row with p=0 costs exactly 1[a=1,b=0], at most one. Any assignment with p=1 pays at least one force defect, regardless of boundary, therefore cannot beat that cost. Allzero private achieves the exact local minimum

m_i(a,b)=1[a=1,b=0].                                             (3)

Use allzero as the chosen map (also the lexicographically least actual bits whenever candidate variables ordered). No true satisfying source word is needed for this acquisition.

### 4.2 The full packet bank passes collective external closure and yields true exact recourse

All completion rows touched by discovered privates become true simultaneously: type A by negative C_{i+1}=0, type B by negative C_j=0, type C by each negative C=0. In raw implementation one simply evaluates each external touched literal pattern after the chosen maps and verifies there is a satisfied (pinned-true) literal on every such row; the displayed formulas explain why every candidate passes. Note a type A row's satisfying negative C may belong to a different force packet from its p, C_i variables, and a completion can touch multiple packets. The collective closure permits these true cross-packet witnesses. No source or private labels supplied beyond the raw recognition.

Thus S is the entire discovered force bank, all 5r genuine packets. Exact fiber projection (2) says that for arbitrary assignments of all live root/merge variables, the minimum over *all* force privates equals the sum of actual directed implication violations (3) plus the untouched positive root-paid clauses. Every other physical completion clause is exactly free under the minimizing simultaneous private patterns. This removes the 20r actual private variables without any local path requirement, by a single simultaneous global recourse that cannot increase source F.

The remaining raw live objective is visibly exact at all live bits one: each actual owned implication has head one and hence cost zero (regardless of tail); the untouched actual rows are all positive and become true. A mechanical solver can verify these properties from the projected tables and untouched signs, choose all remaining live bits one, backfill every private packet by its acquired minimizing map, and verify all original physical clauses. This gives the true exact source word on this actual family without traversing the linear majority-baseline barrier. The word is found from verified raw motif/recourse structure, not provided as an input target. The construction family was always easy for suitable global algorithms; this is not a speed or hardness separation.

For completeness the additional private merge recourse follows from the same actual implication objective: for a fixed root set T set each two-input merge to the OR of its predecessors, and second merge to OR of that bit and the third predecessor. This attains one failed final implication precisely for a target outside T with some actual predecessor in T, all earlier arrows satisfied. Distinct target groups have disjoint owned arrow costs, and every such target necessarily pays at least one actual arrow on a 1→0 path, so the exact projected root response equals remaining paid triples plus the number of external targets, as in C7's proof. This is optional for the blind exact solution above, and demonstrates nonlinear large-component recourse rather than a uniform fixed global shift. These positive results require the actual recognized motifs and sign residual; no generic claim about arbitrary balanced exact-five source inventories.

## 5. Strict collective nonlinear control with no constant private minimizing pins

Here is a separate analytic genuine proper bounded-occurrence OR3 control demonstrating that the general theorem's varying maps and collective outside test are not merely the constant-map case from §4.

Take m≥2 independent live pairs x_i,y_i, cyclic module IDs. For each i create two private packets with distinct labels a_i,u_i,v_i and b_i,u'_i,v'_i. The A packet owns five actual proper rows

(¬x_i OR a_i OR u_i), (¬x_i OR a_i OR ¬u_i),
(¬y_i OR a_i OR v_i), (¬y_i OR a_i OR ¬v_i),
(x_i OR y_i OR ¬a_i).

For any live input, its minimum owned loss is zero, and every minimizing pattern has a_i=x_i OR y_i. The first two pairs encode actual implications x_i→a_i and y_i→a_i, because if one fails exactly one of its helper-sign rows fails; the final clause gives a_i→(x_i OR y_i). Choosing both helper bits zero gives a deterministic true min map for all live patterns.

The B packet similarly owns

(¬x_i OR ¬b_i OR u'_i), (¬x_i OR ¬b_i OR ¬u'_i),
(¬y_i OR ¬b_i OR v'_i), (¬y_i OR ¬b_i OR ¬v'_i),
(x_i OR y_i OR b_i).

Its minimum is zero at b_i=NOT(x_i OR y_i), helpers zero. All packet boundaries consist only of the two actual live variables x_i,y_i, outside every private set; owned row sets and private sets disjoint.

Add the unowned actual external clause

(a_i OR b_i OR x_{i+1})

per cyclic i. After simultaneously substituting both true min maps in a module, its external row is identically true because a_i and b_i are exactly complementary nonlinear Boolean functions. Neither substituted output is constant and no fixed map independent of the two live boundary bits could attain those packet minima for all their patterns (the OR changes from zero to one, as does its complement oppositely). Further, either packet *alone* fails the external row's tautology test: with A retained but B unrestricted, choose x_i=y_i=0, b_i=0, x_{i+1}=0; with B retained but A unrestricted, choose x_i=1, y_i=0, a_i=0, x_{i+1}=0. These are consistent actual assignments since m≥2 gives a distinct live next-root label. Thus no singleton-only external safe pin or fixed-private simultaneous choice can realize this projection, whereas the collective retained bank passes and yields exact F_S=0 for every live assignment.

All clauses are actual proper and distinct as signed clauses; each helper is fresh and used twice, a_i,b_i have six occurrences, x_i seven (six owned plus preceding external), y_i six. Maximum occurrence seven. The source is connected through the cyclic external rows and each module's actual packet rows. It is an explicit actual bounded-occurrence OR3 family, not balanced exact-five. Its retained live dimension is 2m and the exact extension uses genuine nonlinear OR/NOR maps, not an affine alias claim.

If blind motif acquisition is desired on this control, the two actual same-scope complement-helper row pairs with identical a_i-sign (or ¬b_i-sign) and their required terminal row identify the motif by raw signed row lists: the helper signs differ, the other live literals are negative, the shared central literal has fixed sign, and the terminal row uses those two distinct live labels positive and the opposite central sign. The helper labels here have degree two; each live label has only one pair with this central-candidate role satisfying the required other-literal signs, while each actual central a_i/b_i has its two. The external rows have unique scope. In any case enumerating such constant-size actual row patterns, then directly verifying their packet disjointness, boundary scope and argmin tables, yields the compatible bank in this family. The exact theorem only needs that verified bank, not hidden motif semantics.

No numerical stock or performance benchmark is inferred from this analytic control. It simply provides a strict case of true simultaneous nonlinear minimizing recourse with coupled external physical clauses that are certified only collectively.

## 6. Scope and possible use

The nonnegative owner table minima and true external satisfaction are actual necessary accounting conditions for the exact fiber identity proved here, not a relaxation guessed from signs. The monotone greatest closure is exact for a fixed compatible packet bank and chosen true local min maps; selecting an optimal bank or different minimizing maps can remain difficult. On a source with no such packets or with external rows failing the collective tautology check, this solver may retain none. It does not infer NO from failure. On a verified compiler chart where source assignments admit true selector/native backfill, the resulting genuine source word can be backfilled by that existing mechanism; arbitrary raw native decoding or rank compression is not asserted. This is a positive nonlinear escape on certain genuine source structures, including the same actual majority-expander family with a strict fixed-shift progress barrier, not a universal solving theorem.