# Cup-only weakened inequality fails at cost one

For actual no-four-cap stocks the full legal pair condition requires E_j+F_i>=D+U_ij+C_ij-1. A tempting relaxation drops the cap bonus and retains only E_j+F_i>=D+U_ij. The min-cost-two row argument uses cup path scores; it remains true for this weaker pair premise because the proof only needs cup terms. However extension to min-cost-one is impossible under just that relaxation.

Take x=0,...,6 and integer y=(51911,50492,72627,10771,35066,30584,93960). Take D=2, E=(0,1,2,1,2,2,3), costs t=(1,1,2,1,1,1,1), and F=D+t-E=(3,2,2,2,1,1,0). All 35 triple determinants are nonzero, actual outgoing cap ranks are at most two, and exact slope DP verifies individual actual ranks and every weakened pair inequality. Nevertheless sum_i 2^(-t_i)=13/4>3=D+1. The omitted cap bonuses are genuinely violated, and for the same costs the minimum fully legal D is 3. The replay lists each violation and all ranks.

Thus actual cap information is essential in any general extension past minimum cost two; this is not a counterexample to the original weighted conjecture. The example was obtained by finite beam search over integer labels, but the displayed certificate is exact and does not depend on the search.
