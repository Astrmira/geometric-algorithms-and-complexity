# The missing Q_a case a>1 still has a positive full N ladder

This is the last small refinement needed to extend one-hole-four-cell-actual-detour-and-delta3-interior-closure.md to every positive off-diagonal interior hole, including missing Q_a=(a,1).

Let N have the previously defined triangular ordinary outgoing ideal occupancy, missing exactly H=(a,1) with a>1. Every one-column T_i exists. Their full sequence T_B,T_(B-1),...,T0, ordered by decreasing nested ordinary outgoing types, is a true **ordinary cap** irrespective of sign: each T_i has ordinary outgoing cup maximum one in N, so each edge beginning there universally prepends within N and every consecutive turn is cap.

The genuine Q_i=(i,1) witness for each i!=a proves its ladder edge T_i->T_(i-1) is positive (the actual cup Q_i,T_i,T_(i-1) must have positive last edge in the original negative-cup<=1 sector). Thus the only possibly negative edge is at i=a. But a>1 means there is a subsequent edge T_(a-1)->T_(a-2), which is genuinely positive. If the doubtful T_a->T_(a-1) were negative, its next turn into that positive edge would be cup, contradicting the already-proved ordinary cap property of the full ladder. Hence it too is positive.

Consequently the full T ladder is a genuine Bcap even when the sole missing positive type is H=(a,1), a>1. This conclusion is only about the true N ladder; it does not identify all its edges as universally prepending in the full P.

The non-diagonal no-onecolumn-shift theorem applies since 1<a. The four-cell actual detour theorem applies when a<B and recovers at least one fully ranked canonical source A_1->T_1 or A_a->T_a. Its counting/append proof in the preceding note required only this detour, the fixed good one-column rank bounds, and the full actual positive N ladder, all now valid. In particular good T1 and T0 still attain c=b (since a>=2), so the height-zero canonical append witness used there is unchanged.

Thus for high W, delta=3, the complete single-positive-hole branch with **0<k<a<B** is independently excluded for arbitrary b,K and arbitrary other high slot occupancies, including k=1 and near-diagonal positive interior holes. The diagonal k=a, absent one-column k=0, and top source row a=B are still outside this combined theorem. No complete arbitrary-deficiency or other-anchor sector closure is stated.