# 1206　很大室直接按标号封顶时，另省去哪些情形

2026-12-24 UTC · [局部表](1203_using_only_local_active_labels_and_paying_quadratically_for_new_flags_at_merged_seams.md#local) · [窗壁平方和](1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md#moment) · [当前系数](1205_only_the_line_column_can_still_amplify_an_unpaid_proper_flag.md#gap) · [English proof](#english)

<a id="main"></a>

## 1　顶点主要在窗壁上时

在 1205 中记 $w=s^{1+\kappa}$。只看 $v>w$ 的室，仍以线性大小按旗标填充。取 $C$ 来自 $Q$，写 $x_Q=qR_Q$。令 $z_Q$ 为 $q$ 乘以组成 $Q$ 的各旧单形的真实边界面数之和，按组成单形重复计。更精确地，也可只数在各组成小格**闭包**上出现的实际边界面，只要计重。以下使用前一种定义。于是
$$
 \qquad x_Q\le z_Q,\qquad \sum_Q z_Q\le C_d(1+\lceil b^2\rceil)^dY_1 .
                                                                    \tag{1}
$$
第二式用每只旧格所遇的 $Q$ 数。对任何充分近的下一输入，进入 $Q^\circ$ 的每张实际边界面在当前输入中必遇某一组成旧单形的开部。故下一输入在该 $Q$ 中每只开输出单形的任一局部量满足
$$
                         Y'_j(\Delta)\le C_d\min(1,s z_Q).      \tag{2}
$$
第一项用恢复的配额，第二项先取母标号的真实边界面，其他 $j-1$ 位仍用配额。

**引理 1。** 所有 $v>w,\ v_o\ge v/2$ 的室，对任一级新局部量的合计期望除以 $s^{d-1}$ 后，至多
$$
                              s^{-\kappa+e}Y_1 .                \tag{3}
$$
给定第一批，在每只 $Q$ 中用 1204 式 (2) 第二行的逐窗证明。它给出 $s^{d-1+e/3}/w$，只须按 1205 的次序先取小的 $\beta$。乘 (2) 中的 $C_d s z_Q$，再由 (1) 即得。这个上界并未使用全部空间的 $F$。

<a id="new"></a>

## 2　至少有一个全新顶点时

如果有一个全新顶点是实际的 $d$ 重交，则按 1204 式 (4) 中真实交部分的概率计。整室按最大可能填充数收费，再乘 (2) 中的常数，就只需 $B_smp^d$。这里不需要估计其余顶点。

若有一个全新顶点是虚的，则产生它的路径必须抽中过一位进入原窗但在该顶点缺席的标号。沿用 1202 中的连线，这一位至少有一张边界面进入 $Q^\circ$。给定第一批，此类事件在 $Q$ 中发生的概率至多 $B_s z_Q$，已包括条件化的代价。乘输出数上界及 (2)，得到每窗期望至多 $B'_s z_Q^2$，不需要两个因子相互独立。

在没有 $x_P>\theta$ 的组成格时，$z_Q\le D\theta$。对这些窗求和，归一化后至多 $B_s\theta Y_1$。在其余窗中 $Q=P$ 为一只未动的禁用单形。按 1204 式 (7) 对这些窗单独求和，得归一化费用至多
$$
                        s^{-\kappa+e} F_{>\theta},\qquad
             F_{>\theta}=\#\{P:x_P>\theta\}.                     \tag{4}
$$
这里禁止合并的其他原因不必计入 $F_{>\theta}$。

<a id="table"></a>

## 3　替换量

在 1205 式 (1) 的各截面行中，来自最大阈值段的 $s^{-\kappa+e}F$ 因而可以改成
$$
 \boxed{\min\big\{s^{-\kappa+e}F,\;
      s^{-\kappa+e}(Y_1+F_{>\theta})+B_s\theta Y_1\big\}}          \tag{5}
$$
并把真实交费用列入已有的 $B_sU$。常数可用原先 $e/10$ 的余量吸收。还可对 (4) 使用 $\theta^{-1}Y_1$，但会丢掉这项只在高边界质量格出现的条件。

这让直接由 $F$ 付费的困难同时带有三个限制。旧单形的真实边界质量超过 $\theta$，没有与别的旧格合并，且该室超过一半顶点为全新顶点而没有全新顶点为真实公共点。还有从直线列回到较低编号的代价，故 (5) 单独没有闭合收缩。

<a id="english"></a>

## English proof

Bound the future mother-rim mass in a parent by the sum $z_Q$ over its constituent old simplices. Other labels in a future simplex are counted by its quota. This gives (2). For window-dominated cells, multiply the better tail of Note 1204 by $s z_Q$ and sum using bounded multiplicity. A single true all-new vertex pays for the whole cell as an external term. A false all-new vertex requires sampling a label with a physical rim in the parent, at cost $O_s(z_Q)$. Combining this with (2) gives a quadratic charge. On parents made from low-mass simplices this sums to $O_s(\theta)Y_1$. Every remaining parent is a single old simplex above the rim threshold. This proves (5).
