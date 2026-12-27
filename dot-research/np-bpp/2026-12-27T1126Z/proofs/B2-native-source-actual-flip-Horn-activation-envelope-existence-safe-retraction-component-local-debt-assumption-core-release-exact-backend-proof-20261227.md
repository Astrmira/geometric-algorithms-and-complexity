# Actual activation envelope, component-local debt, and certified matching-assumption release

Frozen 2026-12-27. Pure ordinary proper OR3 mathematics. This is a follow-on to the matched-head Horn/debt theorem:
 B2-native-source-actual-fixed-false-head-matching-root-debt-Horn-closure-exact-conditional-branching-and-loggirth-scope-proof-20261227.md
The new content is mechanical existence-preserving support localization, actual independent component factorization despite large total matching deficit, and proof-carrying release of optional matching restrictions. No generic small-rank/width or general solver claim.

## 1. Exact actual flip system and optional restrictions

Fix an arbitrary actual proper OR3 source and incumbent w. Use Boolean x_v=1 to denote flipping actual variable v. If an original row has respectively zero, one, two, or three true literals at w, its exact satisfaction requirement is
 old0: x_a OR x_b OR x_c;
 old1: not x_a OR x_b OR x_c (a its oldtrue owner);
 old2: not x_a OR not x_b OR x_c (a,b oldtrue);
 old3: not x_a OR not x_b OR not x_c.
Call old1/2/3 the oldgood rows. Fix any nonempty actual set G of old0 goal rows. We seek to preserve every oldgood and satisfy G. Other old0 rows can only gain or remain bad, so a successful word gives strict improvement. Taking G equal to every old0 row is equivalent to exact satisfiability. Nothing is assumed about a hidden comparator.

Optionally fix a genuine false-head matching M of the actual old0/old1 row-to-variable graph which saturates every old0 row, as in the preceding theorem. If unavailable, the unrestricted construction below can still be used. For each matched old1 impose the optional stronger unary assumption x_owner -> x_chosen_head. For each goal old0 impose an optional selected-head unit x_head=1. Distinguish these real matching assumptions from actual source truth constraints: they are sufficient restrictions, generally not necessary. A release set L consists of any subset of these assumptions; release means remove just that restriction, not pay or delete the corresponding actual row. Every original oldgood and goal-row truth requirement is retained. An unreleased matched old1 needs only its stronger implication; a released or originally unmatched old1 needs its ordinary two-head debt rule. An unreleased goal old0 is handled by its unit; a released goal old0 retains its real three-head OR. Unmatched goal old0 rows, if an arbitrary not-saturating matching is used, simply have no assumption and always retain their OR. We do not use undesignated non-goal old0 rows as obligations.

## 2. Mechanical activation envelope and exact target-safe retraction

For any fixed release set L, construct a set R of actual variables:
- initialize with the chosen heads of unreleased goal units and **all three** actual variables of every goal OR without a chosen-head restriction;
- repeatedly, for every unreleased matched old1 whose owner is in R, insert its chosen head;
- for every other old1 whose owner is in R, insert BOTH actual false heads;
- for every old2 whose two oldtrue variables are both in R, insert the actual oldfalse variable.

This is a finite monotone closure and can be computed by an ordinary queue. Note that the initialization with three heads is a support envelope, not activation of all three in the actual word. Old3 rows impose prohibitions and do not add labels to this envelope. All non-goal old0 rows are ignored during closure.

**Retraction theorem.** If T is any flip set satisfying the oldgood and goal truth requirements and all unreleased assumptions, then T'=T intersect R also satisfies all these conditions.

Proof by actual row type. Unreleased goal unit heads belong to R; any goal old0 with real OR has all its three heads in R, so at least one true head of T remains. For old1, if its owner is not in T' it is automatically true. If the owner is in T', the owner is in R and T. When the stronger matched assumption remains, its head is in T by assumption and R by closure; otherwise both actual false variables are in R, and at least one false head is in T by the true original row. For old2, if both oldtrue variables flip in T', they flip in T and belong to R. Its actual oldfalse variable belongs to T by row satisfaction and to R by the joint antecedent closure. Old3 truth is downward monotone in flip inclusion. This proves the claim, and actual physical variables outside R can safely be pinned unflipped **for existence of a solution to this conditional goal domain**. We do not claim all targets have zero flips outside R. Non-goal old0 rows can lose potential improvements under this retraction but were initially false and cannot count as losses relative to w.

There is a wholly target-independent original-domain version: use no optional matching assumptions at all; initialize all three heads of each goal, and use the BOTH-head rule at every old1. This retraction then preserves existence of any original satisfying extension for the indicated goals. Given a YES source and an incumbent with h>0, for each actual old0 root at least one such original no-loss completion exists (an exact target is a comparator, and its retraction is still a no-loss repair of that root). This is useful because exact solver work can be localized to that actual envelope rather than every variable, but does not assert the envelope or local nonlinear complexity is always small. One can try all h roots or all goals together; success is checked on the complete physical source.

