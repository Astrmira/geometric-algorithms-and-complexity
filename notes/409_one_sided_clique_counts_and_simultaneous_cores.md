# 409　只向后数团，一次删序处理全部门槛

2026-12-17 · [English proof](#english) · [字母分部](406_local_clique_costs_for_third_order_sequences.md#weighted) · [切片抽样](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main)

<a id="main"></a>

## 1　删去一段后，它不再替其他段形成大团

在 [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) 的任一实际段表 $V$ 上，任取一个与抽样无关的全序。以 $V_{\ge u}$ 表 $u$ 及更晚的所有段。用 408 式 (1) 定义
$$
              t_u^+=t_u(V_{\ge u}),\qquad w_u^+=\mathcal A(t_u^+).
$$
至多常数段可共用一个标签，同标签的段彼此不交。每个标签独立以概率 $p$ 入样。$C(V,R)$ 为样本最大单面复杂度。空样本取零。

**定理 1。** 对每个这样的次序，
$$
                 \boxed{\mathbb E C(V,R)=O\left(p\sum_{u\in V}w_u^+\right).}       \tag{1}
$$
因此 [408 式 (3)](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) 的每一内和均可换成这个切片的 $\sum w_u^+$，逐切片自由选序。段的两半即使分居序列两端，也只抽一次标签。

**证明。** 先固定任一实际样本。以 $Y_u^+$ 记样本中含 $u$ 且不含任何比 $u$ 更早的段的最大团大小，只对入样段定义。将段按 $j=\mathcal A(Y_u^+)$ 分部。每部内任一团的最早段必向后看到这个团，故本部团数的 $\mathcal A$ 值至多为 $j$。

在每个连通分支的面游走上，如 [407 §1](407_single_faces_charged_by_actual_intersecting_cliques.md#main) 给段赋至多四个有向副本。对副本按原段的部使用 [406 式 (4)](406_local_clique_costs_for_third_order_sequences.md#weighted)。每个压缩投影的四次交替仍在原串出现，所以可用本部真实相交图的四副本图。由 406 的统一团界，投影长度为 $O(j)$ 乘本部在分支内的段数。再加分部次序费用，逐分支相加得
$$
                  C(V,R)=O\left(\sum_{u\ {\rm retained}}\mathcal A(Y_u^+)\right).
$$
这一步在抽样**以后**分部。对每个给定的 $u$，其向后集合在抽样**以前**已经确定，故可在 $u$ 保留条件下直接用 408 的二项矩估计。相加得 (1)。$\square$

<a id="peel"></a>

## 2　同一删序给出所有整数费用层的核

在当前非空集合 $U$ 中赋费用 $w_u(U)=\mathcal A(t_u(U))$。它在包含 $u$ 的集合上单调不减。对每个整数 $j\ge1$，令 $K_j$ 为所有满足
$$
                    w_u(H)\ge j\qquad (u\in H)
$$
的 $H\subseteq V$ 的并。并集自身也满足条件。空集允许。$K_1=V$，各层递减并最终为空。

每次从当前集合中删去费用最小的一段，得到一个全序。在删到 $u$ 时，令 $b_u$ 为从开始至这一步为止所删各段在删除当时的费用的最大值。则
$$
        b_u=\max\{j:u\in K_j\},\qquad
        \sum_u w_u^+\le\sum_u b_u=\sum_{j\ge1}|K_j| .                       \tag{2}
$$
确实，第一次删去费用至少 $j$ 的段时，尚存的集合全部达标。此前没有删去 $K_j$ 中的段，因为若是第一次碰到 $K_j$，被删段的费用必至少为 $j$。故此时尚存集合恰为 $K_j$。若一直没达到 $j$，同理 $K_j$ 为空。取所有 $j$ 即证。

这给出可直接在未抽样表上检查的充分条件。设 $\sum_e\sum_j |K_j(G_e)|=O(n^2)$，则在给定门槛上有目标阶。定义 $K_j$ 时使用同一个 $p$，不同抽样率通常需要不同删序。若只算部分 $h$，仍可用全体团数 $\omega_u$，也可把它换成任意单调上界，所得条件仍充分。

**举例。** 一批 $k$ 条互交段，另有 $s-k$ 条彼此不交的段，每条都遇到前一批的所有段。可将前一批取成近水平线，在小圆盘内两两横穿，后一批取成小圆盘右侧的平行竖段，再微扰。$p=1$，取 $k=\lfloor\sqrt{s}\rfloor$。每段的原局部团数都至少 $k$。先删前一批，付款至多 $k\mathcal A(s)$，随后全为单点团，故总和 $O(s)$。这个例子也可用两组平面合并直接处理。这里的删序条件对一般图不需要给出两组分解。

<a id="english"></a>

## English proof

Fix an order on a family $V$ of actual segments, independently of the sample. Each label, possibly carried by several mutually disjoint pieces, is retained with probability $p$ independently of other labels. For each $u$, let $V_{\ge u}$ contain $u$ and all later pieces. Use $t_u^+=t_u(V_{\ge u})$ from [408, (1)](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) and $w_u^+=\mathcal A(t_u^+)$.

**Ordered bound.** The expected maximum single-face complexity is $O(p\sum_u w_u^+)$. Accordingly, each inner sum in 408, (3) can be replaced by this ordered sum, with a separate order for every section.

Indeed, in any realized sample, let $Y_u^+$ be the largest clique through a retained $u$ among retained segments no earlier than $u$. Group retained segments by $j=\mathcal A(Y_u^+)$. In any clique within a part, the earliest segment sees the whole clique in its suffix. Hence the clique number of the part has $\mathcal A$ value at most $j$. Use the oriented copies from [407](407_single_faces_charged_by_actual_intersecting_cliques.md#main) in each component and apply [406, (4)](406_local_clique_costs_for_third_order_sequences.md#weighted) by these parts. Every four-term alternation of a compressed projection is present in the original word. The uniform bound of 406 on the graph with at most four copies per segment bounds each projection by $O(j)$ times the number of segments of the part in that component. Including the ordering charges and summing gives $O(\sum_{u\ {\rm retained}}\mathcal A(Y_u^+))$. Although these parts depend on the sample, the suffix at each $u$ was fixed before sampling. Apply the conditional binomial moment argument of 408 to that suffix and sum. Pieces sharing a label may be ordered separately.

**Simultaneous cores.** For a current set $U$ put $w_u(U)=\mathcal A(t_u(U))$. For integer $j\ge1$, let $K_j$ be the union of the sets $H$ with $w_u(H)\ge j$ for each $u\in H$. Monotonicity makes the union itself admissible. The cores decrease from $V$ to the empty set. Delete a minimum-cost segment at every step. Just before the first deletion of cost at least $j$, the remaining family is admissible. No earlier deletion can have touched $K_j$, since its first such deletion would already cost at least $j$. Thus this remaining family equals $K_j$, and a level never attained has empty core. The running maximum $b_u$ of deletion costs through the deletion of $u$ satisfies
$$
              b_u=\max\{j:u\in K_j\},\qquad
              \sum_u w_u^+\le\sum_u b_u=\sum_j|K_j|.
$$
Consequently a total core mass of $O(n^2)$ over all sections suffices at this sampling rate. Rates may have different orders. Restricting the set of moment orders or replacing a clique number by a monotone upper bound gives a sufficient condition as well.

For example, take $\lfloor\sqrt{s}\rfloor$ near-horizontal segments crossing pairwise in a small disk and let the other segments be disjoint nearly vertical transversals to their right, for $s$ segments in all. Every original local clique size is at least $\lfloor\sqrt{s}\rfloor$. Deleting the first group up front costs at most $\sqrt{s}\mathcal A(s)$ and leaves only singletons. The same example also admits a direct two-family estimate.
