# 2402　归一三份分子，再从逐行精确关系回到同一个点值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md) · [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md) · [2399](2399_independence_after_separate_corrections_at_each_flag.md) · [2400](2400_several_line_models_from_separately_corrected_curves.md) · [2401](2401_sharp_dimension_for_several_polynomial_line_models.md) · [有限核验](../experiments/handbook_20261223/simultaneous_line_models_and_a_robust_spectral_floor.py)

<a id="main"></a>

<a id="s1"></a>

## 1　选择一个共同分母

将 [2400](2400_several_line_models_from_separately_corrected_curves.md#s1) 所得坐标系按 [2401](2401_sharp_dimension_for_several_polynomial_line_models.md#s1) 合并，至多有 $k(d,r)$ 个不等价类。每类只留一个代表。若代表逆式的分母在一条行上恒零，就舍去该行。每个分母在曲面上非恒零，故由 [2400](2400_several_line_models_from_separately_corrected_curves.md#s1) 的结式检验及最小度，所有代表合计至多再舍 $m^{2+o(1)}$ 条行。在其余行上，同类各式之间的仿射恒等式可清分母后代入，仍给出一次式。

固定一个代表，写 $Y_l=N_0/D_0$。用 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s4) 的公共乘法表，把
$$
                              D_0,\quad XD_0,\quad N_0
$$
全写在同一基 $\mathcal B_B$ 上。它们在所有校正曲线上与原式相等，三个基系数向量线性无关。事实上 $1,X,Y_l$ 在函数域中线性无关，分母非恒零，任一非零组合仍可用 [2400](2400_several_line_models_from_separately_corrected_curves.md#s1) 的结式检验，不能在所有曲线上消失。

现在仅按这三个基系数向量在**原** $w(p)$ 上的求值计算内积。由 [2398](2398_rounding_a_shared_product_table_and_private_polynomial_rows.md#s3) 这是正定的。把前两个向量除以第一个的范数，记作 $D,F$。把第三个减去在前两者上的正交投影，再归一，记作 $N$。同一字母也表示原点上的求值列。则
$$
                    \|D\|_2=\|N\|_2=1,\qquad N\perp D,F .
$$
在校正曲线上用波浪线表示按基代入。每一行都有 $\widetilde F_i=T\widetilde D_i$。对分在本代表下的行，存在复常数 $a_i,c_i$，使
$$
                   \widetilde N_i=(a_iT+c_i)\widetilde D_i.         \tag{1}
$$
对 $N$ 作正交化只使商另作非零常数倍缩放和加一个仿射式。我们没有预先限制原逆式的系数或原分母在样点上的大小。

<a id="s2"></a>

## 2　分母、仿射部分及非仿射部分

仍记 $A=m^{(d+1)^c}$，每次可增大 $c$。由 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 的归一估计，任一基组合 $U$ 在每面旗上都满足
$$
                 |\widetilde U_i(x_p)-U_p|\le e^{-180\lambda}\|U\|_2.
$$
用在 $F,D$，得
$$
        \|F-xD\|_2\le e^{-170\lambda}(1+\|F\|_2).
$$
故 $\|F\|_2\le A$，上式右端可压到 $e^{-160\lambda}$。由 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 去掉 $|D_p|<1/A$ 的点，对每个代表做一次，累计只去掉 $m^{2+o(1)}$ 个点。再删去余点不足原来一半的行，按两侧度数所删行仍至多 $m^{2+o(1)}$ 条。

取一条余行中的两点，用横距及 $D$ 下界比较，有
$$
                 \|aD+bF\|_2\ge (|a|+|b|)/A
$$
对所有复数 $a,b$ 成立。先在 $D,xD$ 上解二元方程，再用刚得的误差吸收即可。令 $Y_p=N_p/D_p$，则 $|Y_p|\le A$。任给 $a,b$，有
$$
                \|N-aD-bF\|_2\ge (1+|a|+|b|)/A .
$$
用 [2399](2399_independence_after_separate_corrections_at_each_flag.md#s1) 对这一份基组合归一，除 $m^{2+o(1)}$ 个点外，列值模至少为 $(1+|a|+|b|)/A$，仍允许增大 $c$。把 $F$ 换成 $xD$ 再除以 $D$，即得 [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md#s2) 的非仿射条件。例外点集可依赖 $a,b$。

每条所属行在两个余点上有 $|\widetilde D_i(x_p)|\ge1/(2A)$、$|\widetilde N_i(x_p)|\le2$，用 (1) 与横距得 $|a_i|+|c_i|\le A$。再对该行每面余旗用 (1)，得
$$
                  |Y_p-a_ix_p-c_i|\le e^{-150\lambda}\le e^{-L}.
$$
每个代表用的 $Y_p$ 不依赖邻行。分组定理得证。

<a id="s3"></a>

## 3　小奇异值的共同下限

回到一般弱网的临界早图。[2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 及 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 保证 [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md#s1) 的 $s_*$ 严格为正且 $s_*\le\exp(-m^{1-o(1)})$。取 $L=2\ln(1/s_*)$。若 [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md#s2) 中 (2) 对 $r=b_d+1$ 成立，删去点行的度数之和为 $m^{3+o(1)}$。至多 $d$ 组中有一组保留至少 $|E|/(2d)$ 面旗。

在该组余旗下选定义 $s_*$ 时的最大化图 $G$。$G$ 仍有 $m^{3+o(1)}$ 个点，故它上面那一列 $Y$ 到 $\langle 1,x\rangle$ 的欧氏距离至少为 $1/A$，而 $\|A_1(G)Y\|_2\le\sqrt{|E|}e^{-L}$。实矩阵复化不改变奇异值，于是
$$
                   s_*\le \sigma_3(A_1(G))
                       \le A\sqrt{|E|}\,s_*^2<s_* .
$$
矛盾。吸收 $L$ 定义中的二即得 [2397](2397_a_robust_floor_for_the_positive_small_singular_values.md#s1) 式 (1)。

这个下限依赖可选子图的一次误差。尚未控制 $s_*$ 本身可以有多小，也没有由此改变一般平面弱网的主幂。
