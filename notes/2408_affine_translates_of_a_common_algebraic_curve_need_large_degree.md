# 2408　同一条隐式曲线容许逐行仿射平移，覆盖全部后段需要哪些次数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2404](2404_attaching_late_rows_detects_a_quarter_square_of_directions.md) · [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md) · [2406](2406_a_common_scale_list_for_independently_chosen_algebraic_roots.md) · [2407](2407_testing_one_coefficient_per_root_cluster.md) · [有限核验](../experiments/handbook_20261223/height_quantiles_and_affine_widths_of_algebraic_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　次数按两个方向相乘

在 [2406](2406_a_common_scale_list_for_independently_chosen_algebraic_roots.md#s1) 中还可分别记总次数 $D$ 与关于 $Z$ 的次数 $e\ge1$。只要 $D\le m$，证明完全相同，每行至多删 $3eD$ 个位置，共有至多 $2e$ 个正尺度，倍率 $m^{\pm CD}$，二进档数 $O(eD\ln m)$。核对 [2407](2407_testing_one_coefficient_per_root_cluster.md#s1) 的检验式数目和 [2406](2406_a_common_scale_list_for_independently_chosen_algebraic_roots.md#s2) 的格点数即可。

取 [2404](2404_attaching_late_rows_detects_a_quarter_square_of_directions.md#s1) 的附加行，每行指定集合 $S_i$ 至少有 $l=m^{1-o(1)}$ 个位置，假设 $12eD\le l$。给一份任意复系数非零 $P(X,Z)$，在所有行上相同。每行可另取复仿射式 $a_iX+b_i$，每个位置可另取任一复根 $z_{pi}$，要求
$$
                  P(x_p,z_{pi})=0,\qquad
        |y_p-a_i x_p-b_i-z_{pi}|\le\eta_i\qquad(p\in S_i).           \tag{1}
$$
允许每个位置从同一批有限张方程中任挑，只需对这些方程的乘积计算两个次数。定义
$$
   r_i=\min_{\substack{S\subset S_i\\ |S|\ge |S_i|/2}}
             \min_{\alpha,\beta\in\mathbb R}
                     \max_{p\in S}|y_p-\alpha x_p-\beta|.
$$
若每行都满足 $\eta_i\le\max(\rho/64,r_i/4)$，则
$$
                 \boxed{\quad \#\{\text{这些行}\}\le m^{2+o(1)}eD .\quad}  \tag{2}
$$
不要求 $P$ 不可约或在给定区间上有一致的实分支。$\rho$ 是所计行原来的最低宽度下界。$r_i$ 可以逐行不同，甚至可以比 $\rho$ 高很多个数量级。

<a id="s2"></a>

## 2　先去例外，再用真实位置计历史

用第 1 节的尺度表，在每行所选项上至多去掉 $3eD$ 项，余下至少四分之三。以 $V_i$ 记所选复根在余项上的最窄仿射带半宽，$\Gamma_i$ 记实际纵坐标在同一批余项上的最窄仿射带半宽。复仿射式拟合实纵坐标时取实部不增加误差，故
$$
                     r_i\le\Gamma_i,\qquad|\Gamma_i-V_i|\le\eta_i.
$$
$\Gamma_i\le\rho/16$ 的行合计至多 $m^{2+o(1)}$ 条，见 [2405](2405_history_for_a_common_quadratic_or_a_finite_pole.md#s1)。其余行有 $\eta_i\le\Gamma_i/4$，故 $V_i>0$，两宽度在常数倍内。这些 $\Gamma_i$ 总共只用 $O(eD\ln m)$ 档。每档再用一次同样的历史计数即得 (2)。

<a id="s3"></a>

## 3　适用于什么样的预报

后段有 $m^{3+o(1)}$ 条合格行。若 (1) 在其中 $m^{3-o(1)}$ 条行上覆盖各自 $m^{1-o(1)}$ 个位置，就必须有
$$
                             eD\ge m^{1-o(1)}.
$$
若 $12eD>l$ 则已满足。只用总次数时需要 $D\ge m^{1/2-o(1)}$。若允许一张共同有理函数 $z=A(X)/B(X)$ 再各加一次式，取 $P=BZ-A$，故需要 $\max(\deg A,\deg B)\ge m^{1-o(1)}$。

这里没有限制公共方程的系数高度，也没有要求同一个点在不同行使用同一个根。行间自由量是仿射加项。若再容许逐行任意缩放纵向的非线性部分，宽度本身就可随缩放变化，以上计数没有涵盖这种情形。
