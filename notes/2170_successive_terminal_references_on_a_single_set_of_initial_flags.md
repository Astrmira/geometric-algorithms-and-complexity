# 2170　用同一批起始旗逐次选参照末行

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md) · [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md) · [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) · [有限核验](../experiments/handbook_20261223/marked_flags_minors_and_terminal_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　任意固定路长

使用 [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) 的 $H$、早图及有界向量 $Y_p=(P,U_p)$。从 $p$ 走 $l\ge2$ 步，**只要求前两面旗都在 $H$**，后面可以走原早图。固定最后的根以后，$U_p$ 和全部 $l$ 个非根位置的第一坐标一起避开短方程，尺度为 $m^{3+l}$。第一坐标在点上取横坐标，在行上取斜率。标记个数和 $l$ 都可任意预先固定。

两步用 [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md#s1) 的换元。每多走一步，把此前的路看作旧根上的记录，原有向量在固定旧根后已经避开短方程。用 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s2) 直接接入旧根第一坐标。记录数上界每多一步至多乘 $m^{1+o(1)}$，故对任意子族仍按上述总尺度估计。

特别是在三步路 $p,i,q,j$ 上，固定 $j$ 后
$$
                         (P,U_p,s_i)                                \tag{1}
$$
避开短方程，按 $m^6$ 计。这里把 $x_q$ 换成 $y_p\simeq b_j+s_j x_q+s_i(x_p-x_q)$。立即回退的路只有 $m^{5+o(1)}$ 条，余下用 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 的系数控制。条件是固定真实的末行标号，允许该行再给任意固定维实参数。

<a id="s2"></a>

## 2　可以选满任意固定多个参照

给任意 $m^{4-o(1)}$ 面旗组成的子图 $G$，$k$ 为固定正整数。从原图中预先删掉某些不准使用的三步路，总数至多 $m^{6-\delta}$，$\delta>0$ 固定。另有一个禁止末行元组集合
$$
             \mathcal B\subseteq J^k,\qquad |\mathcal B|\le m^{3k-\delta},
$$
$J$ 表示行标号集。允许 $\mathcal B$ 由全部真实数据决定。

可过子列，选互异末行 $j_1,\ldots,j_k$，元组不在 $\mathcal B$ 中，保留 $m^{3-o(1)}$ 个不同的点 $p$。给每个余点和每个 $j_r$ 选一条 $G$ 中允许的路 $p,i_r,q_r,j_r$，令 $S_r(p)=s_{i_r}$，使
$$
                      (P,S_1(p),\ldots,S_k(p))                      \tag{2}
$$
按余点避开短方程。检验可在这些选择以后再给固定维公共实参数。

**证明。** 先把重复末行的元组加入禁止集，适当减小 $\delta$。称长 $l$ 的前缀危险，若它有至少
$m^{3(k-l)-\delta(1-l/k)}$ 个禁止补法。长 $k$ 时要求至少一个禁止补法。稍减小起始 $\delta$ 使空前缀不危险。每个不危险的前缀至多有 $m^{3-\delta/k}$ 个危险下一项，由计数即得。

从没有 $S$ 项的点坐标开始，它们按点避开短方程。归纳中保留满幂旗集 $G_0\subseteq G$，所有点端都已选好旧路，(2) 的旧前缀按这些点避开短方程。用旧前缀作 $Y_p$，取 [2169](2169_two_steps_preserve_arbitrarily_many_marks_after_a_common_flag_restriction.md) 的子图 $H\subseteq G_0$，剥到两侧最小度 $m^{1-o(1)}$。全在 $H$ 内就有 $m^{6-o(1)}$ 条三步路，删掉事先规定的少量路及末行是危险下一项的路，不改主幂。

按 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 的六步计数，若每对端点有 $n_{pj}$ 条路，则 $\sum n_{pj}^2\le m^{6+o(1)}$。故只留每对一条，仍有 $m^{6-o(1)}$ 对。再剥到两侧最小度 $m^{3-o(1)}$，得到简单端点关系。

用第 1 节，(1) 在固定 $j$ 后避开短方程。按 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s2) 逐末行取最不利参数。对每个固定检验预算及参数个数，能取固定 $s,\eta>0$，使除至多 $m^{3-\eta}$ 条末行外，每行按门槛 $\exp(-MD^s)$ 命中的点至多 $m^{3-\eta}$。否则沿子列慢增 $s$，令损失指数趋零，得到合格门槛下的满幂命中。可取 $D\ge2$，故每个合格门槛最终都比这个固定门槛严格。让检验预算和参数个数的有限前缀增长充分慢，就能选同一条新末行，使 (2) 的新前缀按其邻点避开短方程。

在 $G_0$ 的更新中保留 $H$ 里以这些邻点为点端的全部旗。每点原有 $m^{1-o(1)}$ 面，故更新后仍有满幂旗。下一步的两端都能在这批旗中选。已经选好的路只须在原 $G$ 中，无须留在以后的子图。共做 $k$ 步即得。$\square$

<a id="s3"></a>

## 3　预删路径时可以限制每对的条数

由同一个六步计数，对任意固定 $\epsilon>0$，可事先删光原图中路数超过 $m^\epsilon$ 的端点对。总共只删 $m^{6-\epsilon+o(1)}$ 条。上节每对选一条的步骤还可以随意选，但须在当时的 $H$ 中选。只保留预选的一条可能恰好删光某个 $H$ 内的路。上节的固定幂删除条件避免了这个问题。
