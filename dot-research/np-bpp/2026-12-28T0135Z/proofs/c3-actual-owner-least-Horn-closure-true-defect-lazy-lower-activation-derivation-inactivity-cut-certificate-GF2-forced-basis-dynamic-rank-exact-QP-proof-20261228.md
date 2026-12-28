# Exact actual owner-chart TRUE-defect optimization by lazy lower certificates and measured GF2 rank

2026-12-28. A different direction from reference-tight capped upper descent: certify actual literal falsity by selected-edge derivations or absent-edge cut sets, accumulate a globally valid **lower** objective, optimize exactly under real owner matching constraints by selected mask-basis forcing. If measured certificate-column span stays of dimension r, automatically at most 2n·2^r failed refinement rounds. Exact deterministic quasipolynomial TRUE-defect optimization for a fixed owner chart family when r=O(log N), including exact source SAT by prior all-bad universal independent-cap3 chart equivalence. No assumption of a favorable reference, no hidden target. Additional rank-neutral mechanical reuse by mandatory/union Horn closure on any existing span bitset. Cap overflow UNKNOWN, never global NO. Two pre-existing fixed physical balanced exact-five controls (N75 and N117) independently replayed once with this new exact backend: strict SAT acquisition in three rounds and strict positive **restricted-chart** optimum certification in four rounds, respectively. No universal small rank bound or NP inclusion.

Credit: earlier C3 universal existential owner chart, true-tight escape/break upper, and mixed capped objective forced-selected-mask-basis optimizer. New result is a true physical lower certificate scheme, exact lazy acquisition/termination and dynamic rank budget, not conservative upper surrogate optimization or the earlier monotone support quotient. Elementary Horn least closure, cut certificates, GF2 span and ordinary mincost matching are standard ingredients used exactly on actual physical owner IDs.

## 1. Actual finite owner domain and true physical closure

Let F contain m proper actual OR3 rows on n actual Boolean roots, arbitrary incumbent w. We allow nonnegative rational physical row weights w_r, using distinct notation w_r versus incumbent word. For every physical row r, a finite nonempty allowed list G_r consists of actual literal occurrence IDs (choice of one actual owner of r). Distinct row IDs remain distinct even under repeated scopes. A feasible chart M selects exactly one actual edge from each G_r. Optional signed-token capacity quotas, lower/upper quota bounds or actual ordinary bipartite assignment restrictions are allowed, provided feasibility under fixing/deleting actual edges is exact polynomial mincost bmatching (or a specified exact polynomial feasibility oracle). The proof does not silently generalize to arbitrary NP-hard owner side constraints.

Fix X a subset of actually false rows at w; a selected owner in each row of X produces its actual root as an initially flipped seed. Initially false rows outside X produce no seed or rule. For each originally true row r, write T_r for its actual variable roots whose literal is true in w. If its selected owner is originally false at w, with actual root h, the selected rule is T_r -> h (AND body). If selected owner is originally true, no rule. T_r nonempty and proper rows mean h not in T_r. Least closure A(M) of all seeds under all selected rules is obtained by forward iteration. Its actual assignment is w with exactly A(M) flipped. True weighted defect D(M) = sum of w_r for actual physical rows false at that word. No omitted provider/chosen-row surrogate appears in D. Finite bits/labels and actual closure evaluation polynomial.

Recall the prior existential theorem needed only for the final SAT interpretation: take X ALL originally false rows, and unrestricted independent actual owner choices (capacity3 automatic on balanced exact-five 2/3 signs). Every satisfying target t is represented existentially by a chart whose closure is a subset of its disagreement support U with w and satisfies all actual rows. For r in X choose an actual literal true at t as owner (its root in U); for an originally true row choose an originally true literal surviving true at t if any, else a false-at-w literal true at t. All selected seeds and rule heads lie in U, so least closure subset U. The chosen surviving true owners stay true; every selected rule protects its row (if all incumbenttrue literals flipped then head flipped), and every seeded bad row becomes true. Thus original SAT iff some chart in this full all-bad family has D=0. This existential representation is **not** a polynomial target acquisition theorem. The algorithm below is the new conditional acquisition. In restricted X/capacity/edge banks, exact optimum D>0 is not an original source NO.

## 2. Exact classes certifying activation or inactivity

Ground E = disjoint union of the actual allowed edge IDs G_r. A class C is any subset of E. It is UNHIT by chart M iff M∩C=empty. It is an actual aligned absence predicate, not a guessed clause or occurrence alias.

