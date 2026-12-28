# Bounded-occurrence finite source completion to exactly-three incidence, preserving true gap and connectedness

NAV, 2026-12-28. Short exact extension of the universal fixed finite relation template compiler/inverse (39,139 bytes) so that the source need not originally have degree exactly3 or be connected. Any bounded-occurrence proper finite categorical CSP over a fixed finite nonempty relation language is mechanically completed by actual occurrence clones, equality cycles, and full-relation bridge/filler rows to a connected proper source where every actual variable occurs in exactly3 distinct constraint owners. Exact YES equivalence and constant-factor objective/gap transfer proved explicitly. Consequently the universal all-cross physical compiler can realize such sources as genuine connected cubic logarithmic-girth raw inventories with true fixedgap legal transfer, and blind approximate inverse on its constructed images. This is a reduction/image equivalence, not solving original CSP, not an NP-hardness assertion without a separately proven source gap, and not NP⊆QP/BPP. No new raw run.

Mother: B2-native-actual-universal-fixed-finite-relation-positive-onehot-selector-template-degree-marker-all-cross-highgirth-raw-approximate-inverse-noisy-source-optimum-two-way-robust-backend-transfer-proof-NAV-C7-20261228.md (39,139 bytes). Related actual primitive/all-cross proofs independently audited. We use only a fixed finite language plus three explicit additional nonempty relations, no arbitrary assumption bounded-degree source SAT hard.

## 1. Original actual source scope and connectivity/degree completion

Fixed alphabet A size q>=1, fixed finite language Gamma of nonempty relations of positive bounded arity at most r_max>=1. Actual original finite CSP with m>=1 distinct constraint OWNER IDs (duplicate scopes/relations allowed as distinct actual owners); each owner's ordered variable tuple consists of DISTINCT actual variable labels. Every original variable occurs at most D distinct owners, D fixed positive; may have variable arity. Objective Q_orig(a) counts failed original constraints, each actual owner once. Remove isolated unused variable labels (irrelevant to objective and exact satisfiability); then n<=r_max m. At least one constraint and variable remains. If original input empty, trivial exact YES outside nontrivial construction scope.

Let connected components of original factor incidence (variable/constraint bipartite) be C_1,...,C_c. Each contains at least one variable by above. Choose one actual representative label v_i in each component by deterministic ID order. For each consecutive pair C_i,C_{i+1} add one distinct actual binary FULL relation constraint on (v_i,v_{i+1}), i.e. A². These are distinct variables from separate components; always satisfied. This makes payload source factor incidence connected. Each representative's degree increases by at most2. Add unary FULL relation A on any variable that now has exactly1 occurrence, with own distinct actual owner ID. This ensures every variable has at least2 payload occurrences, without restricting any assignment. Let d_v number of payload occurrences (original + bridge + any unary filler). Then

    2 <= d_v <= D'=max(D+2,2),

with D' fixed; all payload constraints proper distinct variables within owner. Original m constraints retained with actual IDs and ordered incidences, no truth or target knowledge used. Added constraints always satisfied. Let m_payload count all now. Since bridges<=n-1, fillers<=n, m_payload<=m+2n <=(1+2r_max)m. Let I=sum_v d_v count actual payload incidences. Original incidences<=r_max m, bridges add<=2n, filler adds<=n, so I<=r_max m+3n<=4 r_max m. Thus size linear in original counts. All constraints still from fixed finite language

    Gamma'=Gamma union {Eq={(a,a):a in A}, Full_1=A, Full_2=A²}.

These are nonempty proper-arity categorical relations. Equality does NOT require using the same actual variable label twice; it relates two DISTINCT clones.

## 2. Actual clone/cycle incidence, every new variable exactly three distinct owners

For each original variable v list its d_v distinct ACTUAL payload constraint occurrences in deterministic ID order (proper source means at most one occurrence in each owner). Introduce d_v new distinct clone labels v_0,...,v_{d_v-1}. In every payload constraint replace the old variable incidence by its own clone for that actual incidence. Thus every clone occurs in exactly one payload constraint, original payload owner and role IDs retained. Different old variables have disjoint clone sets, so every payload scope remains proper. These are semantic categorical labels, not identification of physical material rows yet.

For each v add d_v distinct actual equality owners on ordered scopes (v_j,v_{j+1 mod d_v}), j=0,...,d_v-1. If d_v>=3 this is an ordinary simple cycle. If d_v=2 there are TWO distinct equality owners on the same unordered pair with reversed ordered tuple; both actual endpoints distinct and both owners retained. This is allowed in source constraint multiset; the universal template compiler gives these entirely disjoint physical private rows so NO duplicate physical row. Every clone now belongs to its unique payload owner and two DISTINCT equality owners (its previous and next cycle edges, also when d_v=2). Therefore actual variable degree EXACTLY3. All constraints use distinct variables within owner, all equality labels fresh owner IDs. No supplied source truth assignment.

Connectivity: each old variable is replaced by its connected clone cycle through actual equality owners. Each old payload constraint attaches to the corresponding incidence clones; original connected payload factor graph paths lift to clone paths and traversals through appropriate clone cycles. Unary full filler attaches leaf owner to one clone, no disconnect. Thus new completed source connected. Exact counts: n_s=I new variables, equality owners I, total m_s=m_payload+I<=(1+6 r_max)m. Payload incidences I, equality incidences 2I, total 3I=3 n_s as required by universal compiler. All new source arities at most max(r_max,2), categorical alphabet unchanged.

