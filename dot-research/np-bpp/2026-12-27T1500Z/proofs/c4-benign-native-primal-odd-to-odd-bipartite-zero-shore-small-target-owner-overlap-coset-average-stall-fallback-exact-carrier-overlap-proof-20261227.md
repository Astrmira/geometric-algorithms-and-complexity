# Comparator-sensitive escape from a stalled odd-to-odd zero-shore chart

2026-12-27, C4. Companion to actual full odd owner-phase elimination and the odd-to-odd cubic zero-conflict graph contraction. This uses the actual affordable form of the owner profile range instead of requiring every defective component to have a free phase. No general small target overlap, no hidden target input, and no new numerical stock run.

## 1. Exact conditional phase cosets on a bipartite zero shore

Use the actual incumbent fully odd y, its current-one A and current-zero Z, W=m+2Q/3 with Q original count-three rows. Suppose the actual cubic zero graph H is bipartite and choose one shore from each component as R; let B=Z\R. This packing covers every original count-one row. Its U pair graph on A union B is bipartite with current-one/current-zero sides; each b in B has degree three. Every actual U component C has imbalance

    delta_C=|A intersect C|−|B intersect C| >=0,

and 3 delta_C is the number of its original count-three material incidences. Accordingly sum delta_C=Q. This is independently computed on the actual incumbent.

For the q=0 profile on R (every R material remains zero), the relative flip system in the previous theorem has a genuine homogeneous solution kernel K in the component phases. Call a component flexible if its phase coordinate is nonconstant on K (some kernel vector toggles it), and put Q_f=sum delta_C over the flexible components. The former exact first-moment CE yields a fully odd candidate

    Q_0 <= Q−3Q_f/4.

In particular Q_f=0 is a measured plateau for that entire q=0 phase chart: no original count-three row can change, and all its phase flips are weight-neutral.

Now allow nonzero q on the SAME actual owner R. Recompute no packing and remove no actual row. On every originally count-one covered row with owner r the odd condition is z_b+z_c=1+q_r. The actual owner cycle equations and original hole parity equations are exactly as in the full odd elimination theorem. For a fixed q, test feasibility by actual GF(2) elimination. If feasible, the entire phase family is an affine coset t0(q)+K of the SAME old homogeneous phase kernel: its coefficient matrix on phases is independent of the q RHS. Thus a uniform law on this phase coset makes every U material in a flexible component unbiased 1/2, and every material in a fixed component is determined by q. The owner bits are exactly q. This family consists entirely of genuinely fully odd physical words.

## 2. Exact charge of averaging a genuine target's coset

Consider ANY actual exact target x*, and its unknown overlap q*=x* restricted to R, of weight s. This q* is feasible and its phase coset contains the target. For a component C, let

    qinc_C = sum, over actual covered edges of C, of their owner q*_r;
    k_C = number of actual original count-three incidences in C
          whose material is selected by x*;
    W*_C = number of actual selected target U materials in C.

No ghost duplicate owner charges: qinc counts physical rows, and each owner belongs to exactly three physical rows, so sum_C qinc_C=3s. All k_C are nonnegative; sum_C k_C=Q because each original count-three row has exactly one selected target material.

On every actual covered row exactness implies selected U endpoint count =1−q*_r. Summing over its edges in C gives

    sum_{v in C} degree_GU(v) x*_v = |E(C)|−qinc_C.

Here |E(C)|=3|B intersect C|. A U vertex from B has degree three; a vertex from A has degree deficit equal to its original count-three incidences. Therefore the left hand side is 3 W*_C−k_C. Rearrange:

    3 W*_C = 3|B intersect C|−qinc_C+k_C.

Uniform averaging over the phase coset for q* does not change any fixed-phase component relative to the target, nor its selected owner bits. On a flexible component its expected selected U count is |C|/2=|B intersect C|+delta_C/2. Hence its EXACT excess over target weight is

    delta_C/2 + (qinc_C−k_C)/3.

Some terms can be negative; retain exact signs if measured. Summing gives the conservative genuine expected weight bound

    E W(q*)−m <= Q_f/2+s.

Indeed the owner incidences over flexible components sum to at most 3s, and subtracting their k_C can only improve this bound. The phase coset is genuine, not a local pseudo-law. Since every physical row is odd, its expected overfull count is <=3Q_f/4+3s/2.

## 3. Mechanical fallback, combining two fully odd directions

