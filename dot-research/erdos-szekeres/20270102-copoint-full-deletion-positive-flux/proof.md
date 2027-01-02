# Canonical third-degree slices and nonnegative flux for arbitrary genuine deletion

This statement concerns the same additive three-stage planar score model and unit chain tables. It is independent of the paired crown hypothesis and holds for arbitrary B subset S, including empty B. Rotate roles freely. It gives a monotone, disjoint nonnegative counting ledger for the **full** volume lost under actual root deletion, not just a mixed deletion of different role weights.

## 1. Canonical actual-cut path for one positive degree

Fix role2 degree q>0 present in S, where role2 ordinary chains increase d,a and are eligible for d_input>=d_cut and a_output<=a_cut. Each witness chain Y of length q admits exactly the constraints a>=A_Y,d<=D_Y, where A_Y is its largest a and D_Y its smallest d. At fixed real c we have d=-a-c. The smallest a compatible with ANY q-chain is therefore

    a_q(c) = min_Y max(A_Y,-D_Y-c),    d_q(c)=-a_q(c)-c.

There are finitely many chains, so the minimum is attained. The whole feasible ray at this c is a>=a_q(c). Each function max(A_Y,-D_Y-c) is nonincreasing with downward increments bounded by the increase in c. A pointwise finite minimum preserves both properties, so a_q and d_q are both nonincreasing. On the feasible ray, decreasing a only helps roles0 and1 simultaneously (it decreases role0 input cut and increases role1 output cut d). Consequently the maximal pair ranks at this fixed c and third degree q are

    U_q(c)=L0(a_q(c),c),   W_q(c)=L1(c,d_q(c)).

U_q is increasing, W_q decreasing. The positive degree slice q is precisely the union of the rectangles [1,U_q(c)] x [1,W_q(c)] over c. The bounds are inclusive. In particular U is inclusive on entry, W on exit. The profile starts with U(-infinity)=0 and ends with W(+infinity)=0. No generic sum assumption is needed.

## 2. Exact threshold computation from ordinary critical arcs

The canonical path need not be computed by listing all chains. Let f=(u,C) be any genuine role0 critical arc. It enters U_q exactly when c>=C and a_q(c)<=u. The latter condition is exactly L2(-u-c,u)>=q (a=u is then an eligible cut). Among all ordinary role2 critical arcs with out<=u let D_q(u) be the q-th largest input. If this order statistic exists, f enters at

    ell_q(f)=max(C,-u-D_q(u));

otherwise f never enters. This follows by summing the role2 wedge indicators at that rectangle. Similarly let g=(C',v) be a role1 arc. It contributes to W_q iff c<=C' and d_q(c)>=v, equivalently L2(v,-v-c)>=q. Let A_q(v) be the q-th smallest output among role2 arcs with in>=v. If it exists, g exits at

    r_q(g)=min(C',-v-A_q(v));

otherwise it never contributes. Therefore

    U_q(c)=# {f:ell_q(f)<=c},
    W_q(c)=# {g:r_q(g)>=c}.

This is a finite exact q-slice threshold representation. Its size is at most g0+g1 for each q; all three ranks g_i are global chain lengths, i.e. the numbers of unit critical arcs in the respective roles. The slice volume is

    V_q(S)=sum_f # {g:ell_q(f)<=r_q(g)}
          =sum_c dU_q(c) W_q(c),

where dU_q(c)=U_q(c)-U_q(c^-) is the inclusive entry jump. At most g0*g1 pairs per threshold level. Distinct arc labels with equal threshold remain distinct multiplicities. This counts genuine positive integer degree cells in a common-cut geometry, NOT just arithmetic pair overlap without the third role.

## 3. Full deletion loss has only nonnegative flux terms

Let B be any subset of actual roots and use the same q in both stocks. If q exists in B, every B witness cut also witnesses that degree in S. Thus a_q^B>=a_q^S and d_q^B<=d_q^S pointwise. The B chain tables are pointwise no larger than S before adjusting the cut. Combining these two facts gives U_q^B<=U_q^S and W_q^B<=W_q^S. If q does not exist in B, define both B profiles identically zero.

Write d^+W(c)=W(c)-W(c^+) for the (nonnegative) inclusive exit jump. Finite summation by parts or direct ordered-threshold pair counting at simultaneous events proves

    V_q(S)-V_q(B)
      = sum_c (U_q^S(c)-U_q^B(c)) d^+W_q^S(c)
        + sum_c dU_q^B(c) (W_q^S(c)-W_q^B(c)).

Indeed subtract the two sums dU W, add/subtract dU^B W^S, and telescope the signed jump d(U^S-U^B) across the inclusive exits of W^S. The zero limits ensure no boundary terms. Every term displayed is nonnegative. This ledger is exact even if a deletion expands or rewires individual critical-arc wedges, because it uses whole cutoff ranks rather than arc-label correspondence. Summing q=1,...,g2(S) gives the exact complete deletion loss. All chain table deletions, including the third role, are already included. In particular it avoids the failed pointwise compensation for expanded retained pair rectangles seen in mixed crown triage.

## 4. A simple but nontrivial obstacle to a rank-layer injection

For crown A=min0, Z=max1, one might assign x in A to the ordinary2 STARTING longest-chain rank within A, and z in Z minus A to the ordinary2 ENDING rank within Z. This does not give a direct per-q charging proof. In the explicit actual integer stock (a,y, with scores a,y-a,-y)

    (66369,15487),(66358,47781),(41721,86121),
    (63867,97016),(41418,2335),(96879,1515),

A={0,4,5}, Z={1,2,4,5}; the assigned rank groups have sizes (2,3,0,0), whereas the exact deletion losses per third degree are (3,2,2,2). In fact the A starting ranks for labels 0,4,5 are 2,2,1; the Z ending ranks for labels 1,2,4,5 are 2,1,1,3. All actual crown deletion still pays: V(S)=10,V(B)=1, crown size5. One must allow cross-degree transport or different ranks, rather than merely identify the raw layer ranks with deletion loss at that degree. This is not a counterexample to the full crown inequality.

The universal formula in Sections 1--3 is proven; the desired V(S)-V(B)>=|A union Z| for this special B remains open.

## Replay

check.js uses exact integer coordinates, independently computes role chain tables and critical arcs and enumerates all physical cut masks. It compares every old and new positive degree slice with the threshold pair count, and verifies nonnegative monotonicity and the flux identity at all inclusive threshold events. It covers actual crown and arbitrary subset deletions (including empty B), without relying on any presumed universal lower bound or monotonicity of individual arcs.
