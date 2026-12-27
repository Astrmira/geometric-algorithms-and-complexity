# Exact all-subset physical dominance of multihead closure retraction and safe rule-pruning acquisition of gate forests

2026-12-27. For two actual monotone seed closure maps (multihead allowed) on same incumbent and bad-row label universe, with NEW root flips subset of OLD for every seed subset, there is an EXACT physical rowwise dominance test using only complete NEW maximal-false contexts of the row's oldfalse roots (up to3), intersect one context per such root and evaluate both actual closure oracles. Any old-satisfied/new-false witness extends to one such intersection; converse direct. This enables target-free safe deletion of actual Horn owner rules (shrinks least closure), checking EVERY original physical row including previously removed rules, preserving nonincrease of TRUE physical defect for every seed subset, not simply old-support upper. Greedily cut actual rule-incidence cycles (or batch proposed rules), ≤m strict deletions, conditional QP for complete small dual-boundary outputs, no generic safe acyclicity. Also exact semantic simplify inaccessible roots/never-trigger rules, identically satisfied owed/oldtrue-protected physical penalty rows, before previous signed balanced gate lift, preserving TRUE objective. Strict analytic actual N117/M195 capacity2 balanced SAT carrier: remove one redundant-rescued cycle rule, old c=d=a∨b to new c=a,d=a∨b, f=b. Deleted actual row remains true via f; actual F_old=2−ab, F_new=2−b, b-only strict2→1 with every row dominance. Reachable rule incidence 4-cycle removed yielding tree, exact gate+pay leaf balance, no raw run. No universal forest or generic solution.

Credit: preceding C3 multihead Horn closure dual boundary retraction (FK 1996 measured output), unique-head rowwise dominance test (minimal support witnesses), exact physical signed balanced gate network. New general exact dominance from NEW negative boundaries alone, actual rule-pruning acquisition and preserved physical objective.

## 1. General actual multihead retraction, physical truth comparison

Fix ordinary proper OR3 physical source (balanced exact-five allowed; actual all weights nonnegative rational), same incumbent x throughout comparisons, B actual initially bad ROW labels. Two actual closure maps C_old(X), C_new(X) roots flipped for each selected labels X⊆B. Each monotone nondecreasing with polynomial membership oracle (actual Horn least closure, one or many rules per head). Can come from different owner b-matchings with complete maximal-false containment certificate earlier, or deleting actual rules while fixed seed mapping. Assume verified

    C_new(X) subseteq C_old(X)  for EVERY X⊆B.

This is root-flip containment ONLY, not guaranteed physical row satisfaction improved. Let f_v(X), f'_v(X) corresponding old and new Boolean activations, f'_v<=f_v pointwise. For an actual physical row s, T_s its oldTRUE literal roots, F_s its oldFALSE literal roots under original incumbent, disjoint total3. True row after flipping set C iff some v∈T_s not flipped OR some v∈F_s flipped. We want certify for EVERY X:

    D'_s(X) <= D_s(X)

where unweighted per-row false indicators (multiplying public rational weights then sum). Equivalently no X where old row true, new row false.

A worsening X requires NEW false:
    all v∈T_s have f'_v(X)=1,
    all v∈F_s have f'_v(X)=0.
Containment implies every T_s also flipped old (f_v≥f'_v), so oldtruth can arise ONLY from some u∈F_s with f_u(X)=1. Thus exact characterization worsening:

    [all NEW T active] AND [all NEW F inactive] AND [some OLD F active].

If F_s empty (row all oldtrue), worsening impossible under retraction; retraction cannot create new flip combination that loses all previously unflipped true witnesses without old already losing. If any new-oldtrue v never activates, row always true new, safe (special case). If some new-oldfalse v ALWAYS activates on all seed contexts, row always true new, safe. Constants handled exactly below. If T_s empty (originally bad), condition simply all new F inactive, any old F active; may lose bonus repair, correctly flagged. Every physical row considered, not just owed/critical.

## 2. Exact dominance by intersections of NEW maximal false contexts

For each relevant new root v, let Z'_v be its COMPLETE family of inclusion-maximal FALSE seed subsets (for f'_v). Previous FK joint generation or exact negative-only enumeration acquires these through actual closure membership, conditional on output. Monotone property:
    f'_v(X)=0 iff X subseteq some Z in Z'_v.