Given a declared integer budget h, enumerate all actual binary q on R with support <=h (including zero). For each profile, test its complete owner-cycle and hole-phase equations; discard if infeasible. For each feasible affine phase coset compute exact expected W by the actual material first moments. Then choose a word with no larger W by ordinary exact CE on its free binary basis coordinates (each actual material character conditional mean is 0/1 or 1/2). Check all original physical odd rows and W. Keep the best word, including the original q=0 contraction candidate. All decisions use the actual row inventory, current odd word, packing and budget, not x* or its overlap support. Running time N^{O(h)} poly(N), strict N^{O(log N)} when h=O(log N). If h unknown, use an increasing declared cap only as resource permits. No claim that h is generally logarithmic.

IF some true exact target has overlap s<=h on this chosen R, the enumeration includes its profile. By §2 the new fully odd candidate has

    Q_1 <= 3Q_f/4 + 3h/2.

Thus combine with Q_0 from §1 and choose the best actual odd result:

    Q_new <= min(Q−3Q_f/4, 3Q_f/4+3h/2)
          <= Q/2+3h/4.

The legal parity certificate by removing exactly W−m selected labels gives true D_legal<=2Q_new<=Q+3h/2. At a q=0 plateau Q_f=0 the second route sharper gives Q_1<=3h/2 and D_legal<=3h. These are actual physical bounds, not the claim that legal trimming leaves a packing. The maintained internal word before trim is fully odd, so the process could be repeated under freshly verified structural conditions and a suitable comparator overlap bound. No claim those fresh conditions hold. In particular a true exact target might intersect this selected shore in a linear number of owners, even when the inventory is easy and another shore works.

This fallback is distinct from selecting a minimum-q layer unconditionally: the comparator may have nonzero q and its target coset is explicitly tested among all small-support profiles; the error charges only selected owner incidences and the ACTUAL flexible defect mass, not all original holes. It also avoids enumerating 3^Q exact-one hole profiles. It does not establish an exact NO from lack of improvement.

## 4. Exact overlap contrast on the same fixed analytic carrier

Use the already frozen N=4M proper connected cubic low-girth odd-word carrier (M divisible by three), no new inventory or run. Current ones are P_i,Q_i; zeros L_i,B_i. Good rows (B_i,L_i,P_i), (B_i,L_{i+1},P_i), (B_i,L_{i+2},Q_i). In each disjoint index triple (i,j,k), the three overfull rows are (P_i,Q_j,Q_k), (Q_i,P_j,Q_k), (Q_i,Q_j,P_k). The actual zero graph is connected bipartite with shores L and B.

The root's independently verified two-shore replay found exact q=0 phase correction on R=L, while the other shore R=B has one U component and zero phase dimension (stalled). The true target-overlap contrast can be proved for ALL actual exact targets, not only the previously displayed one.

Subtract the first two exact good-row equations at each i over the reals, giving L_i=L_{i+1}. Hence all L bits equal one common bit l. If l=1 then all B,P,Q are zero, and the original overfull-group rows would be empty, impossible. Equivalently, the actual LP already implies l<=2/3: the good equations yield P_i=Q_i=1−B_i−l; substitution in any index triple's hole equation gives

    B_i+B_j+B_k = 2−3l >=0.

Thus l=0 is a rigorously target-safe Boolean pin, obtained without knowing any target. Then P_i=Q_i=1−B_i, and every triple forces exactly two B bits one and one zero. These are sufficient as well (choose two B per triple arbitrarily, set all L zero and P=Q=complement B, verify every actual row).

Consequently the minimum overlap over ALL actual exact targets is zero on R=L, and exactly 2M/3 on R=B, a LINEAR number. There is a strict distinction even from the raw unpinned real LP overlap optimum: l=2/3, B=0, and P=Q=1/3 is a feasible fractional exact-row point, with overlap zero on R=B. The necessary real affine/Boolean pin l=0 then raises the objective to the true 2M/3. This is a mechanical raw equation certificate of the overlap obstruction on the unfavorable shore, not a generic inference that h can be large for the best shore or for all algorithms. The carrier remains easy (indeed the favorable shore exact solver works), with repeated co-row U pairs and no high-girth claim. No new numerical replay.

## 5. Scope

This companion establishes a conditional target-overlap escape direction if fresh q=0 phase flexibility is weak, and exact comparator cost on one previously fixed actual carrier. No universal small h, efficient h acquisition, simultaneous best-shore selection or favorable iteration. Credit previous actual owner-cycle phase elimination and homogeneous odd-to-odd contraction. All outputs remain physical checked rows. No NP inclusion.