## 3. Exact objective inequalities and constant gap loss, no hidden comparator used

Copy any original assignment a to all clones of each old variable. Every equality true, full bridge/filler true, original payload constraints evaluate identically. Hence completed optimum q_comp^*<=q_orig^*, and exact original YES -> exact completed YES.

Conversely take ANY completed clone assignment b (not necessarily coherent/satisfying). For each old variable v choose common plurality state from its d_v clone values, deterministic ties. Let h_v count changed clones, c_v count its failed actual equality owners. If c_v=0 then the cycle connected and every adjacent equality true, all clone values equal, h_v=0. If not all equal, a cyclic list of labels has at least TWO changes on its directed consecutive edges: a single change cannot return to starting label around a cycle (equivalently delete one edge leaves a connected path whose equality would force both endpoints equal). For length2, the two parallel equality owners both fail on mismatch, same statement. Thus c_v>=2, h_v<=d_v<=D'<= (D'/2)c_v. This works for arbitrary alphabet size and plurality, no statistical assumption. Stronger h_v<=d_v-1 unneeded.

For the rounded common original assignment a, every old original payload constraint whose clone incidences unchanged keeps its evaluation. Other true old constraints can become failed only if at least one of their actual incidence clones changed. Each clone belongs to exactly one payload owner, so #newly failed original owners <=sum h_v (counting dummy/bridge changes only overestimates). The original clone assignment's failed original payload count Q_payload_orig(b), and all bridges/fillers ALWAYS true even when clone states differ. Equality owner failures sum c_v=Q_eq(b). Thus

    Q_orig(a) <= Q_payload_orig(b) + (D'/2) Q_eq(b)
               <= C Q_comp(b),   C=max(1,D'/2)=D'/2 here.

This is mechanically roundable on the actual completed SOURCE with known clone grouping (constructed from original), not claiming raw parser knows group labels. Taking minimum proves

    q_orig^*/C <= q_comp^* <= q_orig^*.

In particular exact completed YES iff original YES. If original gap q_orig^*>=gamma m for fixed gamma>0, completed source gap

    q_comp^* >= gamma m/C >= [gamma/(C(1+6 r_max))] m_s.

Every inequality counts actual constraint owner failures rather than number of violated tuples or fake replicated rows. All constants fixed bounded-degree/arity. Connectedness did not alter original optimum, only constant number payload rows. No dependence on original target bits or graph expansion.

## 4. Apply universal actual highgirth compiler and approximate inverse; honest implications

The completed Gamma' source meets all hypotheses of universal finite relation template theorem: finite nonempty relations (equality/full unary/full binary included, whose constant/equal support columns handled by explicit degree-marker templates), exactly3 distinct occurrences of each categorical label, distinct variables within every owner, connected factor incidence. Therefore randomized good-event construction gives genuine proper connected cubic square physical inventory with actual incidence girth Omega(log N), polynomial blowup. Exact original YES has true physical exact legal word W=N/3. For original NO fixed gamma m, completed gap constant as §3 and universal physical lower

    D_min(actual legal) >= (2 S/(3 kappa)) q_comp^*

so fixed positive physical legal fraction, independent source size. Conversely canonical physical legal upper <=2 S d'_max q_comp^*<=2 S d'_max q_orig^*, exact physical W=N/3 on that canonical word. This uses the ACTUAL private/exposed slot counts and physical per-constraint categorical distance of mother, not merely feasibility of abstract gadget rows. Physical scale constants depend only on fixed language, D, desired approximate recovery tolerance; construction can abort on observed repair cap, underlying unobserved good events probability1-o(1). No hardness conclusion from preserving true gap of an abstract source class itself.

Blind raw approximate inverse of mother now reconstructs a noisy completed source relation chart using only raw graph, scale, fixed Gamma' and degree marker/language bank. For any prescribed beta>0 fixed it preserves observed optimum qhat^* in range q_comp^*±beta m_s on good event. Combining inequalities,

    q_orig^*/C - beta m_s <= qhat^* <= q_orig^* + beta m_s.

In particular original exact YES yields almost satisfiable observed chart, original fixedgap NO yields observed positive gap for beta sufficiently small. If there is a separately proved robust approximation/distinction algorithm on the actual finite observed language closure (independent state renamings of Gamma'), applicable to nonregular noisy graphs as needed, it gives raw constructed-image distinction as in mother. Arbitrary bounded-occurrence original CSP need NOT have such a robust polynomial backend. Clone-group structure not supplied to raw, and no claim of exact inverse reconstruction or physical backfill from noisy observed source solution. We do not infer the ability to solve original source from this construction alone. If one separately starts from a rigorously known NP-hard bounded-occurrence fixed-gap source language, this is a promise-preserving randomized image compiler for that **given** hardness premise, not a new proof of source hardness or any NP time inclusion. This addendum deliberately does not import any unverified external gap theorem about bounded-occurrence sources. Main NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP remains open in this research. 
