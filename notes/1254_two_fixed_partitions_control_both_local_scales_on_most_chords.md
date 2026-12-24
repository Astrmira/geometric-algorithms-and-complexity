# 1254　两张固定分块表同时控制大多数弦的两端

2026-12-24 UTC · 手册第 2 问 · [弦上位置的条件](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main) · [行列检验](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) · [真实中心](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#main) · [English proof](#english)

<a id="main"></a>

## 1　要给出的是固定分块

沿用 1249–1253 的记号，取
$$
      s_*=\lceil40/p\rceil,\qquad \delta=1/(10^4 s_*),
                         \qquad M=\lceil E^{240}\rceil .
$$
在 1250 中按 1253 的要求取 $\lambda$。设候选网尚未命中，取 [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main) 的 $A,B$。

**定理 1。** 在 $xy$ 平面上对 $A,B$ 各自使用参数 $M$ 的单形分割。所得各至多 $M$ 块的两张表满足 [1249 的 (2)](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main)，即至少 $0.9$ 比例的对同时满足三行不等式。分块不随查询对变化。

以下反复使用同一事实。对一张表，给定 $L$ 条投影直线，在块内符号不恒定的所有块共占至多 $O(L/\sqrt M)$ 的比例。理由同 [1250 第 1 节](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#menu)。给定**对侧**的一项时可以另选这些测试直线，因为分割的跨越保证对所有直线成立。

<a id="right"></a>

## 2　右端

固定 $a$。在 $\theta(a,B)$ 中对每个通过 1251 第一项检验的 $b$ 画出以其斜率为中心、半径 $r_b=L_B(a,b)/\Gamma$ 的闭区间。选一族极大的两两不交区间，数目至多 $E^{40}$，因为各含至少 $|B|E^{-40}$ 项。

若两区间相交，它们的半径之差至多为半径之和的 $1/\Gamma$。确实，对同一张实数表，任一固定分位的距离半径关于中心是 $1$-Lipschitz，由三角不等式可知。因此相交的两个半径相差不到两倍，每个合格中心都落在某个选中区间的同心三倍区间内。把这些放大区间的端点化成过 $a$ 的直线。除去 $O(E^{40}/\sqrt M)$ 比例的 $b$，同一块的全部点也在相应放大区间中。它们离该中心的斜率差至多 $12r_b\le10^{-6}L_B$。对 $a$ 平均，加上 1251 的第一项，右端失败比例为 $o(1)$。

<a id="centers"></a>

## 3　左端的真实中心

记 $\theta=\theta(a,b)$，无参数的半径均取在 $(a,b)$。先删去 $H_A>L_B/D$ 的查询，至多 $20p+o(1)$ 比例。我们要从 $A$ 中找 $a_0\ne a$ 同时满足

* $d_a=|\theta(a_0,b)-\theta|\le L_A$；
* $|\theta(a,a_0)-\theta|\ge H_B$；
* $(a_0,b)$ 通过 1251 的第一项检验。

第一条提供至少 $p|A|$ 项（含 $a$）。对均匀 $(a,b)$，第二、三条及 $a_0\ne a$ 合计排除的 $A$ 比例的期望至多 $5q+o(1)$，分别由 [1249 秩估计](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks)、1251 和表长趋于无穷得到。故除去另至多 $10q/p+o(1)$ 比例的查询，每对有至少 $p|A|/2$ 个可选中心。从 $A$ 独立均匀取 $s_*$ 个中心，漏掉合格查询的期望比例至多 $\exp(-20)$。固定一份达到该界的中心表。这里的中心只用作证明，预选网不枚举它。

对每个被覆盖的查询取一个这样的 $a_0$。记 $W=L_B(a_0,b),U=H_B(a_0,b)$。对任意 $b'\in B$，
$$
\begin{split}
 (x_{b'}-x_{a_0})(\theta(a_0,b')-\theta(a_0,b))
    &=(x_{b'}-x_a)(\theta(a,b')-\theta)\\
    &\quad +(x_{b'}-x_b)(\theta-\theta(a_0,b)).
\end{split}                                                         \tag{1}
$$
带宽给出乘数在 $[1/1.002,1.002]$，加性误差至多 $.001d_a$。对绝对值取同一分位数，因 $d_a\le H_A\le L_B/D$，得到
$$
        .99L_B\le W\le1.01L_B,\qquad .99H_B\le U\le1.01H_B .
$$
第二条中心条件给出
$$
       |x_a-x_{a_0}|H_B\le(x_b-x_{a_0})d_a .
$$
所以 $0<d_a\le 2W/D$，且 $|x_a-x_{a_0}|\le3d_a/U$，恰为 [1253 的 (1)](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#main)。

<a id="left"></a>

## 4　左端同时控制横坐标和斜率

固定 $b$。对上述每个有效中心 $a_0$，应用 1253。全部中心的例外合计小于 $s_*\delta |A|$。对于保留的每个二进档 $[r,2r)$，相关的 $a$ 满足
$$
       |\theta(a,b)-\theta(a_0,b)|\le 2r,\qquad
                          |x_a-x_{a_0}|\le 6r/U .
$$
用斜率步长 $r/2$ 和横坐标步长 $r/U$ 细分这个盒，每个档只需常数条直线。全部测试线共 $O(s_* E^{100})$ 条。除掉 $O(s_* E^{100}/\sqrt M)=o(1)$ 比例的 $A$ 后，任何被覆盖的保留 $a$，其所在块全部 $w$ 均有
$$
          |\theta(w,b)-\theta|\le r/2\le L_A,\qquad
                   |x_w-x_a|\le r/U\le10L_A/H_B.
$$
这里 $r\le d_a\le L_A$，且 $U\ge .99H_B$。对 $b$ 平均，总失败比例至多
$$
                20p+10q/p+e^{-20}+s_*\delta+o(1)<.1 .
$$
这也包括第 2 节的右端例外。$\square$

<a id="english"></a>

## English proof

Use $s_*,\delta,M$ from §1 and the actual lists of [1251](1251_passing_two_angular_tests_from_sampled_anchors_to_the_actual_rows.md#main). Take planar simplicial partitions of $A,B$ separately with parameter $M$. These fixed partitions satisfy (2) of [1249](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#main) on at least nine tenths of all pairs. For any $L$ test lines the blocks with a nonconstant sign have total fraction $O(L/\sqrt M)$, by [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#menu). We can choose the lines anew for each fixed opposite label.

Fix $a$. About each slope passing the first test of 1251 draw a closed interval of radius $r_b=L_B(a,b)/\Gamma$. A maximal pairwise disjoint family has size at most $E^{40}$ by mass. Any fixed distance quantile on a real list is $1$-Lipschitz in the center. Hence intersecting radii differ by at most their sum divided by $\Gamma$, so they are within a factor two. Each eligible center belongs to the triple of a selected interval. Test its boundary lines through $a$. Outside an $O(E^{40}/\sqrt M)$ fraction the entire block lies there and differs from the center by at most $12r_b\le10^{-6}L_B$. Averaging and adding the first exception in 1251 gives loss $o(1)$.

Omit the at most $20p+o(1)$ fraction with $H_A>L_B/D$. Seek $a_0\ne a$ with $d_a=|\theta(a_0,b)-\theta(a,b)|\le L_A$, satisfying the mismatch inequality $|\theta(a,a_0)-\theta(a,b)|\ge H_B$ and the first test in 1251 at $(a_0,b)$. The first requirement supplies fraction at least $p$ including $a$. The expected fraction excluded by the remaining conditions, including inequality of labels, is at most $5q+o(1)$ by [1249 §1](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks) and 1251. Outside another fraction $10q/p+o(1)$ there are at least $p|A|/2$ choices. Sampling $s_*$ independent actual centers thus leaves at most $e^{-20}$ additional uncovered fraction for some fixed sample, used only in the proof.

For a covered pair take such a center. With $W,U$ the two right radii at $(a_0,b)$, identity (1) compares the absolute distances entrywise with factors in $[1/1.002,1.002]$ and additive error at most $.001d_a$. Since $d_a\le H_A\le L_B/D$, quantiles give the two comparisons following (1). Mismatch gives $H_B|x_a-x_{a_0}|\le(x_b-x_{a_0})d_a$. Thus (1) of [1253](1253_replacing_an_unknown_slope_center_at_the_smallest_retained_scale.md#main) holds.

For fixed $b$ apply that result at each eligible center, losing fraction at most $s_*\delta$. In each remaining bin $[r,2r)$, slope differs from the center by at most $2r$ and abscissa by at most $6r/U$. Split this box with steps $r/2,r/U$. The $O(s_* E^{100})$ lines over all centers cost fraction $o(1)$ of crossing blocks. Every label of the block containing a covered remaining $a$ now differs from it by at most $r/2\le L_A$ in slope and $r/U\le10L_A/H_B$ in abscissa. Average over $b$ and add the displayed losses of §4. $\square$
