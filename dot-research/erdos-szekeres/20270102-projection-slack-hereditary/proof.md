# Unconditional deletion monotonicity of projection slack and hereditary closure at slack at most one

## Theorem

Let S have pair-consistent three strict total orders, n≥2 roots, genuine ordinary-chain maximum heights g_r(S), and exact double-sided critical-box count J(S). If B=S−{x} is nonempty, then
    J(S)−J(B) ≥ Σ_r (g_r(S)−g_r(B)).
Consequently projection slack sigma(S)=J(S)−Σg_r(S)+2 never increases under a nonempty substock restriction. The theorem concerns genuine rank banks and double-sided J, not arbitrary synthetic arc matchings. Pair-consistency (each distinct pair has exactly one ordinary role and the third direction opposite) is sufficient; no score sum is used.

The result upgrades the preceding projection-slack-zero and projection-slack-one smallest-counterexample exclusions to the full hereditary subfamily with sigma≤1. In particular every nonempty pair-consistent stock with sigma≤1 satisfies J≥n (hence every such actual additive stock satisfies V≥n). The general unrestricted count remains open.

## 1. Rank drops and bank-replacement dependencies

Delete x gradually from the three role banks, always retaining the complete original S as both source/target witness sets until the end. Each replacement of one bank is cumulative-rank nonincreasing, hence every fixed-other-pair contribution and the whole mixed-bank J count cannot increase. Each full ordinary height drops by at most one under a single deletion. A role whose height drops has height≥2 before deletion and every original longest chain contains x.

Fix one original longest chain of each dropping role. Recall the full-height bucket lemma: for a role-r longest chain with first root p and last root q, choose the preceding role arc active at p and the following role arc active at q. Their fixed pair bucket admits the entire chain, by source q and target p, and thus has full original height g_r(S). This works unchanged if the partner banks are genuine banks of B provided these two active arcs exist, because witnesses remain the original S.

If an endpoint is not x, a singleton chain guarantees an active arc there in either stock. If an endpoint is x, an active partner arc in the B bank exists whenever x is not maximal in that partner's F-order: a strict F-successor of x remaining in B lies in the query rectangle at x's cut and witnesses rank at least one. Therefore a dropping role r may need to be deleted before its preceding partner t=r−1 if its selected chain begins at x and x is F_t-maximal, or before its following partner s=r+1 if its selected chain ends at x and x is F_s-maximal. Its chain has length≥2, so it imposes at most one such dependency. Non-dropping roles impose none. These directed edges prescribe a deletion order ensuring every dropping role has a full-height bucket at the moment its own bank is replaced. That bucket decreases at least one unit, all other buckets do not increase, and the unit can be paid independently in that replacement.

If the dependency graph has no directed cycle, take a topological order and pay every height drop in this way. After all banks have been replaced, shrinking witness sets to B still cannot increase J. This proves the desired inequality in the acyclic case.

## 2. The only possible cycle is a two-cycle of height drops

A root x cannot be maximal in all three F-orders when another root exists. Indeed for any distinct pair, its ordinary direction determines opposite strict comparability directions in the two remaining F-orders; in one of those orders the other root strictly dominates x. Thus at most two roles have x F-maximal. Every dependency edge points to an F-maximal role of x, excluding a three-cycle. A two-cycle must consist of adjacent roles t=r−1 and r, where the role-r longest chain begins at x and the role-t longest chain ends at x, and x is F-maximal in both.

Write these chains as x→...→q in role r and p→...→x in role t. Write s=r+1 for the third role. Both p and q are strict F_s-successors of x by pair-consistency. Moreover x cannot be ordinarily comparable with any distinct root in role s: an ordinary-s successor of x would F_t-dominate x, and an ordinary-s predecessor would F_r-dominate x. Both are impossible. Thus the third role height does not drop: if g_s≥2, no longest chain uses x; if g_s=1 it remains one in the nonempty substock. There are exactly two height drops to pay.

## 3. Two distinct buckets in the two-cycle

The unique active arc at an F-maximal root is its own loop (the associated rank rectangle is a singleton). Hence the role-t loop at x and role-r loop at x are both genuine arcs. Let A_s(x) be the set of active critical arcs in the original role-s bank at x. Because p and q F_s-dominate x, their active arc sets are nonempty subsets of A_s(x).

