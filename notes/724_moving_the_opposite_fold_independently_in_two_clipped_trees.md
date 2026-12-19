# 724　反端折线可以沿两棵树各自移动

2026-12-19 · [English proof](#english) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [两棵树](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [根](717_the_entire_common_band_of_every_group_at_target_cost.md#main) · [整批](718_one_random_pivot_pays_for_the_whole_run_of_exposed_new_rows.md#main) · [固定极值](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#steps) · [内部价格](723_exponential_prices_at_internal_folds_chosen_by_a_linear_objective.md#main)

<a id="main"></a>

## 1　允许使用的位置

取 673 的任意路径分组，允许 653 的初次有界截短。每组仍按 711 作两棵中位树，节点是连续块段 $X$，止块为 $i(X)$。写
$$
             s_X=\max_{i\in X}a_i,\qquad t_X=\min_{i\in X} b_i .
$$
根为 $J$。看完所有数据及分组，取公共严格内部折线 $s_J<f<t_J$。以下选择不要求任何抽样概率下界。

* 上树每个节点另取整数 $s_X\le u_X\le f$，从父亲到孩子不增。用 $V_X(u_X,t_X)$。
* 下树每个节点另取整数 $f\le v_X\le t_X$，从父亲到孩子不减。用 $V_X(s_X,v_X)$。

$V_X(a,b)$ 是 711 的全宽四角上壳。允许 $u_J<v_J$。上树只取 $f$ 以上的行，下树只取 $f$ 以下的行。两棵树的 $X$ 各自编号。

对上树记 $B_X(u)$ 为可用的反端价格。可在 $X$ 中任选一条列 $D$。若 $u$ 是其选中下端，取该处 710 的价格，若严格在内部，取 723 的 $F_D(u)$，不要求其斜率质量为正。下树对称。可用所有适用价格的最小值。沿用 $N=r^2+mp^3$。

**定理 1。** 按 719 的覆盖和冲突要求，有切割界
$$
 \boxed{\displaystyle
 O\left(N+\mathbb E\min_{f,u,v}
     \left[\sum_{\rm 上树}B_X(u_X)^3+
            \sum_{\rm 下树}B_X(v_X)^3\right]\right).}              \tag{1}
$$
各组各自选择并求和。取 $u_X=s_X,\ v_X=t_X$ 可恢复 719 的实际价格版。也可以在一条下降路径的前段固定取 $f$，后段才改用局部极值。

<a id="root"></a>

## 2　根的两个起始面可以不同

用 717 的切割覆盖 $Y_J(s_J,t_J)$，仍允许该篇在内部另选均匀随机的辅助分界。在本篇选择的 $f$ 上把它切开。上半只留下
$$
               [V_J(u_J,t_J),U]\big|_{[f,t_J)} ,
$$
下半只留下 $[V_J(s_J,v_J),U]$ 在 $[s_J,f)$ 的部分。两部分都在原闭层内。确实把较短区间的图在缺失的行上补为 $U$，仍凹且在原外角取等，故不低于原图。用新图的至多两个仿射片和一张分界竖面可把每只已有四面体裁成常数只常面数凸体，丢掉空内部分片，再各自剖成四面体。开冲突不增加。所取两半的开投影不交，两边在 $f$ 上的起始高度无需相等。

本构造不能把整只 $Y_J(s_J,t_J)$ 都先取走。较短的作图区间通常给出较高的起始图。这里沿用 717 的切割，只保留位于新图上方的体积。

<a id="move"></a>

## 3　非根的次序和费用

写上树。红拆以后，非根 $X$ 收到 $V_X(u_{\rm par},d)$，$d=t_{\rm par}$。在 $[d,t_X)$ 上用 718 取到 $V_X(d,t_X)$，空批略去。两图沿 $d$ 拼合，向下在 $[u_X,u_{\rm par})$ 补真屋面。因为 $u_X\le u_{\rm par}$，补好后是凹图，且在 $[u_X,t_X)$ 的四角都取真实高度。故可一次降到 $V_X(u_X,t_X)$，只取 $[f,t_X)$。在中位止块两侧作红拆，各孩子收到上述形式的图。止块在本半一次降至本块最终四角图。下树反转，两半最后正好用同一张块图。由 711、635 完成覆盖及还原原列。

所有新图的闭层都包含在同一节点原来的 $Y_X(s_X,t_X)$ 内，见第 2 节的补全。因而 719 的原边 $x_X$ 检验可原样使用。按 710 第 3 节，负端传送只用所列的完整名单、原边和普通真交整段。内部的 $F_D(u_X)$ 具有相同三项，所用列有整个新区间。于是
$$
      \omega(V_X(u_X,t_X))\le x_X+C'_{i(X)}+B_X(u_X)
$$
其中 $C'_{i(X)}$ 用止块上端。每块只停止一次。

红拆、收到的图和止块降面与 719 第 3 节一样，按母图及孩子、止块的原边项支付。具体而言，红拆后各孩子在公共投影内的收到图不低于其终图，因此途中取出的部分仍在各孩子原闭层内。止块用全块原闭层。非根接批比较若有接点，沿平面向共同真高端 $t_X$ 走，遇到旧图、新图或原边。各节点只需常数次，新增批图用 718 式 (1)。没有为只在比较中使用的补全真屋面计入新行。常面数局部切割用 635，得到 (1)。$\square$

<a id="compute"></a>

## 4　有限状态递推

给定每个位置的非负费用 $c_X(q)$。固定 $f$，在上树令
$$
   D_X(q)=c_X(q)+
      \sum_{Y\in\operatorname{ch}(X)}
                 \min_{s_Y\le z\le q} D_Y(z),
                        \qquad s_X\le q\le f .
$$
其中 $\operatorname{ch}(X)$ 是孩子集。在下树改为 $\min_{q\le z\le t_Y}$。自底向上，按节点选值后各孩子只受一条单向约束，所以递推精确。上树的 $D_X(q)$ 实际与 $f$ 无关，只需一次算到 $t_J-1$，下树同理。两根分别作前、后缀最小，取共同 $f$ 的两值之和最小即可。每组状态数至多块数乘最大列高的常数倍。给定费用后，递推和回读的时间均为状态数的线性量级，不承担构造全部实际价格的时间。

特别地，若能在每组找到共同线 $f$，对各止块各取一条原列，使 723 中 $\sigma_D(f)\ge\delta>0$，两树都取 $f$ 即给目标阶。允许有例外。若在一个节点改用极值，以后只要保持相应方向的次序，仍可切回其他有价格的内部线。无法直接从每列各有一条廉价折线推出这些单向约束。

<a id="english"></a>

## English proof

Use both median trees of 711 on every group of 673, with optional bounded initial trimming. Write $i(X)$ for the stopping block at a node $X$, $s_X=\max_X a_i$, $t_X=\min_X b_i$, and $J$ for the root. Choose a common interior fold $s_J<f<t_J$ after seeing the data.

* In the upper tree choose $s_X\le u_X\le f$, nonincreasing from parent to child. Use $V_X(u_X,t_X)$.
* In the lower tree choose $f\le v_X\le t_X$, nondecreasing from parent to child. Use $V_X(s_X,v_X)$.

These are the full four-corner upper hulls. Keep only the respective halves at $f$. For the opposite fold $q$ use the minimum price $B_X(q)$ available on a column of $X$, using 710 at a selected end or the full $F_D(q)$ of 723 at an interior fold, including folds with zero objective mass.

**Theorem.** With the cutting guarantees of 719 and $N=r^2+mp^3$, the expected size is at most
$$
 O\left(N+\mathbb E\min_{f,u,v}
       \left[\sum_{\rm upper} B_X(u_X)^3+
             \sum_{\rm lower} B_X(v_X)^3\right]\right)
$$
with independent choices per group. No lower bound on the probability of a chosen fold is needed.

**Proof.** Cut the full root layer $Y_J(s_J,t_J)$ by 717, retaining the auxiliary uniform split used there. Above the present $f$ keep only the part above $V_J(u_J,t_J)$. Below $f$ keep only the part above $V_J(s_J,v_J)$. Both are contained in the original layer. Extending a shorter graph by the true roof on the missing rows gives a concave function attaining the original corner heights, hence dominating the old graph. Each original tetrahedron is clipped with constantly many planes, using the two affine pieces of each new graph. Triangulate the full-dimensional parts retained. Open conflicts cannot increase. This uses the cutting of 717 on just the required volume. Taking out the entire old layer would leave too little volume when a new graph starts higher.

A nonroot upper node $X$ receives $V_X(u_{\rm par},d)$ with $d=t_{\rm par}$. Prepare the new rows $[d,t_X)$ separately down to $V_X(d,t_X)$ by 718 if nonempty. Glue at $d$ and for comparison extend by the true roof over $[u_X,u_{\rm par})$. This is possible by monotonicity. The resulting concave function attains all four corner heights over $[u_X,t_X)$, so lower once to $V_X(u_X,t_X)$ and keep only the part above $f$ in row order. Split at the two sides of the median block and lower that block to its own final graph in this half. The reversed tree finishes at the very same block graph. Use 711 and 635 to finish the covering and the return to original columns.

The shortened layers are contained in $Y_X(s_X,t_X)$ by the extension argument. Hence the original edge tests $x_X$ of 719 still apply. Section 3 of 710 uses precisely the lists included in $F_D(u_X)$ at the negative end, and the witnessing column contains the entire new interval. Thus
$$
 \omega(V_X(u_X,t_X))\le x_X+C'_{i(X)}+B_X(u_X)
$$
with the upper end price of the stopping block used once. Red splits, inherited graphs and final block adjustments are paid by the parent graph and the original edge lists of the children and the stopping block, as in 719. Indeed on the common domain each inherited graph dominates the child target, so the intervening layers remain in the respective original layers. At a batch join follow a plane contact towards the common true end $t_X$ to reach an old graph, the new graph or an original edge. Each node has bounded incidence and the new batch price is covered by 718. The comparison extension by the true roof never contributes extra rows. The constant-face cutting of 635 proves the bound. $\square$

**Computation.** For any assigned costs $c_X(q)$ use
$$
 D_X(q)=c_X(q)+\sum_{Y\ {\rm child\ of}\ X}\min_{s_Y\le z\le q}D_Y(z)
$$
in the upper tree and the suffix minimum on $[q,t_Y]$ in the lower tree. For fixed $q$ these values are independent of $f$. Compute the upper tree up to $t_J-1$ and the lower tree down to $s_J+1$. Combine the root prefix and suffix minima at the best common $f$. Independence of the child decisions given the parent proves exactness. Given the costs, the time including recovery is linear in the number of states, at most a constant times block count times maximum height in each group.

In particular if a common $f$ has objective mass at least a fixed $\delta>0$ in a representative column of each stopping block, take both trees constantly equal to $f$ and apply 723. The condition of having a cheap fold separately in every column does not ensure the two monotonicity constraints.
