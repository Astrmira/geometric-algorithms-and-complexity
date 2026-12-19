# 927　每一行都可放回真实带图，带环只按不同带边的门槛计费

2026-12-19 · [English proof](#english) · [真屋面](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [连线](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#main) · [分带](895_true_strip_adjacencies_after_opening_blue_contacts.md#main) · [截断](895_true_strip_adjacencies_after_opening_blue_contacts.md#cost) · [蓝代表](926_one_blue_representative_per_independent_strip_coordinate.md#main) · [缺口树](925_exact_separation_into_a_gap_spanning_tree_and_a_strip_cycle_integral.md#main)

<a id="main"></a>

## 1　包括没有直接横穿的行

取 782 的抽样。在选外框时令四面体四角的水平投影为凸四边形，故每端各有两个框面。这样的框可以任意大。例如以水平菱形的一对相对顶点取同一正高度，另一对取相反高度，再放大并作充分小的一般扰动。输入全在其内部。

**引理 1。** 每个原极大行均符合 895 第 1 节的可用条件。按该篇作带表，所有蓝接触均有带边，且 924 不要求无环的条件全部成立。整高列收组后同样如此。

**证明。** 按 630 第 4 节、633 和 782，一行是同一张支撑上的凸四边形，蓝边是贯通的两道普通真折线，避开三面点。正厚度处没有真面在原边终止造成的替代横线，长列避开零厚终端及本端分点。两条蓝边在不同直线上，否则四边形退化。框在一端只有一条可能的换面线，且框面与输入无交，故行支撑是输入真面。

629 的闭层排除 $L$ 中任一原边的实际接触，也排除该行内部达到自身三角形边。若另一张真面在行开部遇到它，离开红分隔时就会进入该处紧贴真高度的正厚开格。在一根内部红分隔上也一样，两岸使用相同的真片，各有一侧邻域。一般位置下两真面横交，横越点附近总有一小片在所用高度的内侧且不在分隔上。故整个开四边形没有这种障碍。此论证没有用到红分隔所在墙是直接墙。

因此 895 可在每格补一根连线。每行在同一带内连排，每一对岸的配对顺序由同一条真交段的实际位置给出，且不同邻带范围不交。整组在一行占连续格，跨整组的蓝配对在另一行接同组。替换成一格后各次序保持。计算直接横穿数时仍用替换前的表。$\square$

<a id="global"></a>

## 2　用截断横穿数支付整体项

取 923 第 3 节的混合价格。用 924 的带图 $H$、缺口图 $D$ 和 926 的 $\theta_\lambda$。蓝接触 $b$ 内有 $d_b$ 次直接红横穿和 $l_b$ 次横侧横穿，令 $D_\lambda=\sum_{b\mapsto\lambda} d_b$。按 $D_\lambda$ 递减取 895 的最大生成森林，其外的带边集合为 $J$。取任意固定 $0<\delta<1$，$K>0$。

**定理 2。** 手册第 7 问的三维切割上界有
$$
 \boxed{\displaystyle
    O_{\delta,K}\left(N+\mathbb E P_D+
        \mathbb E\sum_{\lambda\in J}
              [\,\theta_\lambda-K(1+D_\lambda)^\delta\,]_+
                     \right).}                                  \tag{1}
$$
这里 $P_D$ 如 925，缺口树可用红接触、允许的整组蓝接触和免费行断口。每条带边在最后一项只出现一次，即使它有任意多段蓝接触。还可将 $(1+D_\lambda)^\delta$ 改为
$$
     1+\frac{D_\lambda}
      {\mathcal A(D_\lambda)(1+\log\mathcal A(D_\lambda))^{1+\epsilon}}
$$
其中 $\epsilon>0$ 固定，分子为零时分数取零，$\mathcal A$ 如 879。

**证明。** 两端合计 $|J|$ 至多是原蓝接触数，故期望 $O(N)$。据 895 式 (1)，在 $2^j\le D_\lambda<2^{j+1}$ 这一档，期望条数至多 $CN2^{-j}\mathcal A(2^j)$。乘 $O_\delta(2^{\delta j})$ 后可和。另一种写法直接用该篇式 (2)。按 926 式 (2) 及 923 式 (4) 即得 (1)。$\square$

例如，若非树带边上的每个蓝接触都横跨恰一组且 $l_b\le C(1+D_\lambda)^C$，整体项可全付。因为每份实际价格都至多 $C'(1+\log(1+D_\lambda))^4$，用 926 的最大值。更一般地即使有多组蓝接触，只须在 $K(1+D_\lambda)^\delta$ 门槛上用 926 式 (3) 证出相应带坐标。并不要求每个多组接触可单独打开。

这里没有控制所有 $P_D$，也没有把横侧当作 879 的观察边。直接横穿的截断估计不自动给出 (1) 中所有带边的消失门槛。

<a id="english"></a>

## English proof

Choose an enclosing tetrahedron whose four vertices project in convex position, with two upper and two lower faces. One may assign opposite heights to the two diagonals of a horizontal diamond, enlarge it and perturb generically. Each original maximal row of 782 meets the admissibility conditions of 895. By 630 §4, 633 and 782 it is a convex quadrilateral on one supporting face with two distinct ordinary folds as its blue sides, continuous across internal red separations and free of true triple points. Long columns avoid zero-thickness terminals and the relevant division points. A frame face cannot support the row since on each end the frame has just one possible switch line and does not meet the input. By 629 no marked edge meets the row, including its own triangle edges. If a different true face met the open quadrilateral it would enter an adjacent open cell just inside the roof. This applies on an internal red separation as well since both banks use the same roof face, and a transverse intersection has nearby points on the inner side off the wall. This does not require a direct wall.

Use 895 to add a connector in every cell. All rows now belong to ordered strip tables, and all blue contacts map to strip edges with the monotonicity and disjoint neighbor ranges of 924. Whole groups occupy consecutive slots and their blue pairing continues through the same group on the other row. Compressing such groups preserves the order properties. Direct crossings are still counted before compression.

Use the mixed prices of 923 §3. Let $D_\lambda$ be total direct crossings in the blue contacts assigned to a strip edge. Let $J$ be the complement of a maximum spanning forest for $D_\lambda$ in $H$. For fixed $0<\delta<1$ and $K>0$, (1) follows from 923 (4) and 926 (2). Indeed $\mathbb E|J|=O(N)$ by the original contact count. By 895 (1) the expected number in $J$ with $2^j\le D_\lambda<2^{j+1}$ is $O(N2^{-j}\mathcal A(2^j))$. Multiplying by $O_\delta(2^{\delta j})$ gives a summable series. The alternative allowance follows directly from 895 (2).

In particular the entire global charge is covered if on these nontree edges every contact spans one whole group and each transverse count $l_b$ is polynomial in $1+D_\lambda$. Apply the maximum bound of 926 to the actual blue prices, which grow at most as the fourth power of $1+\log(1+D_\lambda)$. For unavailable multigroup openings, the cycle certificate of 926 (3) at the indicated threshold suffices instead. Neither the full gap tree cost nor all such thresholds have been bounded in general. Transverse walls have not been treated as original observing edges.
