# 2116　给定预测表时，用固定末行的真实斜率替换两个无界私数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) · [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2115](2115_one_private_real_against_four_on_a_three_step_path.md) · [有限核验](../experiments/handbook_20261223/changes_of_scalar_coordinates_and_two_private_reals.py)

<a id="main"></a>

继续假设平面一般凸集弱网上极限主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图及 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的序列预算。记 $P=(x_p,y_p)$、$J=(s_j,b_j)$。

反设在满幂的三步路 $p,i,q,j$ 上，知道 $P,J$ 及两端各两个任意实数 $A_p,B_j$ 就能短读 $S=s_i$。$A_p,B_j$ 是二元向量，逐端固定，可无界。可先去掉立即回退，按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md) 和 Cauchy 每对端点只留一条成功路，按平均度剥两端。得到一个简单关系 $G$，两侧度为 $m^{3+o(1)}$。写 $S(p,j)$ 为该路的真斜率。

**结论。** 可保留满幂的端点对，用每点两个有界数 $U_p$ 和每行两个有界数 $V_j$ 代替原输入。它们分别是通向两个固定参照标号的首步参数。下列三个性质同时成立。

1. $(P,U_p)$、$(J,V_j)$ 各自和拼起来都避开短方程。
2. $S(p,j)$ 可由这八项短读。
3. 在这八项中去掉任意一个附加数，补入 $S(p,j)$，仍避开短方程。

难处在于第二个参照末行必须固定以后仍能抵抗任意新增的公共实参数。不能先把两个无界数压进单位区间再假定逆变换有温和的导数。

<a id="s1"></a>

## 1　先取一个斜率

按 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2) 选择参照末行 $j_0$。限制在它的邻点上，令 $u_p=S(p,j_0)$。$(P,u_p)$ 按不同点计避开短方程。仍有满幂的端点对，必要时再剥度。记 $Z_p=(P,u_p)$。以下在这一关系上工作。每个真实 $S(p,j)$ 都可从 $P,A_p,J,B_j$ 读到统一的可忽略误差。

<a id="s2"></a>

## 2　同一末行的多次试验

固定 $k\ge1$，记录为 $j$ 及它在 $G$ 中的 $k$ 个有序邻点 $p_1,\ldots,p_k$，允许重复。记录数 $m^{3+3k+o(1)}$。在给定 $J,B_j$ 及任意固定维公共参数以后，
$$
                        \big(Z_{p_l},S(p_l,j)\big)_{l=1}^k           \tag{1}
$$
避开短方程。多项式在代入 $J,B_j$ 及公共参数后检验非零并归一化。此处**还没允许每条行有任意多的新参数**。

对 $k$ 归纳，零次为空。先添 $Z_{p_k}$，按新向量展开多项式，原记录排除系数全小。对每个前缀，连同 $J,B_j$ 都可作参数，以 $Z_p$ 的排除结论在所有点中计数，再限制到邻点即可。这个上界对每份前缀一致，因允许逐 $m$ 选最坏参数。

最后添 $S(p_k,j)$。若失败，用最大系数法，在满幂的余记录上可从前缀及 $Z_{p_k},J,B_j$ 单值读出它。要用近似前缀，先在 $J,B_j$ 及公共参数代入后、其余变量代入前归一化。取小值指数与原斜率读数精度指数的较小者为 $R$，中间留 $R\gg_*T\gg_*S_0$ 合格。在精确前缀处至少有一项关于末斜率的系数模超过 $e^{-S_0}$。前缀中的真实斜率可换成原读法的输出，系数模仍有一半下界，目标处残差至多 $e^{-T}$。用 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根。

现在固定最有利的 $p_1,\ldots,p_{k-1}$，仍有 $m^{6-o(1)}$ 对 $(p_k,j)$。这些固定点的原私数及 $Z$ 都加入公共参数。对每条 $j$ 先从 $J,B_j$ 和这些常数重算前缀的近似斜率，再调用刚才的单值公式。于是对变化的 $p_k$ 只需 $P,u_{p_k}$，对 $j$ 只需 $J,B_j$。这违反 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#main) 一端一项、另一端至多四项的结论。归纳成立。此处需要的是原始表和已选的第一份参照读数并存。

<a id="s3"></a>

## 3　用重复次数支付额外参数数目

对每条 $j$ 再给任意 $d$ 个实参数 $C_j$，$d$ 固定。现在单次 $(Z_p,S(p,j))$ 仍避开短方程，按 $m^{6+o(1)}$ 对计。否则取 $k=d+1$，在同一 $j$ 的成功点中重复 $k$ 次。幂均值给 $m^{3+3k-o(1)}$ 份记录。

每次在 $J,B_j,C_j$ 及公共参数代入后得到非零四元式。以下只在最后一个变量上读根。

按最后的 $S(p,j)$ 展开，若代入 $Z_p$ 后所有系数均在合格门槛下，取含最大系数的一项，以 $Z_p$ 的排除性直接排除。对每个 $j$ 都把 $J,B_j,C_j$ 当作固定参数即可。余下每次都可用 $Z_p,J,B_j,C_j$ 及公共参数短读 $S(p,j)$。故 $4k$ 个输出从 $3k+d<4k$ 个实数短读。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的单值图投影，得到代入 $J,B_j$ 及公共参数后仍非零、与 $C_j$ 无关的短方程，违背第 2 节。这里先去掉坏点再重复也保持满幂。

因此，对每个固定放宽预算和参数数目，逐行选最有利的 $C_j$，可排除有固定幂节省的末行，使余下每行的坏邻点有固定幂节省。按 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2) 的慢增选择，取一条 $j_1$，在 $j_1$ 的邻点中
$$
                   (P,U_p),\qquad U_p=(u_p,S(p,j_1))
$$
避开短方程。此时 $j_1$ 确实是全体固定的。只保留这些点，仍有满幂的端点对。

<a id="s4"></a>

## 4　换另一端及最后一项

在余图上反向走，改读 $x_q$。转换公式及分母界见 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#s2)。使用的仍是原始两张私表。按前三节得到 $V_j$，每个分量为反向路到固定参照点的第一步横坐标，$(J,V_j)$ 避开短方程。最后剥度保持两端性质。笛卡尔积上的逐项展开及条件取最大法给出两端联合检验，限制到满幂关系不变。

给定 $P,A_p,J,B_j$ 共八个实数，及四个固定参照标号的原始数据，能短读 $P,U_p,J,V_j,S(p,j)$ 共九项。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 它们有归一化的非零短关系。已知八个有界分量联合避开短方程，按末项展开并读根，得第 2 项。若第 3 项失败，按 $S$ 展开，同理从少一个附加数的输入读 $S$，再次违反 [2115](2115_one_private_real_against_four_on_a_three_step_path.md#main)。证毕。
