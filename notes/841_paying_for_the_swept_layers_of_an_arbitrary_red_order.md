# 841　任意红接触次序的实际冲突费用

2026-12-19 · [English proof](#english) · [高度](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [取体](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#cut) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [宽度](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#main) · [缩回](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#cost) · [复原](833_restoring_trimmed_singletons_and_the_middle_cutting.md#main) · [插入](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [重复](840_how_often_one_source_pays_for_dynamic_blocks.md#sum)

<a id="main"></a>

## 1　在任意含环分支上计费

对三维用 782 的抽样，$p=r/n$，$N=r^2+mp^3$。取两端长列曲面的任意一些整分支。在每个分支上选红接触的次序，令
$$
              T_\pi=\sum_e\sum_{B\in\mathcal D_e}
                          (1+\log\operatorname{width}B)^3
$$
如 840，按红拆前旧块的原列数计。$\mu_i=p+{\bf1}_{i\in G}$，$\omega$ 计实际非真标签的闭接触权和。

**定理 1。** 所选分支加中间部分可用期望
$$
                              \boxed{O(N+\mathbb E T_\pi)}         \tag{1}
$$
个开内部两两不交的四面体切完。每个开部避开 $L$，至多遇 $n/r$ 张实际输入。次序可在抽样后选择。因此对全部分支可取 $\mathbb E\min_\pi T_\pi$。同一分支里的红接触长度、蓝接触长度和独立环数均不限。

<a id="local"></a>

## 2　只在矩形上比较原边名单

**证明。** 对一次操作 $o$ 写
$$
                P_o=1+\log w_o+\sum_{q\text{ 用于 }o}(C_q+Z_q).
$$
$C_q$ 用 710，$Z_q$ 用 800。两类价同样适用于紧邻见证。对所用原矩形 $B$ 或延长矩形 $J_I$，两端见证在其内或紧邻。故 $x$ 和四角图的权都为 $O(P_o)$，因为其宽至多 $w_o$，在 800 中取纵向步数零。

1. **红拆。** 在两个孩子上各用 800 沿旧块的一道蓝端，从同一份见证走到孩子的两角，总范围不超过旧宽。故两只孩子闭层 $[V,U]$ 中的原边费也各为 $O(P_o)$。凡遇到拆出部分或新图的标签，若没有原边在其中一只闭层上，由 629 式 (3) 已碰旧图。全过程在这两只闭层内。故本步闭接触权为 $O(P_o)$。
2. **蓝并。** 对母区间和两个孩子各用 839 引理 1。对其中任意 $I$，以 $K[I]$ 表示实际宽度。用延长矩形 $J_I$ 上任一见证沿同一蓝端到 $K[I]$ 两角，仍在 $w_o$ 列内。故 $x_{K[I]}=O(P_o)$。把 $J_I$ 沿 $e$ 红拆回 $K[I]$，按 804 第 3 节在保留一侧追溯，有
$$
          \omega(V_{K[I]})\le \omega(V_{J_I})+x_{K[I]}=O(P_o).
$$
    延长为零时直接用原图。两孩子图拼接后凹，处处不低于实际母图。故本次闭层属于实际母区间的 $[V,U]$，由 629 式 (3) 只收两张孩子图的权及实际母区间的原边费。所得仍为 $O(P_o)$。延长只作估价，不在对岸取体。

<a id="global"></a>

## 3　覆盖和总和

每步按 629 第 3 节用新图至多常数张仿射片切开，取到旧图之间的常面数凸体。蓝并处旧图在接缝处相接，红拆处两侧分别处理。满维部分按 635 第 4 节至多需 $O(P_o^3)$ 个四面体，达到所述开冲突和避让。840 式 (2) 对所有操作同时求和给出 (1)。

开始时高度就是真屋面。838 最后一段给出终态，833 取 $k=0,s=1$ 支付余下子列图至原列图的复原，631 处理中间部分。每次的高度下降都在原闭层内，轨迹按一般竖线相接。有限闭体的覆盖由稠密性得到。不同整分支可各自择法，只有在边界上才可能共有点。$\square$

(1) 是带额外费用的无条件上界。在没有控制 $T_\pi$ 的情况下，它并未给出一般三维目标阶。相对于 575，这里控制的是抽样后原输入的立方冲突费用。

<a id="english"></a>

## English proof

Let $p=r/n$ and $N=r^2+mp^3$. On any collection of whole components of the two long-column surfaces of 782 choose arbitrary red insertion orders. Define $T_\pi$ by summing $(1+\log\operatorname{width} B)^3$ over old blocks split by the insertions, using original widths. With $\mu_i=p+{\bf1}_{i\in G}$ let $\omega$ count closed contacts with actual nontrue labels.

**Theorem.** The selected components and the middle part admit a cutting of expected size $O(N+\mathbb E T_\pi)$. Open interiors are disjoint, avoid $L$ and meet at most $n/r$ actual inputs apiece. Orders can be chosen after sampling, in particular to minimize $T_\pi$. Contact lengths and cycle ranks are unrestricted.

For an operation $o$ put $P_o=1+\log w_o+\sum_q(C_q+Z_q)$ using its records from 840 and the prices from 710 and 800. For the old split block or any of the extended merge rectangles both witnesses are internal or adjacent. Thus its edge charge $x$ and its four-corner graph weight are $O(P_o)$, since its width is at most $w_o$ and the vertical rank in 800 is zero.

On a red split read both corners of each child's blue side from the same old witness along the old side, within the old width. By 800 the two edge charges are $O(P_o)$. The sweep lies in the union of the two closed child layers $[V,U]$. By (3) of 629 each contact either uses an edge there or is already on the old graph.

On a blue merge use 839 on both children and the parent. For any such interval $I$, let $K[I]$ have the actual width. From a witness of $J_I$ reach the corners on that side of $K[I]$ within $w_o$ columns. Thus $x_{K[I]}=O(P_o)$. Restrict by a red split along $e$. By the one-sided argument in Section 3 of 804,
$$
             \omega(V_{K[I]})\le\omega(V_{J_I})+x_{K[I]}=O(P_o).
$$
For zero extension the graph is unchanged. The two child graphs join concavely above the parent graph. The sweep lies in the actual parent layer. By (3) of 629 it costs at most the two child graph weights and the parent edge charge. The extension is used only for estimation.

Section 3 of 629 gives a constant number of convex pieces of bounded complexity per operation, by restricting to affine pieces of the new graph. Section 4 of 635 uses $O(P_o^3)$ tetrahedra for them with the required avoidance and conflicts. Sum by (2) of 840. The process starts at the true roof. By 838 the last state is restored by 833 with $k=0,s=1$, then use 631 for the middle part. Successive layers stay within the original closed layers and abut on generic verticals. Closure gives coverage, and distinct component interiors are disjoint. $\square$

The additional cost in (1) has not been bounded by $O(N)$ for general input.
