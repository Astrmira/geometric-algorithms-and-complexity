# Low-cost (t=1 or2) row amortization inside arbitrary high-cost actual stocks

Let P be any actual GP no-four-cap full legal stock with all integer costs t>=1, arbitrarily many points with t>=3. Compute lambda,e,E,S on the FULL stock, not induced low subset. Count only low mass W_L=Σ_{t<=2}2^(-t) at these full-stock rows.

Each regular row y<D has at most three low points, since their distinct e offsets lie in {0,1,2}. If its LOW mass exceeds one, exactly three low points p0<p<q occupy e=y,y+1,y+2 with costs (1,1,2), second S_p=y, and excess 1/4. Call a row low-propagating if those three rank slots are occupied by low points and the second has S_p=y (its cost may be 1 or2). Additional high points may occur outside or among these ranks subject to actual e distinctness; the three occupied low ranks in a propagating row leave no other point in these slots.

The next-row compensation theorem from the actual min12 proof applies to these p,q even if q is not the last FULL row member. Since e_q>lambda_q, the actual first subsequent witness r in row y+1 exists, after q, with all-earlier cap p,q,r. Any member z of that next FULL row preceding p is impossible by type-two e transfer (e_p=y+1); any member before q has e_z<=y+1, hence at most one. Thus r is first or second in the next FULL row.

As before, for every next-row member z after r, no cost one is possible: p,r,z cup; if p,q,z cap then U>=2,C=2,S_p=y gives E_z>=y+3; if cup, type-two p->q transfers e_p and cup extension gives e_z>=y+3. Both contradict t_z=1. If r second, the first next-row point provides analogous U>=2, cap p,q,r gives E_r>=y+3, so r is not cost one. Therefore at most one cost-one point exists in the next FULL row, at its first position if present. With at most three low points, its LOW mass<=1.

If the next LOW mass is exactly one, it has three low points, costs (1,2,2), occupying all three low rank offsets 0,1,2. The actual witness r must be low:
- If high with e offset<=2, it would collide with an occupied low rank (distinct e).
- If high with e offset>=3, all three low points precede r. Since r is first next-row member after q, all three would precede q, contradicting at most one FULL next-row point before q.
Hence r low and first or second among low points. The same pair/cup argument gives E of the second low point at least y+3, and its cost two and row y+1 imply E=y+3 and S=y+1. This row is itself low-propagating. If next LOW mass<1, it is <=3/4 by quarter integrality.

A low-propagating regular row cannot be top y=D−1, because its second tight point S=y starts a type-two edge to the third point, so v>=2 violates S+v<=D.

Greedily start at first unassigned low-overfull regular row. Excess 1/4 is paid by the first successor low mass<=3/4, after an arbitrary sequence of low-propagating mass-one rows. The chain terminates by the top regular row; intervals disjoint. Every other regular row has low mass<=1. Thus FULL-stock regular LOW mass<=D, not just the induced low subset's weighted theorem. Tail low mass<=total actual tail mass<=1.

Consequently, if the low total mass equals D+1, then:
- tail total mass=tail low mass=1; no high point may lie in full-stock tail;
- every regular low-debt interval has start lowmass1.25, propagating internal lowmass1, terminal lowmass exactly.75; every row outside these intervals has lowmass exactly1. All intervals must be paid exactly because total regular low mass=D and no interval contributes positive excess.

This is a structural saturation theorem for the full row scores, stronger than simply deleting high points and applying the old min12 weighted result.

For a maximum-cost-three counterexample with exactly one cost-three point, deleting that point yields a legal min12 stock at same D and its mass is a multiple of1/4. Therefore W>D+1 can only mean W=D+1+1/8 and W_L=D+1 exactly. The unique high point is regular, and the above low-equality row pattern must hold. In a minimum-D counterexample for this subclass all regular prefix total masses exceed their row count (suffix reduction theorem), so before the unique t3 row low debt is positive and must be exactly1/4; after its appearance it cannot be negative (total extra only1/8). Low debt throughout is either0 or1/4, because of exact paid intervals; final regular low debt0 and tail low mass1. This gives a narrow necessary finite state space. The higher-cost insertion saturation itself remains to be shown.
