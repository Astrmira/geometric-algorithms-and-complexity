# 2159　初始横向速度只有几种阶数时，前三次方以外的代价

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) · [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md) · [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) · [2155](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md) · [2157](2157_one_extra_coordinate_at_a_stopping_step.md) · [2158](2158_constant_multiplicity_from_a_horizontal_rank_saving.md) · [有限核验](../experiments/handbook_20261223/moving_prefix_charts_speed_and_first_order.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两坐标可同时移动

用 [2158](2158_constant_multiplicity_from_a_horizontal_rank_saving.md) 的幂级数模型，约定 $d_E$ 共有至多 $u$ 种取值，$u\ge1$。只对每行 $X_0,\ldots,X_{\ell_E-1}$ 要求有行内参数表示。即对本行标号给互异的实参数，以上各列是参数的有理式，共用分母，分子分母次数至多固定的 $a\ge1$，在所用参数处分母不为零。**当前阶的两列都任意**，只要求 $f_E$ 对 $x=X_{d_E}$ 的直线相合限额。更高阶不检查。

给 $q\ge(\ln(2N))^{3+\delta}$，所有行长至少 $q$，$B_E\le\beta n_E$，其中 $2/q\le\beta\le1-\epsilon$，$\delta,\epsilon>0$ 固定。置
$$
      D=\frac{\ln N}{\ln q},\qquad
      G=\frac{\ln(N/q)}{\ln(1/\beta)}.
$$

**定理。** 在这些表上有
$$
 \sup I/D_* \ \asymp_{a,\delta,\epsilon}\
     \begin{cases}
        D^2+G, & a=1,\\
        D^3\min(u,D)+G,& a\ge2 .
     \end{cases}                                                    \tag{1}
$$
下界在 [2160](2160_quadratic_examples_with_prescribed_speed_orders.md)。初始横向速度阶数固定时，二次及更高次的有理前缀都给三次方。让该阶数充分多才会得到 [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) 的四次方。本篇只要求截止以前有参数式，也允许每行单独选分母。

<a id="s2"></a>

## 2　跨段检验改用二阶行列式

依 [2158 第二节](2158_constant_multiplicity_from_a_horizontal_rank_saving.md#s2) 压缩阶数，仍把每一对保留的 $(X_j,Y_j)$ 合作一步。未保留的步可按此前的仿射式补出。取 [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) 的两套参数和记号 $h,h',t,t',H,k,r,E_0$。现在 $H=O(\ln(2N))$。同一行在截止以前的 $Y$ 系数由仿射卷积给出，故共用横坐标的分母。

两轮的秩检验与历史同步仍然适用。每段用一份 $W$，对段内每个标量坐标给一个独立系数，如 [2157 第二节](2157_one_extra_coordinate_at_a_stopping_step.md#s2)。无效是整段无效，故例外步数仍为 $k,r$，每步至多两个自由标量。对完整段取各标量系数的偏导，恢复方式与代价不变。

固定行，简写 $d_E=d_*,\ \ell_E=\ell$，本节的导数对行内参数取。在含 $\ell$ 的段上按 [2153 第二节](2153_one_agreement_budget_for_nested_stopping_intervals.md#s2) 先复原早于 $\ell$ 的步。对第一轮的两个当前函数 $g_X,g_Y$ 检验
$$
  F_*=g_Y-s_0 g_X-\sum_{j=1}^\ell s_j X_{\ell-j}-[T^\ell]a_E,
       \qquad x'F_*''-x''F_*'\ne0,                                 \tag{2}
$$
其中 $s_j=[T^j]s_E$。先去掉 $x'=0$ 的至多 $2a$ 项，因为 $x$ 互异。$g_X,g_Y$ 在同一个隐根上，分母共用。限制关系后的参数及隐根两种次数至多 $(aht,t)$。对 (2) 求导、清分母所得的两种次数分别至多 $C_aht,C_at$。这由 [2153 第三节](2153_one_agreement_budget_for_nested_stopping_intervals.md#s3) 的求导公式直接得到。

若某不可约因子不整除这个分子，按结式计数，每段各因子合计只损失 $O_a(ht^2)$ 项。若整除，在有选点的一段弧上 $F_*'/x'$ 为常数，故 $F_*=b_0+b_1x$。清分母后的等式在整个因子上成立，此因子上所有余项都在这条直线上。

为把这些直线合计，仍取有人使用的最短段。在 [2153 式 (4)](2153_one_agreement_budget_for_nested_stopping_intervals.md#s3) 的参数专化中，取中心向量在当前这对坐标为 $(-s_0,1)$，其余全为零。于是得到一个关于行参数和 $Y_\ell-s_0X_\ell$ 的非零多项式，次数至多 $(aht,t)$，所有参与标号满足它。每条候选直线给出 $Y_\ell-s_0X_\ell$ 的一种有理式，分子分母次数至多 $a$。不同直线给不同有理式，因为 $x$ 非常数。至多 $t$ 种是恒等根，每种付 $B_E$。其余每种只付 $O_a(ht)$，总候选至多 $Ht$ 个。这样 $E_0$ 只需放大依赖 $a$ 的常数，相合项仍是 $tB_E$。

<a id="s3"></a>

## 3　逐点的两个计数

按 [2154 第四节](2154_taylors_formula_on_rows_with_a_moving_denominator.md#s4) 把两表交集以外的步写成局部函数。第一轮例外步至多 $k$ 个，直接计层。其余层的行以自己的自由坐标参数式作弧，共有至多 $2r$ 个自由标量。未到的自由坐标固定不动。以前各阶沿弧等于本行给的函数，当前用 (2)。写
$$
                            \Delta=X'Y''-X''Y'.
$$
则 $X'$ 的首阶为 $d_*$，$\Delta$ 的首阶为 $d_*+\ell$。如 [2158 第四节](2158_constant_multiplicity_from_a_horizontal_rank_saving.md#s4)，两者分别有至多 $\min(u,2r)$ 和 $\binom{2r}2+\binom{2r+2}3$ 种首阶。取差即得本标号的层数上界。

若 $a=1$，所有早先的坐标在本行上都是 $x$ 的仿射式，因为分子空间维数至多二且包含常数函数和非常数 $x$ 所对应的两个独立分子。改用 $x$ 自身作局部参数。此时 (2) 等价于 $g_Y-s_0g_X$ 在本层行的二阶导数不为零。相同的线性组合在任何后续行沿该行自己的初始横坐标都是仿射的，因而二阶导数为零。各自由标量的增量在本行是一次齐次式或零。因此由三角阵只需 $\binom{2r+1}2$ 个二次单项式，与初始阶的种数无关。这里 $s_0$ 每个被检验的层各取所选行的值，检验后续行时保持它不变。

<a id="s4"></a>

## 4　选次数

综上，[2154 式 (1)](2154_taylors_formula_on_rows_with_a_moving_denominator.md#s1) 右边的括号可分别换成
$$
   k+\binom{2r+1}2,\qquad
   k+\min(u,2r)\left(\binom{2r}2+\binom{2r+2}3\right).
$$
左边只改变 $E_0$ 中的常数。按 [2155 第一节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s1) 取参数就有 $r=O_{\delta,\epsilon}(D)$，$k=O_{\delta,\epsilon}(D+\ln N/\ln(1/\beta))$。最后在大行时用 [2155 第四节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s4) 的无放回抽样。检验对象现在是 $(x,f_E)$ 上的直线，指定两个位置就能确定。余下的相合率估计完全一样。初始横坐标在子行仍互异，初始阶不变，保留的行仍在原层偏离。得到 (1) 的上界。