If f'_v identically0, Z'_v={B}; if identically1, Z'_v empty. Complete families required to certify universal dominance; partial lists only give witnessed failures, not success.

Algorithm per actual physical row s:
- if F_s=empty, automatically passes by §1;
- if some v∈F_s has empty maximal false family, f'_v always1 => row always true new, passes;
- otherwise for EACH tuple choosing Z_v∈Z'_v for every v∈F_s, form intersection
      Y = intersection_(v∈F_s) Z_v.
  Evaluate BOTH old and new actual closure oracles at this concrete seed subset. If all new T active and some old F active, this Y is explicit actual worsening witness and rowwise dominance fails. For every such Y all new F inactive automatically because each Y subseteq Z_v; can also directly verify.
If none such tuple, certify physical row never worsens.

Proof of completeness: if actual worsening X exists, because all new F inactive, for every v∈F choose actual maximal false context Z_v containing X. Then intersection Y contains X, still lies inside each chosen Z_v, so all new F remain inactive. Monotonicity of NEW closure ensures all T already active at X remain active at Y. Monotonicity of OLD closure ensures some OLD activated F witness at X remains active at Y. Thus tuple Y found in finite enumeration. Conversely any such Y directly satisfies exact worsening characterization in §1 (new false, old true). No probability or SAT target, no conjunction of potentially inconsistent FALSE contexts requirement because intersection always valid, and maximizing within each independent context safe by monotonicity. This works even multiple heads OR-of-AND, cyclic least closure, distinct owner mappings, duplicate bad owners, because only monotone f,f' and pointwise containment. No single-monomial supports used.

Complexity per row at most product_(v∈F_s) |Z'_v|≤L^3 if L max negative list size (proper arity3); each tuple at most three bitset intersections and two actual closure evaluations, polynomial. Need complete NEW negative families only for roots appearing as oldfalse in physical rows (can just acquire all roots); no original negative family and no explicit minimal true supports needed for TEST once containment known. Negative-only generation if measured count/complement product small; FK joint generation when both boundary outputs polynomial; cap UNKNOWN if incomplete. Can still reject on an actual witnessed worsening even partial lists; cannot approve universal dominance until all relevant boundaries complete/direct proof. At most polynomial many row evaluations per acquired boundary size, QP conditional if boundary backend QP. All rows check gives exact rowwise dominance equivalence (weighted aggregate may also nonincrease despite some row worsens, this stricter test sufficient for global objective comparison, necessary only for rowwise). No source truth inferred through old exposure upper; this is ACTUAL Boolean rowwise verification on all contexts by monotonicity certificate.

If every physical row passes, for each X actual D_new(X)<=D_old(X) by pointwise sum of nonnegative weights. In particular minimum restricted chart objective over same seed universe cannot increase, and if some old seed subset yields actual D0, same label subset in new closure yields D0 (preserves existence within old closure-word family, not physical word equality or arbitrary outside targets). May yield strict improvement even if old/new conservative exposure upper unchanged. If row failure witness, can still aggregate tradeoffs by other methods but don't assert rowwise safe.

## 3. Safe actual rule pruning to acquire simpler hard gate structure

Fix initial verified owner chart (capacity1 or multiple heads), actual bad label→owner seed mapping throughout. Its full Horn rule set from every initially good owed row. We may intentionally DROP one or more actual good-owed RULES from this sufficient propagation system while keeping all original physical row IDs in objective. Dropping a rule is NOT deleting a source row or claiming its full logical formula unneeded; it changes the selected-seed least-closure domain. Any fixed subset of rules with unchanged seeds gives new monotone closure C_new(X)⊆C_old(X) for every X (forward propagation fewer rules), no need owner-rematching containment proof. But dropped row may now lose, or other formerly true rows lose from suppressed helpful flips. Use exact test §2 on EVERY physical original row before accepting. If all pass, true feasible closure word under any seed subset no worse. In particular any originally good owed row was identically true in initial chart, and a sequence of certified pointwise rowwise-dominance deletions keeps it true under final closure even if its own rule removed. Proof transitive over fixed seed labels. No claim removing arbitrary rule safe.

