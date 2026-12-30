# Actual AND-owner closure sparse monomial compression and global cut rescue

2026-12-27. Given the verified actual sign-token ownership chart of a proper balanced exact-five 3CNF and any incumbent, every good owed row contributes one Horn rule (AND of its actual oldtrue witnesses implies flipping its owner). The head is unique per root, and bad owner seeds have no rule. This is much more than a fixed witness forest: the least closure of ANY seed subset has a unique monotone monomial activation representation in the bad-seed bits. Exact original weighted physical defect becomes a sparse multilinear polynomial with at most eight terms generated per physical OR3 row, arbitrary support width, and exact polynomial rational evaluation. This enables deterministic independent-seed conditional expectation, an EXACT global mincut for a measured negative-nonlinear coefficient condition, explicit lower/upper cut envelopes otherwise, and exact submodularity recognition by projected positive support unions when their measured count is small. Strict actual arbitrary-h balanced exact-five carrier: every PROPER subset of h bad seeds gives the same defect h under this closure, while the full subset gives actual zero; its exact objective is a single negative h-fold AND, solved in one cut. Fixed h=5 replay constructs all 330 variables and 550 actual rows, checks 32 distinct closure words and 17,600 actual clause evaluations. No unrestricted Hamming barrier, generic small coefficients or NP inclusion.

Credit: C3 actual majority-sign token owner matching, unique owed row, minimum AND reach union and region retraction proof; standard Horn least closure, pseudo-Boolean multilinear expansion, graph-cut representation of negative conjunction rewards, conditional expectation, and submodular minimization. The novelty is the exact physical nonlinear seed-support chart, not the generic optimization algorithms.

## 1. Actual chart, all-seed derivation and exact arbitrary-subset support

Let actual ordinary proper balanced exact-five OR3 have n actual variables and m=5n/3 actual rows, each root occurring three times with its majority sign and twice opposite. Allow nonnegative rational actual row weights w_r. At fixed incumbent x, use a verified sign-token row matching with every physical row owned by one incident actual sign token, at most one row per token, and every majority token saturated (as in the preceding owner proof). Each root owns at most two rows of opposite signs; hence at most one owner literal is false at x. Such a row is called owed. Every actual bad row is owed and has a distinct actual owner root. Let S be all bad owners, h=|S|, each associated with its own actual bad row. Every initially good owed row r has a nonempty actual oldtrue witness set W_r among its other two roots, because owner literal oldfalse. Introduce the sufficient flip implication

    (AND_(j in W_r) flip(j)) => flip(owner(r)).

Head owner(r) is distinct for each such rule because at most one owed row per root. A seed in S cannot be a rule head (its unique owed row is bad, no good owed), and a rule body does not contain its own head by properness. This rule means if ALL oldtrue witnesses are flipped away, flip the owner to make its previously false literal true. It is sufficient for preserving every currently satisfied owed row. It need not hold for every arbitrary source repair; another initially false nonowner literal might rescue that row. We optimize within this actual sufficient repair chart, retaining exact original objective.

For X subseteq S, let C(X) be the least set of roots containing X and closed under those AND rules. Compute by finite Horn forward chaining. Let R=C(S). Observe monotonicity C(X) subseteq R for all X. On the all-seed run, record a derivation order (seeds first): when nonseed v enters R, its UNIQUE rule had all its actual body W_v already in earlier R. Every nonseed v in R has such a unique actual body, and all are strictly earlier in that derivation order. Thus even if the FULL rule graph outside R has directed cycles, the dependencies between vertices of R are acyclic in this recorded order. There is no possible later alternative rule for v. No circular proof or greatest closure is used; cycles not activated from seeds are outside R.

Define nonempty seed supports A_v subseteq S by

    A_s={s} for every s in S,
    A_v=union_(j in W_v) A_j for v in R minus S,

in that actual order. Outside R use symbol impossible (not the empty set). Bitset union takes polynomial time, at most n sets of h bits. All supports nonempty, since every body nonempty.

Exact identity:

    C(X) = {v in R : A_v subseteq X}     for EVERY X subseteq S.

Proof in both directions. If support included, induct on all-seed order: seeds are included exactly when chosen; for nonseed v all witness supports lie in X, so each body root belongs to C(X), hence v does. Conversely, induct on a forward derivation from X. Every seed introduced has support contained in X. If head v is newly introduced, all body roots already have supports contained in X; these are exactly its unique body W_v used on all-seed run, so their union A_v is contained too. No outside R root can enter by monotonicity. This proves identity without enumerating 2^h subsets.

