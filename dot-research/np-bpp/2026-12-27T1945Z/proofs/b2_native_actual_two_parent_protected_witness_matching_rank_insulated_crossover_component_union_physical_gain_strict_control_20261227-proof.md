# Actual two-parent protected-witness matching and rank-insulated crossover
2026-12-27 | B4 | Pure mathematics | Scoped nonlocal recourse

This generalizes the rank-localized old-one root repair to two GIVEN actual Boolean parent words. It is not a target-recovery assumption: the alternate parent may be worse than the incumbent. It can construct a mixture strictly better than both by exploiting actual protected row witness structure. C7 confirms its prior fixed-provider two-parent min-cut/crossover does not contain this arbitrary-eligible-endpoint protected matching/rank-insulation law. Credit C3/NAV earlier matching root forests and B4 old-one rank insulation as structural mothers.

## 1. Actual two-parent partition and eligible witness pairs

Let F be any actual proper source of physical clause arity <=3 (unit weights for simplicity). Let w be a current incumbent and w' a second actual word. Let S be the set of variables where their bits differ. All proposed crossover words retain the common bits on the complement; on S they choose either w or w' per component.

Classify physical clauses by their actual status under the two given words:
* A gain row is false at w and true at w'.
* A loss row is true at w and false at w'.
* A both-good row is true in both.
* A both-bad row is false in both.

Every both-good row with a fixed (common-parent) true literal remains good under every crossover. Every both-bad row actually has no differing variable occurrence: any differing bit reverses its literal truth between the two parents, incompatible with being false in both. Thus these rows cannot change. The interesting protected rows P are exactly both-good physical rows with NO common fixed true literal. Each has at least one true witness in S under w and at least one true witness in S under w'. These witness sets are disjoint, and every differing occurrence in that row belongs to one of them, because differing Boolean bits reverse the literal truth. Call them \(T_0(r)\) and \(T_1(r)\), both nonempty. A protected row is guaranteed true if one chosen witness from each side belongs to the same crossover component: under that component's phase, exactly the appropriate one stays true. No fixed target or witness choice is assumed.

Let H be the actual gain-row set. Such a row contains at least one differing variable from a w'-true witness (and every differing occurrence in it is w-false/w'-true, because it was entirely false under w). Its fixed variables are all false. Thus activating any of its differing variables to the alternate parent's phase repairs it.

## 2. Actual rank extension and alternating root insulation

Build the bipartite graph from physical protected rows P and gain rows H to their actual incident DIFFERING variables S. For each protected row any such variable is a legal possible matching endpoint, witness on one of the two sides. First compute a maximum matching of P alone, of size r. Extend it by ordinary augmenting paths to a maximum matching of P union H of size R, preserving every already matched protected row. Each successful augmentation must begin at a gain row, since otherwise it would increase the maximum protected rank. Thus k=R-r gain rows are newly matched. Their matched variables are designated gain roots; optionally also designate any subset of globally unmatched variables as roots. These roots are not assigned to a protected row.

For each matched protected row whose assigned variable is y, choose any witness x in the opposite parent's true set and create an actual mandatory edge x->y oriented toward y. This edge always joins opposite-parent witnesses of that same physical row. There are at most two candidate choices (arity<=3). For a row with a unique opposite witness the edge is forced. Each actual variable has at most one incoming chosen mandatory edge, since it is assigned at most one protected row. The candidate graph has at most two incoming edges per variable. Consequently chosen weak components are pseudoforests, and each chosen component phase can preserve every matched protected row whose witness edge stays internal.

For a deterministic largest reachable root forest, use BFS from the designated roots in the candidate directed graph. For each reached nonroot y, choose its BFS predecessor as the actual mandatory opposite witness in its assigned row (this is one of its actual allowed choices). All chosen edges on the reachable region U point from prior BFS levels, and no chosen edge leaves or enters that reached region: roots have zero incoming, reached nonroots have their chosen BFS predecessor, and any candidate outgoing edge would already reach its target. Thus U is a disjoint union of rooted trees, one per designated root, with all other differing variables outside U left fixed at w.

**Insulation lemma.** No unmatched protected row touches ANY differing variable in U. To see this, each candidate directed step x->y corresponds to a nonmatching incidence from x to the matched protected row, then the matching incidence to y. A simple root reach path is such an alternating bipartite path, with distinct intermediate matched protected rows. If an unmatched protected row touches its final vertex, append that actual nonmatching incidence. Starting from an unmatched root, this augments the protected matching by one while retaining all existing protected matches. Starting from a gain root, remove its one matched gain-row edge to free it, then perform the same augmentation; every previously matched protected row stays matched and the formerly unmatched protected row is added. Both cases contradict the maximum protected-row rank r. This is the actual same alternating insulation mechanism as in old-one rank-localized repair, now for arbitrary two-parent opposite-witness protections.

The union of gain-root trees may be smaller than the entire difference set. Let h_U count actual gain rows touching U. Each matched gain row with its root contributes, so h_U>=k (assuming all k gain roots designated). Some unmatched gain rows may also touch U. Unmatched roots are optional: activating their trees can be counterproductive if they only introduce losses, so one may mechanically select just gain roots, or compare actual permitted root sets. No universal lower bound k>0 is claimed.

## 3. Exact component crossover and actual gain/loss estimators

