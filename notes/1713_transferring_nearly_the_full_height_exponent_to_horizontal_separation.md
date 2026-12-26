# 1713　把接近完整的一次幂高度增长传给横距

2026-12-26 UTC · 手册第 2 问 · [有序表](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [跨段传递](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) · [分量端点对](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main) · [English proof](#english)

<a id="main"></a>

## 1　任意连续段给出的间距

取 951 第 1 节的有序严格凹表，行长可放宽到至多 $m^{1+o(1)}$，行数与标号数均至多 $m^{3+o(1)}$。横坐标在 $[0,1]$，同行互异，共点行的割线方向区间不交。行的高度、方向与历史条件均用该节假设。设一批 $m^{3-o(1)}$ 个标号 $U$ 在某个连续行段 $D$ 中各出现至少 $m^{1-o(1)}$ 次。取
$$
         G\ge\log\frac{\max_D H_i}{\min_D H_i},\qquad
         w=\exp(-G/m^{1-\gamma}),\qquad 0<\gamma,\lambda<1
$$
其中 $\gamma,\lambda$ 固定。

**定理 1。** 有 $G\ge m^{1-o(1)}$。在原表全部行中只看 $U$，删去至多 $m^{4-\Omega(1)}$ 条旗，即可使每行长 $w$ 的任意闭横区间含至多 $m^\lambda$ 项。另可取 $S'\subseteq U$，$|S'|=m^{3-o(1)}$，在全部行中只看 $S'$ 时，删去至多 $m^{4-\Omega(1)}$ 条旗能使同行横距均大于 $w$。幂次节省可依赖于两个固定参数。

因此 [1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) 中 $G$ 下方的分母 $m^{0.0004}$ 可以提高至 $m^{1-\gamma}$。当 $G=m^{1+o(1)}$ 时，所得精度的对数只需 $m^{\gamma+o(1)}$。

## 2　辅助子表上的两个尺度

取任意 $S\subseteq U$，$|S|=m^{3-o(1)}$。在 $D$ 中只留 $S$ 后还有 $m^{4-o(1)}$ 旗。舍去短于平均数一半的行，其余截齐到该数下整。所得行长 $m'=m^{1+o(1)}$，两侧规模各为 $m^{3+o(1)}$。这里及以下用 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的割线表关联界。历史只会减少，换参损失为 $m^{o(1)}$。

在这张表同时用 [953 定理 2](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) 与 [954 定理 1](954_simultaneous_power_spread_in_rows_and_pencils.md#main)，取三个指数
$$
                    \alpha_0=0.001,\qquad \alpha_1=1-\gamma/8,\qquad 1.
$$
最后一个给 $G\ge m^{1-o(1)}$。前两个给 $w_0\le w_1$，写
$$
 Q_j=8/w_j,\qquad v_j=(2m'/w_j)^{-\log^2(2m')}/4,\quad j=0,1.
$$
在同一份早期辅助表上，经公共 $Y=a y+b x+c$、$a>0$，坐标和行参数模至多 $m^5$，横坐标不变，两侧规模及各度分别为 $m^{3+o(1)},m^{1+o(1)}$。同行横坐标、同束斜率在长 $v_j$ 的窗口重数均至多 $m^{\alpha_j+o(1)}$，且竖直误差 $\tau$ 满足
$$
           G,\ \log(1/\tau)\ \ge m^{\alpha_j-o(1)}\log Q_j .        \tag{1}
$$
辅助表是原割线表的子图，两侧共同邻居数至多一，原关联界仍适用。

先对 $v_0$ 用 [1660 定理 1](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)。两种平均度参数均为 $m^{1+o(1)}$，层数有绝对上界，局部重数低于该篇门槛。删去 $m^{4-\Omega(1)}$ 条旗后，两种细间距均至少为某个 $0<\omega\le v_0$，且
$$
                \log(1/\omega)=O(\log^2(2m)\log(2m Q_0)).
$$
这里误差要求由 (1) 在 $j=0$ 时保证。再用 [1712 定理 1](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main)，取 $\epsilon=\gamma/16$，$\kappa=1/4$，$v=v_1$。该篇 $r=(v_1/m^{100})^K$ 的 $K$ 仅依赖 $\gamma$，所以
$$
 \log(1/r)=O_\gamma(\log^2(2m)\log(2m Q_1))
                 \le G/m^{1-\gamma/4}.                            \tag{2}
$$
两次 (1) 分别支配 $\log(1/\omega),\log(1/r)$，故 $\tau\le\omega r$，即使两种窗口相差极大也成立。

删去大邻域旗，仍有 $m^{4-o(1)}$ 旗，留下的活跃标号即 $S'$。有 $|S'|=m^{3-o(1)}$，每个标号半径 $r$ 内的 $S'$ 标号少于 $m^{1/4}$ 个。又每个长 $v_1$ 的横区间内至多有 $m^{2+\alpha_1+o(1)}$ 个 $S'$ 标号，由**删除前**的逐行重数求和，再除以原辅助表点侧最低度即得。

## 3　在原表上删去近距对

只看 $S'$ 的全部原行，先去掉每行距本行左右端点不超过 $v_1$ 的项。把横轴分成宽 $v_1$ 的格，各行至多为四格付费。记第 $j$ 格的点数、付费行数为 $n_j,d_j$。两者总和均至多 $m^{3+o(1)}$，故割线表关联界中的混合项合计至多
$$
 C\sum(n_jd_j)^{2/3}
 \le C(\sum n_j^2)^{1/3}(\sum d_j)^{2/3}
 \le m^{4-\gamma/24+o(1)} .
$$
线性项也有固定幂节省。其余同行割线由严格凹性夹在通往两端的割线之间，在辅助坐标下斜率模至多 $2m^5/v_1$。由 (2) 和 $G\ge m^{1-o(1)}$，
$$
                         (1+2m^5/v_1)w<r .
$$
故横距至多 $w$ 的点对总共不超过 $|S'|m^{1/4}$ 对，每对只能共行一次。删去这些对的两条旗即证 $S'$ 上的结论。这个论证同样适用于任取的原行子表，只需重算各行端点。

最后回到 $U$，把横轴切成宽 $w$ 的半开格。在每行标出其中有至少 $m^{\lambda/2}$ 项的格内全部旗，行格对数至多 $m^{4-\lambda/2+o(1)}$。若总标记量沿子序列为 $m^{4-o(1)}$，由 [1665 §2](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) 的高次数估计及低度修剪，有 $m^{3-o(1)}$ 个标号各有至少 $m^{1-o(1)}$ 个标记。以它们为 $S$ 取上面的 $S'$。只对这些标号的标记旗作本节删除，仍有 $m^{4-o(1)}$ 旗，但每个原标记行格对至多留一旗，矛盾。删除 $U$ 上的全部标记旗，闭区间至多遇两格，得证。$\square$

**适用范围。** 对 [1677 第 3 节](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) 的非凹原表，若任意选定的 $m^{4-o(1)}$ 旗总可再取 $m^{4-o(1)}$ 旗形成上述严格凹表，则 $U$ 的窗口结论照样成立。只在 $D$ 限于 $S$ 后，以及在标记旗限于 $S'$ 后，各取一次上链。原非凹表上不据此声称每个点对只出现一次。

<a id="english"></a>

## Transferring nearly the full height exponent to horizontal separation

Use the ordered strictly concave rows of [951 §1](951_a_common_horizontal_scale_for_many_late_determinants.md#english). Allow row lengths at most $m^{1+o(1)}$ and at most $m^{3+o(1)}$ rows and labels each. Abscissae in $[0,1]$ are distinct within a row and secant direction intervals of rows meeting at a label are disjoint. Retain the height, direction and history conditions there. Suppose each of $m^{3-o(1)}$ labels in $U$ occurs at least $m^{1-o(1)}$ times in a consecutive row interval $D$. Take
$$
          G\ge\log\frac{\max_D H_i}{\min_D H_i},\qquad
          w=\exp(-G/m^{1-\gamma}),\qquad 0<\gamma,\lambda<1
$$
for fixed $\gamma,\lambda$.

**Theorem 1.** We have $G\ge m^{1-o(1)}$. On $U$ in all the original rows, deleting at most $m^{4-\Omega(1)}$ flags makes every closed interval of length $w$ contain at most $m^\lambda$ entries per row. There is also $S'\subseteq U$ of size $m^{3-o(1)}$ on which deletion of at most $m^{4-\Omega(1)}$ flags gives pairwise horizontal gaps greater than $w$ in all rows. The saving can depend on the fixed parameters. The denominator $m^{0.0004}$ of [1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#english) has thus increased to $m^{1-\gamma}$.

**Proof.** For any $S\subseteq U$ of size $m^{3-o(1)}$, the restriction to $S$ in $D$ has $m^{4-o(1)}$ flags. Discard rows shorter than half the average and truncate the rest to the floor of that threshold. The common length is $m'=m^{1+o(1)}$ and both sides have size $m^{3+o(1)}$, using the [secant incidence bound](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english). Histories only decrease and the parameter change costs a subpower.

Apply [953, Theorem 2](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#english) and [954, Theorem 1](954_simultaneous_power_spread_in_rows_and_pencils.md#english) with exponents $\alpha_0=0.001,\alpha_1=1-\gamma/8,1$. The last gives $G\ge m^{1-o(1)}$. Denote the first two scales by $w_0\le w_1$ and put $Q_j=8/w_j$, $v_j=(2m'/w_j)^{-\log^2(2m')}/4$. The same auxiliary early table, after a common change $Y=a y+b x+c$ with $a>0$, has coordinates and line parameters of magnitude at most $m^5$, unchanged abscissae, side sizes $m^{3+o(1)}$ and all degrees $m^{1+o(1)}$. The abscissa and slope lists in rows and pencils have multiplicity at most $m^{\alpha_j+o(1)}$ in windows of length $v_j$. Its vertical tolerance $\tau$ satisfies
$$
                 G,\ \log(1/\tau)\ge m^{\alpha_j-o(1)}\log Q_j .
$$
The graph inherits the secant incidence bound and codegrees at most one.

Apply [1660, Theorem 1](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english) at $v_0$. Both degree parameters are $m^{1+o(1)}$, the number of levels is bounded and the local count is below the threshold. The tolerance condition holds by the last display at $j=0$. After deleting $m^{4-\Omega(1)}$ flags we have both fine gaps at least some $0<\omega\le v_0$ with $\log(1/\omega)=O(\log^2(2m)\log(2m Q_0))$. Now use [1712, Theorem 1](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#english) with $\epsilon=\gamma/16$, $\kappa=1/4$, $v=v_1$. The exponent $K$ in $r=(v_1/m^{100})^K$ depends only on $\gamma$. Thus
$$
        \log(1/r)=O_\gamma(\log^2(2m)\log(2m Q_1))\le G/m^{1-\gamma/4}.
$$
Each of $\log(1/\omega)$ and $\log(1/r)$ is negligible compared with $\log(1/\tau)$ by its own scale, giving $\tau\le\omega r$.

Delete the flags at large balls. The $m^{4-o(1)}$ surviving flags use a set $S'$ of $m^{3-o(1)}$ labels. Each has fewer than $m^{1/4}$ labels of $S'$ within distance $r$. Also every horizontal interval of length $v_1$ contains at most $m^{2+\alpha_1+o(1)}$ labels of $S'$, summing the row window bounds and dividing by the point minimum degree before deletion.

Return to all original rows restricted to $S'$. Remove entries within $v_1$ horizontally of either row endpoint. For a grid of width $v_1$ each row pays for at most four cells. With $n_j,d_j$ points and paying rows per cell, both totals are at most $m^{3+o(1)}$. The mixed terms of the secant bound sum to at most
$$
 C\sum(n_jd_j)^{2/3}
 \le C(\sum n_j^2)^{1/3}(\sum d_j)^{2/3}
 \le m^{4-\gamma/24+o(1)} .
$$
The linear terms also save a power. By strict concavity each remaining secant slope lies between slopes to the endpoints, so its magnitude in the auxiliary coordinates is at most $2m^5/v_1$. We have $(1+2m^5/v_1)w<r$ by the bound on $r$ and $G\ge m^{1-o(1)}$. Thus at most $|S'|m^{1/4}$ point pairs can have gap at most $w$ in a row. Each shares at most one row. Delete both flags of each such pair. This argument also works on any chosen subtable of the original rows by recomputing the endpoints.

On $U$, mark all flags in half-open horizontal grid cells of width $w$ with at least $m^{\lambda/2}$ entries in their row. There are at most $m^{4-\lambda/2+o(1)}$ marked row-cell pairs. If the marked mass were $m^{4-o(1)}$ on a subsequence, high-degree truncation as in [1665 §2](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#english) and removal of low marked degrees give $m^{3-o(1)}$ labels each marked $m^{1-o(1)}$ times. Use them for $S$ and take $S'$ as above. Applying the preceding deletion to these marked flags leaves $m^{4-o(1)}$ flags but at most one per original marked row-cell pair, a contradiction. Delete all marked flags on $U$ and use that a closed window meets at most two cells. $\square$

For the nonconcave rows of [1677 §3](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#english) the window conclusion on $U$ also works whenever any $m^{4-o(1)}$ selected flags contain $m^{4-o(1)}$ flags forming a table as above. Take upper chains twice, after restricting $D$ to $S$ and after restricting the marked flags to $S'$. Pair uniqueness is used only on the extracted rows.