Thus Boolean decision y_s = 1[s in X] gives actual physical flip coordinates

    z_v(y) = product_(s in A_v) y_s    for v in R,
    z_v(y) = 0                        for v outside R.

The final physical word is x XOR z. Every initially good owed row is satisfied by this word: if any oldtrue witness unflipped it remains true, otherwise all body roots flipped and the owner is flipped, becoming true. An initially bad row whose seed selected is satisfied by owner flip. Other actual bads may also be repaired; initially owner-true rows are not assumed safe. We evaluate EVERY physical row in §2. This is not the earlier fixed arbitrary witness forest whose activation follows OR-reach along a chosen arc; a gate with two true witnesses of different seed ancestry can activate only when BOTH predecessor supports are contained in X, and acquire genuinely interacting nonlocal repair.

## 2. Sparse exact physical polynomial and conditional expectation

For actual row r, let T_r be its roots with oldtrue literal and F_r roots with oldfalse literal at x. Properness makes these disjoint with total size3. No confusion of literal sign with root flip bit: oldtrue literal becomes false iff z_v=1, and oldfalse literal stays false iff z_v=0. The exact row defect indicator is

    f_r(z)= product_(v in T_r) z_v * product_(v in F_r) (1-z_v)
          = sum_(B subseteq F_r) (-1)^|B| product_(v in T_r union B) z_v.

At most eight terms per actual physical row, including empty product1. For each term, if T_r union B contains an outside-R root, its product is identically 0; discard it. Otherwise substitute the activation monomials and use Boolean y_s^2=y_s:

    product_(v in U) z_v(y) = product_(s in union_(v in U) A_v) y_s.

For U empty, union empty, term1. Aggregate identical resulting seed supports into rational signed coefficients c_A, with weights w_r included. Thus physical defect for ANY C(X) word exactly

    F(y) = sum_(A subseteq S) c_A product_(a in A) y_a.

Keep only nonzero stored support entries (at most 8m), c_empty constant. Coefficients may have either sign, and supports may be as large as h. Exact aggregation, bitset union and arithmetic polynomial in physical input and rational weight sizes. Individual term coefficient is a signed sum of copies of actual weights, each row generating <=8 terms. True physical F nonnegative for every Boolean y, even when individual coefficients negative. This is exact on chart, not relaxation; physical original OR constraints never discarded. Initially good owed row contributes zero function on chart by §1, which cancels when aggregated, not by ignoring its physical identity in verification.

Independent seed inclusion probabilities p_a in [0,1] rational give exact mean

    E F(Y)=sum_A c_A product_(a in A) p_a.

This holds for signed coefficients by linearity and independence, not an approximation/bound through witness selection. Compute in polynomial rational bit time: each term product at most h input rationals, all arithmetic final numerator/denominator length polynomial (can use product of common input denominators), at most 8m terms. Fix seed variables sequentially, leaving remaining probabilities unchanged. At each step the current value is the convex mixture of the two conditional endpoint values (or only already fixed value if p=0/1); pick endpoint no larger. Thus deterministic conditional expectation outputs an actual physical word with weighted defect <= given mean. No tree-size, girth, spectral or small-support hypothesis. There is no universal useful p or mean; any input p can be verified exactly. Starting p near0, linear coefficient c_{a} is exact physical single-seed defect change F(1_a)-F(0); higher terms describe actual synergy or interference, not a bound.

## 3. Exact global cut and mechanical measured envelopes

Suppose every stored nonlinear coefficient c_A <=0 for |A|>=2. Unary coefficients arbitrary. This condition is exactly checkable after physical coefficient aggregation; it is sufficient, not necessary, for submodularity. Optimize F over ALL Boolean seed choices by a single ordinary mincut with one auxiliary binary t_A per nonzero negative nonlinear term:

    minimize c_empty + sum_a c_{a} y_a + sum_(|A|>=2) c_A t_A
    subject to t_A <= y_a for each a in A.

Since c_A<0, at fixed y every minimizes by choosing t_A=1 if all y_a=1 and 0 otherwise. Thus EXACT value F(y), including large h conjunctive terms. Encode selected variables by source side of cut. Each implication t_A=>y_a is a hard directed arc t_A->y_a. A unary positive coefficient c z is a variable->sink arc capacity c; negative c z is source->variable cap -c plus constant c. Capacity H=1+sum finite capacities suffices to enforce hard arcs, because all-zero selected nodes satisfy implications and cost at most sum finite capacities. Standard rational capacitated mincut yields optimum and a real bit vector. Number of vertices O(h+m) and arcs O(hm), independent of 2^h. Backfill physical z using supports and directly check all original rows. Even zero defect cert is valid SAT, since literal truth evaluated exactly. Nonzero optimum only for this repair chart, no unrestricted NO.

