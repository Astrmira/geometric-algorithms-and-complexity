# 871　按来源距离归还原列，避免跨过更近的缺口

2026-12-19 · [English proof](#english) · [整组归还](853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#main) · [按距离](839_extending_merge_intervals_by_a_variable_distance.md#order) · [端点延长](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#extend) · [图权与读回](870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#price)

<a id="main"></a>

## 1　何时能把相邻段并起来

取 869 的开缝和 870 的 $a_D,M$。在一组 $G$ 中列出原端和各新端，按从下向上的顺序记为
$$
                 t_0<t_1<\cdots<t_h .
$$
两原端距离为零。每道内部分界 $t_i$ 带距离 $\lambda_i\in[1,S]$。若有内部线，先取全体内部分界中距离最小者的**中位**为分界，将两边递归处理，然后再并两边。无分界时为叶。这样在归还时会先撤掉子树中较远的线。

**引理 1。** 每个节点区间 $[t_l,t_r]$ 中，每条内部分界的距离至少是 $\max(\lambda_l,\lambda_r)$。故该节点四角图有 870 的端价界。

**证明。** 根节点满足。选中一条内部最小线后，它的距离不小于两个端点的距离，其他内线都不小于它，故两孩子继续满足。原配对中属于这一区间的每条横线，要么是列出的内线，要么距离无穷。用 869 推论 2 和 870 推论 2。$\square$

没有要求任意一棵按总段数二分的树都有这个性质。例如距离依次为 $3,1,3$ 的三道内线，一旦仅留下两道距离三的线夹住中间的一道距离一，就不能对这个区间直接用推论 2。

<a id="sum"></a>

## 2　同距离再平衡

在 853 的归还过程中先按上述次序蓝并，再按 635 红拆回原列。$P_0$ 为这批操作的常面数闭凸父体，另含每片段图作为零厚度父体。

**定理 2。** 有
$$
                  \mathbb E\sum_{P_0}(1+\omega(P_0))^3
                                          =O_{S,\eta}(M).        \tag{1}
$$
各原行在单行段处断开后，保留单行段本身，所有行段的 $1+\omega^3$ 之和以及 $\Omega'_R$ 中实际交对连通段的权积和，期望也为 $O_{S,\eta}(M)$。

**证明。** 叶子单独计。其他节点按最小内部距离 $k$ 及达到这个距离的内线数 $u\in[2^j,2^{j+1})$ 分档。固定 $k,j$ 时，节点开区间在本组内两两不交。确实，沿同一路径内线最小距离不减，取中位后孩子内距离仍等于 $k$ 的线至多 $u/2$ 条。故这档节点数的期望为 $O_S(2^{-j}N)$，因为每组内线总数之和至多 $S$ 乘未对齐端数，后者为 $O(P)$。叶子数的期望为 $O_S(N)$。

每个节点矩形用同一面外墙上两份端角。逐档，墙区间按真实入射有界重，角也有界重。由 870 推论 2 的同墙估计和引理 1，每档的原边费和图权的某一指数和期望为 $O_{S,\eta}(M)$，叶子也成立。对每一档用柯西不等式，三次方和期望至多 $C_{S,\eta}2^{-j/2}\sqrt{NM}$。先对 $j$ 求和，再对 $1\le k\le S$ 求和。每步蓝并只需孩子图和母区间的原边费，见 629；每节点只用常数次。原列红拆依旧直接用 635。这证明 (1)。

现在按 853 引理 2，把这些闭体加入中间。各新露出的真行端在单行段图边上，825 的三元组计数给出行段结论。移去一只闭凸体使实际交段至多多断一次，按该体的闭接触权平方计费。每一步的高度在原四角图和真屋面之间，普通竖线上相接。故 853 的余域和严格过墙判定也保持。$\square$

式 (1) 的常数取决于距离档数 $S$。证明没有把同一条原列的总原边费重复分给所有切后的段。

<a id="english"></a>

## English proof

Use the selections in 869. In each group list its original ends at distance zero and all selected interior levels with distances in $[1,S]$. Recursively split at a median among the levels of **minimum interior distance**. Merge the children before removing this separator. At every node each interior distance is at least both endpoint distances. This follows by induction since the new boundary is a minimum. Unselected levels have infinite distance. Thus 869 extends this interval to both sources and 870 prices its graph. A general binary tree need not have this property.

Charge leaves separately. For any other node record its minimum interior distance $k$ and the count $u$ of levels attaining it, with $2^j\le u<2^{j+1}$. For fixed $k,j$ the open intervals within a group are disjoint. The minimum is nondecreasing down a path and a child retains at most $u/2$ levels of distance $k$. The expected number of nodes in the class is $O_S(2^{-j}N)$, since all cuts together number at most $S$ times the number of unaligned ends. The expected number of leaves is $O_S(N)$.

Use both corners on one outer wall. The open wall intervals and corner incidences have bounded multiplicity per class. The wall estimate of 870 and the graph price give expected exponential sums $O_{S,\eta}(M)$ per class and for the leaves. By Cauchy–Schwarz the expected cubic sum per class is at most $C_{S,\eta}2^{-j/2}\sqrt{NM}$. Sum in $j$ and then in $1\le k\le S$. Each blue merge uses its two child graphs and the parent edge fee by 629 with bounded reuse. Apply 635 directly to restore the original columns. This proves (1), including the piece graphs as zero-thickness parents.

Add these closed parents to the middle as in 853. The new row ends at singletons are edges of their graphs. The triple count of 825 pays the cubic sum of all row pieces including the singletons. Each convex parent can split an actual pair intersection at most once more, charged by its squared contact weight. The height comparisons stay within the original layers, so the residual domain and strict crossing criterion of 853 apply. All these bounds allow dependence on $S$.