Suppose first |A_s(x)|≥2. Delete the role-r bank first, with the two other banks still full. Choose an arc h1 active at q in role s, and an arc h2 active at x in role s distinct from h1.
* With fixed previous arc the role-t loop at x and following arc h1, the full-height bucket contains the entire role-r longest chain x..q. Its rank drops at least one when the role-r bank is replaced by B.
* With fixed previous arc the same role-t loop at x and following arc h2, the role-r loop at x is counted in the raw active box of x. In this second fixed pair's exact role-r bucket, the input threshold equals x_r: the previous output is x_r, and x itself is a target witness, so the maximum of the previous output and minimum target input is exactly x_r. Its output threshold includes the role-r loop. The exact critical-boundary loss lemma therefore gives a drop of exactly one when x is removed from the role-r bank.

These are genuinely different fixed pair buckets because h1≠h2. Their losses add in the sum for J; every other bucket is nonincreasing in this same single-bank replacement. This pays both height drops. The remaining bank replacements and witness shrinking cannot undo the loss.

For completeness the remaining apparent case |A_s(x)|=1 is in fact impossible under a true two-cycle premise. In the role-s rectangle input≥x_s, output≤x_(s+1), rank one means all its distinct roots form one F_s-chain. The immediate successor z after x along the selected role-r maximum chain and immediate predecessor y before x along the role-t maximum chain both lie in this rectangle and are distinct strict F_s-successors of x. In F_s order, the role-r input score of z is strictly above that of x and that of y strictly below it. If z precedes y in that F_s-chain, then y→z is ordinary role t, so replacing the terminal x by z yields a maximum role-t chain avoiding x. If y precedes z, then y→z is ordinary role r, so replacing the initial x by y yields a maximum role-r chain avoiding x. Either contradicts the corresponding height drop. Therefore a true dependency two-cycle always falls in the two-distinct-bucket case just proved.

An alternative mixed-bucket check of the hypothetical singleton case is also available without this impossibility argument: its one role-s arc h is active at p and q. First delete r and pay the full-height role-r bucket. In the B role-r bank choose any arc g active at surviving root q. For role t with fixed partners h (preceding s) and g (following r), source q and target p prove its exact rectangle still contains the full original t chain p..x: in cyclic scores d,a,c (r=0,t=2 for illustration), h.output≤d_p,d_q, h.input≥c_p,c_q, g.input≥a_q≥a_x, and g.output≤c_q. These inequalities give input threshold ≤d_p, output threshold ≥a_x, with overlap g.output≤h.input. Replacing role t by B would thus independently pay its height drop. This alternative is not needed, but shows explicitly why no loss is silently counted twice in the endpoint cycle.

This resolves every possible dependency structure, and proves J(S)−J(B)≥the sum of height drops.

## 4. Hereditary consequence and the already-completed finite proof

Iterating the theorem over deletions shows sigma(U)≤sigma(S) for every nonempty subset U⊂S with inherited orders. The empty stock has J=0 and trivially satisfies the target; its formal sigma formula is not needed. Thus the class of nonempty pair-consistent stocks with sigma≤1 is hereditary under nonempty substocks.

If any stock of this class failed J≥n, choose a smallest failing stock within the class. Every nonempty proper substock remains in the class and satisfies J≥its size. The minimal-counterexample arguments previously proved apply verbatim, because their only use of minimality is exactly this proper-substock condition. The full projection-tight theorem excludes sigma=0. The analytic sigma-one reductions (all-loop exclusion, extreme-line one-universal exclusion, slot bound, nine-root exclusion) plus the complete n≤7 and complete normalized-two-universal n8,n9 enumerations exclude sigma=1. Therefore no such failing stock exists. This proves the entire bounded-projection-slack subfamily sigma≤1, not only a condition on an unrestricted minimal counterexample.

For sigma≥2 and unrestricted stocks the original universal count remains unproved. The monotonicity theorem may allow analogous hereditary minimal-counterexample bounds and exact finite reductions at further fixed slack levels, but no such full higher-slack classification is claimed here.

## Replay

Run node check.js. It independently derives genuine arc banks, chooses actual original maximum chains for each role, computes the dependency graph for each single deletion, and checks all cumulative mixed-bank payments in the acyclic case and both fixed buckets in the cycle case. It additionally verifies every complete J loss dominates the total height loss. Tests include actual integer and abstract pair-consistent orders. All 330 cyclic cases in the bounded replay have |A_s(x)|≥2, consistent with the analytic impossibility of the singleton cycle. The optional singleton mixed-bucket formula remains in the checker as a diagnostic, not an assertion such a case exists. Proof of the hereditary corollary uses the independently frozen earlier exact theorems and finite enumerations, not this sampled replay.
