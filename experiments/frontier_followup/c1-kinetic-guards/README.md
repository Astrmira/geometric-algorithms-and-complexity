# Bracketing horizontal guards remove the parent-count surcharge

For the unscaled and uncloned [kinetic fan](../c1-kinetic-fan/README.md) with all notation and ε regime of [kinetic expiry](../c1-kinetic-expiry/README.md), **all** open balls satisfy

    τ_k=O(M/k)       simultaneously for all 200d≤k≤M.

Here M=(d−l+2)2^d/4 and l=ceil(d/2). Thus not only does the full logarithm expire, this exact construction has no superlinear polynomial-band tail. The new step is to buy two horizontal guard grids spanning the entire bank of levels on which buying one guard per parent would be too costly.

If k<100d·2^l, the expiry theorem already suffices because 2^{d−l}=O(M/k). Otherwise set j=floor(log₂(k/(100d))), so l≤j<d and 2^j>k/(200d).

* Buy both endpoints of all parents at levels h≥j, and every floor(k/100)-th child of each such parent. These cost O(2^{d−j}+M/k). For a missed trace the count on these levels is <100d+7k/20≤.85k. Indeed the expiry proof applies verbatim to the restricted set: the top guard remains and only active levels in that set enter the argument. Its interval bound gives strictly fewer than k/20 per guarded parent.
* In addition at level l buy the last vertical child of the parents with horizontal address u a multiple of 2^{j+1}, costing at most 2^{d−j}. This is the fine grid, versus the coarse grid of last children at level j.

We claim the missed mass on levels l≤h<j is ≤2^{d−l}+(2d+1)·2^j≤.04k. The same compactness proof as in kinetic expiry §1 permits checking this assertion using a limiting nonzero form Q(x)+b z+αr with α≥0 and weak signs on a fixed offending trace. A child with vertical coordinate T can be hit only when

    Q(x) ≥ L_h(T) := −U_h²(αT+b)/(T²−V_h²/4).

Guard misses imply the reverse weak inequality. If α=b=0, all actual hits have Q(x)≥0. The strict region Q>0 has at most two intervals avoiding both grids, and there are at most two exceptional parents with Q=0 since Q is nonzero. Put the two exceptions aside for an additional ≤2^j sites.

Otherwise fix an omitted h and let T_h=(4D−4V_h)/3 be the largest T at this level (all h high digits 1 except the last 0). The next largest is T_h−4V_h. Only parents with ≥2 actual hits need consideration; all singleton contributions together cost ≤2^{d−l}.

1. If m_h=αT_h+b≥0, every such parent has

       Q(x) ≥ −2U_h² m_h/D² > L_j(T_j).

   Indeed m_j≥m_h, with strict increase when α>0, U_j/U_h≥B, and all denominators lie between D²/2 and 2D². Here m_j>0 as (α,b)≠(0,0). Therefore its horizontal x belongs to the at most two intervals of Q>L_j(T_j), which avoid the coarse grid.

2. If m_h<0, at least one hit has T≤T_h−4V_h, so

       Q(x) ≥ U_h²(|m_h|+4αV_h)/(2D²).

   For h>l this strictly exceeds L_l(T_l): indeed |m_l|≤|m_h|+3αV_l, V_l/V_h=4^{h−l}, U_h/U_l=B^{h−l}. For h=l the same strict conclusion follows directly because L_l(T) is strictly decreasing on the listed interval (positive numerator nonincreasing and positive denominator strictly increasing). Thus x belongs to the at most two intervals Q>L_l(T_l), avoiding the fine grid.

To see the count, partition the horizontal integer addresses into blocks [u,u+2^{j+1}) with u a multiple of 2^{j+1}. For every h≤j all parent positions belonging to one block lie in [A_u,A_u+U_{j+1}), ordered strictly before the next block. This follows by reading the free low digits in base B and adding at most U_j/16. Each block has exactly one grid site of either chosen kind, and 2^{j−h} parents of level h. An interval avoiding the chosen grid reaches at most two blocks of parents, since any skipped-over block would contain a guard. Hence two intervals account for at most 4·2^{j−h} parents, or 2·2^j children per h. This proves the claim, including the harmless extra allowance in the zero vertical case. All costs total O(M/k); no other thresholds or kinetic families are inferred.

Run python3 -B check.py for the address, threshold and endpoint bracketing checks.