Acquisition algorithm:
- For current rule set compute full least closure from all bad labels R. Permanently outside-R roots never activate for any X. A rule whose body has outside predecessor never fires in any context; remove it exactly without changing any closure. Any head outside R necessarily has such missing antecedent, else would activate at full closure. Restrict effective graph to reachable roots and rules with all antecedents reachable and head reachable. Seeds inside by definition. This exact zero simplification may discard unreachable padding/filler cycles.
- Form actual rule-incidence graph: rule nodes adjacent to its actual head and all actual body roots. If forest, stop; previous compact acyclic gate-block hard balance applies. Otherwise find actual incidence cycle (finite graph DFS). Try deleting an actual rule node on this cycle (or any candidate rule), compute candidate new closure membership and acquire COMPLETE new max false contexts required by §2, exact rowwise test all original physical rows. If pass, accept rule deletion, recompute reach and rule graph. If true witness fails, reject candidate. If boundary cap UNKNOWN, cannot certify pass on that attempt (can still test known negative tuple for actual failure, or move to other rule).
- If no accepted candidate in considered witness cycle, condition not acquired by this greedy search. Could still be deletion elsewhere or batch simultaneous pruning. Do not infer no possible forest, no global exactness, or source unsat. Optional search subsets of up to k actual rules per attempt (n^{O(k)}), same ALL-row test for proposed batch; monotonicity containment holds automatically when deleting multiple rules, possible safety tradeoffs not captured one-by-one. No generic small subset guarantee.

Every accepted deletion removes at least one actual rule, <=m rules total, so at most m strict accepted deletions (and free dead rules also removed). Restart cycle search after each. At most O(m²) single candidate attempts if try each rule per round; per candidate dual contexts generation may exponential, conditional QP when measured actual boundary sizes/complement products fit caps. This finite deletion count independent of changing context bank (unlike arbitrary multi-owner rematching where iterations potentially many). Complexity claims respect unknown cap; no generic polynomial because boundary generation. Rule incidence forest if acquired ensures directed acyclic and block-tree hard signed balanced in actual compact gate formulation from previous note. Full actual penalty matrix may still unbalanced; use signed recognition/exact measured modulator as earlier. Pointwise D exact along chart, not conservative old support. If source actual candidate D0 verified, SAT; no NO from restricted positive optimum.

Useful distinction: owner chart fixed physical row ownership can now include some good owed row whose original implication removed; subsequent closure semantics DEFINED by retained rule set, not automatically its owner's all rules. Verification preserves actual row truth for it across seed subsets, so safe structural relaxation of propagation rule system, not removal of OR3 constraint. All previous removed physical rows STILL evaluated in every subsequent comparison. If reassigning owners later, this proof no longer automatic; re-establish containment and rowwise dominance for new actual maps.

## 4. Exact semantic simplification before signed-balanced gate lift

