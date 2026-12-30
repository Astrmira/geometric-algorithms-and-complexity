# 2171　任意固定大小的矩形都有满幂多份选路同时躲过短方程

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md) · [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md) · [有限核验](../experiments/handbook_20261223/marked_flags_minors_and_terminal_prefixes.py)

<a id="main"></a>

沿用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s1) 的假设及序列口径。给任意 $m^{4-o(1)}$ 面旗的子图 $G$，允许预先删去至多 $m^{6-\delta}$ 条三步路，$\delta>0$ 固定。给固定正整数 $t,k$，选 $t$ 个点和 $k$ 条末行，对每一个端点对都在 $G$ 中选一条未删的三步路
$$
                        p_a,\ i_{ab},\ q_{ab},\ j_b .
$$
一次齐读
$$
          \mathcal Z=\big((P_a)_{a\le t},(J_b)_{b\le k},
                                    (s_{i_{ab}})_{a\le t,b\le k}\big),
          \qquad J_b=(s_{j_b},b_{j_b}).
$$

<a id="s1"></a>

## 1　先给检验，允许选路

固定短预算及合格门槛 $e^{-R}$。预先给至多 $m^{o(1)}$ 组固定维公共实参数。称一份读数通过，若对全部给定参数组和全部预算内代参后非零的多项式 $f$，都有
$$
                       |f(\mathcal Z)|> e^{-R}\|f\|_\infty .         \tag{1}
$$
**定理。** 有 $m^{3(t+k)-o(1)}$ 份不同的有序端点元组，各有一份选路通过。可以要求同侧端点互异。每处也可预定把 $s_{i_{ab}}$ 换成 $x_{q_{ab}}$。由此对任意固定简单二部图也有结论，只须丢去补齐矩形时增添的边。

[2135](2135_seven_private_entries_on_one_end_of_a_three_step_walk.md#s1) 对八退化图控制预给短清单中的所有失败记录数。本定理允许任意固定 $t,k$，但对每组端点只要求存在一份成功选路，且参数组和门槛先给出。

<a id="s2"></a>

## 2　证明

反设有固定幂损失。于是沿子列存在 $\epsilon>0$，通过的端点元组总数至多 $m^{3(t+k)-2\epsilon}$。先禁止所有已有至少 $m^{3t-\epsilon}$ 份通过点元组的末行元组，至多 $m^{3k-\epsilon}$ 个。

再选合格的 $R_0$，使 $R\gg_*R_0$。把 (1) 的各多项式按点和内部斜率展开，每个非零系数都是末行坐标的多项式。凡代入某份末行元组后有这样的系数绝对值不超过**该系数多项式自身**的最大系数模乘 $e^{-R_0}$，就禁止该元组。末行坐标的 $k$ 重笛卡尔积避开短方程，见 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2)。允许每份另选多项式，实参数组数又仅为 $m^{o(1)}$，故新增的禁止元组仍有固定幂节省。特别是对未禁止的末行元组，把整式代入以后，余下整式的系数范数至少是原范数乘 $e^{-R_0}$。

用 [2170](2170_successive_terminal_references_on_a_single_set_of_initial_flags.md#s2) 选出一份未禁止的末行元组和满幂点集，每个点已选好 $k$ 条路。该篇式 (2) 的 $t$ 重笛卡尔积仍避开短方程。把已固定的全部末行坐标也视为公共实参数。若检验原式失败，代入后的整式以自身范数计在门槛 $e^{-R+R_0}$ 下命中。该门槛合格，故失败点元组至多 $m^{3t-\sigma}$ 个，某个 $\sigma>0$ 固定。去掉重复点也只损失小量。这给出 $m^{3t-o(1)}$ 份通过点元组，违反第一批禁令。

若指定 $x_{q_{ab}}$，在相应位置用
$$
              x_{q_{ab}}\simeq
                \frac{y_{p_a}-b_{j_b}-s_{i_{ab}}x_{p_a}}
                     {s_{j_b}-s_{i_{ab}}}.
$$
预删回退路。各分母有 $1/m$ 下界，逆变换用 $x_{q_{ab}}-x_{p_a}$。这是有理可逆的变量替换，清分母后非零。按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 在固定的远离分母零点的小盒上作逆代入和插值，系数范数只损失温和因子。可先在全部变量上做这些替换，稍放宽合格门槛，再开始上述证明。$\square$

<a id="s3"></a>

## 3　短读所需的自由输入数

给定 $G$，若对全部允许的矩形选路都能读出 $\mathcal Z$ 至可忽略误差，允许逐份另给输入、另选短式及公共参数组，则实输入数至少为
$$
                              2t+2k+tk .                            \tag{2}
$$
计入输入的数值可任意大。若两个端点族的真实坐标已经给出，另给的实数仍至少为 $tk$。由 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 消去输入即可，若少一个就得到 (1) 所禁的非零整式。需要覆盖全部允许的选路，不能在看到检验后只挑输出最容易预测的一份。

特别地，每个点除坐标外存 $a$ 个实数，每条末行另存 $b$ 个，$a,b$ 任意固定。端点对可共用两边的存储，不限访问其中哪几项。若能逐条预测整个 $G$ 中除至多 $m^{6-\delta}$ 条以外的三步路内部斜率，选 $t=k>a+b$，则 $ta+kb<tk$，矛盾。这里用到了每个端点的存储只计一次。