### 2.1 Positive activation producer certificate

Compute deterministic forward closure of a particular feasible chart M. For every newly activated root record its first producing actual selected edge: either a seed in X or a good-row AND rule fired after every member of its body has activated. Timestamps of body producers strictly precede the first head activation. For active v, recursively collect actual first producers of v and all needed body roots, deduplicate. Call this finite set P_v. Each edge belongs to M, hence distinct physical row IDs (one selected edge per row). Every chart M' containing all P_v also activates v by induction along the well-founded original derivation. It does not need to have the same entire closure or timing.

Represent that selected-edge conjunction by ONE no-hit class
    C^+_v(M) = union_{e∈P_v} (G_{row(e)} \ {e}).
Since every chart chooses exactly one owner per actual row, M'⊇P_v iff M' misses C^+_v(M). Hence no-hit implies v active for all feasible charts. Empty complements of fixed owner rows cause no issue; the empty class itself may be a sufficient certificate. P_v derived from actual first producers, not arbitrary cycles that could falsely self-support. The class can be encoded by actual allowed-edge bitset, length |E|.

### 2.2 Negative inactivity cut certificate

For any actual root subset A with v∉A, define
    C^-(A) = {e∈G_r : r∈X, head(e)∉A}
       union {e∈G_r : r originally true, e originally false,
                         T_r⊆A, head(e)∉A}.
If M' misses this class, every selected seed lies inside A and every selected rule with body contained in A has its head in A. Thus A is an inductive closed superset of the seeds and A(M')⊆A. Consequently v inactive, for all such charts. In particular for M and any inactive v, choose A=A(M); this class is unhit by M by least closure. All inactive roots of the same closure can share its cut class. Empty root subset/context and empty classes work. No assumption of acyclic rule graph; argument is induction on least forward iteration, not arbitrary fixed point.

These two certificate families are complete pointwise: for any actual chart and active/inactive root there is a corresponding unhit class certifying its actual status. This does NOT mean their total explicit family is small.

## 3. Safe TRUE-defect lower objective

Keep two banks B_v^+, B_v^- of actual no-hit classes for each root v: all their members have respectively proved activation and inactivity implications. Initially empty. For chart M let
    a_v(M) = OR_{C∈B_v^+} [M∩C=empty]
    b_v(M) = OR_{C∈B_v^-} [M∩C=empty].
Empty OR is 0. These certify respectively v∈A(M) and v∉A(M). So for a physical literal ell on v, its guaranteed falsity indicator q_ell is a_v if ell true at incumbent, b_v if ell false at incumbent. A literal cannot be certified falsely: q_ell≤ actual false indicator at the real closure word. In particular a_v and b_v cannot both be 1 in a feasible chart.

Define actual-row lower objective
    L_B(M) = sum_r w_r product_{ell∈r} q_ell(M).
For proper OR3 this is the three-literal product, but same proof works any finite width, nonnegative weights. Thus 0≤L_B(M)≤D(M) pointwise for EVERY feasible chart. Addition of any valid certificate monotone increases L_B, never above true D. Unlike prior upper objectives this is not designed to majorize from current reference, and minimization yields a valid global lower bound. Current incumbent may have bad rows not in X, and they are fully included. All original rows including pads/fillers remain in objective.

Given a chart M, compute actual A(M) and all false positive-weight rows. For each false literal not already certified in one of those rows, add appropriate direct producer-alt or actual closure-cut class from §2. Afterward L_B(M)=D(M); false positive-weight rows now fully certified and true rows can never be charged. If original L_B(M)<D(M), at least one genuinely NEW membership (root/status, class bitset) was added: a class already in the bank and unhit would have certified that literal. Zero-weight rows need no refinements. Do not merge distinct edge IDs or replace certificate by one arbitrary same-rank generator as that would change no-hit predicate.

## 4. Exact minimization of either mixed certificate polarity by forced selected-mask bases

For distinct class bitsets C_1,...,C_q across all banks, each actual edge e has mask
    u_e=(1[e∈C_j])_{j=1}^q in GF2^q.
Let V=span{u_e:e∈E}, dim r. Equivalently r is row rank = column rank of actual edge-by-certificate incidence matrix over GF2. Do not replace a selected actual edge by an abstract mask without tracking its row and capacity resource.