## 3. Genuine component-local debt count

After pinning outside R unflipped, simplify the actual constraints:
- old1 whose owner lies outside R is satisfied; otherwise its chosen-head unary implication or its true ordinary two-head obligation has full remaining scope inside R by the envelope property;
- old2 with at least one oldtrue outside R is satisfied; otherwise all three variables are inside R;
- old3 with any variable outside R is satisfied; otherwise keep its negative ternary;
- the goal units and actual goal ORs are inside R.

For a matched unreleased old1, its original OR can be dropped only because its stronger chosen-head implication guarantees it. This distinction matters if a third original variable is outside the remaining component. Similarly a goal unit guarantees its original old0 OR. Construct the primal graph of these actual simplified obligation scopes (connect variables occurring together in a retained clause/rule). Isolated variables and units are allowed. By construction every nontrivial retained condition is internal to one actual connected component. All solutions of the independent components combine to an actual word with every original oldgood and goal row satisfied, because we have only removed tautologies or constraints guaranteed by the stronger rules, not projected away unsupported joint states.

In component i let d_i count the actual unmatched-or-released old1 debt rows plus the genuine goal OR rows without a chosen-head restriction. Positive Horn closure applies to all unreleased unary old1 rules and true old2 two-antecedent rules. Prohibit all-flip old3. Seed all unreleased goal units. At a closure fixed point, if some actual old1 debt is active (owner flipped, no false head flipped), branch on its two actual false heads; if some goal OR is still false, branch on its three true flip choices. Each branch inserts a real variable; reclose and check old3. Every selected debt stays satisfied for the rest of that path, because flip sets grow and an old1 with its selected head flipped cannot become false later. Every selected goal OR likewise stays satisfied. Thus depth at most d_i, at most (3^(d_i+1)-1)/2 visited nodes, polynomial work per node. Closure paths may grow large in variable count, but the depth charge is to actual unresolved nonlinear obligations, not number of newly flipped variables.

Conditional completeness follows by following any comparator's actual flip set: Horn closure stays inside it and its genuine false debt must have a comparator head. A debt-free closure is a real solution. At most one successful local choice per component is needed; no Cartesian product of local possibilities is necessary.

The total time is O(poly(N) sum_i 3^d_i) and the final word is checked on ALL original rows. For a maximum matching saturating all oldbad, the d_i sum is at most delta+|L| but the maximum d_i can be much smaller. For a fixed goal G, it counts only unresolved owners in the acquired R and released goal units, not every globally unmatched old1. Therefore large global delta does not itself imply a large local exponent. In the no-matching original-domain version, the same theorem holds with the genuine old1 owner rows and goal ORs as debts, with no arbitrary assumptions. If max_i d_i=O(log^2 N) for the mechanically acquired components, this is deterministic quasipolynomial conditional exact/no-loss progress. Its scope is measured, not a universal promise.

A capped local search can accept a verified solution, but a failed cap is UNKNOWN, not a proof that its component is infeasible.

## 4. Sound original-domain core extraction after complete inner failure

Suppose a component search with fixed L is completely explored and every leaf contradicts a true old3 row (or any fixed external necessary pin, if such a separate condition was explicitly imposed). Record, for that component's complete failed search tree, all optional assumptions actually used:
- the chosen-head goal units used as seeds;
- each unreleased matched-old1 unary assumption whose application inserts a new variable on any branch.
True old2 Horn rules and actual old3 checks need no assumption. Branch splits use the complete genuine two-head or three-head debt clause, not any optional selection. The union C of the recorded matching assumptions over all failed leaves is a sound obstruction:
 there is no original-domain solution to the oldgood/goal requirements that satisfies all assumptions in C.

**Critical proof:** this core statement holds in the entire original variable set, not merely in the pinned envelope or in the local component. Suppose an original comparator T satisfied all recorded assumptions. Follow its branch of the failed local proof. The initial unit seeds are inside T by the included assumptions. Every actual old2 implication application preserves containment, and each recorded matched unary application also preserves containment. At a real debt split, a true original OR condition forces one of the actual listed heads into T (the owner is already in T in the old1 case). This head is one of the explored children; the debt's actual branches were not truncated by the envelope, since the retained old1 debt has both heads in R and the goal OR all three. Therefore by induction there is a path whose every forced flip belongs to T. Its final genuine old3 contradiction puts all three forbidden flips in T, impossible. The proof never requires T to have no flips outside R or to satisfy omitted assumptions. Disconnected local components do not harm the argument; one completely failed component suffices to derive C. If a leaf was merely capped, this proof is not available for that incomplete tree.

