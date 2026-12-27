# Reduction-facing true-tail margin limitations: all-word and separate occurrence gadgets

Frozen 2026-12-27. Pure ordinary proper OR source mathematics. These are precise scope limits to the no-source-girth tail-functional progress theorem, not impossibility of a favorable target-independent trajectory, promise reduction, or general solver.

Mother:
 B2-native-source-actual-old1-old2-true-tail-assignment-local-deficit-functional-chunks-no-source-girth-progress-proof-20261227.md

## 1. Every proper exact-five formula has many words with a negative global tail margin

Consider ANY proper ordinary signed OR3 formula with n variables, exactly five occurrences per variable, m=5n/3 actual physical rows. No girth, sign balance, satisfiability or source gap assumptions. Under a uniformly independent random actual Boolean word, each proper three-label row has truth count distribution (1,3,3,1)/8 because its labels are distinct. Let h=q0 count bad rows, q1,q2,q3 the other counts. The true-tail assignment deficit of the mother theorem is p=q1+q2-nu, where nu<=n is the maximum matching from actual old1 and old2 rows to their initially true labels. In particular
       p-h >= q1+q2-h-n
for every word, irrespective of how tails are chosen.

Set F=q1+q2-h. Each physical row contributes respectively -1,1,1,0 according to its truth count 0,1,2,3. Therefore
       E F=(5/8)m=25n/24.
Changing one variable changes at most five physical rows, each contribution by at most two, so F has bounded differences at most 10 per independent variable. By the usual bounded-differences inequality (McDiarmid),
       Pr[F <= E F - n/48] <= exp(-2(n/48)^2/(100 n)) = exp(-Omega(n)).
Hence with probability 1-exp(-Omega(n)), p-h>=n/48. Similarly E h=m/8=5n/24, h has bounded differences at most 5, and h>=5n/48 with probability 1-exp(-Omega(n)) (indeed concentration gives h=5n/24+o(n) in probability). The union of these two high-probability events provides many actual words of substantial defect with B=h-p<=-n/48, for every proper exact-five formula.

Thus no transformation whose output is merely another proper exact-five formula can guarantee the global strict positive true-tail margin h>p at **every arbitrary nonnear word** (for a threshold below the displayed constant fraction). There is no use of a random chosen tail assignment here: the deterministic lower p>=q1+q2-n applies even to optimal actual matching. This says nothing against selecting a favorable initial word or a restricted, mechanically verified rechart trajectory, nor does it refute the arbitrary-region local-tail margin theorem. It is a barrier to an overly broad all-word global-margin claim, not a lower bound for solving the actual promise problem.

For comparison the narrower old1-only surplus a old theorem may have positive expected initial h-a on a balanced linear source because owned row events at a label use distinct other labels. That earlier initial margin is different from p incorporating all potential old2 obligations. Neither expectation alone supplies persistence throughout improvement.

## 2. Local sensitivity obstruction for separated exact occurrence-copy OR gadgets

Consider a particular commonly attempted source-to-source encoding scheme, not all reductions:
- each original literal occurrence o has its own actual independent Boolean boundary variable y_o, whose value (possibly signed) determines that occurrence's literal truth;
- for each original variable with at least two occurrences, a separate consistency gadget of ordinary OR clauses enforces exactly the intended equality/sign-adjusted equality among its occurrence boundary bits on its feasible projection;
- for each original clause, a separate gadget of ordinary OR clauses has feasible boundary projection exactly when the three occurrence literal truth bits satisfy that source disjunction;
- consistency-row sets and clause-row sets are disjoint actual original output row sets (auxiliary variables may exist; validity only needs the two gadget rows that will be charged to be different);
- for a canonical encoding of a given source assignment w, all consistency gadgets are satisfied, and each gadget of a satisfied source clause is fully satisfied by the chosen auxiliary assignment. A failed source row may have some failed gadget rows. The canonical total actual output defect is h_out(w), with any desired separately proved bound such as h_out<=C h_source for fixed C.

Use ordinary Boolean OR semantics for every row under discussion. For a satisfied OR row to become false when exactly one boundary variable changes, that variable must have provided its **sole** true literal before the change. This is elementary even if its polarity differs among gadget rows. The statement below does not use a weighted penalty proxy or assume all auxiliaries can remain satisfied after the change.

