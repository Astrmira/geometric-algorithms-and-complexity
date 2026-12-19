# 896　三维切割只需按实际费用断开平面列图中的有向两路

2026-12-19 · [English proof](#english) · [交对](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main) · [区间](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main) · [实际费用](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main) · [过墙](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#path) · [整组](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#main) · [单侧](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#main) · [截短](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main) · [平面图](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) · [带间森林](895_true_strip_adjacencies_after_opening_blue_contacts.md#adj)

<a id="main"></a>

## 1　把逐墙不等式加强为等式

考虑 826 原长列图，或 857、865、872 规定的操作之后、删去单行段的列图。使用相应的实际红接触费用 $l(c)=A(c)+Q(c)$，开蓝缝后读作 $A'(c)+Q'(c)$。令 $N=r^2+m(r/n)^3$。以 $M$ 记相应界中**不含红切口**的量，即原图用 $N$，857 用 $N+\mathbb E\sum_{b\in B}(1+\log|b|)^4$，865 和 872 各用该篇的 $M_\eta$ 和 $M$。

**引理 1。** 给定样本和上述操作，可以列出带非负权的简单路径表，每条在每个中间列都从相反侧进出。有
$$
     l(c)=\sum_{\pi:\,c\in E(\pi)}w_\pi,\qquad
     W=\sum_\pi w_\pi,\qquad \mathbb EW=O(M).                     \tag{1}
$$
两端合计。常数可依赖所用定理中的固定参数。

**证明。** 对交对费用，使用 827、856、865 的实际非真面相交连通段路径。每次在严格墙内横穿时恰算一次。因交线投影横截墙，给定交对和墙至多一个交点，它在唯一的余域连通段内。包括恰在实际交段端点的命中。故得到等式。

对真屋面，先给每只极大行的完整路径一份单位权。再对每个有序非真面标号对 $i,j$，包括相等者，取这行中两张三角形都遇到闭红分隔的所有位置，接点可不同。依 825，每个标号命中分隔的位置是区间，因为它在凸四边形中的截段凸。两个区间的交仍为区间。非空就把这一段行路以 $\mu_i\mu_j$ 加入表，正好恢复该行各道分隔的 $\omega^2$。同一接触在一条行路上不重复，见 827、865。每行总权至多 $1+\omega(\rho)^2$，空路可删。分别用 630、632 或 853、864、871 的行和余域估计即得 (1)。$\square$

<a id="price"></a>

## 2　允许先按实际费用割去一批边

称一个列图的定向合用，若它无有向圈，且在每列的一侧边全指入、另一侧边全指出。任一森林都有这样的定向，从根向外逐列指定即可。给定样本，令 $B_*$ 为删边得到无向森林的最小 $l$ 费用。对整数 $k\ge0$，令 $B_k'$ 为删边得到如下图的最小 $l$ 费用。

* 平面可嵌入，有合用定向，而且该定向的 893 参数 $d$ 至多为 $k$。

**定理 2。** 逐份样本有
$$
        \boxed{B_k'\le B_*\le (6k+6)B_k'+(6k+5)W .}              \tag{2}
$$
特别地，对固定 $k$，手册第 7 问在相应三维构造中有
$$
                         \tau=O_k(M+\mathbb E B_k').             \tag{3}
$$
取 $k=0$ 时，若原列图已有平面性及合用定向，则 $B_0'$ 只需按实价断开同起讫的两条不同有向路。只要余下有向路唯一，就不必再给其中的无向圈逐个估价。

**证明。** 删到森林即满足左边的条件。反向，先按 $B_k'$ 切边。把 (1) 的路从被切的边处断开，丢掉空段。每割一路一次至多多出一段。总权至多 $W+B_k'$，在余边上仍逐边还原原价。每段在合用定向下正向或反向是一条有向路。用 893 切到森林，每段至多再收 $6k+5$ 次。加上第一步得 (2)。

若已有合用定向，删后在每个连通分支中，任一合用定向与所给定向只差整体反向。给定一条边的朝向，两端其余边的方向便已确定，沿图传播即可。因此 $k=0$ 的陈述成立。将 (2) 和 (1) 代入 826、857、865 或 872，并在期望后取一次实现即得 (3)。各自的条件、扰动和极限约定不变。$\square$

<a id="strip"></a>

## 3　从蓝配对检查

若剩下的蓝配对都在 895 的带间森林上，则可按 894 直接取合用定向。保留条带间的所有接触或只保留其中一些均可，但任何开蓝缝的操作本身仍须符合所用切割定理。若此时 $d\le k$，就有 $\tau=O_k(M)$，不要求每分支环数有界。若 $d$ 无界，也可用 (2) 检查按各道实际墙费割掉一部分边后的 $d$。

例如在 857 中只打开恰跨一整组的接触。对 895 贪心未留带边 $\lambda\in J$ 上每条接触 $a$，给出
$$
      b_a=d_a/D(D_\lambda)\quad(D_\lambda>0),
$$
其余置零。按 895 式 (2)，$\mathbb E\sum_a b_a=O(N)$。以 $K>0$ 为任意固定常数，857 的 $M$ 在 (3) 中可以换成
$$
         N+\mathbb E\sum_{a\in B}[\log^4|a|-K b_a]_+ .
$$
用 $(1+\log |a|)^4\le8(1+\log^4|a|)$ 及 $\mathbb E|B|=O(N)$ 即得。若要一并扣去 889 的 $B_a$，用两份可求和量相加即可。

本篇把折返的剩余问题限制到同起讫的两路和实际开缝费用。尚未对一般三维输入给出这两项的线性估计。

<a id="english"></a>

## English proof

Use the original column graph of 826 or the graph after the prescribed operations and singleton removal in 857, 865 or 872. Let $l(c)$ be the actual cost $A(c)+Q(c)$ or its primed version. Write $N=r^2+m(r/n)^3$ and let $M$ be the term excluding red cuts in the respective bound, namely $N$ for 826, $N+\mathbb E\sum_{b\in B}(1+\log |b|)^4$ for 857, and the respective $M_\eta$ or $M$ for 865 or 872.

There is an exact decomposition into weighted simple paths using opposite sides at intermediate columns,
$$
   l(c)=\sum_{\pi:\,c\in E(\pi)} w_\pi,\qquad
   W=\sum_\pi w_\pi,\qquad \mathbb EW=O(M).
$$
Use the residual intersection segments from 827, 856, 865 for the pair cost. A projected line is transverse to a wall so an actual pair and a strict wall hit specify a unique point in a unique residual component, including hits at actual segment ends. For the roof give the entire path of each maximal row unit weight. For each ordered pair $i,j$ of nontrue labels, including equal labels, take all separators of this row met by both triangles, possibly at different points. These positions form an interval by 825, since the trace of each triangle in the convex row is convex. Give the nonempty subpath weight $\mu_i\mu_j$. This restores each squared separator load exactly. A row does not reuse a contact. The total per row is at most $1+\omega(\rho)^2$. The expectation follows from 630 and 632 or 853, 864 and 871. Discard empty paths.

Call an orientation admissible if acyclic with all edges on one side of each column entering and all those on the other side leaving. A forest has such an orientation by propagation from a root. Let $B_*$ be the minimum cost of cutting to an undirected forest. Let $B'_k$ be the minimum cost of cutting to a planar graph with an admissible orientation of parameter $d\le k$ from 893. Then sample by sample
$$
            B'_k\le B_*\le (6k+6) B'_k+(6k+5)W .
$$
Indeed a forest qualifies. Conversely, after making the first deletions of cost $B'_k$, split every listed path at its deleted edges. The remaining fragments retain the same loads on surviving edges and have total weight at most $W+B'_k$ by exactness. Each fragment can be traversed as a directed path. Apply 893 to pay at most $6k+5$ further times on each fragment. Adding the initial payment proves the inequalities. If the graph already has a planar embedding and an admissible orientation, any other admissible orientation on a connected remaining component agrees up to reversal, by propagation from any edge. For $k=0$ it suffices to hit every pair of distinct directed routes with common ends.

For fixed $k$ the corresponding bound on the three-dimensional cutting is $O_k(M+\mathbb E B'_k)$ by 826, 857, 865 or 872, under their respective hypotheses including the limiting conventions. Whenever the surviving blue matches are supported by a strip forest in 895 the admissible orientation and planarity are supplied by 894. This allows unbounded cycle ranks. The blue operations must still be justified by the applicable cutting theorem.

For example, in 857 use $b_a=d_a/D(D_\lambda)$ for a contact of an omitted greedy edge $\lambda$ with $D_\lambda>0$ in 895, and zero otherwise. Then $\mathbb E\sum_a b_a=O(N)$ by 895. Since the number of opened contacts has expectation $O(N)$ and $(1+\log |a|)^4\le8(1+\log^4|a|)$, one may replace $M$ by $N+\mathbb E\sum_{a\in B}[\log^4|a|-K b_a]_+$ for fixed $K>0$. The summable amount from 889 can also be subtracted. Bounds for all opening expenses and the remaining double routes on general input are still missing.
