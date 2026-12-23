# 1072　每撤一道分界就在原宽度档登记一次整批的入边费

2026-12-23 UTC · [两岸](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#bank) · [延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [原检验](935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md#tail) · [固定名单](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#main) · [墙上实交](1069_pair_scans_from_any_nonband_end_and_the_source_end_of_a_band.md#main) · [两头未知](1071_one_interior_crease_tests_both_unknown_blue_ends.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一次登记表

采用 1066 的长列曲面，以 838 的随机先后次序逐条加入红接触。优先数独立于全部几何资料。仍用 839 的延长树。下文上、下端和两个方向都计。写 $N=r^2+mp^3$，$W=2^i$，$i\ge0$。登记以下非负价格，均可加一。

* 拆开高度至少为二的旧块时，登记两道旧端的 1065 名单价，以及旧块和两个孩子的 $x$。宽度用旧宽。
* 归并一批时，两外端见证用批宽 $D$，内部每道待撤分界 $z$ 的见证用 $D+\delta_z$。各登记 1065 的名单价，以及适用时 1069 的 $\sqrt{M_\alpha}$。两端读法及常数种相关入射均可取。
* 每个蓝树节点 $I$ 登记 $x_I=x_{K[I]}$、$x'_I=x_{J_I}$，用宽 $D+h_I$，包括根和叶。
* **在每个待撤分界 $z$ 上再登记一份整批根矩形的 $x_K$，用 $D+\delta_z$，不挪到根的宽度档。**

设 $\mathcal P_i$ 为宽在 $[W,2W)$ 的登记项多重集，$s_i=\mathbb E|\mathcal P_i|$。

**定理 1。** 存在绝对常数 $c,C>0$ 使
$$
    \boxed{\displaystyle \mathbb E\sum_{y\in\mathcal P_i}e^{cy}\le CN .} \tag{1}
$$
特别是若一批有 $h$ 个叶，$h\ge2$，其 $h x_K^2$ 可按各实际登记档内的价格平方之和支付，常数不依赖 $h$ 及宽度。无需按 $x_K$ 改选多棵子树。

<a id="names"></a>

## 2　先对优先数积分

下面给出每种登记实际采用的端线记录 $q$ 及红位置。固定大表和 $q$ 的局部入射，沿所用真横线相邻的一行读位置。内部红分隔沿行直通且相异，见 [行内相异](842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#main)。两端记号可翻转。

1. 红拆取旧块一端的 838 见证。所需位置为旧两界 $l,f$ 和新缝 $e$。因至少两行，紧邻的内部蓝接触配对已经保留，故 $l,f$ 都是已入场的红接触。若旧宽 $w$，必要事件是二者先于 $e$ 而另 $w-2$ 个内部红位置晚于 $e$。概率为 $2/[(w-1)w(w+1)]$。
2. 批根取一端的 838 见证。以 $e$ 右边为例，所需位置为 $e$ 和已入场的右界 $f$。必要事件概率为 $1/[D(D+1)]$，因 $D-1$ 个内部位置都晚于 $e$。
3. 对分界 $z$ 取其左方蓝接触原端见证 $q_z$。从那里到 $e$ 有 $\delta_z$ 列，从 $e$ 到 $f$ 有 $D$ 列。$f$ 早于 $e$，两开区间中 $w-2$ 道分隔都晚于 $e$，其中 $w=D+\delta_z$。概率为 $1/[(w-1)w]$。两个孩子的 $h_I$ 都恰为 $\delta_z$，即使与旧端平局也取 $z$。因此非根节点的 $x,x'$，分界本身及新增的整批检验**共用**这两个红位置与这一次必要事件。

使用两端价格时对所用那一端作上述计数。对红拆的三个检验任选同一端。自然端若有若干旧见证，事先规定取法即可。对固定 $q$，第一种有 $O(W^3)$ 个位置元组，后两种各有 $O(W^2)$ 个。实际一次序中给定位置只用常数次。即使多个不同高度都可能出现，在 $e$ 切到给定行的这一侧只有一只该旧块或一批。$z$ 则由给定真线、入射和 $e$ 处的单位确定。因此每个端见证在每档的条件期望登记次数为 $O(1)$。先给几何表，端价格与 $M_\alpha$ 已经固定。由 1065、1069 得这些项的 (1)。

<a id="tail"></a>

## 3　补回时不保留排列或树

对其余价格，用 $d=3,2,2$ 表示上述三种名字使用的红位置数。给定大表，对 $q$、入射、位置元组和检验类型去重，计其中在**某个**次序里会给出 $x\ge u$ 的名字。期望数至多
$$
                       C N W^d \exp(-u/8).                         \tag{2}
$$

确实，每个名字先选一个成功代表。按 1066 和 1057 只删纯，保住 $q$ 及所用红位置上的原列和侧墙，包括其主人，必要时同保相接的列。原端若在已删单格上仍保其入射。不要求所有中间格或分界都成功。联合保留率有绝对正下界。

在小表的全部候选记录上读回。由 1067，沿给定真横线向指定侧微移，穿过至多 $2W+O(1)$ 个旧列只需读 $O(W)$ 个开格区间，每次只取进出侧。见证端自己的墙已知，非根延长矩形不多选一个位置。小表期望有 $O(N)$ 份起点，故有 $O(NW^d)$ 个候选。大表保留成功的不同名字映到同一小表名字时只有常数重数。墙上交点、真横线及入射指定了大表相应的红位置，沿给定侧紧接同一高度的格唯一，端线记录按位置及入射取，重复的选择证据不分名。

此时要检验的两道红支撑已知。旧块、孩子、各节点或延长节点都已知一条贯穿真蓝端。分界 $z$ 在整批根的情形则只给出了**内部**蓝线。其从 $q_z$ 到 $e$ 的一段在根外，可沿同一真间隔直通。由 1071，小表无须知道另一端或整个批次，只须对两半各试一份固定名单。与保留率合计即得 (2)。

最后固定大表。在任何高度实现上，实际登记须满足第 2 节的次序条件。同一名字所涉红位置之间，沿指定一行的原分隔固定，故即使取并也只乘一次 $O(W^{-d})$。对 (2) 乘此因子，求和得尾界 $CN\exp(-u/8)$。积尾给出 (1)。最后一款按 $h\le2(h-1)$ 即得。$\square$

<a id="english"></a>

## English proof

Register the old ends of a red split and all three rim tests at the old width. In a blue batch register the outer ends at its width, each divider at the width plus the distance to its original contact end, and each node's two rim tests at its extended width. Include the available square roots of the wall pair prices. At every divider add one copy of the **whole batch** rim test at the divider's width.

The necessary orders of the three red positions of a split and the two positions of a root or a divider have probabilities $O(W^{-3}),O(W^{-2}),O(W^{-2})$, respectively. In the last case all the internal positions both before and after the new wall are later than it, and the far wall precedes it. The two children have this same extended width. Given the actual table each fixed end therefore has bounded expected registration count in a dyadic scale.

For a rim test choose one successful representative of each possible name before hiding half the pure labels. Retain the record and the constantly many specified wall incidences. A small table reads only entering and exiting sides along the true crease, by Note 1067. Thus $d$ red positions give $O(W^d)$ tuples per record. Note 1071 applies even when only the removed divider in the interior of the whole batch is given. The expected number of successful names above threshold $u$ is $O(NW^d e^{-u/8})$. Multiply by the order probability for the fixed positions and integrate. The leaf count of a nontrivial batch is at most twice its number of dividers.