With all other variables fixed to w, choose each rooted component's phase 0 (w) or 1 (w') as one entire unit. An uncut matched protected witness edge inside that component guarantees its row satisfies either choice: one of the two opposite witnesses is respectively true. A fixed common true row is automatically good. Every unmatched protected row is untouched by the insulation lemma. Thus the whole crossover on intact root trees incurs NO both-good protected loss. If desired one can split rooted trees by actual edge cuts; then only the corresponding physically cut matched protected rows may lose this guarantee, and each such row is counted once.

Given any such actual component/chunk partition, independently activate each of its components to phase 1 with probability p. The exact expected physical gain is a degree-at-most-three rational polynomial in p:
* For a gain row touching d distinct active-region components, repair probability \(1-(1-p)^d\); any of its differing literals changed to w' suffices, all fixed/outside literals were false at w. Gain rows not touching U give zero.
* For a loss row, all its w-true literals lie in differing positions (it is false at w'), and all differing literals are w-true/w'-false. If any w-true variable is outside U, the row remains true. Otherwise if its true witnesses lie in d distinct components, it is lost exactly when all d activate, probability \(p^d\). Fixed false literals remain false.
* A cut protected row has the standard direct product-law false event: it can lose only if all its w-true differing component labels activate and all its w'-true labels stay inactive, with zero probability if a component contains both required sides. Its actual probability is computed directly from at most three positions, or bounded by p since a loss requires at least one oldtrue flip. Uncut protected rows contribute zero loss. No row is counted twice between these classes.

Thus the exact scalar expected gain can be inspected or optimized by the polynomial method of the B4 component-union theorem. Whenever positive, exact activation conditional expectation returns an actual better crossover. One may also use the signed moment threshold LP/filter and ancestry tree methods on verified random opposite-witness choices: each matched receiver has only one/two possible predecessors, controlled by a single choice bit. None of those methods presumes the alternative parent itself is globally better, or that the chosen law is generically favorable.

For a high-source-girth sufficient variant (maximum occurrence degree d_max), partition the U root trees into connected chunks of size <=d_max B, at most |U|/B parent-edge cuts, by the deepest-subtree rule proved in the old-one note. If actual source incidence girth exceeds \(2d_{\max}B\), two distinct w-true variables in a LOSS row cannot be in the same chunk: their simple mandatory path of length <=d_max B-1 has distinct physical matched protected row IDs, all different from this loss row, so closing it through the loss row gives a forbidden simple incidence cycle. Thus each loss row with at least two w-true positions in U is lost with probability at most p², while rows with some oldtrue outside U cannot be lost. Let L_1 be the actual number of loss rows having their sole w-true position in U, and c the actual cut count. Then a conservative actual gain bound is
\[
 \mathbb E[h(w)-h(\mathrm{crossover})]
 \ge p(h_U-L_1-c)-mp^2.
\]
When the measured \(h_U>L_1+c\), set \(p=(h_U-L_1-c)/(2m)\) to give strict gain at least \((h_U-L_1-c)^2/(4m)\), with exact conditional expectation backfill. This is optional; the exact physical product law above needs no source-girth hypothesis. In both forms there is no assumed gain over the alternate parent, only the incumbent comparison; an actual resulting defect can be checked against BOTH.

## 4. Strict simple analytic physical control

Consider the three proper physical ternary clauses
\[
 (a\vee z\vee w),\quad
 (\neg a\vee b\vee z),\quad
 (\neg c\vee z\vee w).
\]
This is an actual connected source (shared z/w), not balanced exact-five; the general two-parent theorem above does not need balance. Use parent w0 all zero and parent w1 with a=b=c=1, z=w=0. Both parents have exactly one false clause: under w0 the first is bad, under w1 the third is bad. The differing variable set is {a,b,c}. The middle clause is both-good with no common fixed true witness: its w0 witness is negated a and its w1 witness is b. The first is the sole gain row, the third the sole loss row.

Match the protected middle row to its witness b. This is a maximum protected matching of rank1. The gain row has differing neighbor a, so augment by matching it to a, giving k=1. Its gain root a and the mandatory edge a->b give one actual rooted component {a,b}. The unmatched differing variable c is NOT designated as a root in this application, since it touches the actual loss row and makes no improvement. Thus the chosen root region is exactly U={a,b}, no cuts, h_U=1 and no loss row touching U. Flip this component to w1 phase, leaving c,z,w zero. The new assignment a=b=1,c=z=w=0 satisfies all three physical clauses, strictly better than BOTH parent defect-one words. Every individual flip of a differing variable from w0 is nonimproving: a repairs the first but loses the middle, b changes neither defect count, and c loses the third. This is a genuine strict mixture of actual opposite witnesses requiring the joint protected component; no random stock search or tuned parameter.

The control shows the nonlocal crossover law rather than a universal hard-source claim. One can embed such a proper source using the earlier balanced clone/guard completion and work on its verified coherent semantic quotient; this is not required for the actual proper-source theorem and no claim about raw balanced matching rank is made here.

## 5. Scope

This two-parent construction is distinct from fixed-provider flow crossover: it acquires opposite witness pair components by actual ANY-eligible endpoint matching and isolates the augmented gain roots from every unmatched protected row using the maximum rank. It is nontrivial even when no individual source flip improves. It still depends on the supplied alternate parent's actual gain/loss structure, the measured rank/reach, and the verified product-law/physical candidate. There is no generic good alternate parent acquisition, no universal positive rank gain, no fixed source-girth assumption after arbitrary reductions, and no NP inclusion.

Pure mathematics with one explicit analytic control, no new stock tuning.