Such a core may be large. It can be reduced by separately verified proof minimization if desired, but no efficient small-core theorem is asserted. A recorded sufficient core is enough, and its members are specific actual row/selected-head assumptions. Infeasibility of the original source follows only if C is empty in a complete true failure proof (with G all original bad rows and no additional unproved pins); otherwise the conditional domain alone has been ruled out.

## 5. Target-unknown adaptive release, exact conditional parameter

Fix the actual matching once and a budget k of optional assumptions that may be violated by a comparator. Start L empty, compute R and components anew, run the complete inner search. If it returns a verified solution, finish. If it fails completely, derive a sound core C as above. Any original comparator satisfying every unreleased assumption except at most k total must violate some member of C. Branch by releasing one member of C, retaining every true actual row. Every C member is unreleased at this node, so |L| increases by one. If the branch has exhausted release budget k, it cannot be extended within that budget. An empty sound core proves no original-domain solution (for the indicated goals); a cap with no certified core gives UNKNOWN.

If a true comparator violates V* of the original optional assumptions, |V*|<=k, then along a correct branch L is always contained in V*. A failed inner search yields C meeting V* outside L. Branch to one such member. After at most k releases either a verified word was found earlier or all violated assumptions have been released, and the inner completeness/retraction theorem guarantees success. This is deterministic conditional completeness independent of any given T.

If every visited complete inner failure has a verified core of size at most c, and across every visited release state each actual component's debt count is at most d, the total tree work is at most O(poly(N)(1+c)^k 3^d). The envelope and components are re-acquired after every release: a released matched owner can introduce its other false head and trigger large additional closures, so we do not silently charge old R or old local d after a release. If the measured bounds fail or the allotted search cap is exhausted without an exact proof, return UNKNOWN. A complete outer tree with no success proves absence of comparators with at most k violated fixed assumptions, not absence of all original targets unless that budget covers them or an independent argument applies.

One can also use measured cores to guide deterministic selection without asserting the displayed global bound. This is a real proof-carrying mechanism for reshaping the fixed matching assumptions. It differs from selecting an arbitrary secondary matching or accepting a neutral move as proof. All actual rows remain, and the release cost is a count of restrictions, not number of actual failed rows.

## 6. Strict limitations and actual no-loss improvement iteration

The growing balanced exact-five high-source-girth family in the preceding designated-extra theorem supplies immediate limitations. At the all-minority incumbent, the all-positive layer-0 bad rows include every label among their actual heads, so the original unconditional full-goal envelope is every variable. There is no universally small envelope from source girth. The maximum matching can choose all C heads on layer-0 and prescribed B/A heads in layers 3/2. Its stronger unary arcs propagate chosen C seeds to every label and violate old3 layer-4 rows, although the original source has simple exact targets. Thus restricting to one fixed chosen-head domain is not generally safe for existence. The assumptions must be kept as conditional, or released with real proof. No common small release budget is established.

Even if separately acquired single-root envelopes are disjoint, they cannot in general be concatenated without reclosure: a true old2 row can have one oldtrue label from each envelope and its oldfalse outside both. Individually the old2 is safe; jointly the combined flip may activate its false-head implication. This elementary row-type obstruction is why the AND closure for the joint seeds and all actual constraints are necessary. It is not an asserted highgirth global counterfamily.

If any of the exact no-loss root backends succeeds, the actual bad count strictly decreases. One may recompute row truth types, head matching, envelopes and true proofs on the new incumbent and continue. There are at most the starting h strict decreases. A polynomial sum or quasipolynomial bound over these steps requires the same actual local component/debt/release certificates at every step; nothing says a successful earlier step proves the next certificate. The ordinary YES condition ensures a no-loss repair exists for every bad root in the **unrestricted** domain, but gives no universal small local complexity for finding it. All claims remain ordinary finite combinatorics, not an NP inclusion or generic lower bound.

## 7. Prior finite control, not a new trial of this theorem

The separately predeclared terminal Q2003 test applied the older fixed-matching debt/Horn theorem, not the new release procedure. On the same fixed B6->B1 trajectory, starting at the unique actual bad row 6930, head 2917 yielded a 6-label closure and sole debt row 6924. The first allowed false head 2911 gave an 11-label closure and actual exact U0 at depth one (two visited nodes, 20030 original row checks). The final raw word and exact trace are:
 root-Q2003-fixed-B1-matched-head-debt-Horn-completion-NAV-20261227-final-U0-word.json
 root-Q2003-fixed-B1-matched-head-debt-Horn-completion-NAV-20261227-trace.json
 root-Q2003-fixed-B1-matched-head-debt-Horn-completion-NAV-20261227-replay.js
This source has n=6009, m=10015, true source Berge girth 6. No new stock test, no further run after exact success, and no general runtime claim from this finite control.
