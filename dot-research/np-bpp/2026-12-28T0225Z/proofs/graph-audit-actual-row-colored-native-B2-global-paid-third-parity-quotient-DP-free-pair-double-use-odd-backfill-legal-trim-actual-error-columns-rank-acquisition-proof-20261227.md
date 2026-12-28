# Global paid-third parity quotient: exact syndrome necessity and robust legal near backfill

A constructive gap-aware escape from optimizing only the restricted KEEP family. On the verified ACTUAL row-colored cubic native chart, choose actual onehot C options, relax the exclusion between a designated free pair and its paid third option, solve the resulting quotient syndrome exactly, and backfill a real legal word after bounded physical trim. The key is that invalid simultaneous free/paid choices have a tightly controlled parity meaning and physical overweight, not arbitrary inconsistent counts. No universally small quotient or paid budget, no arbitrary B2 coloring/solver claim.

## 1. Actual choice vectors and free span

Let actual rows A,B,C each size n, materials N=3n, each material t incident once per part. A correct exact word chooses one of the three actual materials at EACH C row; these groups are disjoint and cover material IDs. Its A/B parity vector must be the allones vector in GF2^{2n}. For each material t let a_t be its actual A/B incidence column (two ones at its true A and B rows). Fix any baseline choice of one material b_i at each C group i, whether its induced A/B counts valid or not; actual Boolean baseline selected mask B0. Target A/B difference syndrome

    s = 1_AB + Σ_i a_{b_i}   in GF2^{2n}.

Choose a subset of C rows designated FREE-PAIR groups, specifying an ordered distinct preferred pair b_i,f_i (baseline and alternative) and its actual remaining third p_i. A free phase toggle exchanges b_i and f_i, column v_i=a_{b_i}+a_{f_i}. A paid third option exchanges b_i and p_i, column u_i=a_{b_i}+a_{p_i}. All other C rows are EXPLICIT groups, where all three possible onehot choices retained directly, column a_{b_i}+a_t for t in group (including zero). No free variable for an explicit group.

For the earlier integral unconstrained cap-one/two baseline, natural choice: at each C with two HALF, designate the two actual half labels as preferred pair in deterministic order, third initially EMPTY; at each C with one FULL and two EMPTY, use explicit group with baseline old FULL. All explicit groups may switch to any of their three true options with ZERO paid-third charge: no invalid free double-use arises. Thus this is a global legal near solver, can toggle many initially even materials, not restricted KEEP.

Define F as span of actual free columns v_i. Compute exact quotient GF2^{2n}/F by Gaussian elimination (equivalently project with matrix left-annihilating F and having kernel F). Let r measured quotient dimension (or restrict to reachable signature span where appropriate). Let bar denote exact quotient image. Compute actual s_bar and all paid/explicit option signatures. Choose one paid toggle or no paid toggle per designated group, one of three explicit options per explicit group, so their quotient sum equals s_bar. This is exact finite syndrome dynamic programming: states quotient vectors, process each actual C group once, transition by its 2 or 3 options, keep minimum additive cost and actual predecessor witness. Work poly(N)·2^r, rational weights exact if allowed. No assumed small quotient; r may linear.

Every true original exact word gives a reachable no-error quotient profile: in a designated group it chooses b/f/p, encode b or f by no paid toggle (f absorbed in span), p by paid third. Explicit choices represented exactly. Therefore if NO state reaches s_bar without error columns, this is a true ORIGINAL exact NO on the verified row-colored chart, not just restricted KEEP failure. Reachability is only a necessary exact condition, because corresponding free solution might use an invalid simultaneous free and paid toggle. We exploit that precisely below.

## 2. True odd backfill even when free phases overlap paid third choices

For any reachable quotient witness, solve the true residual s minus its chosen paid/explicit vectors in F, giving actual binary free phase coefficients by Gaussian elimination. Build real physical Boolean word by XOR toggling the specified pairs of actual material labels from B0, plus explicit exact group changes.

