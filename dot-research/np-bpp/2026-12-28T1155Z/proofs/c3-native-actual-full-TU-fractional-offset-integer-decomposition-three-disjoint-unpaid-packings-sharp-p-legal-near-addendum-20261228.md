# Full TU actual-anchor fractional offsets: integer decomposition into three disjoint unpaid packings, legal D≤p

2026-12-28, C3. Sharper unconditional measured near bound on VERIFIED full real actual-anchor TU chart with p actual fractional-offset material IDs. Supersedes previous universal 10p/7 bound for this same class (older residue graph repair remains useful as measured extension). Uses exact integer decomposition property of TU polytope, elementary proof, no amplitude or actual integer-feasibility premise. Three disjoint actual legal packings partition UNPAID materials. No generic small p/TU or exact claim when p>0, no raw.

## 1. Actual unpaid TU box and integral k-way decomposition

Use prior actual real material-anchor chart x=T t+c, T integer TU, c=(1−T1)/3, exact Ax=1 for every real t. Anchor rows T identity, c=0, all actual rows/IDs retained. Let P_f={material e:c_e noninteger}, p=|P_f|, U=remaining unpaid. Any p>0 proves exact Boolean NO by actual anchor integrality (unpaid construction below does not contradict; near only). If p=0 previous TU LP directly exact.

Consider rational real polytope in anchor variables
       Q={t : l≤T_U t≤u},       l=−c_U,   u=1−c_U.
All RHS components INTEGER because unpaid offsets integral. T_U TU submatrix, contains ALL actual anchor identity rows since their c=0, so Q bounded within [0,1]^d. Nonempty: t*=uniform1/3 gives true real material x=uniform1/3 hence feasible. No constraint needed on paid coordinates. Therefore vector z=all-one integer anchor vector lies in 3Q.

Elementary integer decomposition lemma for this TU two-sided-box form: if integer z∈kQ, k≥2 integer, find integer t∈Q with z−t∈(k−1)Q. Conditions exactly
       max(l, T_U z−(k−1)u) ≤ T_U t
           ≤ min(u,T_U z−(k−1)l).
All RHS INTEGER, matrix T_U unchanged TU. Nonempty because t=z/k∈Q and residual (k−1)z/k∈(k−1)Q. Bounded because t∈Q, thus take exact LP integral vertex (stacked ±T_U TU, integer RHS). Remainder integer. Recursively repeat, for final k1 integer remainder already in Q. This proves integer decomposition, constructive polynomial for fixed k, no generic non-TU decomposition assumed. In our case k3: obtain t^(1),t^(2),t^(3) integer anchors in Q with exact sum coordinatewise all-one.

Each full real phase word x^j=T t^j+c satisfies actual Ax^j=1 (paid possibly fractional/outside), each unpaid material value binary because integral coordinate and bounds. Across the three phases
       Σ_j x^j_e = T_e 1 +3c_e=1                         (1)
for EVERY material, exactly. Thus at each unpaid material exactly ONE phase selected. This is stronger than floor-prefix rounding and no source order or sign/derivative chart. Paid values may arbitrary; not used.

## 2. Three physical disjoint packings, select largest

Because each original actual row sum of c_e equals1 (A c=1), its fractional residues sum integer. Affected row cannot contain exactly one paid material: unpaid c integral, single noninteger would force noninteger row sum. Hence every row either all unpaid, or at least TWO paid materials. On all-unpaid rows every x^j actual count1 via Ax^j=1. Define binary physical word b^j agreeing with x^j on unpaid IDs, setting ALL paid IDs zero. On any affected physical row at most ONE unpaid coordinate remains, so b^j has row count0 or1. Therefore EACH b^j is actual packing (all rows count≤1), legally W(b^j)≤N/3 by cubic incidence. Exact parity defect equals number uncovered rows, hence
       D(b^j)=N−3W(b^j).                                 (2)
No overweight trim, no magnitude bound or paid residue graph needed. These three packings pairwise disjoint, and by (1) partition the entire unpaid material set. Thus
       Σ_j W(b^j)=N−p,      Σ_j D(b^j)=3p.
Choose largest actual packing (or min actual D), W≥ceil((N−p)/3), obtaining
       D_legal ≤ N−3ceil((N−p)/3) ≤p.                    (3)
If N divisible3 (necessary exact native YES; can reject if not), this is ≤3 floor(p/3). For p=0 all three are exact disjoint Boolean targets, interesting stronger consequence of integral-offset TU chart. If known p>0, exact NO independently, and (3) near only; if p∈{1,2} under N divisible3, contradiction would yield exact target, hence such fractional-offset count cannot occur on verified TU chart. On promised fixedgap NO, recognized chart necessarily p≥epsilon N via this actual legal output. No claim integer real solution exists when p fractional (it doesn't in full actual-anchor setup); proof uses fractional full vectors only and actual binary unpaid after TU LP.

This supersedes elementary packing ≤3p/2 and measured universal 10p/7 residue extension bound in previous TU pin/offset addendum. Retain older bipartite-paid graph repair as useful measured extension: on each of these three unpaid packings, optionally add compatible paid vertices via restricted r2 graph independent-set or further verified r3-aware extension, improve actual W/defect, never lose guarantee (3). Earlier simple objective minimizing r2 blocked rows is complementary measured starting point, not needed for universal p bound. No assertion exact global optimum of enlarged packing.

General k divisible3 if desired: start integer anchor z=(k/3)1∈kQ, decompose into k actual integral unpaid solutions; every unpaid material selected k/3 times, each legal packing, same average bound (3), no need disjoint if k>3. Three sufficient.

All LPs actual T_U submatrix, exact integer RHS, bounded anchor box at every splitting stage. Polynomial rational/integer arithmetic and actual physical binary/legal/row check, no supplied near word, no universal TU/small p, no NP/QP/BPP conclusion, no new raw.