If positive nonlinear coefficients remain, let P be their support family. Dropping all P terms yields a valid graph-cut lower objective L(y) <= F(y). Let l=min_y L(y), exactly obtainable. At its minimizing bit vector y*, evaluate true F(y*) to give feasible upper and certified restricted-chart gap. In particular

    l <= OPT_chart <= F(y*) <= l + sum_(A in P) c_A.

Can sharpen by using actual F(y*) instead of sum. This is meaningful if measured positive mass small relative to physical objective, not a generic guarantee.

Another cut upper objective: for each A in P choose one actual seed a(A) in A, replace c_A product_(a in A)y_a by c_A y_(a(A)). Valid pointwise upper because c_A>0. This is now a graph-cut objective with only negative nonlinear terms. For any current Boolean y select a(A) from a currently zero coordinate of A whenever product currently0, otherwise arbitrary; then all chosen upper replacements TIGHT at this word. One mincut and actual backfill gives nonincreasing physical defect within chart. A strict accepted descent and reselect loop yields a finite target-free local policy acquisition; in unit weights at most m strict decreases (do not claim polynomial in cost bit complexity for arbitrary rational strict descent). No promise of strict move, nor globally optimal policy. This is the same generic active upper-branch mother previously used by C3 for provider loss, here exact on the AND-closure monomial chart.

## 4. Stronger exact submodularity recognition by active positive-support unions

Negative-coefficient condition is not necessary. For any distinct seed IDs a,b, actual discrete derivative of F at X subseteq S minus {a,b} is

    Delta_(ab) F(X)=F(X+{a,b})-F(X+{a})-F(X+{b})+F(X)
                 =sum_(A containing {a,b}) c_A 1[A minus {a,b} subseteq X].

An exact Boolean set function is submodular iff all these derivatives <=0, by telescoping marginal diminishing returns. No approximation or fake extension of actual domain.

A polynomial sufficient sign-cancellation certificate for every pair: build bipartite flow from positive coefficient supports P containing pair with demand c_P, to negative supports N containing pair and N subseteq P, each with supply -c_N. Saturate demands for that pair. Negative capacity may be reused in the SEPARATE test for another pair, because each derivative verified independently, not summing physical losses. For every X, active positive P implies active allocated N subseteq P, so all positive mass of active terms cancelled by distinct allocated negative capacities, and derivative <=0. Constants (A=pair) handled identically. If all pairs pass, exact submodular minimization with rational value oracle §2 gives chart optimum. Use standard combinatorial SFM / strongly polynomial value-query algorithm; equivalently multiply actual rational row weights by common denominator to integer values of polynomial bit size. This is sufficient, not necessary; no claim all positive coefficients can be cancelled.

Exact recognition on measured small projected union families: for fixed pair a,b let U^+ be the projected supports A minus {a,b} of all positive terms containing pair. A global maximizer of Delta can be chosen as a union of some members of U^+. Indeed start any X, let X' be union of all positive projected supports contained in X. Then X' subseteq X, every previously active positive remains active (and no new positive can activate), while negative terms may cease active; derivative cannot decrease. Empty positive supports are always included and do not affect union. With no positives choose empty X'. Hence exact max Delta obtained by enumerating DISTINCT unions of U^+ (including empty) and evaluating all stored derivative terms. Construct union family incrementally by adjoining each positive support to every stored union and deduplicating. Can use capped deterministic enumeration: if count exceeds cap, return unknown for this recognition, not declare sign failure. The union counts monotonically increase during construction, so if final count bounded by L, runtime polynomial in L, physical size, h and bit complexity. In particular if every pair has <=b positive terms, costs <=2^b times poly; if each projected positive family forms chain by inclusion, union count <=family size+1. More general laminar families may still have exponentially many different unions. For each pair, checking maximum<=0 yields exact submodularity recognition when all counts manageable; a verified positive maximum proves only chart objective non-submodular. Combined with exact SFM iff successfully verified, this is broader than all-nonlinear-negative mincut criterion (not a claim SFM solves every chart). If some pairs are unresolved still valid cut bounds in §3. A negative answer to submodularity says nothing about SAT.

## 5. Explicit arbitrary-h proper balanced exact-five AND rescue carrier