Each designated C group has four possible (paid bit,free bit) combinations:
- 00: selects b_i only;
- 01: selects f_i only;
- 10: selects p_i only;
- 11: selects ALL THREE b_i,f_i,p_i. Indeed two swaps both flip b_i, hence its original1 remains, while f_i and p_i flip from0 to1.
Each explicit C group remains exactly onehot. Thus every physical C row has odd count1 or3, and every A/B row has odd count by the solved actual parity syndrome (no-error version). Let Pcount be number of selected paid THIRD options, z be the number of designated groups using BOTH paid and free. Then z<=Pcount. Pcount is a count of actual distinct paid groups, not arbitrary weighted penalty or initially-even material toggles.

Each actual selected material has exactly one C incidence, so selected physical weight W=n+2z. Cubic degree sum across ALL N physical rows gives total row count 3W=N+6z. All rows odd count1 or3, hence exactly f=3z actual count-three failures and zero parity defect. This count is not merely at C rows: A/B may also count3, their total exactly2z by the actual incidence balance. If z=0, this is a TRUE exact original word. Otherwise delete any deterministic 2z selected actual material labels, yielding legal W=n=N/3. Each bit deletion changes at most three actual rows, so

    parity defect D_trim <= 6z <= 6 Pcount,
    count-one failures Q_trim <= f+6z = 9z <= 9 Pcount.

The output is a true legal word, verified physically. It may leave the original odd or C-exact family; no hidden claim of keeping evens or C constraints after trim. This resolves the invalid simultaneous-choice issue by actual physical gap charge, not by treating it as exact target.

If optimizing unit cost per paid third, Pcount is truly minimum over quotient-reachable choices (explicit-group changes zero). Relative to any true exact target, its number of selected designated third options is a feasible upper, so minimum paid count no larger. In particular with the natural baseline tied pair, every tie-third target choice toggles one initially EMPTY material; any exact target with k initially-even material changes has at most k such choices. Full groups can have arbitrarily many changes at no near charge (all explicit). A weighted dummy cost by other objectives is not automatically a bound on Pcount; actual count can always be computed from witness. For native promise gap δ with legal NO D>=δN, a verified constructed legal word D<δN certifies promised YES, even if nonzero exact defects. Otherwise UNKNOWN if no independent resolution; no generic small paid/rank guarantee.

## 3. Optional actual AB parity-error columns and mixed budget

To obtain an always-reachable quotient optimization, allow one optional parity-error bit e_r per ACTUAL A/B row r (not arbitrary extra physical variable), meaning the intended final parity there is 1+e_r. Add its unit column to the same quotient dynamic program as an independent two-option decision, cost1 when selected. Charge6 per selected designated paid third, zero per explicit group choice. Target remains s_bar; now solve s+e minus chosen vectors in F. Since all AB error units span the quotient, a profile is always reachable (choose errors appropriately). Do NOT infer exact NO from any positive error/paid cost; with these units reachability no longer necessary-only test of exactness.

Same actual XOR backfill: C rows odd and W=n+2z. A/B even-count rows precisely those with e_r=1 (actual verified parity). Write E=|e|, physical row histogram q0,q1,q2,q3, so

    q0+q2=E,
    -q0+q2+2q3=6z
    (from exact cubic total 3W=N+6z).

Hence q3<=3z+E/2 and original Q=q0+q2+q3<=3z+3E/2. Trim exactly2z selected bits as before, so actual legal output satisfies

    D_trim <= E+6z <= E+6 Pcount (=selected DP cost),
    Q_trim <= 9z+3E/2 <=9 Pcount+3E/2.

Before trim D=E exactly; the proof allows physical zero/two/three counts, no assumption about which rows caused error. All weights here unit physical row count and paid penalty6. If one chooses weighted errors or other paid penalties, need verify actual trim weight costs separately; the displayed D bound does not follow from arbitrary fractional source weights. Every witness cost and actual defect checked independently.

