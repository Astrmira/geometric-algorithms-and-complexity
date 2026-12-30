# 2114　同一树根下重复取分支，叶标记所需的实数个数随深度翻倍

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md) · [2112](2112_four_step_transport_of_point_marks_with_two_free_references.md) · [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md) · [有限核验](../experiments/handbook_20261223/variable_references_and_independent_leaf_counts.py)

<a id="main"></a>

在 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的图中给一侧的标号附有界实数 $u$。假设在可用的 $m^{3+o(1)}$ 个标号上，标号的两坐标和 $u$ 避开短方程。以下只限制树叶属于这些标号，允许内部顶点和叶在原图上碰巧重合。

<a id="s1"></a>

## 1　一条固定的树

$T_1$ 是一个中心和两个带标记的叶。若已有 $T_d$，令
$$
                   r_d=1+2^{d-1}.
$$
在新根下接 $r_d$ 份 $T_d$，各用一条边连到其原根，得到 $T_{d+1}$。写 $e_d$ 为边数。取任意 $m^{3+e_d-o(1)}$ 份保边映射，按全部位置计。树坐标如 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md)，固定取每个非根点的横坐标和每个非根行的斜率。

**定理。** 对每个固定 $d\ge1$，可过子列，留满幂的映射，指定 $r_d$ 个不同叶位，使根的两坐标、全体树坐标及指定的 $r_d$ 个标记一起避开短方程。特别是即使可逐项更换公式，在给定根的两坐标、全部树坐标和固定维公共参数后，要同时短读所有叶标记至可忽略误差，逐树另给的任意实数至少要有 $r_d$ 个。

前三层的 $(e_d,r_d)$ 依次为 $(2,2),(6,3),(21,5)$。第三层一共十二个叶位。

<a id="s2"></a>

## 2　归纳中怎样算一个新分支

第一层就是 [2110](2110_two_scalar_marks_on_a_row_and_their_directional_derivatives.md#main) 至 [2112](2112_four_step_transport_of_point_marks_with_two_free_references.md#s5)。两叶映到同一个点的记录至多 $m^{4+o(1)}$。在使用该结论时，可先把可用标号上的三元组按旗计重，每个标号的度数是 $m^{1+o(1)}$。

假设已知第 $d$ 层。新根称为行侧，原根称为点侧，必要时对偶。写 $r=r_d$。依次处理 $r$ 个分支。每一步都只给已处理部分选独立的标记，保留所有位置的原记录供下一步。若一组 $k$ 条边的已读连通子树有满幂原记录，则其限制至少有 $m^{3+k-o(1)}$ 份，因为每份最多补 $m^{e_{d+1}-k+o(1)}$ 种。反过来，如果只在限制上选出了满幂的好记录，需要留意它们的补法是否够多。每次应用归纳或选坐标前，先删补法低于当前平均下界四分之一的限制，所余每份都有 $m^{e_{d+1}-k-o(1)}$ 个补法。选后再补回。要对单独一个分支用归纳时同样处理。整个过程只有固定次。

第一支中可独立保留至少 $r$ 个叶标记。由归纳先在原根及其树上取它们，再加新根的第一坐标，仍避开短方程，见 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 第三点。从原根两坐标和新根第一坐标换到新根两坐标和原根第一坐标，是截距与纵坐标之间的可逆多项式代换。双向代换后系数和至多放大 $\exp(D^{O(1)})$，真实误差 $O(\tau)$，故结论保持。以后若需要只取其中一部分标记也可以。

设已读分支在新根上给出 $b$ 个独立标记。新添的分支从其原根起单独取 $r$ 个独立标记。旧、新两份限制用到的记录在根之间组成满幂的记录对。先把新分支根的第一坐标和其树坐标加到旧数据，仍独立。若能再加入至少一个新标记，计数就增加一。若一个都加不进，则按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的逐项选择，可以在满幂子族上从旧数据及刚加的坐标短读全部 $r$ 个标记。应用 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s1) 式 (2) 得
$$
                                 b\ge2r-1 .                         \tag{1}
$$
这里两端的标记排除性质在任何后续满幂限制上保持，按对计重时用每份记录的补法上界即可。

所以在 $b<2r-1$ 时每支至少再加一项。从第一支的 $r$ 起步，到第 $r$ 支已有至少 $2r-1=r_{d+1}$ 项。提前达到时，剩下的各支也要按 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 添完树坐标。逐支固定新根，在新根给前面全部数据作任意私有参数，按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的计数即可。证毕。

**一个输入数上的区别。** 本结论不是说树上不同位置的标号必须独立抽取。给定的映射族可以删到只剩 $m^{-o(1)}$ 的比例，也能先看数据再选每份公式。结论对固定树成立，没有把 $d$ 取为随 $m$ 增长的函数。