For chart M let W(M)=span{u_e:e∈M}. The exact hit set is its coordinate support: class j hit iff some selected mask has coordinate1 iff some vector in span has coordinate1. Cancellations cannot create a new nonzero coordinate. Since L_B uses arbitrary Boolean expressions of literal no-hit classes (both positive and negative root status, OR certificates, product row), its exact value depends solely on coordinate support of W(M), not monotone in W necessarily.

Enumerate all linearly independent subsets P of actual edge IDs of size ≤r (include empty set). For each, let W=span{u_e:e∈P}; force all real edges P selected, forbid all other actual edges whose masks not in W, and call exact owner assignment feasibility or mincost matching under these conditions. If P contains incompatible row owners or quota conflicts, infeasible, skip. All remaining lower-edge constraints explicitly checked. If result feasible, its selected span EXACTLY W: every selected mask lies W and actual selected P generate W. Thus L_B constant across this whole branch; evaluate from support(W) and banks by the row product. Return least L_B over feasible branches, with actual chart backfill. Any feasible chart has some actual selected generating mask basis P, whose branch includes it, so exact global min L_B achieved. Empty mask rank gives simply one unrestricted feasible matching. No assumption abstract mask representatives simultaneously selectable; actual forcing essential. With E0=|E|≤3m, at most (E0+1)^r subsets, polynomial exact arithmetic / branch. Rational weights common denominator bit length at most total input bits, no dependence on numeric magnitude. Optional deterministic tie selection by lex actual chart order via repeated fixing feasible edge at a time within winning branches (or mincost lex objective of polynomial bit length). For controls use exact lex chart tie.

This exact support optimizer is distinct from enumerating all GF2 subspaces (which can cost 2^{Theta(r²)}) and from monotone overcharge on a superset support. It handles the new mixed nonmonotone lower objective exactly because forced selected edges realize every used coordinate. Enumerating actual independent sets via DFS Gaussian elimination is output bounded as above; zero masks never need be forced to span.

## 5. Exact lazy lower-bound acquisition and rank-controlled termination

Fix a measured rank cap R. Cumulative banks, class bitsets, and allowed edge universe remain unchanged except adding valid cert memberships; no removal of coordinates or source rows. Maintain an actual feasible chart/upper bound U whenever found. Initially banks empty and L_B=0. Iterate:
1. Compute exact global minimum ell= min_M L_B(M) and actual optimizer M. If no feasible chart, this bank is exactly infeasible (not source NO except independently equivalent full chart).
2. Evaluate TRUE D(M) via actual least closure/all physical rows. Update U with that feasible cost if better.
3. If ell=U, output exact optimum and best verified chart. In particular D(M)=ell suffices. If D(M)=0, SAT witnessed immediately for source. We have ell≤OPT_D≤U since all charts lower bounded by L_B.
4. Otherwise ell<D(M). Certify missing false literals of this actual chart by §3 (using optional reuse §6) to ensure new L_B(M)=D(M). Recompute/check rank. If it exceeds R stop UNKNOWN with prior certified lower ell and feasible upper U. Never return NO on cap overflow.
5. Repeat.

Finite termination even unbounded rank: each failed round yields new cert membership. Stronger rank-controlled theorem: if cumulative class rank stays ≤R, final column span of actual class bitsets in GF2^{E0} contains at most 2^R different bitsets (including empty). As bitsets added without removing earlier ones, dimension monotone. Each root/status can hold each bitset once, ≤2n·2^R possible memberships. Every failed round adds ≥1 new such membership. Therefore number of failed rounds prior to a successful optimum or first cap overflow at most 2n·2^R +1 (last exceeding rank counted separately), so independent iteration-count premise unnecessary. Even if many certificates are linearly dependent, finite distinct columns bound applies. At any stage E0≤3m; actual memory bank size ≤2n·2^R; span solver and closure checks polynomial in explicit bank size times (E0+1)^R. Total n,m,bit-size polynomial times 2^{O(R)}(3m+1)^R. With measured R=O(log N) (N ordinary encoding size), deterministic N^{O(log N)} exact TRUE-defect optimization on every input for which execution never exceeds rank cap. Fixed R gives polynomial. Bounds count all failed iterations, not assuming monotone actual incumbent progress at each optimizing chart. The algorithm need not keep exploring a specific high upper chart; actual U best verified feasible, ell nondecreasing.