For any certified actual closure system on fixed seeds:
- Compute full closure R. Every root outside never flips (z_v=0 constant) for ALL selected subsets. Delete impossible rules as above, compile only reachable effective gates (or substitute fixed0). Exact semantics preserved, not assuming arbitrary source root fixed for all true assignments.
- Any physical row with some oldtrue literal root outside R always true, so its penalty row contributes exactly0 on chart. Can drop it in exact physical objective LP (still actual final source evaluation).
- Every initially good owed row whose rule still retained is identically true; every safely dominance-pruned rule's corresponding originally good row remains identically true if all preceding comparisons pass from original fully protected chart. Delete such identically-zero penalty rows from exact objective (not from physical source/formula). Other logical always-true certificate possible via complete boundary test; use only proven ones.
- In remaining physical penalty clauses, oldfalse roots outside R have final literal false (z0), remove these literal columns; oldtrue outside would satisfy/drop row. Pay u remains. This is exact signed generalized covering simplification, same correct RHS1−negative count. All removed physical rows directly verified at candidate backfill.
These simplifications can greatly reduce structural obstruction caused by unreachable padding and compensated owed rows. In particular effective rule incidence graph may be forest even if raw physical incidence/filler graph cyclic or highwidth. And remaining physical pay rows may have only one active flip-literal coordinate, attach as leaf blocks. A single physical covering row with private pay node is trivially signed-balanced (no square cycles); if full gate+physical BLOCK-variable incidence forest after exact simplifications, whole matrix signed-balanced by previous block-tree proof, no paid-row modulator needed. More generally small coordinate deletion hitting all block-incidence cycles: choose only allowed seed/final/intermediate variable nodes (not arbitrary hard gate deletion), pin each Boolean value, clause simplification yields submatrix of acyclic residual block incidence. Each remaining gate block signed-balanced by heredity, any physical penalty row balanced singly, glue forest ⇒ exact LP. Acquire such variable-only feedback separator by branching on variable vertices of actual cyclic block incidence (every cycle bipartite gate/variable), n^{O(k)} for k pins; all 2^k assignments and exact signed cover LP, QP k=O(log n). Conditional structural suff (often stronger direct signed recognition), no generic small separator, no arbitrary source variable upper. Main theorem still safe pruning acquisition; this paragraph optional compact solver extension.

## 5. Strict analytic actual multihead capacity2 control: safely break actual c↔d rule cycle

Build proper balanced exact-five source with capacity2 ownership, allzero incumbent. Five distinct structural actual roots a,b,c,d,f. Bad row private positive heads p_a,q_a,p_b,q_b; unary row private heads u1,u2,u3,u4; critical private heads u5,u6; all ten distinct private roots, also distinct structural. Eight core physical signed rows:
    r_a=(a,p_a,q_a)          owner +a (bad seed A)
    r_b=(b,p_b,q_b)          owner +b (bad seed B)
    r_cA=(not a,c,u1)        owner +c
    r_dB=(not b,d,u2)        owner +d
    r_dC=(not c,d,u3)        owner +d
    r_cD=(not d,c,f)         owner +c   [delete this actual RULE ONLY]
    r_f=(not b,f,u4)         owner +f
    r_loss=(not c,u5,u6)     owner -c  (oldtrue critical row).

Every row proper, all signed rows distinct; each chosen owner incident. +c and +d each owned twice, allowed capacity2; every other sign token at most1. Structural majority positive, actual core signs fit:
- a one+ bad, one- r_cA;
- b one+ bad, two- r_dB/r_f;
- c two+ r_cA/r_cD, two- r_dC/r_loss;
- d two+ r_dB/r_dC, one- r_cD;
- f two+ r_cD/r_f, zero-.
All within3+/2-, each structural majority token used at least1. Private old root one positive, budget majority-negative3 opposite-positive2.

Core n0=15 variables divisible3, m0=8. Complete standard exact balancing: q=5*15−3*8=51 missing signed occurrences, add one actual row (ell,not g,not h) per deficit with fresh pairs unique, 2q=102 fresh roots. Each of ten private old owns its first missing-negative pad; all remaining pad rows owned by first fresh negative token, mark 41 fresh negatives used. All pad owners true at allzero. Group 102 fresh roots into triples with at most2 marked, put marked first, enough61 unmarked. Four filler rows (u,v,not w),(not u,v,w),(u,not v,not w),(not u,not v,w), owner choices by marks count 0/1/2 as previous proof: -w,-u,-v,+w / -w,+v,-v,+w / -w,+v,+u,+w. Fresh signs exactly2+/3-, all majority negatives owned, each assigned token at most1 outside core. Every actual physical row owned, all majority tokens used at least1, all caps <=2, exact balanced sign degree5. Physical totals N=15+102=117, M=8+51+8*51/3=195. Signed rows proper distinct; no highgirth/connectivity guarantee. No new empirical replay; exact analytic complete recipe and four seed-context truth derived below.

