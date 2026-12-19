# 857　在原行图上按整组蓝接触消环，允许任意宽度

2026-12-19 · [English proof](#english) · [路径](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#main) · [行列秩](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#graph) · [开缝条件](851_opening_a_blue_contact_between_two_original_stops.md#main) · [中间](853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#main) · [横向](855_horizontal_transfers_between_groups_of_different_widths.md#transfer) · [上部](856_column_pieces_and_residual_segments_after_grouping_columns.md#upper)

<a id="main"></a>

## 1　切割结论

用三维 782 的抽样，$N=r^2+m(r/n)^3$。在原长列曲面上按 851 分组。取蓝接触集 $B$，其中每条恰好横跨一整组。以 $|b|$ 计原宽度。打开 $B$，去掉单行段，在剩下的列图中取任意红反馈集 $F$。费用 $L'$ 用 856。允许两端各选，以下合计。

**定理 1。** 有满足第 7 问条件的三维切割，大小至多
$$
         \boxed{O\left(N+\mathbb E\left[
                \sum_{b\in B}(1+\log |b|)^4+
                \sum_{c\in F} L'(c)\right]\right).}              \tag{1}
$$
其中抽样后可任选各集。若只用若干整分支，(1) 适用于这些分支与中间部分的合计。其余分支可另选方法。

**证明。** 从真屋面到各段的 $V_D$ 用 855、856，再按 853 回到原列图并接 631。行片闭凸父体用 635 第 4 节。所有高度比较均用原格，按一般竖线接合。蓝端及被删单行段的两图已相接，不留开厚度间隙。每只满维四面体的开部避开 $L$，各遇至多 $n/r$ 个实际标签；次序按两端原间隙及中间部分确定，开内部互不相交。费用按期望求和，取不超过该期望的一次实现。用 151 处理退化输入和外部，作极限时条件性判据须对所用的一列一般位置扰动给出一致费用界。$\square$

<a id="rank"></a>

## 2　只检查原行图

令 $A$ 为原极大行与蓝接触的多重图。若 $A-B$ 每个分支独立环数至多 $k$，则 (1) 可换为
$$
              O\left((1+k)N+
                  \mathbb E\sum_{b\in B}(1+\log |b|)^4\right).   \tag{2}
$$
尤其 $A-B$ 为森林时不需红切口。

**证明。** 开缝后暂时保留全部单行段。没有切开红接触，极大行不变。每条未打开的蓝接触由若干整组宽度拼成，仍为一条接触。确实在列组内部，所有原分隔都穿过该接触；在组间界，原来的两个行单位配对不变，保留的蓝配对在普通内点继续。收组后没有把原来不同的段重新配对。故行图就是 $A-B$。由 835 第 3 节的 Euler 计数，段列图的各分支有相同的独立环数。删单行段只在段列图中删点及入射边。各剩余分支秩至多 $k$。

在每个剩余分支留生成树。按 827，用切红缝前各极大行的 $1+\omega(\rho')^2$ 和 $\Omega'_R$ 中每个实际对连通段的权积。其总权期望为 $O(N)$，见 853。每条行或交段的接触表仍在一个分支内，沿段的两外侧前进，且不重复段。为核对后者，段投影凸；在一次严格过墙后，只要还在同一段投影内、同一余域连通区间上，就不能越过真屋面、段图或无厚度的蓝端。内部原分隔由 853 同时覆盖两岸。若再过一墙，必在该段另一外侧，856 的严格过墙判据适用。每条路径至多遇 $k$ 道所开红缝，故 $\mathbb E\sum_{c\in F}L'(c)=O(kN)$。$\square$

<a id="choice"></a>

## 3　森林情形的择边

给每条可选蓝接触权 $(1+\log |b|)^4$。先把不可选的边全部加入。若它们已有圈，只靠本节的删边无法得到森林。否则按权从大到小添加可选边，遇成圈则略过。略过边即为总价最小的 $B$。这是把不可选森林收缩后用最大权生成森林，保留重边和环边。也可直接按 828 的阈值积分计算费用。

(2) 不要求每条被打开的接触都短。也没有把对数四次方的和自动计入周长。

<a id="english"></a>

## English proof

On the two long-column surfaces of 782, use the groups of 851. Select a set $B$ of whole blue contacts, each spanning exactly one group, and open them. Delete the height-one pieces. Open any red feedback set $F$ on the remaining column graph. Use $L'$ of 856. The original width of $b$ is $|b|$.

**Theorem.** A cutting as in Problem 7 in three dimensions has size
$$
 O\left(N+\mathbb E\left[\sum_{b\in B}(1+\log |b|)^4+
                              \sum_{c\in F}L'(c)\right]\right).
$$
The sets may be chosen after sampling. The estimate also applies on selected whole components together with the middle part.

Use 855 and 856 from the true roofs to the piece graphs. Return by 853 and use 631 in the middle. Cut the row-piece parents by Section 4 of 635. All comparisons are made on original cells and fit together on generic verticals. At blue ends and on deleted height-one pieces the graphs already coincide. The open tetrahedra avoid $L$, have at most $n/r$ actual conflicts and are disjoint by the order in the original vertical gaps. Sum in expectation and take a realization at most that large. Use 151 for limits and the exterior. Conditional criteria require a uniform cost bound along the general-position perturbations used for a degenerate input. $\square$

**Row criterion.** Let $A$ be the original multigraph of rows and blue contacts. If every component of $A-B$ has cycle rank at most $k$, the bound becomes
$$
                  O\left((1+k)N+
                       \mathbb E\sum_{b\in B}(1+\log |b|)^4\right).
$$
For a forest no red opening is needed.

Temporarily retain all height-one pieces. The maximal rows are unchanged. Every retained blue contact is a concatenation of whole group widths. All internal separators cross it, and at an intergroup crossing the two red matches are unchanged. Distinct occurrences are never joined anew. Thus the row graph is $A-B$. Euler counting as in Section 3 of 835 gives equal component ranks on the piece column graph. Deleting height-one pieces only deletes vertices and incident edges there.

Keep a spanning tree per component. Use the paths of 827 with row weights $1+\omega(\rho')^2$ before these red cuts and pair weights on connected segments in $\Omega'_R$. Their expected total is $O(N)$ by 853. Each path stays in one component and does not repeat a piece. Indeed the projection is convex. After a strict crossing the line in the same residual component cannot cross the true roof, the piece graph or a zero-thickness blue end inside this projection. At internal original separators 853 covers both banks. The next exit must be on the opposite outer wall, with the crossing criterion of 856. Each path therefore sees at most $k$ chosen contacts. This pays $\mathbb E\sum_{c\in F}L'(c)=O(kN)$. $\square$

For the forest criterion first keep the ineligible edges. A cycle there is an obstruction to this criterion. Otherwise add eligible edges by decreasing weight $(1+\log |b|)^4$, skipping those creating a cycle. The skipped set minimizes the total charge. This is the maximum weight spanning forest after contracting the forced forest, retaining loops and parallel edges. The sum of log powers has not been assumed bounded by perimeter.
