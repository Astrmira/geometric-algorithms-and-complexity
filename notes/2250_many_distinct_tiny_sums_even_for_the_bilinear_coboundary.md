# 2250　极窄的闭路和仍须取很多不同值，横坐标和斜率都能重选

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) · [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md) · [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md) · [有限核验](../experiments/handbook_20261223/specified_states_closed_sums_and_denominators.py)

<a id="main"></a>

<a id="s1"></a>

## 1　乘积这一项的精确检验

取 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1) 的早图，在任意一批旗 $F$ 上给每点一个实数 $X_p$，给每行一个实数 $S_i$。仍要求 [2249 第一节](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1) 的次序条件和重数条件，均在 $F$ 上检查。取 $g_{pi}=X_p S_i$，从点到行计正，反向计负，沿游走相加得 $Z$。可以给 $g_{pi}$ 另加任意 $a_p-b_i$，固定两端时只把结果平移。

这里的乘积恰是 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) 中在精确关联上会抵消的情形。[1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md) 和 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md) 检验的是另一类多项式。若使用真实 $x_p,s_i$，在任一固定长度的闭游走上始终有 $|Z|=O(\tau)$。现在关心如此小的值能否**恰好相等**。

**定理。** 存在 $c>0$，对任意这样的输入有以下三条结论。

* 对任意点势 $u_p$ 和行势 $v_i$，$X_p S_i=u_p-v_i$ 至多在 $m^{4-c}$ 面旗上成立。
* 固定起点、终点和一个实数，固定 $l\ge7$。长度 $l$ 且 $Z$ 恰等于此数的游走至多 $m^{l-3-c}$ 条。特别地，所有起点合计，八步闭游走的任一给定和至多出现 $m^{8-c}$ 次。可按起点分别给值。
* 若 $F$ 上有 $|X_p S_i-u_p+v_i|\le r$ 且 $|F|\ge m^{4-c/32}$，则 $[-8r,8r]$ 中至少有 $m^{c/2}$ 个不同的八步闭游走和。每个这样的和都可写为
$$
               \sum_{j=1}^4 (X_{p_j}-X_{p_{j+1}})S_{i_j},
                    \qquad p_5=p_1 .                              \tag{1}
$$
因而对充分大的 $m$ 至少有这么多值减一是非零的。

**证明。** 状态取实数，点侧的 $u$ 给出 $(X_p,u)$，行侧的 $v$ 给出直线 $y=S_i x+v$。从点到行用 $u\mapsto u-X_p S_i$。精确关联、次序和重数要求成立。用 [2249](2249_exact_intersections_on_seven_steps_force_many_terminal_states.md#s1)，取 $c$ 小于其中 $\delta/4$，得到前两条。对第三条，按 [2248 第四节](2248_a_middle_edge_estimate_for_paths_with_prescribed_states.md#s4)，点侧出发的八步闭游走至少有
$$
                    (|F|/\sqrt{NJ})^8\ge m^{8-c/4-o(1)}
$$
条。势差相消后其和都在所给区间中。除以第二条的最大重数即得。

<a id="s2"></a>

## 2　不用先分辨哪个小量来自真实残差

例如取真实 $x,s$，并令 $u_p=y_p,v_i=b_i$。任意加到点和行上的修正量，都不能将 $x_ps_i-u_p+v_i$ 在 $m^{4-o(1)}$ 面旗上压成同一个值，连 $m^{o(1)}$ 个值的表也不够。若整批误差被限制在 $[-r,r]$，所得的 (1) 与采用哪一份势无关。

还可令 $X_p,S_i$ 在任意 $\epsilon\le1/(4m)$ 的误差内分别逼近 $x_p,s_i$。两种次序都保持且无重合。在 $F$ 中假设原来的 $x,s$ 分别落在半长为 $a,b$ 的区间中，允许任意中心。横坐标和斜率的近似误差分别为 $\epsilon_x,\epsilon_s$ 时，第三条可用
$$
             r=C\tau+b\epsilon_x+a\epsilon_s+\epsilon_x\epsilon_s . \tag{2}
$$
将两个中心分别从 $X,x$ 和 $S,s$ 中减去。共同平移两个变量造成的各项都是势差，新的乘积误差有 (2) 的上界。行的截距和点的纵坐标无需事先量化。若只用次序条件，可以直接在第一节中用重画后的任意 $r$。

<a id="s3"></a>

## 3　用相位矩阵检验整张表

令 $U(t)_{pi}=\mathbf1_F(p,i)\exp(2\pi\mathrm i t X_p S_i)$。沿用第一节的 $c$。有
$$
 \lim_{T\to\infty}\frac1T\int_0^T\|U(t)\|_{2\to2}^8\,dt
                      \le m^{8-c}.                                 \tag{3}
$$
若不取极限，可将左端换成任意有限 $T$ 的平均，右端加上
$$
          \sum_{W:\,Z(W)\ne0}\min(1,1/(\pi T|Z(W)|)),                \tag{4}
$$
这里 $W$ 取点侧起步的八步闭游走。事实上矩阵范数的八次方至多为 $\operatorname{tr}((UU^*)^4)$，展开就是所有这些和的相位。零和项用定理，其余直接积分。矩阵范数的均值极限存在，因为被积函数是有限维环面上的连续函数沿直线的限制，可用三角多项式一致逼近。有限 $T$ 的估计本身不要求这一步。

若第三条的近似势已给定，用相反的顶点相位消去它们。对 $|t|r\le1/6$，在两端代入归一化的全一向量，得
$$
                         \|U(t)\|_{2\to2}\ge |F|/(2\sqrt{NJ}).
$$
因此原图可以在很长的频率区间内保持大范数。(3) 没有给出进入小均值区间的统一时间。
