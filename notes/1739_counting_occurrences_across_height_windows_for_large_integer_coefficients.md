# 1739　历史块跨过高度窗口时的计数与大整数系数下的平面弱网

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [分组定位](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) · [双带](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) · [四步位移](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main) · [面积档](1738_collinear_pairs_and_arithmetic_progressions_in_weighted_area_bins.md#main) · [English proof](#english)

<a id="main"></a>

设平面有限支撑概率在质量至多 $R^{-\delta}$ 的例外集以外有共同表示
$$
 (p,1)=Tz_p/d_p,\quad 0\ne d_p\in\mathbb R,\quad
 z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2 .
$$
矩阵 $T$ 任意。记 $f(\mu,R)$ 为对全部凸集的最小弱 $1/R$-网大小。取二进制对数，令
$$
 \begin{aligned}
 V&=\lceil\log(32RqH)\rceil,\\
 F(q,V)&=\max\left\{q^2V,\ \min\left(
 q^{167/68}V^{16/17},\ q^{42/17}V^{32/51},\ q^{5/2}V^{1/2}
                       \right)\right\}.
 \end{aligned}
$$

**定理 1。** 若 $F(q,V)\le R^{1/2-\delta}$，其中 $\delta>0$ 固定，则 $f(\mu,R)=O_\delta(R^{3/2-c_\delta})$，$c_\delta>0$。在 $V=q^{v+o(1)}$、$q\to\infty$ 时，$F=q^{\phi(v)+o(1)}$，其中
$$
 \phi(v)=\begin{cases}
 167/68+16v/17 & 0\le v\le3/64,\\
 42/17+32v/51 & 3/64\le v\le3/13,\\
 5/2+v/2 & 3/13\le v\le1,\\
 2+v & 1\le v .
 \end{cases}
$$
例如 $V=q^{1/2+o(1)}$ 时可取 $q\le R^{2/11-\epsilon}$，原来 [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main) 给 $q\le R^{34/201-\epsilon}$。多项式高度的维数指数仍为 $34/167$。

## 1　固定读数时数出现次数

沿一列参数若 $f(\mu,R)\ge R^{3/2-o(1)}$，用 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 和 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 在可用点上取 $m=R^{1/2+o(1)}$ 的共图有序表。记 $\lessapprox$ 允许 $m^{o(1)}$ 因子。令
$$
           k=m/(Vq^2),\qquad D=m/q^2=kV.
$$
只需研究 $k\ge m^\eta$ 的情形，$\eta>0$ 固定。分母组为 $g(p)=\lfloor\log|d_p|/V\rfloor$，仿射变化不改分母。

**定位引理。** [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#main) 中所有格心结论同时在边长 $r=1/D$ 成立。特别是有 $b\ll q$ 个组和参数 $t$ 满足
$$
               \sqrt b\lessapprox t\lessapprox b,\qquad D\lessapprox t .        \tag{1}
$$

沿 [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) 对组人口、行组交大小作二次幂分档。留下 $m^{4-o(1)}$ 条旗，记行组交大小为 $[m/t,2m/t)$。每点在长 $O(V)$ 的对数高度窗口中出现 $\lessapprox V$ 次。固定点 $p$ 的未除分母面积
$$
          |\det((p,1),Tz_u,Tz_v)|
$$
的非零对数按宽度 $V$ 分档只有 $O(q^2)$ 档，见 [1435 引理 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)。

取 $a=\lfloor D/L\rfloor$ 次前驱，其中 $L=m^{o(1)}$ 充分大。沿 1729 的同组三点论证跳过各点的前 $a$ 次，选择到第 $a$ 个前驱的行号差的一档，分块。每点在每块至多出现 $a$ 次。块的对数高度区间 $I_j$ 包含块内的实际对数高度，同一模三余类内按序排列且内部不交。取 $\ell$ 为略大于该篇仿射带上限的整数，$\ell\lessapprox m/a$。标记同组中两处相邻秩差都至少 $\ell$ 的三元组的三条旗。

对于标记所在的点 $p$，按 1729，其块区间必交某个固定面积档给出的长 $20V$ 的窗口，已扣除 $2g(p)$ 的平移。固定 $p$、档和余类。完全落入窗口的块中，**合计**只有 $\lessapprox V$ 次出现。与窗口相交而伸到外面的块至多两个，每端至多一个，各贡献至多 $a$ 次。这对退化为单点的区间也适用。因此标记数至多
$$
                m^{3+o(1)}q^2(V+a)
                \le m^{4+o(1)}(1/k+1/L).                            \tag{2}
$$
右端的隐含损失只取决于原点数、窗口上限和读数上限。分档只另损对数因子。可预先取足够大的次幂以下因子 $L$ 使损失可略，跳过的 $m^{3+o(1)}a$ 次也可略。

此后按 1729，每行每组只需两个长 $\ell$ 的秩区间。删去前向 $\ell$ 秩横距大于 $L'\ell/m$ 的位置，每行损失至多 $m/L'$，$L'=m^{o(1)}$ 可取充分大。故每行每组只用 $m^{o(1)}$ 个边长 $1/D$ 的格子。沿用该篇末段的关联估计，每个留下的组格交有 $\gtrapprox m^3/t^2$ 个不同点。由 1726 的球界又至多 $\lessapprox m^3/D^2$，得 (1)。每组格心数 $\lessapprox t^2/b$，总数 $\lessapprox t^2$。对 $r\le u\le1$，半径 $u$ 的球和半宽 $u$ 的带内格心数分别 $\lessapprox t^2u^2,t^2u$，起点相应界把 $t^2$ 换成 $m^3$。引理得证。

## 2　把空间尺度与可读行数分开

对定位后留下的旗用 [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#main)。有 $m^{3-o(1)}$ 个起点，各有 $\gtrapprox q^2 k$ 个不同的 $A$，每个 $A$ 在两段各有 $\gtrapprox t$ 个移位。$A+Y,A+2Y$ 均落在同一个大小 $O(q^2)$ 的集合中。记录 $A+Y$ 和移位 $Y$ 即可还原 $A$，故 $kt\lessapprox b$。

第一段上照 1735 取熵。以 $w=\log k,\ s=\log t,\ l=\log b,\ Q=\log q$ 记规模。1736 式 (6) 的下界不变，[1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) 的上界用新格宽，给出
$$
 6l-2Q+3w-29(l-w-s)
       \le 12s-l-2\log D+o(\log m).
$$
从而
$$
                  kt\lessapprox b,\qquad
                  k^{34} V^2 t^{17}\lessapprox q^2 b^{22}.          \tag{3}
$$
在第二式分别用 $t\gtrapprox\sqrt b$ 及 $t\gtrapprox kV$，在第一式用 $t\gtrapprox kV$。以 $b\ll q$ 代入，依次得到
$$
 k^{68}V^4\lessapprox q^{31},\qquad
 k^{51}V^{19}\lessapprox q^{24},\qquad
 k^2V\lessapprox q .
$$
故 $m\lessapprox F(q,V)$。若定理失败，沿反例子列必有 $k\ge m^\eta$，因 $F\ge q^2V$。此时 $m=R^{1/2+o(1)}$ 矛盾。$\square$

## 3　面积档的必要等差数列数

**推论 2。** 在上述 $f(\mu,R)\ge R^{3/2-o(1)},\ k\ge m^\eta$ 条件下，沿用 [1738](1738_collinear_pairs_and_arithmetic_progressions_in_weighted_area_bins.md#main) 原输入上公差绝对值超过 $100$ 的计数 $P_p^*$，有 $R^{3/2-o(1)}$ 个不同可用起点各满足
$$
 \frac{P_p^*}{q^2}\gtrapprox
 \max\left\{k,\ \frac{k^3V^2}{q},\ \frac{k^2V^{2/3}}{q^{1/3}},
            \ \frac{k^8V^2}{q^3},\ \frac{k^{12}V^{42/17}}{q^{79/17}}\right\}.
$$
事实上 1738 的直接计数及同差格心对的二阶矩分别给
$$
      P_p^*/q^2\gtrapprox kt^2/b,\qquad
      P_p^*/q^2\gtrapprox bk^2D^2/t^4.
$$
后一式中格宽 $1/D$ 只进入二阶矩，行数仍用 $q^2 k$。在第一式用 (1)，再按 $2:1$ 权重取两式几何平均，最后分别由 (3) 的两式消去第二式中的 $t$，即得所列五项。$\square$

<a id="english"></a>

# Counting occurrences across height windows for large integer coefficients

Let $f(\mu,R)$ be the smallest size of a weak $1/R$-net for all convex sets for a finitely supported planar probability. Outside mass at most $R^{-\delta}$ suppose its sites have a common representation
$$
 (p,1)=Tz_p/d_p,\quad 0\ne d_p\in\mathbb R,\quad
 z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2 .
$$
The real matrix $T$ is arbitrary. With binary logarithms set
$$
 \begin{aligned}
 V&=\lceil\log(32RqH)\rceil,\\
 F(q,V)&=\max\left\{q^2V,\ \min\left(
 q^{167/68}V^{16/17},\ q^{42/17}V^{32/51},\ q^{5/2}V^{1/2}
                         \right)\right\}.
 \end{aligned}
$$

**Theorem 1.** If $F(q,V)\le R^{1/2-\delta}$ for fixed $\delta>0$, then $f(\mu,R)=O_\delta(R^{3/2-c_\delta})$ for some $c_\delta>0$. When $V=q^{v+o(1)}$ and $q\to\infty$, $F=q^{\phi(v)+o(1)}$ with
$$
 \phi(v)=\begin{cases}
 167/68+16v/17 & 0\le v\le3/64,\\
 42/17+32v/51 & 3/64\le v\le3/13,\\
 5/2+v/2 & 3/13\le v\le1,\\
 2+v & 1\le v .
 \end{cases}
$$
For instance at $V=q^{1/2+o(1)}$ one can use $q\le R^{2/11-\epsilon}$, improving $34/201$ from [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#english). The polynomial height exponent remains $34/167$.

## 1. Counting occurrences for a fixed reading

On any sequence with $f(\mu,R)\ge R^{3/2-o(1)}$ use [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) and [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) for an ordered table on the available sites with $m=R^{1/2+o(1)}$ in the common chart. Write $\lessapprox$ for uniform $m^{o(1)}$ losses. Put
$$
                 k=m/(Vq^2),\qquad D=m/q^2=kV .
$$
We need only the case $k\ge m^\eta$ for fixed $\eta>0$. The denominator groups are $g(p)=\lfloor\log|d_p|/V\rfloor$, unaffected by affine changes.

**Localization lemma.** All center conclusions of [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#english) hold simultaneously at cell width $r=1/D$. In particular we have $b\ll q$ groups and a parameter $t$ with
$$
               \sqrt b\lessapprox t\lessapprox b,\qquad D\lessapprox t .        \tag{1}
$$

Use the dyadic bins of [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#english) for group population and row and group intersection size, retaining $m^{4-o(1)}$ flags at intersection size in $[m/t,2m/t)$. Each point occurs at most $\lessapprox V$ times in a log height window of length $O(V)$. For fixed $p$, the nonzero undivided areas
$$
               |\det((p,1),Tz_u,Tz_v)|
$$
have logs in $O(q^2)$ bins of width $V$ by [1435, Lemma 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english).

Take $a=\lfloor D/L\rfloor$ predecessors with $L=m^{o(1)}$ sufficiently large. Use the three ranks argument in 1729. Skip the first $a$ appearances per point, select a dyadic bin for row distances to the $a$-th predecessor and take blocks. Each point appears at most $a$ times per block. The log height interval $I_j$ contains all actual log heights in the block and the intervals are ordered with disjoint interiors within each residue modulo three. Take an integer $\ell\lessapprox m/a$ just above the affine band bound there. Mark all three flags of any same-group triple with both successive rank gaps at least $\ell$.

At any marked point $p$ the block interval must intersect a window of length $20V$ associated to an area bin, translated as in 1729 by subtracting the contribution from $2g(p)$. Fix $p$, bin and residue. The blocks contained in the window have $\lessapprox V$ appearances **in total**. At most two intersecting blocks extend outside the window, at most one per end, contributing at most $a$ appearances each. This also covers singleton intervals. Thus the total number of marked flags is at most
$$
                m^{3+o(1)}q^2(V+a)
                  \le m^{4+o(1)}(1/k+1/L).                          \tag{2}
$$
The losses in this bound use only the original point count, window cap and reading cap. Binning costs logarithmic factors. Hence $L$ can be chosen in advance to make this loss negligible, as is the skipped count $m^{3+o(1)}a$.

As in 1729 two intervals of $\ell$ ranks suffice per row and group. Remove ranks of forward $\ell$-rank abscissa span above $L'\ell/m$, losing at most $m/L'$ per row with $L'=m^{o(1)}$ sufficiently large. Thus each row and group uses only $m^{o(1)}$ cells of side $1/D$. The final incidence estimate there leaves at least $\gtrapprox m^3/t^2$ distinct points per occupied group and cell intersection. The ball cap of 1726 bounds this by $\lessapprox m^3/D^2$, proving (1). There are $\lessapprox t^2/b$ centers per group and $\lessapprox t^2$ in total. Balls of radius $u$ and strips of half-width $u$ for $r\le u\le1$ have at most $\lessapprox t^2u^2,t^2u$ centers respectively, with $m^3$ in place of $t^2$ for anchors. This proves the lemma.

## 2. Separating the spatial scale from the number of readable rows

Apply [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#english) to the flags left by localization. There are $m^{3-o(1)}$ anchors with $\gtrapprox q^2 k$ distinct $A$ each and $\gtrapprox t$ shifts per piece per $A$. Both $A+Y,A+2Y$ lie in one set of size $O(q^2)$. Recording $A+Y$ and $Y$ recovers $A$, giving $kt\lessapprox b$.

Use entropy on the first piece as in 1735. Write $w=\log k,\ s=\log t,\ l=\log b,\ Q=\log q$. The lower bound (6) of 1736 stays the same. The upper bound of [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#english) uses the new cell width, so
$$
 6l-2Q+3w-29(l-w-s)
       \le 12s-l-2\log D+o(\log m).
$$
Hence
$$
                  kt\lessapprox b,\qquad
                  k^{34} V^2 t^{17}\lessapprox q^2 b^{22}.          \tag{3}
$$
In the second inequality use $t\gtrapprox\sqrt b$ and separately $t\gtrapprox kV$. In the first use $t\gtrapprox kV$. With $b\ll q$ this gives respectively
$$
 k^{68}V^4\lessapprox q^{31},\qquad
 k^{51}V^{19}\lessapprox q^{24},\qquad
 k^2V\lessapprox q .
$$
Thus $m\lessapprox F(q,V)$. Failure of the theorem would give a sequence with $k\ge m^\eta$ since $F\ge q^2V$, contradicting $m=R^{1/2+o(1)}$. $\square$

## 3. Required progression count in the area bins

**Corollary 2.** Under the same hypotheses $f(\mu,R)\ge R^{3/2-o(1)}$ and $k\ge m^\eta$, use the counts $P_p^*$ of [1738](1738_collinear_pairs_and_arithmetic_progressions_in_weighted_area_bins.md#english) on the available input with absolute step over $100$. There are $R^{3/2-o(1)}$ different available anchors each satisfying
$$
 \frac{P_p^*}{q^2}\gtrapprox
 \max\left\{k,\ \frac{k^3V^2}{q},\ \frac{k^2V^{2/3}}{q^{1/3}},
            \ \frac{k^8V^2}{q^3},\ \frac{k^{12}V^{42/17}}{q^{79/17}}\right\}.
$$
Indeed the direct count and the second moment over center pairs of equal difference in 1738 give
$$
      P_p^*/q^2\gtrapprox kt^2/b,\qquad
      P_p^*/q^2\gtrapprox bk^2D^2/t^4.
$$
In the latter the width $1/D$ occurs only in the second moment, keeping $q^2 k$ for the row count. In the first use (1), then take the geometric mean of the two bounds with weights in ratio $2:1$, then apply the two inequalities of (3) separately to eliminate $t$ in the second bound. This gives the five terms. $\square$
