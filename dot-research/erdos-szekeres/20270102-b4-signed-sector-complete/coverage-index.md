# b4 arbitrary-slack signed cup3 sector: complete low-rank branch coverage index

This is a coverage guide, not a claim that every step is independent of external results. The sharp a=2 sector all b was already available from A1's extension/bank reduction and the published Baek four-cup theorem. Here we isolate a different, direct proof through low ranks, completed columns, actual source/cup geometry and one-hole/two-hole physical structure. Some delicate branches use the published stronger Baek two-interweaved-laced theorem explicitly; many others are fully elementary/self-contained. The original arbitrary-a,b Happy Ending conjecture remains outside this result.

## Statement

For actual planar strict GP points with distinct x/y projections, a=2 ordinary cup edge budget, rotated (-y,x) cup edge budget b=4, negative-only cup edge budget at most one, and true convex maximum K>=6,

    |P| <= 15+4(K-6).

The earlier saturated-low-sharp-construction.md supplies the real sharp construction (b=4 and every integer slack K-6).

Notation: S={original incoming cap cardinality c<=5}, R={c=5}, N=S minus R; delta=15-|S|. Each row R occupies distinct actual outgoing Bheights. W denotes the unique nonwide fullheight4 if it exists (low or high). Complete high columns are actual height h<4 present in every high c row 6,...,K. An overage requires f+e>delta, where f counts complete ordinary columns and e is the indicator of high W. High W excludes completion of height3 by the proved original geometric lemma, so f+e<=4; delta>=4 is impossible.

## delta=0,1

Use the existing independently completed zero-one-low-deficiency-complete-index.md, with paired-conflict-source-clarification.md. In particular retain the correction that if an earlier source lies on the opposing cap, the required strict cup directly contradicts that cap, rather than adding it as a new vertex. No stationary deletion infers a true convex bound.

## delta=2

Here |S|=13, hence |R|>=3 (N max ten by ordinary pair ideals).

* |R|=3: N size ten, hybrid d2=0. Use the proved hybrid-one-column-holes-sharp.md plus its source clarification. Fully direct.
* |R|=5: full R including low W, N size eight (two holes). Use distinct-terminal-lacing-theorem-full-R-anchor.md §3, or stronger full-ordinary-R-anchor-sharp-via-terminal-lacing.md. Self-contained one-laced-cap induction and true anchor lowercup; no external interweaving. Earlier explicit 18-of-28 signature proofs are independent alternative subproofs, not needed for coverage.
* |R|=4 and all ordinary heights0,1,2,3: N size nine (one hole).
  * Low W in N or high W: full-ordinary-R-anchor-sharp-via-terminal-lacing.md, fully direct, all N vacancy types.
  * No W: the one-hole signatures (2,2), (3,1), (3,2), (3,3) have earlier independent full proofs respectively b4-two-deficit-single-interior-N-hole-complete-row.md, b4-two-deficit-source-height-one-N-hole-complete-row.md, b4-two-deficit-upper-source-N-hole-complete-row.md (last two signatures). For missing (3,0)=U, (2,0)=L2, (1,1)=Q1, (2,1)=Q2 use b4-noW-four-R-row-single-hole-filtered-tail-resolved.md with b4-noW-filtered-tail-final-position-addendum.md. These establish the needed genuine filtered ordinary/Btail transfer. The final original crossing contradiction uses the explicitly declared **published Baek Theorem5.10** as in no-anchor-filtered-top-height-bridge-to-Baek.md and no-anchor-filtered-tail-source-sign-gate.md. Not independent interweaving.
* |R|=4 containing low W and three ordinary heights: N size nine. All eight possible missing ordinary types (the last two L0,L1 are mandatory) are independently covered. The four holes (2,2),(3,1),(3,2),(3,3) use b4-low-anchor-four-row-and-five-row-structural-extension.md §1. Q2 uses b4-lowW-R4-missing-Q2-or-L2-complete.md §1 only. L2 uses its separate add-only b4-lowW-R4-L2-order-containment-erratum.md and the full b4-lowW-R4-missing-L2-actual-order-replacement.md (the old §2 alone was invalid; replacement resolves every actual after-order). U uses b4-lowW-R4-missing-U-complete.md plus b4-lowW-R4-missing-U-final-order-addendum.md (both needed). Q1 uses b4-lowW-R4-missing-Q1-complete.md. All are explicit genuine low/high cap surgery and anchor contradictions.

## delta=3

Here |S|=12, |R|>=2. Overfill forces every ordinary high column complete if no high W, or exactly one missing high cell of height3 if high W.

* Low W in either R or N: all-ordinary-high-columns-lacing-redirection.md §§1–3 gives arbitrary-b independent proof, with no low-rank saturation assumption. The earlier b4-delta3-low-fullheight-all-completed-columns.md is a separate specialized proof when W in R.
* No W: all-ordinary-high-columns-lacing-redirection.md §4; explicitly invokes published **Baek Theorem5.10** for the ordinary interweaved lace pair, and proves genuine redirection preserving strict endpoint order. No assumption on deficient low R. Fully rigorous transfer but not Baek-independent.
* High W: |R|=2 gives hybrid d2=0 (N full ten). |R|=4 all ordinary heights gives the direct full-ordinary-R anchor theorem. |R|=3, N9: seven missing signatures covered by b4-delta3-highW-R3-seven-N-holes-complete.md. The eighth Q1 is covered if the unique missing high height3 cell is first high row by b4-delta3-highW-Q1-first-gap-unique-transport-closure.md (independent actual low pivot and single backward transport chain). If the sole gap is later, highW-extreme-deficit-later-gap-redirection-Baek.md applies, invoking published Baek Theorem5.10 explicitly and transferring its later ordered laced cap through the actual high columns. This latter theorem in fact covers every low occupancy in the later-gap situation, but the direct seven earlier cases remain independent.
* In the central case K=6, high W is actually impossible by the stronger theorem high-fullheight-forces-highest-column-node-never-top.md, irrespective of any count or deficit. Its general conclusion is that a high W cannot be top, not that all non-top high fullheight points are impossible.

## Important limits and prior corrections

1. Distinct-terminal-lacing-theorem-full-R-anchor.md proves a self-contained endpoint-only weakening of Baek's Conjecture 5; laced-cap-bipartite-matching-strengthening.md strengthens to a source/terminal matching. Neither guarantees interweaving. The latter is taken only from published Theorem5.10 where explicitly indicated.
2. A genuine ordinary outgoing cap from a low R label need not contain only B edges, and can exceed its full Bheight. Exact integer counterexample in distinct-terminal-lacing-theorem-full-R-anchor.md §4. All sound transfers above use filtered restored-row caps, actual high redirection, exact incoming rank complement, or explicit real cap witnesses instead.
3. In earlier stationary-deletion notes, lowering only ordinary cap and rotated cup bounds does not automatically lower true convex cardinality. Actual negative controls retained; no such inference is used in this closure.
4. Missing-L2 low-W R4 correction is add-only; the invalid strict-order inference from incomparable incoming ideals was explicitly withdrawn and replaced with full actual before/after analysis. Missing-U earlier order caveats are resolved by its separate actual addendum.
5. No direct claim for arbitrary b no-anchor full original, general missing-R with incomplete high columns, or ordinary two-laced conjecture is made. The new general partial anchor/redirection tools have their own explicit premises.

This coverage is analytic and uses no computational search as a necessary proof. Historical exact controls independently validate many witnesses but are not needed for the stated implications.