For full independent all-bad owner chart (balanced exact-five cap3) §1 ensures zero original SAT iff chart D optimum0. Unit actual weights (or positive weights per all actual constraints) give exact SAT/NO if proof reaches optimum and cap holds. Positive optimum on a restricted bank only certifies that bank. Arbitrary zero row weight cannot imply physical satisfiability for that omitted constraint. No generic dynamic rank bound, no universally QP behavior, no NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP.

## 6. Mechanical old-span reuse before adding rank

Direct certificates may cause new independent bitset columns. A target-free attempt to avoid rank growth uses the CURRENT span K of all already acquired distinct class bitsets in ambient actual edge incidence coordinates. Enumerate all |K|=2^r bitsets C (generated by any GF2 basis), including zero. For a current chart M, only consider C∩M=empty, so forbidding C leaves feasible at least M. Need validate semantic status for each reused bitset, since linear combination of valid classes is NOT automatically a valid class for any root.

Let G^C_r=G_r\C, every row nonempty (M survives). Construct two simple Horn closures over real allowed seed/rule edges:
- **Union closure** A_upper of ALL originally bad selected-X head options in G^C and ALL originally good false-owner candidate rules in G^C, simultaneously even if mutually incompatible/quota-infeasible. Every feasible chart avoiding C chooses a subset of them; hence A(M')⊆A_upper. If v∉A_upper, no-hit C safely certifies inactivity.
- **Mandatory closure** A_lower of seeds and good oldfalse rules whose head/rule is chosen by EVERY allowed option in that physical row. For selected bad row all allowed choices same root; for good row all allowed choices are originally false with same head (body T_r fixed). With proper rows this is normally a singleton edge. Even without using quota implications these must be included in any chart avoiding C. Thus A_lower⊆A(M'); if v∈A_lower then no-hit C safely certifies activation.

Both true for cycles by least-closure monotonicity. These are sufficient, not necessary, tests; they deliberately avoid a hidden target optimizer on residual chart quotas. Whenever desired certification holds, add membership of same actual edge-bitset C to its correct bank. C in old K causes no new rank, though previously unseen bitset may become newly represented coordinate; optimizer recomputes masks exactly. For current false literal missing cert, search span and reuse first valid no-hit C. If no valid tested C, use direct complete cert §2. Can also choose direct cert if it lies existing span regardless of stronger Horn closure tests. Closure tests polynomial per C, 2^r enumeration within rank-controlled total bound. Every membership addition still globally valid and rank-termination applies; reuse might fail to avoid rank growth or even be useless because dynamic span can be large. Exact semantic dedup is optional: no-hit C and no-hit C' equivalent on feasible chart family iff no chart avoids C while selecting any single edge of C', and vice versa, each test exact matching under forbidden edges plus one forced real edge. Pure linear dependency alone not equivalence. No generic useful reuse promise.

## 7. Two fixed actual balanced source replay controls

Use prior source fixtures (no new random generation/retuning). Companion standalone JS regenerates full physical rows, exact capacities, and true least closures. For these tiny restricted banks, use exhaustive feasible actual owner choices as independent oracle for each forced-basis branch (the theorem instead uses matching), and compare every branch-based optimum and lex choice against direct enumeration. For every certificate stage verify lower ≤ true defect of EVERY feasible chart, after refinement exact equality at current chart. The actual all-row truth evaluation is separate, once for every actual feasible closure; fixed physical fixtures repeated only for this new algorithm.

### 7.1 N75/M125 strict SAT acquisition despite prior conservative coarsening certificate loss
Core a,p,q,r,s,v,f,g,h, four actual rows
 A=(a,p,q) selected bad X={A}, all three choices;
 B=(q,r,s) unselected bad fixed q;
 (not p,v,f) fixed v; (not v,g,h) fixed negative v.
Allzero incumbent. Pad each old root to exact 2+/3− by fresh pair (missing signed occurrence,not F,not G), 33 pad rows,66 fresh,22 triples. For each (u,v,w) four filler rows with positive sets {u,v},{v,w},{u},{w}, other signs negative. All fixed pad/filler owners originally true negative. No fresh activation. Actual source N75,M125, proper distinct, cap3. Feasible three actual varying owner choices lex a,p,q, true D [1,2,0]. 
Round 0 rank0 L0 choose a D1. Reuse empty class for roots r,s never reachable; direct cut C={A_p,A_q} for q inactive. New 3 memberships, 2 bitsets, rank1.
Round 1 L0 choose p D2; reuse empty for singleton oldfalse heads g,h, direct closure cut for q inactive and same-bitset reused for activation v via mandatory closure (details of measured counts: reuse3, direct1); ranks2, 3 bitsets,7 memberships. 
Round 2 exact L0 choose q D0, actual all125 rows true. Forced-basis branches 1,3,7, feasible 1,3,3; all375 original row truth checks. This is genuinely true lower optimization with deterministic non-target lex choice; no reliance on prior upper tie selecting q. 
Remark: direct p closure cut = {A_a,A_q}. Under its no-hit restriction only p seeded and mandatory rule p→v; valid reuse for active v. The same set also certifies any other absent root via union closure. Some always inactive roots use the empty class (rank0).

### 7.2 N117/M195 cap1 positive restricted optimum, not source NO
Core15 a,b,p,q,v,w,f1,f2,u,r,s,t,z,c,d, 8 actual rows:
 A=(a,p,q), B=(b,p,q), selected X={A,B}, each all3;
 (not p,v,f1) fixed v, (not q,w,f2) fixed w;
 (not v,not w,u) fixed negative v;
 (not a,r,s), (not b,t,z) fixed negative a,b;
 C=(p,c,d) initially false unselected fixed c.
Allzero incumbent. Pad p to3+/2− and other old roots2+/3−,51 fresh-pair rows and102 fresh roots,34 usual filler triples,136 rows. To enforce actual cap1 on ALL signed tokens:
 even-index filler triple (u,v,w) owner sequence +v,−u,+u,+w;
 odd sequence −w,+v,+u,+w.
 Fresh pad pairs consecutive roots; consumed negative tokens one per triple as above, no pair has both consumed. Each pad choose first available unused negative of its two fresh pair labels. All fixed negative pad owners true at incumbent, no fresh seeds, filler positive rules have nonempty all-fresh bodies, no fresh activation. Full real owner signed-token cap1. Actual A/B p/p and q/q forbidden by capacity, remaining seven feasible.
Actual true D sequence in lex:
 ab3, ap1, aq2, pb1, pq1, qb2, qp1.
 1365 full physical row truth checks. Prior conservative capped upper on this actual source could overcharge some actual truths; lower solver measures real D. 
Measured exact lex lower rounds:
   rank0 classes0 memberships0: ab L0,D3, reuse7 direct2, branches1 feasible1.
   rank2 classes4 memberships9: pq L0,D1, reuse1 direct2, branches9 feasible7.
   rank4 classes6 memberships12: qp L0,D1, reuse2 direct0, branches49 feasible7.
   rank4 classes8 memberships14: ap L1,D1, branches49 feasible7, exact TRUE-defect minimum1.
 Thus rank-preserving acquisition really adds useful missing certificates in third refinement: exact lower rises to1 using two old-span memberships and no new independent bitset. All actual bank words verified L≤D each round. Strict from reference3 to verified1 with matching-feasible actual chart, exact positive optimum certifies bank only. Full cap3 choices or original source outside this restricted owner bank may attain D0; NOT a source NO. No hidden chosen target or rank assumption for these finite runs.

### 7.3 Exact replay method and provenance
Row IDs generated in fixed order: listed core, old signed missing occurrence pads root order and signs + then −, consecutive fresh label filler triples. Actual choice lists and signed-token quotas explicitly verified; reference allzero, row false/true by actual signs. JS uses actual selected bitsets, trace first producer, actual cut edges, enumerates current GF2 column span and actual independent edge subsets, matches exact lower direct enumeration. The replay's brute matching oracle is finite independent control only, not claimed general algorithm. Companion JSON records full histories. N75 and N117 controls prior recorded formulations, no third fixture or parameter tuning.

## 8. Scope and open problem

Exact **physical** lower unlike conservative H+/H±. Every false-row lower certificate validated on actual occurrence identities, closure monotonicity, actual edge no-hit condition; no fake assignment/mask feasibility. It computes D exactly at verified optimum, and handles a fixed bank that may have nonempty genuine positive minimum. Dynamic rank is measured on all historical cert bitsets, rank cap and actual chart scope clear. Rank-reuse heuristic is safe but not guaranteed; all-bad full independent chart existential equivalence supplies actual source SAT interpretation only when dynamic rank condition holds or a real D0 found. No guarantee rank O(log N), no generic small certificate family, no arbitrary NP reduction solver. Future work: structural bound or sharp method-specific obstruction to compression of these semantic no-hit classes, not generic complexity lower.
