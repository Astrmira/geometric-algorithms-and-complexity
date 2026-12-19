# 745　有公共折线的任意路径，对面的整条蓝边不再收复用费

2026-12-19 · [English proof](#english) · [极值树](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#steps) · [档](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#ties) · [两边](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#main) · [起步](742_reading_a_transversal_in_every_opposite_run_even_at_a_singleton.md#main) · [共同换面](744_two_starting_records_price_all_common_switches_of_the_actual_input.md#main) · [负端](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph)

<a id="main"></a>

## 1　只剩同一个方向穿过两道红弦的标签

采用 633 原长列，不作额外截短。先取 719 中整条路径有公共严格内部折线的分支，整条作一组。允许端点序列任意折返，任意并列，任意宽块。每棵树的节点 $X$ 都取 719 的终图 $V_X$。以一棵树为例，从起步端 $t=t_X=\min_X b_i$ 向反端 $s=s_X=\max_X a_i$ 读。另一棵交换。记 $x_X$ 为 719 的原边项，$\omega$ 为非真面的实际接触权，$N=r^2+mp^3$。

令 $H_X$ 为以下非真面的权和。

* 实际接触 $V_X$，且没有自己的原边碰 $Y_X=[V_X,U]$。
* 支撑面沿整道 $t$ 严格高于真高度，沿整道 $s$ 严格低于真高度。

该批面从左红弦实际穿到右红弦。$s$ 只在本矩形宽度内使用。对两条外墙，在对岸取 742 的起步，令 $k_X$ 为读过 $s$ 后较短的剩余上片数。可以在常数种事先允许的停法中取最小，只用仍能读过 $s$ 的停法。也可使用第 3 节所述的其他起步。

**定理 1。** 有非负量 $Z_X$ 使
$$
 \boxed{\displaystyle
     \mathbb E\sum_X e^{cZ_X}=O(N),\qquad
     \omega(s)\le Z_X,\qquad
     \omega(V_X)\le Z_X+\min\{H_X,\ C k_X,\ C_{j(X)}\}.}         \tag{1}
$$
$C_{j(X)}$ 为 719 中任取的反端见证价。相应余层和中间部分的期望切割规模为
$$
          O\left(N+\mathbb E\sum_X
                          \min\{H_X^3,k_X^3,C_{j(X)}^3\}\right). \tag{2}
$$
特别是若各节点能在一条起步上于 $s$ 后常数片内停下，便达目标阶，即使同一个 $s$ 在任意多的节点中使用。也只需 $\mathbb E\sum_X k_X^3=O(N)$。这与按反端见证的复用次数计费是两个不同条件。

<a id="depth"></a>

## 2　扩大后在轴上仍能分档

先看节点矩形的**外墙**。紧邻矩形却不在 $X$ 的块若有，其上端不高于 $t$。如果恰到 $t$，就用该块紧邻外墙的原列端线。如果更早结束，$t$ 前最后一行在这道墙上外露，可用那一行对岸的单格端线。路径的真正外端也用对岸单格。两种情况下，整段 $[s,t]$ 都在外侧对岸的一排中，见 641 第 3 节。在 $t$ 起步，不要求在 $s$ 也选中了端线。因此可把 741 的两张图放在 742 指定的截线上。$s$ 为真换面，对岸在两交点处有普通延续，换面后至少读到一片。

按 $2^j\le|\{i\in X:b_i=t\}|<2^{j+1}$ 分档。由 712 第 2 节，每档节点数期望 $O(2^{-j}N)$，在每条 $t$ 轴上原闭段覆盖重数有绝对界。这里即使空批也照计。确实在同一末行单位上，同轴且嵌套的二次使用须将并列数至少减半。不同局部入射只有常数种。不同方向分开。

**扩宽后的区间仍有界重。** 固定轴上一个一般点。若在某次新增的外条中，紧贴真交段的指定高度扇区就给出一只唯一的对岸开格和紧邻的常规片。该片在 $t$ 上的整段两端给出原墙的至多两种位置。沿一条轴本次只扩入一只相邻片，不能越过它的另一侧。每个原墙位置只有有界多条同档原区间到达。端点处取左右极限，区间均有正长度。这证明了 744 所需的条件。

故每档的 $A_{\alpha\beta}+B_{\alpha\beta}$ 有期望 $O(N)$ 的指数和。两外侧在 741 中所需的 $p u_{Q_j}$ 以及 $\omega(\widehat t)$ 由 742 式 (2) 支付，每份起步在本档只用有界次。$x_X$ 的指数和由 719 第 2 节给出。上述量逐项相加，先以凸性统一指数，再减半指数，对每档用柯西不等式，得 $O(2^{-j/2}N)$。求和后仍为 $O(N)$。

<a id="extra"></a>

## 3　读到一处短尾即够

以上各价之和支付 $\omega(s)$，由 741 式 (1) 与 744 的 $A_{\alpha\beta}$ 直接得到。用同式和 $B_{\alpha\beta}$ 再加 $C k_X$ 即支付 $\omega(V_X)$。还可在放大的 $t$ 区间内选任意一份 742 的起步 $\gamma$，要求依次读出相同的支撑，直到 $s$ 的对应换面及后一小片。允许在本节点内指定一只长列自身的 $t$ 端线。742 的读法在原列自身同样适用，因为普通的入射和排内行段已经给定。以 $\alpha$ 为左侧探测点，有
$$
     w(D_\alpha)\le w(D_\alpha\setminus D_\gamma)+w(D_\gamma).
$$
对 $\alpha,\gamma$ 用 744，两项扣除 $C k_\gamma$ 后的正部可付，其中 $k_\gamma$ 为 $\gamma$ 的尾长。新起点对区间包含在原扩宽区间内，仍有界重。因此可以看完全部记录后，每个节点选尾长最小的一份，取同点时直接用原两份起步即可。无须将所有可选第三份的数目乘入上界。

再在原矩形内去掉原边与两条蓝边接触，按 740 第 2 节余下标签横穿两红侧。若 $t$ 负，710 第 3 节用本次止块的 $t$ 端价 $C'_X$ 支付。若 $s$ 负，正是 $H_X$。同一证明在 $s$ 端用 $C_{j(X)}$ 则支付这一项。$C'_X$ 在每棵树中每块仅付一次。合并三种上界，吸收前面各项的常数倍为 $Z_X$，得到 (1)。按 719 第 3 节，接批、红拆及移交只把终图用常数次，其余费用均在 $O(N)$ 内。故得 (2)。$\square$

<a id="scope"></a>

## 4　用于一般分组时的范围

可以在 673 的任意分组中对满足下列条件的节点使用 (1)。在两条外墙上，$t$ 都恰为对岸对应排的一条端线。各组在同一行上的开部不交，同档深度证明不变。其余节点沿用 719 的 $C_{j(X)}$ 项。特别是人为分组切在一条长接触中间，邻块还在 $t$ 以外继续时，不能自动把这个边界当成单格端。

即使整条路径有公共折线，(1) 也未给出所有 $k_X$ 的立方和。两侧同向横穿时差集可以为空。还要给这部分另找估计，不能把 744 对所有换面的差集控制当作全部接触数的控制。一般分叉、环和高维原题也仍开放。

<a id="check"></a>

## 5　独立有理数复核

[复核程序](../experiments/verify_common_switches_and_extended_roofs.py)在 22 组三图中逐一枚举七个标签的全部观察结果。以每条支撑的有效区间直接重建包络，核对 2,557 个共同换面。其中 1,478 次三张图尾长不同。差集、负号和短尾名单分别检验 7,490、1,580、28,457 次非空放回。包含 6,607 次从竖切标签、4,448 次从上下封口标签读到放回者。另查 111,104 次封口基充要条件、18,202 次反向包含和 34,226 次保留竖切下的最大名单。

对空间四角图另用重心坐标比较 2,160 处扩宽前后高度及 11,205 次旧图平面接触，用 3,811 组没有起端接触的符号核对奇偶性。有限检验不包含整个空间抽样、端线保留率和路径总费用的渐近证明。

<a id="english"></a>

## English proof

Use the original columns of 633 without further trimming. Consider whole path components having a common strict interior fold. Use one group for each path, with both median trees of 719. Endpoint sequences may reverse arbitrarily and ties and block widths are unrestricted. For the upper tree read from $t=\min_X b_i$ to $s=\max_X a_i$ on a node $X$. Reverse the roles for the lower tree. Use the terminal graph $V_X$ of 719.

Define $H_X$ as the weight of actual contacts with $V_X$ having no input edge in $Y_X$, strictly positive height difference along all of $t$ and strictly negative difference along all of $s$. These cross both red sides. The blue sides here are local to the rectangle. Use the two probe records of 742 on the opposite banks of the outer walls. Let $k_X$ be the smaller number of upper pieces remaining after $s$, allowing the prescribed stopping versions that still reach a succeeding piece. Additional starts as below can reduce this minimum.

Then (1) and the cutting bound (2) hold, with the opposite witness price of 719. In particular it suffices to have $\mathbb E\sum k_X^3=O(N)$ even with unbounded reuse of individual opposite witnesses.

**Proof.** Each neighboring block outside $X$ ends at or before $t$. In the tie case take its own selected end on the adjoining column. Otherwise the last row before $t$ faces a deleted singleton there. The true outer ends of the path also have such singletons. The whole interval from $t$ to $s$ lies in a single run on the opposite side by Section 3 of 641. No selection at $s$ is required. Use the two designated probes of 742 and extend as in 741. Both switches at $s$ are ordinary with a succeeding piece.

Group nodes by tie multiplicity in $[2^j,2^{j+1})$. By 712 the expected count is $O(2^{-j}N)$ per level. The original closed intervals on each $t$ axis have bounded depth on that level, including nodes with empty batches. Indeed nested uses of the same last row unit and end fold at least halve the multiplicity.

The enlarged intervals still have bounded depth. At a general point of an added part the local sector immediately next to the true fold determines the opposite open cell and adjacent regular panel. The original wall can only be at one of the two ends of the panel on this fold. Each such position belongs to boundedly many original intervals at this level. There are boundedly many local sectors. Handle endpoints by one-sided limits.

Consequently 744 pays for the two maxima with an expected exponential sum of order $N$ per level. The input-edge counts of the two added cells and the extended starting fold have the same bound by (2) of 742, since each probe is used boundedly often per level. The original edge list is paid by 719. Combine by convexity, halve the exponent and use Cauchy–Schwarz with the level count to get $O(2^{-j/2}N)$. Sum over the levels.

The first maximum of 744 and (1) of 741 now pay for $\omega(s)$. The second maximum with $C k_X$ added pays for $\omega(V_X)$ with the same other charges. One can also choose any start of 742 in the enlarged interval which reads the same support prefix through the switch corresponding to $s$ and its succeeding piece. This includes the selected $t$ end of an original long column in the node, since the source reading of 742 needs only the given ordinary switch and the run. For the left start $\alpha$ and such a start $\gamma$, use the inequality displayed in Section 3 and apply 744 to that subinterval. Its depth is still bounded. Thus the shortest of all eligible tails can be used after seeing the data, choosing only one additional start per node.

On the original graph remove the original edge list and contacts at either blue side. All remaining triangles cross both red chords by 740. With negative sign at $t$ use Section 3 of 710 on the stopping block. Its price is paid only once per tree. The rest give $H_X$ and can also be paid by the opposite witness price. Combining the bounds gives (1). Section 3 of 719 uses each terminal graph boundedly many times and pays the other parts separately. This proves (2). $\square$

With the general groups of 673 the same conclusion applies at nodes where both opposite runs have an end at $t$. Different groups occupy disjoint open portions of the row. Retain the bound of 719 on other nodes. An artificial boundary inside a continuing contact does not automatically give a start. Even for whole paths the cubic tail sum is not proved in general, and two identical crossing lists can have large common depth. The general branching and cyclic cases and the higher-dimensional question remain open.

The rational checks in Section 5 enumerate all observations of seven labels on 22 triples of charts. They test common switches, reinsertion, terminal bases, reverse scans and stability of the maximizing list under deletion of cuts. Separate barycentric and sign tests check the extended graphs. These finite checks do not establish spatial retention probabilities or asymptotic cost bounds.
