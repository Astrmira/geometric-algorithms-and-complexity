# Canonical minimum forward E has at most one unit of genuine cup-state slack (no 4-cap)

Let E_i be the componentwise smallest possible forward labels for fixed actual stock and nonnegative integer costs t:
E_i=max(u_i,max_(p<i) [E_p-t_p+U_pi+C_pi-1]).
Take D=max_i(E_i+v_i-t_i), F_i=D+t_i-E_i. This is the least feasible D and E labels are legal. Write S=E-t, define actual maximal state scores via backward recurrence as in es-maximal-row-score-reduction/common-witness-proof.md; λ_i is singleton value, e_i the maximum state at i. These use the new canonical minimum E labels, rather than the earlier maximal legal E choice.

For any i, e_i≥u_i: a genuine longest cup ending at i begins from an allowed singleton zero, and is an admissible no-payment path. For p<i, start at the permitted singleton value λ_p≥S_p and extend an actual longest p-to-i cup. Thus e_i≥λ_p+U_pi≥S_p+U_pi. Because C_pi≤2, the forward E formulation gives E_i≤e_i+1. Always e_i≤E_i, so the slack is exactly either zero or one.

If E_i=e_i+1, the maximum defining E_i cannot be u_i. It is attained by some p<i, with C_pi=2; the two inequalities above must both be equalities, so S_p=λ_p and e_i=λ_p+U_pi. Hence **every positive slack is backed by a preceding actual tight cup source with a cap-two witness**. In particular arbitrary high virtual-label slack from the componentwise maximum E formulation is not needed. This does not imply that the earlier source lies in the immediately preceding row or that its witness is first there.

This reduction holds for all nonnegative heterogeneous costs, not only minimum cost one. It is a structural simplification, not a proof of the weighted inequality. The companion exact replay checks the slack theorem on actual integer general-position no-four-cap stocks with minimum costs one, and separately reports whether the unproved regular-row-mass conjecture is violated; the latter is only finite evidence.
