# 2188　每条行的候选直线可以落在各自的代数曲线上

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) · [2185](2185_extending_a_regular_projection_to_the_entire_axis.md) · [2187](2187_reading_a_direction_from_one_ordinate_with_short_abscissae.md) · [有限核验](../experiments/handbook_20261223/ordered_walks_tangent_exceptions_and_dual_curves.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只需找一条误差合格的线

用 [2187](2187_reading_a_direction_from_one_ordinate_with_short_abscissae.md#s1) 的横坐标和共同表。每个所用行 $i$ 各给一个多项式 $P_i(S,B)$，允许用共同表及固定个由短式读出的数作参数，满足 [2184 第一节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1) 的统一预算。代入后不恒零。若可以找到任意实数 $S_i,B_i$，使
$$
      P_i(S_i,B_i)=0,\qquad
      |y_p-S_i x_p-B_i|\le C H_i\quad((i,p)\in E),\qquad
                         \log(2+C)=m^{o(1)},                       \tag{1}
$$
则仍有
$$
                 |E|\le m^{o(1)}(Nt+J_E m/t),\quad 1\le t\le m .  \tag{2}
$$
这里 $t$ 取整数。只在所选位置要求 (1)。各个候选线与原中心线可以不同。

特别地，在 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) 任意固定 $h\ge3$ 的有序表中，若横坐标有这样的短表示，则最多 $m^{h-1+o(1)}$ 行能在 $m^{1-o(1)}$ 个位置上满足 (1)。这比满幂所需的行数少一整次幂。可用逐行的直线束、曲线的多条分支、任意选取的代数对应。没有要求把候选线的两个坐标从共同表直接读出。

<a id="s2"></a>

## 2　从曲线得到单点预报

对 $(S_i,B_i)$ 用 [2185](2185_extending_a_regular_projection_to_the_entire_axis.md#s1) 先取切向 $(v_S,v_B)$。投影取
$$
                   \pi_q(S,B)=x_q S+B .
$$
当 $v_S=0$ 时把本行已选位置全部放在一组。其余情形令 $x_*=-v_B/v_S$。与 $x_*$ 重合的一个位置若存在则单放。按 $|x_q-x_*|$ 的二进档分其余位置。所用非空档数仍为 $m^{o(1)}$。事实上取横坐标距 $x_*$ 最近的一点，记距离为 $a$。当 $a>0$ 时 $[a,2a]$ 只用常数档。距离大于 $2a$ 的各点到最近点的横距是该距离的 $1/2$ 到 $3/2$ 倍，套用 [2184 第二节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s2)。若 $a=0$，直接按实际横距计数。

在任一非单点组，记横跨度为 $W>0$。当 $v_S\ne0$ 时 $|x_q-x_*|\ge W/4$。两种情形均有
$$
          \partial_v\pi_q\ne0,\qquad
          |v_S|\le(4/W)|\partial_v\pi_q|.
$$
$W$ 是两个可读横坐标之差，故可用作短式常数，$x_*$ 不进入式子。由 [2185](2185_extending_a_regular_projection_to_the_entire_axis.md) 取 $\operatorname{Lip}(G_q)\le8/W$ 且 $G_q(x_q S_i+B_i)=S_i$。从单点纵坐标读出 $\sigma_{iq}=G_q(y_q)$，则
$$
        W|\sigma_{iq}-S_i|\le8C H_i,\qquad
        W|S_i-s_i|\le2(C+1/100)H_i .
$$
第二式在本组横距最远的两点相减即可。单点组直接读零。因此 [2187 式 (1)](2187_reading_a_direction_from_one_ordinate_with_short_abscissae.md#s1) 成立，给出 (2)。

<a id="s3"></a>

## 3　对短横坐标端点的含义

[1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md) 允许所有纵坐标任意，若其中的 $5/4$ 端点能达到，就给出一张有 $m^{5+o(1)}$ 条行的表。于是任取符合预算的共同表，允许含原横坐标表，任取 $m^{5-o(1)}$ 条行，都不能在每行的大量位置上用 (1) 拟合。只要每行有 $m^{1-o(1)}$ 项即可，不需要固定正比例。尤其是各行只用一个新的实参数经有界复杂度的半代数公式同时给出 $S_i,B_i$ 也不够。

最后一句可直接对以新实参数为自变量的两份单值公式取像，先限制到两式都有单值的定义域。消掉参数后，所得平面集合没有内点。为见此，按 [1894 第二节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) 在参数轴上切分，选中坐标在每个开段上是代数根函数，继续细分后为解析函数。开段可用可数个紧子段覆盖，像的面积为零，孤立值也无影响。故每个实际像点都使消元输出的至少一个代入后非零的多项式消失，否则所有符号在该点附近不变。逐行取这一式即可。
