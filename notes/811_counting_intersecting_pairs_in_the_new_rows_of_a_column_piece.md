# 811　列片每批新行上的实际交对只需在两侧数一次

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [原行权](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [对岸](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [秩](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [分片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [行片](809_the_cutting_for_every_row_sweep_in_a_column_tree.md#cost)

<a id="main"></a>

## 1　按最早到达的真实端点分树

用 782 的输出及 807 的分片。记 $p=r/n,\ N=r^2+mp^3$。先看一只向上的列片，起始蓝线为 $f$，原列 $D$ 的整行区间为 $[a_D,t_D)$，其中 $a_D<f<t_D$。$b_D$ 仍表示原列四角图。向下的列片翻转行序。

在这串列上作最小笛卡尔树。节点是一个非空连续子串 $X$，在 $X$ 中选 $t_u$ 最小的一列 $u$ 作停止列，平局按固定顺序。删去 $u$ 后的两边各自递归。令 $v$ 为母节点停止列的上端，无母节点时取 $f$。置
$$
               w=t_u,\qquad h=w-v,\qquad E=X\times[v,w).
$$
积号表示完整的行列矩形。$h=0$ 时保留节点，略过新行。另将 807 的每条单独根列整个取为一份 $E$，两端用它自己的实际端点。以下对所有非空 $E$ 求和。写
$$
 V_E=V_X(v,w),\qquad Y_E=[V_E,U],\qquad
 x_E=p\#\{i:\partial T_i\cap Y_E\ne\varnothing\}.
$$
只对非真面计权 $\mu_i=p+{\bf1}_{i\in G}$。$\omega$ 计闭接触权。$w_{E,j}$ 为第 $j$ 行真实屋面在 $E$ 中的闭接触权。

**引理 1。** 这些矩形在列片和单独根列上逐行给出分割，且对某个 $c>0$，
$$
 \mathbb E\sum_E\left[e^{c(x_E+\omega(V_E))}
                 +\sum_{j=1}^{h_E} e^{c w_{E,j}}\right]=O(N).       \tag{1}
$$

**证明。** 固定一行 $y$，恰在 $t_D\le y$ 的各列处断开。根起沿树删去这些列后，每个剩余极大连续串对应唯一一批含 $y$ 的新行。平局也如此。按 807 第 2 节，每条原极大行只负担有界个这样的行段。对单独根列也一样。由 630 得行权项及 $\mathbb E\sum h_E=O(N)$。

$w$ 在 $u$ 处有真实端线。$v$ 若由母节点给出，其停止列紧邻 $X$，在这一侧的整排覆盖所需高度，见 641 第 3 节。若 $v=f$ 用 807 的端头邻排。每份发生在原列上的端线记录只给自己及至多两个孩子使用，每个原列只参与常数只列片。来自邻排的基线见证也只用有界次，因为固定侧、端点和行进方向后，紧靠该端的一行及邻列唯一。由 $u$ 的 $w$ 端按秩 $h_E$ 读 806 的原边费，再用 710 给 $V_E$ 定价。取小指数，以 $\sum h_E$ 吸收对数项，得 (1)。$\square$

<a id="pairs"></a>

## 2　交段从哪一侧进入

记 $Y_E^\circ$ 为投影严格在矩形内部，高度严格在两图之间的部分。以 $I_E^\mu$ 计在 $Y_E^\circ$ 内实际相交的非真面对的权积和，每对至多一次。

**定理 2。** 上述全部新行都有
$$
                         \boxed{\mathbb E\sum_E I_E^\mu=O(N).}       \tag{2}
$$

**证明。** $Y_E^\circ$ 两两不交且位于 632 的 $\Omega_R$。在内部红缝，629 式 (2) 对两岸同时成立，严格高于 $V_E$ 的点也严格高于两岸的中间凸体。下沿情形翻转。

在每段 $T_i\cap T_j\cap\Omega_R$ 上，看进入这些开层的各个开区间。沿直线，开投影且严格低于 $U$ 是区间，再删去不高于凹图 $V_E$ 的区间即可。属于原段两端的到访，按每端一个方向计入 632 式 (1)。内部分界若在 $V_E$ 上，按 $\omega(V_E)^2$ 计，一对对一个 $E$ 至多常数次。在 $U$ 上不属 $\Omega_R$，蓝端没有厚度。因此只剩红外侧的严格中间高度。

<a id="seam"></a>

## 3　只向已经切过的行片收费

取这样的侧点 $z$，先看一条红单位的内部。由 641 第 3 节，在这整侧上紧靠屋面的对岸是同一格的同一排。对岸凸体的下沿不高于连接 $v,w$ 两真角的弦，因为投影包含这段，下沿凸，两个端点都不高于真高度。该弦恰为 $V_E$ 的侧边。故 $z$ 若在 $\Omega_R$，必严格高于对岸中间凸体的上沿。单格列的上沿已到真高度，因而不可能。余下的对岸必在一只行片上。事实上，同列片的横向邻接已全部纳入该行的极大连续串，807 中切开的每一条红接缝至少有一岸是行片。单独根列的红邻接也满足这一点。

由此 $z$ 属于 809 所用的某只闭凸父体。若点恰在两条单位的交界，严格不等式在邻近位置保持，取一侧极限即可。这里用到下述加强。设 $\mathcal P$ 为 809 中各步切割前的常面数父体，则
$$
                 \mathbb E\sum_{P\in\mathcal P}
                         (1+\omega(P))^3=O(N) .                  \tag{3}
$$
$\omega(P)$ 可计**闭**父体的全部非真面接触。确实 804 第 3 节的红拆追角对等号成立，已在旧图上则直接计入旧图。蓝并及改端从闭夹层走到共用端，或遇新旧图或遇实际原边。即使先离开所裁带也全在未裁的比较内。808、809 所用的端图、临时图、原边费也都是闭集费用。每步只有常数只这样的父体，故原立方估计原样给出 (3)。

对固定一对和固定 $P$，交线在 $P$ 中是一个闭区间，允许单点。它与所有 $Y_E^\circ$ 不交。可从开层到达该区间的只有两个端向，每端向至多一个到访。即使不同红缝共点，也只收常数次。费用由 (3) 的平方部分控制。合并 632、(1) 及 (3) 即得 (2)。$\square$

此处父体用于计数。无需把行片及列片在红墙上各自作的剖分相互叠加。

<a id="english"></a>

## English proof

### New rows

Use the output of 782 and the partition of 807. Write $p=r/n$, $N=r^2+mp^3$. In an upward column piece the original columns have intervals $[a_D,t_D)$ with $a_D<f<t_D$ for a common base $f$. Reverse rows in a downward piece. Use a min Cartesian tree on the upper ends. At a node $X$, choose a stopping column $u$ minimizing $t_u$, breaking ties consistently. Its deletion gives at most two child strings. With $v$ the stopping height of the parent, or $f$ at the root, set $w=t_u$, $h=w-v$. Take the new rows $E=X\times[v,w)$, retaining nodes of height zero for the recursion. Include each isolated root column of 807 as one more rectangle using both its own ends.

Write $V_E=V_X(v,w)$, $Y_E=[V_E,U]$ and $x_E=p\#\{i:\partial T_i\cap Y_E\ne\varnothing\}$. Use weight $\mu_i=p+{\bf1}_{i\in G}$ for nontrue labels and let $\omega$ count actual closed contacts with these weights. Let $w_{E,j}$ be the contact weight of the closed true roof in row $j$ of $E$. For some $c>0$,
$$
 \mathbb E\sum_{E:h_E>0}\left[e^{c(x_E+\omega(V_E))}
                 +\sum_{j=1}^{h_E}e^{c w_{E,j}}\right]=O(N).
$$
Indeed at level $y$ remove exactly the columns with $t_D\le y$. The remaining maximal strings are precisely the contributions at that level, including ties. Thus each maximal original row pays a bounded number of times by Section 2 of 807. Apply 630 for the row sum and $\mathbb E\sum h_E=O(N)$. The upper end is witnessed at $u$. The lower end is witnessed by the adjacent parent stop, whose run covers the required wall by Section 3 of 641, or at the base by 807. A stop serves itself and at most two children in each of a bounded number of pieces. A base witness has bounded multiplicity since a side, position and direction fix the incident unit and neighbor. Read the edge cost from the upper end by rank $h_E$ in 806, apply 710 and absorb the logarithmic term with the sum of the heights.

### Pairs

Let $I_E^\mu$ count by weight product the pairs of nontrue triangles that actually intersect in the open projection strictly between the two graphs. Then
$$
                          \mathbb E\sum_E I_E^\mu=O(N).
$$
These open regions are disjoint subsets of $\Omega_R$ of 632. At internal seams use (2) of 629 on both banks. On a component of $T_i\cap T_j\cap\Omega_R$ the visits to each such region form at most two intervals, by subtracting the interval at or below $V_E$ from the interval strictly below $U$ in the open projection. Pay for visits incident to component ends by (1) of 632, once per end direction. At internal boundaries on $V_E$ pay by $\omega(V_E)^2$, with bounded multiplicity per pair per rectangle. The true roof is excluded from $\Omega_R$ and blue ends have zero thickness.

At an outer red side, consider a boundary point strictly between the graphs. The opposite run immediately below the roof is common to the entire side by Section 3 of 641. The lower graph of the opposite core is below the chord between the two true ends by convexity. That chord is the side of $V_E$. A point of $\Omega_R$ here must therefore be strictly above the opposite core. This excludes a singleton. The other bank must belong to a row piece. All horizontal adjacencies within a column piece at this level are already included in its maximal string, and each new red seam in 807 has a row piece on at least one side. The same holds at an isolated root column. At a junction of two units use a one-sided limit, since the inequalities are strict.

Thus the point belongs to a closed convex parent of 809. For the bounded-facet parents $\mathcal P$ before cutting there,
$$
                       \mathbb E\sum_{P\in\mathcal P}
                                      (1+\omega(P))^3=O(N)
$$
even for closed nontrue contacts. The corner argument for red splits in Section 3 of 804 includes equality, charging an old graph immediately if already there. For joins and changes of an end, move to a shared end from a closed contact until meeting an old graph, the new graph or an original edge. The unclipped comparison suffices even on leaving the clipped strip. All intermediate and endpoint graph and edge bounds in 808 and 809 are closed bounds, and each step gives boundedly many parents.

For each pair and parent the intersection line meets the closed parent in an interval, possibly a point, disjoint from all the open regions under consideration. Only the two end directions can give incident visits, at most one per direction even at multiple seams. Summing the squares finishes the proof. No overlay on a common wall is required. $\square$
