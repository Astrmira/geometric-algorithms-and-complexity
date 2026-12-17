# 410　只数单张面上由指定子族承担的边

2026-12-17 · [English proof](#english) · [原串出现次数](406_local_clique_costs_for_third_order_sequences.md#weighted) · [面边界](407_single_faces_charged_by_actual_intersecting_cliques.md#main) · [固定份数叠加](183_dominating_segments_and_single_face_complexity.md#overlay)

本篇给出只用开边分离的另一种推导。[345](345_counting_old_sides_after_new_segments_are_added.md#main) 已有旧面项系数为一的估计，[346](346_sharp_weighted_combination_for_a_single_segment_face.md#main) 已有式 (3) 及权重版本。[348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) 进一步允许分数覆盖。下面的开边论证保留各次出现的方向，方便与交替团合用。

<a id="main"></a>

## 1　删去其余段，再回到原面

平面中有限一般位置线段族 $S$，$B\subseteq S$，$A=S\setminus B$。对同一参考点 $q$ 记 $F$ 和 $F_B$ 为全排列及只保留 $B$ 时含 $q$ 的开面。复杂度计有向边，桥可计两次。$c(F;B)$ 专数全排列的 $F$ 上落在 $B$ 中的有向边。则
$$
              \boxed{c(F;B)=O(c(F_B)+|A|).}                              \tag{1}
$$
这里无需计算只保留 $A$ 时的面。即使 $A$ 自身贡献超线性，混合横穿在 $F$ 上的出现次数仍由 (1) 控制。

**证明。** 在每个交图连通分支单独取含 $q$ 的面，全部 $F$ 边界只能从这些游走中选取。各分支上用 [407](407_single_faces_charged_by_actual_intersecting_cliques.md#main) 的三阶序列。对 $A$ 使用普通有向副本。对于 $B$ 上每次出现，另外标出它所属的 $B$ 排列的开边。因为该侧可从 $q$ 在全排列相应分支面中到达，先在该分支中删去 $A$，所得开边接触相应的 $B$ 面。

这里处理其他分支造成的遮挡时，只保留**原来就在 $F$ 上**的分支侧。具体地，球面上的一个连通嵌入图的每张面是一只开盘。其余有限个互不相交的连通分支全在这些面的内部。若它们把 $q$ 与这条边界圈隔开，$F$ 不用该圈上的任何一条边。否则该圈上的全部有向边都接触 $F$。可沿贴着该圈的细带走通，带内没有其他分支。故只需取实际接触 $F$ 的分支，并且它们上面用到的每条 $B$ 开边在全体 $B$ 中仍接触 $F_B$。同一条 $B$ 开边只属于一只原分支。

只读 $B$ 的出现，沿用所在的 $B$ 开边作为字母，暂时忘掉原段的方向及切开副本。压缩相邻同字后，**没有四次交替**。确实，两条不同的 $B$ 开边内部不相交，即使有公共端点也一样。在每条开边内部连接所选两个出现，所用闭子段离两端均有正距离，因此可以在互不相交的细管中连接。按 407 的边界圈论证，端点不可能交错。故压缩长度按二阶序列界至多是用到的 $B$ 开边数的两倍。

要回到原有向副本的压缩序列，每串相同 $B$ 开边只能涉及同一原段的至多四个副本。对这些副本的投影仍无五次交替，故这一串在按副本压缩后至多有常数项。于是各分支按副本压缩后的 $B$ 投影总长为 $O(c(F_B))$。由 [406 式 (3) 的证明](406_local_clique_costs_for_third_order_sequences.md#weighted)，还原未经压缩的 $B$ 次数至多额外付每个 $A$ 副本两次。合计得 (1)。每个混合角接触一条 $B$ 边，一条有向边只有两个端点。$\square$

<a id="ordered"></a>

## 2　各组的单面代价只加一次

将线段任意分成非空组 $B_1,\ldots,B_h$。令 $c_j=c(F_{B_j})$。有
$$
      c(F)=O\left(\sum_j c_j+\sum_j(j-1)|B_j|\right).                      \tag{2}
$$
在原串上用 [406 式 (4)](406_local_clique_costs_for_third_order_sequences.md#weighted)。每个压缩投影按 §1 的开边论证控制，得到 (2)。由于一个部实际在这些原串中出现的原段数也至多 $c_j$，第二项里的 $|B_j|$ 还可换为 $\min\{c_j,|B_j|\}$。按部号再分级得
$$
      c(F)=O\left(\sum_j \mathcal A(j)c_j\right).                   \tag{3}
$$
任意排序都可，因此在 (3) 中宜按 $c_j$ 递减排列。将 $\mathcal A(j)=a$ 的部合成第 $a$ 批，把 (2) 用于以批为单位的有序分拆，第二项按实际在原串中出现的段数计算，每批这个数至多为批内各原组 $c_j$ 的和。批内按[单面叠加定理](https://arxiv.org/pdf/2512.11445#page=4)需 $O(a\sum c_j)$，因为批的组数至多该批最大的组号。也可直接用 §1，先标出每组的开边，每条开边只用常数个原有向副本细分标号。每组中不同开边不可能四次交替，各批的副本团数至多四倍组数。对一批的压缩投影，细分副本不能缩短它。对细分后的串作相邻压缩，五次交替若涉及不同原副本就已在原串出现，若来自同一副本上的不同开边则连四次交替也没有。故 [406 §1](406_local_clique_costs_for_third_order_sequences.md#main) 的统一团界同样给出所需的批内估计。

(1) 可以对**看过样本以后**指定的子族使用。只要有该子族单面界，就能在原排列上控制所有含它的换线，这一点允许把轻的一部分从真实换线表中删去。

<a id="english"></a>

## English proof

This is an alternative open-edge proof. [345](345_counting_old_sides_after_new_segments_are_added.md#main) already gives coefficient one on the old face term, [346](346_sharp_weighted_combination_for_a_single_segment_face.md#main) gives (3) and its weighted version, and [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) treats fractional covers. The argument here keeps the oriented occurrences for use with alternation cliques.

In an arrangement of finitely many segments $S=A\sqcup B$ in general position, take the face $F$ at $q$ and the face $F_B$ at the same point after deleting $A$. Count oriented edges with bridge multiplicity. The number of uses on $F$ supported by $B$ satisfies
$$
                     c(F;B)=O(c(F_B)+|A|).
$$
No complexity estimate for a face of $A$ is required. Each mixed corner of $F$ is incident to a $B$ edge, with two ends per use.

Work on the sphere in the face of $q$ of each connected component separately. For such a component either its whole relevant boundary walk is incident to $F$, or no part is. In fact a thin collar along the boundary circle of the thickened component is connected on that face side and misses the other finitely many disjoint components. Keep just the walks incident to $F$ and use the order-three words of [407](407_single_faces_charged_by_actual_intersecting_cliques.md#main). For each use on $B$ record also its containing open edge of the arrangement of $B$. This edge is incident to $F_B$ by deletion. An open edge belongs to only one original component.

Project onto $B$ and temporarily keep only these open-edge names. There is no four-term alternation on distinct names. Two distinct open edges have disjoint interiors, even if they share an endpoint. Connecting two selected ports on each takes only compact subsegments inside these interiors. Use disjoint thin tubes on the graph side of the boundary circle as in 407. Their ports cannot interlace. Thus after compressing constant runs the length is at most twice the number of distinct names, by the order-two bound. Within a constant run the original symbols belong to at most four oriented copies of one segment. With five-term alternations forbidden this contributes only a constant after compression by those copies. The total length of the compressed projections in the original symbols is therefore $O(c(F_B))$. The gap argument of [406, (3)](406_local_clique_costs_for_third_order_sequences.md#weighted) restores the raw count with at most two extra occurrences per copy from $A$.

For any ordered partition into $B_1,\ldots,B_h$, put $c_j=c(F_{B_j})$. Apply [406, (4)](406_local_clique_costs_for_third_order_sequences.md#weighted) to the original walks. Each part uses at most $\min\{c_j,|B_j|\}$ distinct original segments on these walks. We obtain
$$
         c(F)=O\left(\sum_j c_j+\sum_j(j-1)\min\{c_j,|B_j|\}\right).
$$
Grouping indices by $a=\mathcal A(j)$ gives $c(F)=O(\sum_j\mathcal A(j)c_j)$ in any order. Indeed, apply the ordered argument by batches. For each batch the number of original segments used is at most the sum of its individual $c_j$. Its compressed projection costs $O(a\sum c_j)$ by the [single-face combination bound](https://arxiv.org/pdf/2512.11445#page=4) and the open-edge argument. Alternatively refine each oriented symbol in the batch by its open edge in the individual group. After compression a five-term alternation on distinct original symbols would already occur in the original word, and different open edges within one group cannot alternate four times. Thus there are at most four symbols per edge and a clique size at most four times the number of groups in the batch. Refining cannot shorten a compressed projection. The uniform bound of [406](406_local_clique_costs_for_third_order_sequences.md#main) gives the same estimate. Ranking by decreasing $c_j$ minimizes this last upper bound.
