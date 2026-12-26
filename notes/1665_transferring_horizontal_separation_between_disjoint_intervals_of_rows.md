# 1665　把一段行的横向分散传给其余各段

2026-12-26 UTC · 手册第 2 问 · [有序凹行](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) · [按秩取距离](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#main) · [同时聚类](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) · [English proof](#english)

<a id="main"></a>
## 1　用辅助行检验任意一批可疑标号

以下都沿 $m\to\infty$ 的序列，记 $L=\log(2m)$。取 [1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) 结论中的有序表。设 $U$ 是 $m^{3-o(1)}$ 个标号。它们在某个连续行段 $D$ 中各有至少 $m^{1-o(1)}$ 次出现。令
$$
  G\ge\log{\max_{i\in D}H_i\over\min_{i\in D}H_i},\qquad
                       w=\exp(-G/m^{0.0004}).
$$

**引理 1。** 有 $G\ge m^{1-o(1)}$。对任意 $S\subseteq U$，$|S|=m^{3-o(1)}$，可取 $S'\subseteq S$，$|S'|=m^{3-o(1)}$，以及只改纵坐标的公共仿射变换 $Y=a y+b x+c$，$a>0$。在 $S'$ 上 $|Y|\le m^5$。有 $0<r\le v\le1$，使
$$
               \log(1/r)\le G/m^{0.0007},                            \tag{1}
$$
且有以下两个计数界。

* 每个长 $v$ 的横区间含至多 $m^{2.01}$ 个 $S'$ 标号。
* 以任一 $S'$ 标号为中心，最大范数半径 $r$ 的闭球含至多 $m^{0.51}$ 个 $S'$ 标号。

**证明。** 在 $D$ 对 $S$ 的限制上尚有 $m^{4-o(1)}$ 旗。略去长度低于平均数一半的行，其余截断到这一半的下整。新行长 $m'=m^{1+o(1)}$，所用标号数和行数都是 $m^{3+o(1)}$，由原行长及 [1662 的关联界](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 即得。所有几何条件继承，历史条件 (1) 中原 $u/m'$ 也只为 $m^{o(1)}$，删项只会减少历史。故有 [951 §1](951_a_common_horizontal_scale_for_many_late_determinants.md#main) 的输入条件。

对这一限制用 [953 定理 2](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) 和 [954 定理 1](954_simultaneous_power_spread_in_rows_and_pencils.md#main)，指数取 $\alpha=1/1000$ 与 $1$。指数一给 $G\ge m^{1-o(1)}$。写 $Q=8/w_\alpha$，其中 $w_\alpha$ 是 954 的横距。由同一段内的增长及归一化，
$$
       G\ge m^{0.001-o(1)}\log Q,\qquad
       \tau_0\le Q^{-m^{0.001-o(1)}}.
$$
得到的辅助子表两侧规模为 $m^{3+o(1)}$，所有度为 $m^{1+o(1)}$，点和直线坐标绝对值至多 $m^5$，指定关联的竖直误差至多 $\tau_0$。取
$$
           v=\tfrac14(2m'/w_\alpha)^{-\log^2(2m')}.
$$
横坐标与方向在各自行、束中的长 $v$ 区间上重数至多 $m^{0.001+o(1)}$。全表每一长 $v$ 的横区间至多含 $m^{2.001+o(1)}$ 个标号，这是把逐行上界求和后除以点的最小度。任意两标号共同出现至多一次，因而两侧共同邻居数至多一。

用 [1660 §2–3](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)，该处 $B=m^5$，小度参数为 $m^{1+o(1)}$，递推的层数有绝对上界。末层半径 $r$ 满足
$$
 \log(1/r)=O\big(\log^2(2m)\log(2mQ)\big)\le G/m^{0.0007}.
$$
又 $\tau_0\le r$，因为 $\log(1/\tau_0)$ 的下界支配上式左端。该篇式 (2) 给出，半径 $4r$ 邻域含至少小度参数平方根个同侧标号的所有点上，合计至多 $m^{4-1/8+o(1)}$ 旗。由最小度可删掉全部这些点，余下标号即为 $S'$。只在这一辅助步骤中允许损失 $m^{o(1)}$，横坐标没有变。$\square$

## 2　任意其他行上的短横区间

**定理 2。** 对原表全部行，只看 $U$ 中的标号，删去至多 $m^{4-\Omega(1)}$ 旗，可使每行任一长 $w$ 的闭横区间内至多有 $m^{0.002}$ 项。沿所给序列取一个固定正的指数损失即可。

**证明。** 将横轴按 $w$ 切成半开格。若一行在某格至少有 $m^{0.001}$ 个 $U$ 标号，标出整批出现。这样的行格对数至多 $m^{4-0.001+o(1)}$。若标出总量无所述正幂节省，可取子序列使其为 $m^{4-o(1)}$。利用 [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的高次数估计，将度数截到 $m^{1+o(1)}$ 后仍有这个总量。具体说，标出量至少 $m^4/h$，行数、点数均至多 $m^3 h$，$h=m^{o(1)}\to\infty$。度数大于 $mh^3$ 的点合计至多 $O(m^3h+m^4/h^4)$ 旗。再丢弃标出度小于 $m/h^3$ 的点，故有 $m^{3-o(1)}$ 个标号各有至少 $m^{1-o(1)}$ 个标出旗。

以这些标号为 $S$ 应用引理 1。只留 $S'$ 后，仍有 $m^{4-o(1)}$ 个标出旗。以下每行只使用这些旗。在每行删去距其最左或最右横坐标不超过 $v$ 的项。为计算代价，把横轴分成宽 $v$ 的格，每行只付至多四格。第 $j$ 格有 $n_j\le m^{2.01}$ 个 $S'$ 标号及 $d_j$ 条需要支付的行，$\sum n_j,\sum d_j\le m^{3+o(1)}$。按 (1) 型关联界，混合项之和至多
$$
              C\sum_j(n_j d_j)^{2/3}
           \le C(\sum_j n_j^2)^{1/3}(\sum_j d_j)^{2/3}
           \le m^{3.67+o(1)}.                                       \tag{2}
$$
线性项之和也可忽略。

所有余项间同一行的割线斜率在引理 1 的坐标下绝对值至多 $2m^5/v$。事实上严格凹性在公共剪切和正纵向缩放后保持，故割线方向夹在通往原左右端的方向之间，而两端横距至少 $v$。于是同一行同一 $w$ 格内的两余项，在此坐标下距离至多
$$
                    (1+2m^5/v)w<r
$$
（最大范数），最后一步用 (1)。这种近点对共至多 $|S'|m^{0.51}$ 对，且每对只能共行一次。剩下的每个非单点行格对可按其中的无序对数两倍支付。单点行格对至多是原先标出的行格对数。故余旗合计至多
$$
             2|S'|m^{0.51}+m^{4-0.001+o(1)},
$$
矛盾。删去原先所有标出旗，长 $w$ 的闭区间最多遇两格，得证。$\square$

引理 1 使用的子表、纵向单位和细半径都可以依赖于 $S$。定理 2 只把原横坐标下的结论带回来，因而不要求不同行段的方向归一化相容。

<a id="english"></a>
# Transferring horizontal separation between disjoint intervals of rows

Use the ordered table of [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english). Suppose each of $m^{3-o(1)}$ labels in $U$ occurs at least $m^{1-o(1)}$ times in an interval $D$ of rows. Let $G$ be any upper bound for the log height ratio in $D$, and put $w=\exp(-G/m^{0.0004})$.

**Auxiliary chart.** Then $G\ge m^{1-o(1)}$. Every $S\subseteq U$ of size $m^{3-o(1)}$ has a subset $S'$ of size $m^{3-o(1)}$ and a common change $Y=ay+bx+c$, $a>0$, with $|Y|\le m^5$ on $S'$. For some $0<r\le v\le1$ satisfying $\log(1/r)\le G/m^{0.0007}$ as in (1), each horizontal interval of length $v$ has at most $m^{2.01}$ labels of $S'$, and each maximum-norm ball of radius $r$ centered at one of them has at most $m^{0.51}$.

Indeed, restricting $D$ to $S$ gives $m^{4-o(1)}$ flags. Drop rows shorter than half the average and truncate the rest to that length rounded down. The new row length $m'$ is $m^{1+o(1)}$ and both side sizes are $m^{3+o(1)}$ by the row cap and incidence bound. Deletions preserve [the ordered-row hypotheses](951_a_common_horizontal_scale_for_many_late_determinants.md#main) with a subpower history factor. Apply [Note 953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) and [Note 954](954_simultaneous_power_spread_in_rows_and_pencils.md#main) at exponents $\alpha=0.001$ and one. The latter gives $G\ge m^{1-o(1)}$. With $Q=8/w_\alpha$ in that notation, the former gives $G\ge m^{0.001-o(1)}\log Q$ and normalized error $\tau_0\le Q^{-m^{0.001-o(1)}}$.

The resulting auxiliary table has both side sizes $m^{3+o(1)}$, degrees $m^{1+o(1)}$, coordinate bounds $m^5$, codegrees at most one and both local multiplicities at most $m^{0.001+o(1)}$ at $v=(2m'/w_\alpha)^{-\log^2(2m')}/4$. Summing the horizontal bound over rows and dividing by the minimum point degree gives at most $m^{2.001+o(1)}$ sites per such interval. Apply [Note 1660, Sections 2–3](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english) with $B=m^5$. Its number of levels is bounded, so the last radius $r$ satisfies $\log(1/r)=O(\log^2(2m)\log(2mQ))\le G/m^{0.0007}$ and $\tau_0\le r$. By (2) there, points with at least the square root of the smaller degree parameter in their radius-$4r$ neighborhood account for at most $m^{4-1/8+o(1)}$ flags. Delete them and use the minimum degree.

**Transfer theorem.** In the entire original table restricted to $U$, at cost $m^{4-\Omega(1)}$ flags one can ensure that every row has at most $m^{0.002}$ remaining entries per closed horizontal interval of length $w$.

Partition into half-open $w$-bins. Mark all flags of any row-bin pair containing at least $m^{0.001}$ labels of $U$. There are at most $m^{4-0.001+o(1)}$ marked pairs. If there is no power saving on marked flags, take a subsequence with at least $m^4/h$ marks, both side sizes at most $m^3h$ and $h=m^{o(1)}\to\infty$. By [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english), labels of degree above $mh^3$ cost $O(m^3h+m^4/h^4)$ flags. Discard also labels of marked degree below $m/h^3$. This gives $S$ of size $m^{3-o(1)}$, each with at least $m^{1-o(1)}$ marks. Apply the auxiliary chart. Even on $S'$ there are $m^{4-o(1)}$ marked flags.

Use only these flags. Drop entries within horizontal distance $v$ of either extreme of each row. Charge at most four $v$-bins per row. Each has at most $m^{2.01}$ labels and $\sum_j(n_jd_j)^{2/3}\le(\sum_j n_j^2)^{1/3}(\sum_j d_j)^{2/3}$ for the respective numbers of sites and charged rows as in (2) bounds the total mixed incidence term by $m^{3.67+o(1)}$, with negligible linear terms. Every remaining same-row secant now has slope bounded by $2m^5/v$ in the auxiliary chart. Strict concavity survives the shear and positive scaling, so compare to the secants going to the two original extremes. A pair remaining in one row-bin of width $w$ has distance at most $(1+2m^5/v)w<r$ by (1). There are at most $|S'|m^{0.51}$ such pairs, each occurring together at most once. Nonsingleton buckets cost at most twice the pair count, singletons at most the original number of marked row-bin pairs. This contradicts the remaining count. Delete all marked flags. Any closed interval of length $w$ meets at most two bins. $\square$

The auxiliary chart can depend on the suspect set $S$. Only a horizontal conclusion is transferred back to the original table, without comparing the two vertical normalizations.