We give a physical analytic family with a VERIFIED sign-token owner chart, arbitrary h>=2. At zero incumbent it has exactly h bad rows. Every proper subset of bad seeds yields exact same defect h under least AND closure; choosing all h repairs all. Thus single-root / small seed-subset improvement can completely stall within this chart while its exact sparse polynomial is globally cut-solvable. This is specifically a barrier within the closure domain: arbitrary independent flips of other roots could improve earlier, so NOT a Hamming local-search lower bound for unrestricted formula. Source is not claimed highgirth (padding has repeated scopes), nor hard; no hidden target used for checking chart or optimizing polynomial. Ownership is explicit as part of analytic construction and mechanically verifiable, not an assertion it is always recovered by particular mincost tie choice from raw rows.

Core old variables, all distinct unless stated. For each seed a_i include actual bad row

    (a_i, p_i, q_i),       owner +a_i,

with p_i,q_i fresh private roots. Allzero oldtrue = negative literal; bad row all positive. Build a full binary AND tree with leaves the h seeds and h-1 fresh output roots c for internal gates. At each two distinct child roots u,v, add row

    (not u, not v, c),      owner +c.

At incumbent its owner is false, both witnesses true. Its AND rule activates c iff both child roots flip in least closure. Let c_* final root. Build any full binary broadcast tree rooted at c_* with h leaves b_i, using 2h-2 new roots for all nodes except c_*. For every nonroot node d of this broadcast tree with parent e, add actual unary copy rule by OR3 row

    (not e, d, f_d),        owner +d,

f_d a new private root, distinct for each row. At incumbent only not e true, so its AND rule is unary copy of parent flip. Thus every broadcast node active iff all seeds active, independent of selected subset, in least closure. Add critical row for each seed

    (not a_i, b_i, u_i),    owner -a_i,

u_i distinct fresh private. At incumbent uniquely true via owner. a_i flips alone removes that witness; b_i flips only once every seed chosen. Every private old root stays zero in intended AND closure, ensured mechanically by padding ownership below.

All core rows proper with distinct roots within each, no repeated signed row. Core counts: h seed roots, h-1 AND roots, 2h-2 broadcast roots except c_*, 2h private bad row heads, 2h-2 private copy heads, h critical private heads. Total 9h-5 old variables. Rows h bad +h-1 AND +2h-2 unary copy +h critical =5h-3. Add two unconstrained old dummy roots, giving n0=9h-3 divisible3; include dummies among private old roots. Total private old roots =5h.

Prescribed majority sign budget: seeds negative (negative 3, positive 2), gate and broadcast roots positive (positive 3, negative 2), every private old positive head/dummy negative (negative3 positive2). Core seed has one positive bad and two negative (one actual parent AND row and one own critical). Gate root positive in own gate; if not c_* at most one negative as child of next AND; c_* has two negative broadcast children, no AND parent. Broadcast internal nonroot has its own positive copy and two negative child copies; leaf has positive own copy plus positive critical use. All <= chosen sign budgets. Private old roots have one positive occurrence or none (dummies). At this point seeds own both signs, with majority negative = critical; gate/broadcast roots own their positive majority.

Complete proper balanced exact-five by exact padding (existing standard C3/B4 gadget, specified for physical verification and ownership). For every missing signed occurrence ell of an old root, introduce two fresh distinct roots f,g and a row

    (ell, not f, not g).

