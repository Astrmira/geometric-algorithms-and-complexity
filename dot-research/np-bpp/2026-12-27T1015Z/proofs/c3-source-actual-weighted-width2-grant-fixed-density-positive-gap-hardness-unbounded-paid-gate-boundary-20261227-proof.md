# Weighted width-two grant bank: fixed positive density remains hard with one unbounded paid cost
C3, 2026-12-27. Parent-approved short boundary note. This is an actual weighted witness BANK reduction, not the unit physical old-good/old-bad row objective. It explains why the earlier unweighted fixed-positive-density color-coding/bicycle theorem cannot silently be extended to arbitrary weights. No ETH, no runtime lower bound, and no source-wide NP inclusion claim. Uses the already independently sourced original Feige fixed-gap exact5 source promise (Uriel Feige, JACM 45(4), 1998, Section 2.1, Proposition 2.1.2, as used in the earlier root/B4 exact5 reductions).

## 1. Input original gap and explicit weighted bank

Start with an actual proper signed 3CNF F on n variables and M clauses, each variable occurs exactly5, each clause three distinct variables. Thus 5n=3M. The fixed gap promise distinguishes exact SAT from NO where every assignment satisfies at most (1−δ)M original clauses, for a fixed positive δ≤1 (choose a fixed rational lower gap constant if needed). For sufficiently large M the bounds below are strict; finitely small exceptions can be handled directly.

For each actual variable i make two paid vertices v_i^0,v_i^1, each COST 6. These are the two signed assignment options, not forced mutually exclusive by the bank. Make one shared gate paid vertex g of integer cost

    C_g = floor((1−δ/2) M).

For each variable i create a DISTINCT reward label of weight6 with two singleton witness alternatives {v_i^0} and {v_i^1}.

For each original clause r create a DISTINCT reward label of weight1, with one pair witness {g,v_i^s} for each of its actual literals whose true bit value is s. There are exactly three such witnesses, since original row proper. Labels count once even if several alternatives are present.

A paid set P grants a label iff some witness contained in P. Its weighted bank profit is total granted distinct-label reward weight minus total paid cost. All grant widths one or two; all rewards are bounded by6, all paid costs except the ONE shared gate are exactly6. This is a finite explicit polynomial bank of actual-width witness sets, not a claim that the gate's large cost is one physical source row failure.

## 2. Sign conflict can always be eliminated using exact occurrence bound

If g not paid, no clause reward is granted. Each variable yields reward6 only if at least one of its sign rows paid. Such reward is canceled exactly by one sign-row cost6, and paying both can only lose extra cost. Thus no positive profit without g.

If both v_i^0 and v_i^1 are paid, remove either one (keep the other). The variable's reward6 remains granted. At worst lose one clause reward for each actual occurrence of the removed signed literal. Variable i has only five original occurrences TOTAL, so at most 5 unit original clause rewards can be lost; even if a clause was granted via another selected literal its loss only decreases. The saved paid cost is 6. Therefore this operation strictly INCREASES weighted profit by at least one, regardless of other selections or g status. Iteratively eliminate all double signs.

When an otherwise missing variable has neither sign selected, add either sign. Its original variable reward6 newly granted cancels the exact cost6, and may gain original clause rewards if g paid. Profit cannot decrease. Thus a maximum bank profit with g paid is achieved by a complete Boolean assignment with exactly one paid sign per variable. This reasoning uses the actual original five-occurrence bound, not an average or hidden comparator.

For a completed single-sign assignment, the total variable reward and sign cost both equal 6n and cancel. The paid gate cost is C_g. A clause reward is granted precisely when the corresponding original clause has an actually true literal. Hence profit with g paid is exactly (#satisfied original clauses)−C_g. Overall optimum is the maximum of zero (empty) and this best expression.

## 3. Fixed positive weighted density versus no positive profit

If F is NO, every such complete sign assignment satisfies at most (1−δ)M clauses. Since C_g≥(1−δ/2)M−1, any profit with g paid is at most −δ M/2+1<0 for M>2/δ. The empty paid set is optimal with profit zero.

If F is SAT, select g and one sign per variable for a satisfying original assignment. All original clause rewards granted, so true weighted bank profit is M−C_g≥δ M/2. Total paid cost is

    6n+C_g ≤ 6·(3M/5)+M = (23/5)M.

Thus the ratio total granted reward / total paid cost is at least

    1 + (δ/2)/(23/5) = 1+5δ/46,

a FIXED strictly positive weighted density margin. So distinguishing zero positive profit from this fixed positive weighted-density promise is NP-hard via the Feige input gap. This uses just one unbounded paid gate cost Θ(M), constant other costs and rewards, and width at most two. It does not contradict the earlier unit-count small bicycle result: there the density is number of distinct actual rewarded old-bad row IDs divided by number of actual paid old-good row IDs, with unit weight per physical owner. Here that cardinality ratio has very different scale and a single heavy artificial weight cannot be silently turned into many required physical release rows while preserving witness width2.

The unweighted grant *support* of this finite bank could be realized by the already proved actual terminal/root fanout and AND/OR gate construction (each label grants on the indicated singleton/pair of terminal releases; proper exact5 padding possible in the restricted domain), but these external weighted costs/rewards are not thereby equal to actual unit physical source costs. Encoding the heavy weight as a genuine physical multiplicity would require a separate all-word semantic and grant-width proof, which is not supplied. The result is expressly about weighted banks. The weighted shared-peeling LP and weighted tree-union bounds remain valid as conditional certificates, but no generic weighted positive-density bank optimizer follows.

No original SAT dataset scan, solver run, hard-source experiment, or unsupported ETH claim.
