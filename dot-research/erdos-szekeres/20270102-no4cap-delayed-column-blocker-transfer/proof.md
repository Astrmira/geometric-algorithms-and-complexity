# Delayed same-column full-cup blocker transfer

Let the relevant regular rows have actual weak zero anchors h_j (the final anchor h_D may be saturated tail). Use actual legal no-four-cap labels and the canonical state table. Let q be an exact positive-offset vertex: lambda_q=S_q=y, e_q=E_q=c>y, with c<=D. Its exact bonus at d=c-y equals beta_d=2^(-d-1). The following local debt candidates are valid for arbitrary distances, without any arbitrary zero-anchor type1 assertion.

At every subsequent row t=y+1,...,c, inspect the unique point of absolute column e=c, if present. Same e in increasing lambda forces strictly increasing x order and actual type1 edges. If that column point is absent, stop with a vacant slot at offset c-t, whose baseline credit beta_(c-t)=2^(t-y) beta_d>=2 beta_d. Otherwise call it z_t. Starting z_y=q, seek the first row r>y for which z_(r-1)<h_r. If the column remains present until r=c, such r exists: z_(c-1) has equal e=c and smaller lambda than h_c, so necessarily precedes h_c. Until this first stopping row all row-column vertices z have been actual and in increasing x.

At row r, inspect every offset 0,...,c-r. If any absent, stop with that vacant slot; its baseline is at least beta_(c-r)>=2 beta_d. Otherwise let w=z_r be the last of these slots, with e_w=c. Since row e order is strict, they are in true x order from h_r through every low-offset slot to w.

The path

    q=z_y, z_(y+1), ..., z_(r-1), h_r, all next offsets 1..c-r up to w

is an actual cup of c-y edges. Same-column edges are actual type1 (nonincreasing e), the last z_(r-1)→h_r is actual type1 because its e=c>=r=e_h_r, and subsequent same-row edges are type2 and guarantee the remaining cup turns. Count edges (r-y-1)+1+(c-r)=c-y. Hence U_qw=e_w-lambda_q, the maximum possible cup envelope; no equality-to-type substitution or arbitrary run of zeros is involved.

If there exists any later native row-y point q' strictly between q and w, its e strictly exceeds c and q→q' is actual type2 with A_qq'>=c+1>e_w (even without the strict target inequality, equality suffices to rule out cup). Thus q,q',w is a real cap and q→w is an actual maximal-layer blocker edge. Exact S_q=y forces E_w>=c+1 by pair legality; in the canonical two-bit representation this means epsilon_E(w)=1. If w is canonical double-slack, its actual slack credit beta_(c-r)/2 >= beta_d. If w is one-gap saturated (epsilon_E=1, epsilon_S=0), it remains a genuine saturated target and a potential later carrier; no local slack is claimed. If w=h_c every such q' is impossible: weak E_h_c=c would contradict this blocker.

This establishes a true delayed transfer alternative: either a vacancy in same column or at lower slot of first reachable anchor row, or an actual tight blocker whenever a later native row-y point has occurred before that target. If no such q' occurs, later excess of the origin row is delayed beyond the target and the blocker inference cannot be made.

## Global obstacle and quantitative capacity

At any target row r, an originating bonus at column c>=r+a candidate-conflicting with a vacancy of offset a has original row y<r, so size beta_(c-y)<=beta_(c-r+1)=beta_(c-r)/2. If there is at most one active job per column with that amount cap, all jobs with c>=r+a fit the single vacancy by the exact geometric sum

    sum_{c>=r+a} beta_(c-r+1)=beta_a.

For multiple origin rows at one column the raw total could be as large as sum_{y<r} beta_(c-y)<=beta_(c-r), and summed across columns this gives twice beta_a. More importantly, an intervening same-column exact point may carry its own independent bonus, and a target with no later native witness q' need not be a blocker. Hence this local transfer does not yet prove a global Hall/trie flow, and credits must not be counted repeatedly. Its advantage over the earlier false fixed-column/long-zero shortcut is that the actual geometrical allowable pool includes arbitrarily delayed true same-column chains and a genuine following weak anchor; every asserted cup and cap is explicit.

The remaining research goal is to combine the exact canonical blocker graph, prefix-retiming potential and delayed column transfer into a universal cumulative weighted bonus-vs-credit inequality, including collisions and terminal carry. This is a local theorem, not the closed weighted conjecture.
