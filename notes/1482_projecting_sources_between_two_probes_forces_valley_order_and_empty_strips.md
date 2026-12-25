# 1482　用两枚探针移动起点，排除价格峰并得到整张表上的空条带

2026-12-25 UTC · 手册第 2 问 · [同一行的间距分离](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#main) · [密度估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) · [排列条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两枚探针可来自任意行

采用 [等行和对偶表](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#main)。每行 $p$ 的非负权重 $r_{pz}\le\nu_z$ 支持于 $z\ge p$，行和为 $\delta$。记 $S$ 为权重 $\mu_p r_{pz}$ 的闭矩形深度，$S(w\wedge v)\le b_w+b_v$ 对所有终点成立。记 $B=\sum\nu_z b_z$，$L=\log_2(4/\delta)$，$\xi=LB/\delta^2$。

对每行可独立选两枚终点 $w,v\ge p$，满足 $x_w\le x_v$，$y_v\le y_w$。包括同一枚用两次。令
$$
        R(w,v)=[x_w,x_v]\times[y_v,y_w],\qquad
        t=\max(b_w,b_v).
$$
用 $F(p)$ 表示在所有选法中，$R(w,v)$ 内价格至少为 $t$ 的点得到的最大行权重，空时取零。

**定理 1。** 对 $0<\tau\le1$，
$$
        \mu\{p:F(p)\ge \tau\delta\}
          \le C\,\xi\,\tau^{-2}\left(1+\frac{\log_2(1/\tau)}{L}\right).
                                                                      \tag{1}
$$

**证明。** 只保留事件中的行，为每行固定一对实现最大值的探针，只计入定义中的终点。按 $2^{j-1}<t\le 2^j$ 对行分组，记各组行概率为 $m_j$，记 $n_j=\nu\{z:b_z>2^{j-1}\}$。所选行的 $t$ 均为正，因为在 $p\le w\wedge v\le z$ 时，所计入的每一正边都被这对探针检测到。

把每行起点移到 $q_p=w\wedge v=(x_w,y_v)$，得到的矩形在原矩形内。组内任一相交子族，取第一枚探针 $w_*$ 使 $x_w$ 最大，第二枚探针 $v_*$ 使 $y_v$ 最大，允许来自不同的行。由于
$$
       y_{w_*}\ge y_{z_*}\ge\max y_v,\qquad
       x_{v_*}\ge x_{z_{**}}\ge\max x_w ,
$$
其中 $z_*,z_{**}$ 分别是取到上述极值的两条边的终点，故 $w_*\wedge v_*=(\max x_w,\max y_v)$。这个点落在整个子族内。因此新深度至多为 $2^{j+1}$。

第 $j$ 组边权 $e_j$ 满足 $e_j\ge\tau\delta m_j$。对正质量组，按 $m_j,n_j$ 归一化后用 [矩形密度估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)，
$$
                  (\tau\delta m_j)^2
                         \le C 2^j m_j n_j \log_2(4/(\tau\delta)).
$$
每个入选起点只使用一次，且 $\sum_j2^j n_j\le4B$。求和即得 (1)。

## 2　价格的次序

**推论 2。** 在 $\xi\to0$ 的任何序列上，按行概率抽一行，再从该行独立抽取任意固定数目的终点，按横坐标递增排列。以趋于一的概率，纵坐标严格下降，价格先严格下降后严格上升，任一段可为空。价格比和相邻间距还满足 [三点分离结论](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#main)。

**证明。** 由 (1) 和 $0\le F/\delta\le1$ 得 $\mathbb E_\mu F/\delta=o(1)$。固定有序三次抽取，条件于该行和两侧点，第三点位于两侧的矩形内且价格不低于这两点的概率至多 $F/\delta$。取有限并，再用三点分离中的不可比性和价格互异性。故不存在中间项高于两侧的三元组。最小价格的左侧必严格下降，右侧必严格上升。

## 3　排除样本以外的便宜终点

**推论 3。** 在同样的抽取中，以趋于一的概率，任取三个按横坐标递增的样本点 $w,u,z$，若 $b_w<b_u$，则整张终点表中没有价格至多 $b_u$ 的点落在
$$
                         [x_z,\infty)\times[p_y,y_z].               \tag{2}
$$
倒转样本次序并交换坐标，结论也成立。

**证明。** 固定该行、$w$ 和 $z$，先在 (2) 中取价格最低的一点 $v$。若该处没有点，事件已空。除去概率趋于零的可比事件，只计三个抽样位置依次横坐标递增、纵坐标递减的事件。此时 $v$ 在 $w$ 右下方且支配 $p$。若发生所述违反事件，则 $u$ 一定被这固定的 $R(w,v)$ 计入。条件概率至多 $F(p)/\delta$。抽取前先指定三个抽样位置，最后对有限多个位置和次序求并，所以使用的是独立抽样的条件概率。

例如在价格上升的一段中，若 $w,u,z$ 依次出现，则 (2) 使 $p_y$ 与 $y_z$ 落在同一个纵坐标间隙。划出间隙所用的是横坐标至少为 $x_z$、价格至多为 $b_u$ 的全部终点。这个约束涉及没有参与该行的其他终点。它尚未排除许多行同时满足这些条件。

<a id="english"></a>

# Projecting sources between two probes forces a valley order and empty strips

**Abstract.** In the dual of the permutation coupling problem, let two low-price targets bound a rectangle northwest to southeast. We show that very little row mass can lie inside such a rectangle at prices above both probes if the coupling estimate fails. The proof moves one source per row and sums a geometric tail. In a fixed sample from a random row the prices must decrease and then increase. Certain strips contain no cheap target of the entire input.

## 1. Two probes from anywhere in the table

Use the [fixed row sums](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#english). Each row $p$ has weights $0\le r_{pz}\le\nu_z$ on $z\ge p$ with sum $\delta$. The depth $S$ of the closed rectangles of weights $\mu_p r_{pz}$ satisfies $S(w\wedge v)\le b_w+b_v$ for all targets. Write $B=\sum\nu_z b_z$, $L=\log_2(4/\delta)$ and $\xi=LB/\delta^2$.

For each row allow any two targets $w,v\ge p$ with $x_w\le x_v$ and $y_v\le y_w$, possibly equal. Put
$$
        R(w,v)=[x_w,x_v]\times[y_v,y_w],\qquad
        t=\max(b_w,b_v).
$$
Let $F(p)$ be the largest row weight inside $R(w,v)$ on targets of price at least $t$, maximizing over such choices and taking zero for an empty family.

**Theorem 1.** For $0<\tau\le1$,
$$
        \mu\{p:F(p)\ge \tau\delta\}
          \le C\,\xi\,\tau^{-2}\left(1+\frac{\log_2(1/\tau)}{L}\right).
                                                                     \tag{1}
$$

*Proof.* Keep only the rows of this event and fix a maximizing pair for each. Use only the targets counted in the definition. Group rows by $2^{j-1}<t\le 2^j$ with row masses $m_j$, and let $n_j=\nu\{z:b_z>2^{j-1}\}$. The selected rows have $t>0$, since $p\le w\wedge v\le z$ for every edge counted and the probes detect its positive weight.

Move the source of each row to $q_p=w\wedge v=(x_w,y_v)$, shrinking the rectangles. In an intersecting subfamily of one group choose the first probe $w_*$ attaining the largest $x_w$ and the second probe $v_*$ attaining the largest $y_v$, possibly from different rows. For the respective endpoints $z_*,z_{**}$ of the two selected edges we have
$$
         y_{w_*}\ge y_{z_*}\ge\max y_v,\qquad
         x_{v_*}\ge x_{z_{**}}\ge\max x_w.
$$
Thus $w_*\wedge v_*=(\max x_w,\max y_v)$ belongs to every rectangle in the subfamily. This bounds the new depth by $2^{j+1}$.

The edge weight $e_j$ of group $j$ is at least $\tau\delta m_j$. For positive groups, normalize by $m_j,n_j$ and use the [density bound](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) to get
$$
                   (\tau\delta m_j)^2
                         \le C 2^j m_j n_j\log_2(4/(\tau\delta)).
$$
Each selected row was used only once and $\sum_j2^j n_j\le4B$. Summation proves (1). $\square$

## 2. Order of the prices

**Corollary 2.** Along any sequence with $\xi\to0$, sample a row and then draw any fixed number of targets independently in it. In increasing order of the first coordinate, with probability tending to one the second coordinates strictly decrease, and prices strictly decrease and then strictly increase, allowing either part to be empty. The price ratios and coordinate gaps also satisfy the [three-point separation](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#english).

*Proof.* By (1) and $0\le F/\delta\le1$ we have $\mathbb E_\mu F/\delta=o(1)$. For three designated draws, condition on the row and the two outside points. The conditional probability that the third falls in their rectangle with price at least both outside prices is at most $F/\delta$. Take a finite union bound and apply incomparability and distinctness of prices from the separation result. Thus no triple can have its middle price above both outer prices. Prices must decrease to their minimum and increase thereafter. $\square$

## 3. Excluding targets outside the sample

**Corollary 3.** With probability tending to one, for any three sampled points $w,u,z$ in increasing order of first coordinate with $b_w<b_u$, no target of the whole table of price at most $b_u$ lies in
$$
                           [x_z,\infty)\times[p_y,y_z].             \tag{2}
$$
There is also the version exchanging the coordinates and reversing the order.

*Proof.* Fix the row and the two designated outer draws $w,z$. We may restrict to the case when they are incomparable and ordered as indicated, and when the full triple has decreasing second coordinates, since the failure of incomparability has vanishing probability. Before examining $u$, choose a cheapest target $v$ in (2), if there is one. It is southeast of $w$ and dominates $p$. If (2) contains a target as in the excluded event and $b_w<b_u$, then $u\in R(w,v)$ with $b_u\ge\max(b_w,b_v)$. For the independent middle draw this has probability at most $F(p)/\delta$. Use a finite union bound over the choices of the three draw indices and their order, and take expectations. $\square$

For instance, on an increasing-price part, (2) puts $p_y$ and $y_z$ in the same gap between ordinates of all targets of abscissa at least $x_z$ and price at most $b_u$. These include targets unused by this row. The argument does not yet preclude such gaps in many rows simultaneously.