**Sensitivity lemma.** For each source clause satisfied by exactly ONE occurrence literal at w, its occurrence boundary variable v must be sole true owner of at least two distinct actual old1 output rows at the canonical word.

Proof. Let v be the boundary bit of that clause's unique true occurrence. Keeping every other actual output variable, including auxiliaries, fixed, flip just v. The source-clause boundary truth pattern becomes all false, because occurrence bits are independent and the other two occurrence literals do not change. By the exact feasible boundary projection of the clause gadget, **no** auxiliary assignment can satisfy all its rows at that new boundary. In particular the unchanged auxiliaries cause at least one actual clause-gadget row to fail. It was originally satisfied at the canonical word; only v changed, so v was sole true owner of that row.

Independently, the variable consistency gadget changes from coherent boundary to incoherent when v alone flips and its other occurrence copies are fixed. Its projected equality semantics exclude this boundary for every auxiliary assignment. Hence at least one of its actual rows, initially satisfied, becomes false under the same single-bit flip; again v was that row's sole true owner. These two physical row witnesses belong to disjoint gadget row sets. This proves the lemma regardless of how many private variables or local clauses the gadgets use.

Different uniquely satisfied source clauses use different occurrence boundary variables under the assumed distinct-copy scheme. Thus if q1_source(w) is the number of source clauses with exactly one true literal at w, there are q1_source distinct variables each with at least two actual soletrue old1 rows. True-tail matching of output old1/old2 rows has no freedom on these old1 rows: they are unary left nodes needing their specific common true label. It can match at most one of such rows per boundary variable. Therefore the global tail deficit satisfies
       p_out >= q1_source(w).
This follows directly by taking two witnessed row IDs for each relevant variable in the actual matching graph. It is a simultaneous physical lower bound, not an LP artifact. Any extra old2 or gadget rows only add other potential obligations, never remove these mandatory collisions. The argument itself needs no occurrence cap; if the output is a proper degree-five OR3 source, the tail theorem's parameter is directly this p_out.

Consequently, at canonical words with few failed source clauses but many uniquely satisfied clauses, using more private gadget variables cannot simply make the global tail budget positive in this separated occurrence-bit scheme. If h_out<=C h_source and h_source=o(n_source) while q1_source=Omega(n_source), then
        B_out = h_out-p_out <= C h_source - q1_source < 0
for sufficiently large input size. An actual such source family is already proved in
 B2-native-source-balanced-exact5-genuine-loggirth-near-incumbent-old1-nearmaximum-matching-closed-gap-entropy-transition-obstruction-proof-20261227.md:
 at its explicit near incumbent w=0, q1_source=n_source and h_source=o(n_source), while the original source is exact YES. Thus this limit can occur on true balanced high-source-girth inputs, not due to an artificial short-girth stock. There is no separate fixture scan.

## 3. Strict scope and reduction implications

The lemma only addresses ordinary OR clause gadgets with independent single-bit occurrence variables, separate physical row sets implementing exact consistency and exact local clause feasibility, and canonical words satisfying each originally satisfied gadget. It does NOT apply as stated to a native exact-one gadget (loss can occur by adding a second selected material), a representation where one occurrence is encoded by a jointly changing multi-bit state, general PCP/shared consistency-clause rows, or a method operating on deliberately noncanonical auxiliary assignments. In particular the current Feige-to-native triple-deficit random-lift compiler uses complementary occurrence pairs and exact-one rows; the above OR single-bit lemma is not a statement that that particular compiler has this tail obstruction. A different analysis is necessary.

The result rules out a frequently tempting route of freeing actual OR tail slots merely by adding private auxiliary variables while separately enforcing exact single-bit occurrence equality and clause semantics. It also rules out an unrestricted all-word positive global true-tail margin on ordinary proper exact-five formulas. It does not rule out local positive regions, target-independent randomized reduction families possessing special favorable trajectories, nonseparable gadgets, or an alternate nonlinear actual solver. In particular the desired NP inclusion only needs a gap-preserving polynomial randomized promise reduction whose output admits a mechanical satisfactory solver; it does not require a universal solver on all high-girth native instances or favorable behavior at every arbitrary word. No proof of such an arrangement or impossibility is claimed here.

No source-padding/sizing trick, no weakening of a fixed positive promise gap, and no assumed source girth are used. Pure mathematical limits; no external operation or new stock run.
