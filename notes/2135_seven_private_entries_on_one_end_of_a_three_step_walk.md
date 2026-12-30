# 2135　三步路一端能同时查七项，另一端仍可查任意固定多项

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md) · [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md) · [有限核验](../experiments/handbook_20261223/overlapping_covectors_and_halving_on_a_path.py)

<a id="main"></a>

在 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#main) 的假设和精度下，将一端的三项改成**七项**，其余全部不变。即假设平面一般凸集弱网上极限主幂为 $3/2$，取早图上的三步路 $p,i,q,j$。给两端的真实坐标及各自一张任意实数表，一端每次至多查七项，另一端至多查固定 $d$ 项。固定公共参数组维数及局部量词数。存在 $C,\sigma>0$，各表长、公共组数至多 $m^\sigma$ 时，若
$$
            B=D^C(H+\log(2m))\le\log(1/\tau),\qquad D\ge2,\ H\ge1,
$$
则逐路另选表项、公共组及公式，将 $s_i$ 读到 $e^{-B}$ 的路至多 $m^{6-\sigma}$ 条。各整式总次数至多 $D$，对数系数和至多 $H$。代参后非零的一元式归一化小值检验同界。也可读 $x_q$。

**证明。** 沿反例列按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 固定表项、选简单端点关系并剥度。对偶后起点 $p$ 一侧使用至多七个数。把每对选中的斜率记作 $S(p,j)$。如果在起点选出 $k\le7$ 个标记 $U_p$，使 $(P,U_p)$ 按点避开短方程，则在固定 $j$ 后
$$
                             (P,U_p,S(p,j))
$$
仍避开短方程。用 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md#main) 取 $l=3$，因为 $2^3-1=7$。反向三步坐标与 $(P,S)$ 的换元及系数控制仍用 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1)。

所以当 $k<7$ 时，逐末行选最坏参数，按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s2) 的慢增选择，可用一条固定参照末行 $j_*$，在其满幂邻点上添入 $S(p,j_*)$，保持全局排除。只留这些点发出的端点对，重剥两端，仍为满幂。七次后，固定 $j$ 及其私表所查数据，两个点坐标、七个参照斜率和当前斜率共十项，只用点坐标、七个私数共九项和固定数据短读。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 投影，矛盾。$\square$

<a id="s1"></a>

## 1　八退化图

按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s3) 的清单约定，每条边的内部读数可改用斜率或第二点横坐标。任一固定简单二部图，只要每个含边子图都有度在一至八之间的点，所有顶点的两坐标和每边一个内部读数就共同避开短方程，计数尺度为 $m^{3|V|}$。特别可取 $K_{8,t}$，$t$ 任意固定。

照该节逐次删边。恢复被删边时，固定其余顶点及各边的清单序号，低度端另外至多七项，故本篇定理适用。八项这个界来自 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md#s2) 中比较两面旗的行空间。两批独立约束恰好填满可用列时，那里没有给出重叠。