At allzero only r_a,r_b initially bad. Every private old true negative pad owner, no rule. Every fresh owner-false good rule is filler with nonempty actual fresh oldtrue witnesses, cannot first activate from seeds. Thus all private and fresh stay zero for every subset (A,B) (abbreviate chosen actual r_a,r_b label bits), all pads/fillers true. Original effective reachable rules:
    a→c   from r_cA,
    b→d   from r_dB,
    c→d   from r_dC,
    d→c   from r_cD (head c, sole oldtrue root d; f oldfalse nonowner),
    b→f   from r_f.
c,d have two head rules each, both body unary. Original least closure (not greatest!) gives c=d=A OR B, f=B. If neither seed selected, cycle c↔d does not self-activate. Rule incidence graph contains actual 4-cycle c-r_dC-d-r_cD-c. Delete ONLY the r_cD RULE (d→c), leave its physical clause and owner chart unchanged. New least c=A, d=A OR B, f=B. New flips subset old for every subset. Remaining effective rule incidence graph is path on structural roots a-c-d-b-f with distinct actual rule nodes inserted, forest (unreachable filler rules removed by exact R pin; full effective R=a,b,c,d,f for both allseed). This is explicit acquisition of acyclic structure, not merely assume raw rule forest.

Check every physical row true dominance:
- each bad row true iff its seed selected, same both.
- r_cA,r_dB,r_dC,r_f good owed rule retained so always true both.
- physically deleted-rule row r_cD=(not d,c,f) originally always true via d→c. In new closure, if d0 then not d true; if d1, A∨B=1, either A1 makes c1 or B1 makes f1, so remains true despite c no longer activated from d alone. This actual alternative oldfalse witness f rescues dropped rule; do not replace clause.
- critical r_loss=(not c,u5,u6) with private0 false iff c flipped. Old c=A∨B, new c=A subset, so rowwise nonworse strict for B-only.
- all actual pads/filler unchanged true.
Thus all rows true dominance across ALL four seed subsets. Exact physical defect polynomials:
    D_old=2-A-B+(A OR B)=2-AB,
    D_new=2-A-B+A=2-B.
Context B-only old2→new1, A-only old2→new2, both old1→new1, empty old2→new2. Actual rowwise comparison exact, restricted min1 both. Greedy cycle rule deletion search testing r_cD will certify safe by maximal-false intersection method (small complete families here; simple direct formula also proves); don't claim arbitrary tie chooses it first. Actual alternate unrestricted satisfying source trivial by flipping private bad heads while seeds and structural roots0, all good rows initially true and padding fresh0; chart restriction only. 

After safe deletion, exact semantic simplification (§4): fix outside structural flips0, skip all always-true physical owed rows INCLUDING pruned physical r_cD by verified dominance, pads/filler stay true. Remaining pay rows for bad a,b unary seed activation (+z_a/+z_b) plus private pay, critical not c unary signed activation plus pay. They are leaf blocks attached at one variable to compact effective rule forest gates. Full gate+penalty block-variable incidence forest signed-balanced, exact LP optimizer true chart min1 without paid deletion. This is a strict actual certified rule-cycle pruning and measured structural acquisition (analytic no new execution). Physical source remains all rows for truth backfill, no deletion of r_cD formula. 

## 6. Scope

Universal test exact for VERIFIED monotone pointwise closure containment and complete actual NEW maximal false context lists; no exponential hidden enumeration when lists small, output cap UNKNOWN otherwise. Rule pruning shrinks closure automatically but may worsen physical objective if not tested; exact rowwise dominance is separate necessary/sufficient check and sufficient global weighted no-worse. Iteration count bounded by actual rules removed, not generic all-context rematching depth. No generic safe rule-cycle deletion, no general acyclicity or full signed balance. Analytic strict control only. Original SAT targets outside chart not all preserved, positive restricted optimum not source NO. No general NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP proof.
