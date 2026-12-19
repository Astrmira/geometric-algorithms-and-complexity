# 827　三维每个列分支独立环数有界时，接触任意长都达到目标阶

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [邻排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [树](819_the_three_dimensional_cutting_for_all_column_trees.md#main) · [短接触](820_extending_the_column_tree_bound_to_broken_cycles.md#main) · [严格过墙](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main) · [加性界](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main)

<a id="main"></a>

## 1　两类直线

用 826 的原图 $G_0$。每份样本在打开接触**以前**作下表。

* 对每条原极大行 $\rho$，列出它依次经过的红接触。给这条路径权重 $1+\omega(\rho)^2$。在该行的凸四边形中，取一根从一端红边内部到另一端红边内部的直段，即可读出该表。
* 对每对非真面 $i<j$，取 $T_i\cap T_j\cap\Omega_R$ 的每个非空连通段 $J$。列出它依次遇到的 $\Sigma_c$，含段内实际存在的端点。给它权重 $\mu_i\mu_j$。

保留重数，记全表为 $\mathscr P$，权重为 $w_\pi$。若只考察原图的一些整分支，就取其中经过这些分支接触的表项。

**引理 1。** 每项的接触序列均为同一分支内的一条简单路径。每对相继接触都在中间列的相反两道红侧上，全部接触可由一根投影直段依次横过。且
$$
   \mathbb E\sum_{\pi\in\mathscr P}w_\pi=O(N),\qquad
   L(c)\le\sum_{\pi\ni c}w_\pi .                                 \tag{1}
$$

<a id="path"></a>

## 2　相交段不会在半途换成另一只分支

**证明。** 原行的结论由 629。即使曲面远处的投影重叠，在这一行上也沿投影直段单调前进。每个原列投影凸，不能从外面再次进入。

对第二类，从段上任一 $\Sigma_c$ 出发向两向走。交线投影横截所有红侧。若相遇在实际交段端点，因余域开，可沿支撑直线稍作延长以确定左右两列。向任一岸进入后，在该列开投影内整段都保持 $b_D<z<U$。失去严格性就会碰中间凸体或真面。下端翻转。投影不能穿过该列的蓝端，因为那里 $b_D=U$。碰到角点也一样。所以下一次离开只能从相反的红侧出去，或此段已结束。

在这道红侧上用 641 第 3 节。紧靠屋面的对岸格沿该列整侧有相同屋面。它的中间凸体下沿不高于此侧的两端真角直弦，因其下沿凸，且在两端不超过真高度。该弦恰为 $b_D$ 在本侧的值。故 $z>b_D$ 且在余域时，严格高于对岸凸体上沿。对岸不可能是单格或恰在列界，必在对岸长列的开高度内，穿越位置属于相应的 $\Sigma_{c'}$。在普通行分界上，若两列均继续，配对也继续，属于同一道接触的相对内部。下端的论证反向。在两次穿越之间也不能遇第三只格的严格开接触，因为该段在本格开部。

这样直至段的两头。各次经过同一原列都必须进入它的开投影，直线与凸投影的交是一个区间，故列不能重复。由 630 和 632 得 (1) 的第一式。每个行单位 $u_{c,y}$ 属于经过 $c$ 的唯一那一行，且 $\omega(u_{c,y})\le\omega(\rho)$。每次实际交对穿越均由对应的第二类表项支付，得第二式。$\square$

<a id="rank"></a>

## 3　从几何路径回到环数

**定理 2。** 若在看到样本后，能在所考察的原分支中打开若干接触使其成为森林，且每条上述路径至多遇 $k$ 道打开的接触，则中间部分和这些整分支在 826 的切割中合计只需期望
$$
                        O\big((1+k)(r^2+m(r/n)^3)\big)            \tag{2}
$$
只四面体。也允许随机选取切口，只要求给定原样本和表后，对每条路径的条件期望次数至多 $k$。

**证明。** 由 (1)，在给定表时
$$
 \mathbb E_F\sum_{c\in F} L(c)
        \le\sum_{\pi}w_\pi\,\mathbb E_F|\pi\cap F|
        \le k\sum_{\pi}w_\pi.
$$
取期望后用 826。$\square$

**推论 3。** 令连通分支 $H$ 的独立环数为 $\beta(H)=|E(H)|-|V(H)|+1$。对任意固定 $k$，**全部** $\beta(H)\le k$ 的分支同时达到目标阶。每个分支任取一棵生成树，只需打开 $\beta(H)$ 道接触，整条路径只属于一个分支。这里不限制分支个数、投影重叠、列长或接触长度。特别地，单环分支即使每条接触都很长也已包括。若所有输出分支几乎必然满足该条件，则有全空间目标阶切割。

(2) 也允许一个分支含有任意多环，只要可以选取满足上述穿越界的切口。一般图上的统一常数尚未由此得到。

<a id="english"></a>

## English proof

### 1. Two kinds of straight paths

Before opening any contact in Note 826, list the red contacts of each original maximal row $\rho$ in order, with weight $1+\omega(\rho)^2$. A segment joining the relative interiors of its two red ends in the projected convex quadrilateral reads this list. For each pair $i<j$ of nontrue triangles, take every connected segment $J$ of $T_i\cap T_j\cap\Omega_R$ with weight $\mu_i\mu_j$. List the $\Sigma_c$ it meets in order, including contacts at endpoints belonging to the segment. Keep multiplicities. Denote the list of paths by $\mathscr P$ and their weights by $w_\pi$.

**Lemma 1.** Each nonempty contact sequence is a simple path in a single component. Successive contacts use opposite red sides of the intermediate column and are crossed in order by a single projected segment. Moreover,
$$
   \mathbb E\sum_{\pi\in\mathscr P}w_\pi=O(N),\qquad
   L(c)\le\sum_{\pi\ni c}w_\pi .                                 \tag{1}
$$

### 2. Staying in one component

For a row use Note 629. Its projection advances along the segment even if distant parts of the surface overlap in projection. A column projection is convex and cannot be reentered from outside.

For a pair start at any meeting with $\Sigma_c$ and proceed in both directions. The projection crosses transversely. At an included endpoint extend the supporting line slightly inside the open residual domain to determine the two incident columns. After entering either side, the segment stays strictly between $b_D$ and $U$ while in the open projection of the column. Equality would meet the middle body or a true face. It cannot leave through a blue end, even at a corner, since $b_D=U$ there. It either ends or leaves by the opposite red side. Reverse heights for lower layers.

On this side Section 3 of 641 gives the same cell opposite near the roof along the entire column side. The lower graph of its middle body is convex and at each endpoint no higher than the common roof. Hence it is no higher than the chord of these two roof corners, precisely $b_D$ on the side. Since $z>b_D$ in the residual domain, it lies strictly above the opposite middle body. A singleton or column endpoint opposite would have zero remaining thickness. Thus the crossing is inside a long opposite column, on the corresponding $\Sigma_{c'}$. At an ordinary change of row with both columns continuing, pairing continues and this is still the relative interior of the same contact. No other strict open contact intervenes in the open cell.

Iterate to both ends of the segment. The intersection with each convex column projection is an interval. After crossing its opposite side the line cannot return. This proves simplicity. The weight bound follows from 630 and 632. Each roof unit $u_{c,y}$ belongs to a row using $c$, with $\omega(u_{c,y})\le\omega(\rho)$, and each actual pair crossing is paid by the associated segment. This proves (1). $\square$

### 3. Cycle rank

**Theorem 2.** Suppose a feedback set can be chosen on the selected whole components so that each listed path meets at most $k$ opened contacts. Then the expected total size for the middle part and those components is
$$
                        O\big((1+k)(r^2+m(r/n)^3)\big).          \tag{2}
$$
The same holds with a randomized choice and conditional expectation at most $k$ for each path given the original realization and table. Indeed
$$
 \mathbb E_F\sum_{c\in F} L(c)
        \le\sum_\pi w_\pi\,\mathbb E_F|\pi\cap F|
        \le k\sum_\pi w_\pi.
$$
Now apply (1) and Note 826. $\square$

**Corollary 3.** For every fixed $k$, all connected components $H$ with $\beta(H)=|E(H)|-|V(H)|+1\le k$ simultaneously attain the target order. Open the complement of any spanning tree in each component. Each path stays in one component. There is no restriction on the number of components, projection overlap, column lengths or contact lengths. This includes unicyclic components with all contacts arbitrarily long. If the hypothesis holds almost surely for the full output, the target bound holds for space. The path criterion can also allow unbounded cycle rank, but a uniform constant for general outputs does not follow here.