Each fresh root used once here, negatively, hence never shared between pad pairs. Number q = 5 n0 - 3 m0 =30h-6 divisible3. There are 2q fresh roots. For each of the 5h private old roots, designate its first added negative pad row owned by that old negative token (exists because initial no negatives), filling its required majority ownership. For every other pad row choose ownership by -f (one of its fresh roots). All pad owners are true at incumbent0. Exactly q-5h fresh negative tokens have now been used; mark these roots. All other fresh negative tokens unused. Want partition 2q fresh roots into triples with at most two marked per triple. This is always possible: pack marked in pairs with one unmarked; if one left use two unmarked; leftover unmarked quantity divisible3 and grouped arbitrarily. Counts enough: marked m'=q-5h=25h-6, unmarked=2q-m'=35h-6; needed <=ceil(m'/2)+1 unmarked, far fewer. Divisibility of total 2q guarantees residual grouping. Orient each triple (u,v,w) with marked first, so w unmarked. For each add four filler rows with indicated positive sets:

    (u,v,not w),
    (not u,v,w),
    (u,not v,not w),
    (not u,not v,w).

Each fresh root gets precisely two additional positives + two additional negatives, hence total2+/3-, negative majority. All filler rows contain actual negative literal and satisfied at fresh0. Owner choices by row order:
- zero marked: -w, -u, -v, +w;
- one marked u: -w, +v, -v, +w;
- two marked u,v: -w, +v, +u, +w.
Every token valid incident, all four pairwise distinct, no reused token from pad; all unused fresh negative majority tokens now owned (the marked negative tokens already pad-owned). Positive filler ownership allowed, not required; sign matching verified. Combined every actual row has one owner, every sign token at most one row, every actual majority token owned. All old/fresh sign counts exactly prescribed 3/2 or2/3. Pad row unique fresh pair, filler proper signed distinct (four on same unsigned scope), all core rows distinct, no tautology. We claim no general connectivity or true highgirth (filler groups can make small incidence cycles). Physical final counts

    N=n0+2q=69h-15,
    M=m0+q+8q/3=115h-25=5N/3.

Now verify closure EXACT. Every pad owner negative (old private or fresh) true at incumbent, hence no good owed rule. Positive-owned filler rows are good owed but their oldtrue witnesses are fresh roots, never activated from bad seeds; the negative-owned filler rows not owed at incumbent. A first addition of any fresh root would require one or more earlier fresh oldtrue roots (nonempty rule), impossible from seeds. Every private old owner negative pad true, has no other owned row, so never activates. All rules in reachable core exactly the gate and copy rules stated; seeds associated one-to-one with their actual bad row, negative critical ownership creates no owed rule. Therefore C(X) has seed flips X, each internal AND root with all descendant seeds chosen, and every broadcast copy iff X=S. All extra roots remain zero.

Physical truth evaluation:
- Pad clauses always satisfied by -f,-g (fresh0), filler always satisfied by actual negative literal (fresh0), regardless of old roots.
- Every actual core AND/copy clause preserved via owner or oldtrue witness (also direct).
- Bad row for a_i true iff a_i flips, because two private heads fixed0.
- Critical row for i true iff a_i unflipped OR b_i flips; private head fixed0.

For proper subset X, no b_i flips, exactly |X| of bad rows repaired and exactly |X| critical rows lost; total defect h. For X=S all bads repaired and all critical rows saved by broadcast, total0. Thus physical polynomial (unit cost) EXACTLY

    F(y)=h - h product_(i=1)^h y_i.

It has only one nonconstant negative nonlinear term; no positive terms and no unary term. Uniqueness of multilinear representation on Boolean cube (Boolean Möbius inversion) means aggregated physical monomial expansion produces exactly these two coefficients, after zeros discarded. Or direct expansion of actual bad/critical terms: -sum_i y_i from bads, +sum_i y_i -h product_all from criticals; good owed/pads/filler zero. Mincut §3 exact global rescue sets every seed selected, even though EVERY proper seed subset gives plateau h in this chart. This is large-support global nonlocal correction from a true monomial, not claim on generic source chart or source-local minimum. The actual source is SAT by backfill, but arbitrary unrestricted flip supports could be easier than this safe rule domain. No algorithmic lower bound.

## 6. Fixed actual replay (predeclared h=5)

Companion self-contained JS builds this exact family with balanced recursive binary splits, deterministic pad/triple owners, no external data, no tuning. Generates actual row literals/owner IDs and verifies:
- old n0=42,m0=22, q=144, N330,M550;
- every row proper signed unique, every root exact 3/2 and actual majority owned, no reused sign token;
- exactly five actual bad owner roots, full reachable closure17 roots (5 seeds+4 AND+8 copy); 227 good owed rules total including filler, no outside-root activation;
- for all32 seed subsets: direct Horn closure equals support-monomial predicted closure; directly evaluate all550 physical rows, compare exact defect and sparse polynomial; total17,600 row evaluations;
- aggregated nonzero terms mask0 coefficient5, mask31 coefficient-5; 31 proper subsets all physically D5, full subset physically D0.
All actual rows included, not semantic proxy. Replay outputs all actual row and owner IDs, majority signs, summary. Fixed single h=5 arithmetic control, no inference to arbitrary hard stock or NP.

## 7. Scope

The support compression is universal for the stated unique-head AND owner chart, not universal for arbitrary SAT repairs. It permits large, nonuniform, synergistic supports beyond tree-size/girth methods and yields exact physical objective within chart (including rescue of owner-true rows and cross-seed losses). Exact cut condition or submodularity certificates are mechanically observed, not guaranteed. Positive nonlinear mass bound, union-family recognition and CE are conditional tools with explicit scope. Analytic full-support rescue demonstrates genuine large-degree chart compression, not unrestricted Hamming barrier or source-highgirth/NP breakthrough. No claimed NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP.