This optional error DP minimizes E+6Pcount among these quotient profiles, giving true global legal near upper even if no exact target. Every legal word that is already C-exact has a feasible quotient description with its actual AB parity error e and its actual third-option choices, so the computed bound is no larger than E+6Pcount of that reference description (not necessarily its bare D). Full-group alternative choices remain free and truly onehot. If computed objective small relative to fixed promise gap, legal output certifies YES on promise. No generic small objective or quotient dimension, no claim approximate optimum relative to arbitrary original C-invalid word.

## 4. Mechanical free-pair rank acquisition

The initial baseline designation is convenient, not required. To try maximizing rank F without any target, make ground options (actual C group, unordered distinct pair of its three material labels). The actual option vector is a_u+a_v in GF2^{2n}; choose at most one option per group (partition matroid) and linearly independent option vectors (ordinary linear matroid). Standard polynomial matroid intersection gives maximum common independent cardinality. This equals largest possible rank of a bank taking at most one pair per group: any bank's basis is an independent such selection, and the returned basis is itself such a bank. Designate those actual groups free-pair with that actual pair (order deterministically), remaining groups explicit (choose arbitrary baseline onehot for each). Can add dependent extra free pairs if desired, preserving span but possibly changing paid objective. This acquires minimum achievable quotient dimension among these free-pair banks; it does NOT optimize the paid third objective among equal-rank choices or ensure small global rank complement. All selected pair labels and actual incidence vectors explicit. The DP/backfill/trim proof applies verbatim with no original flow baseline assumption for this general designation.

## 5. Fixed actual relaxed versus exact controls

Reuse same fixed actual row-colored inventory/control baselines from previous graph_keep_release_fixed_20261228_result.json, no new generation/tune: 17 proper toy stocks,340 lexicographic actual integral unconstrained baselines. Designate two HALF slots lex first/second when present, FULL groups explicit; deterministic quotient dynamic program and exact Gaussian free backfill. Compare no-error quotient min paid with exhaustive actual true exact target minimum third count. Verify every actual physical count, both no-error and optional error bounds and deterministic lowest-ID selected-bit trim.

Results all340 no-error quotient profiles reachable; canonical actual no-error backfill exact in308, invalid odd in32, max paid3,z2, observed trimmed parity D max6 (bound allows12 at z2). Five baselines have STRICT quotient min paid smaller than true exact target's minimum third count. Thus relaxation is genuinely strict; exact inference from quotient reachability would be wrong. All340 optional error profiles reachable, max cost2 and actual D max2, all z0 on this fixed sample. This is actual legal near behavior, no statistical/general guarantee.

Explicit first strict case (material IDs0..8): A rows [3,5,7],[0,1,6],[2,4,8]; B [3,4,8],[5,6,7],[0,1,2]; C [0,4,5],[2,3,8],[1,6,7]. Actual baseline material doubled counts [1,1,1,1,1,0,1,0,0]. True exact targets masks290,385, each requires at least2 designated third choices. Quotient paid minimum1; canonical odd backfill mask348, actual row counts [1,1,3,3,1,1,1,3,1], z=1, weight5 rather than3, exact count-three f=3. Remove its two lowest selected material IDs to mask336; actual row counts [0,1,2,2,1,0,1,1,1], legal W3, D=4,Q=4. This is a real strict paid-rank escape with invalid free/third double-use repaired to legal near, not exact. Other fixed cases attain exact z0. No hidden target used by DP (exhaustive target filtering only verifies strict lower controls).

Portable graph_3dm_paid_quotient_odd_fixed_20261228.py and graph_3dm_paid_quotient_odd_fixed_20261228_result.json, reading prior graph_keep_release_fixed_20261228_result.json. Final result SHA-256 e9fefb89fd1f7b81a5cd51f0baee714d968c2ba921151aca099802e956e658ad. No raw highgirth/new stock; fixed small scope control.

Mother: graph-audit-actual-row-colored-native-B2-KEEP-exact-feasibility-GF2-count-balance-scope-correction-fixed-paid-release-syndrome-hitting-addendum-20261227.md
