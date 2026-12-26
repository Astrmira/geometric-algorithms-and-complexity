# 1735　射影整数像的弱网维数门槛提高到 $23/113$

2026-12-26 UTC · 手册第 2 问 · [分母组集中](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) · [反向链](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) · [两条带](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) · [有限核对](../experiments/handbook_20261223/opposite_walks_and_intersecting_strips.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

给定有限支撑平面概率 $\mu$ 和固定 $\delta>0$。去掉总质量至多 $R^{-\delta}$ 的例外后，设其余点有表示
$$
            (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
      z_p\in[-H,H]^q\cap\mathbb Z^q,\quad q\ge2,\quad H\ge1
$$
其中 $T$ 是共同的实矩阵。

**定理 1。** 若
$$
              q^{113/46}\log(2qH)\le R^{1/2-\delta},                \tag{1}
$$
则打中全部质量至少 $1/R$ 的凸集只需 $O_\delta(R^{3/2-c_\delta})$ 个弱网点，其中 $c_\delta>0$。特别地，对多项式高度，$q\le R^{23/113-\delta}$ 足够。相较 [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#main)，指数增加
$$
                          23/113-44/217=19/24521 .
$$
不要求分母的空间混合或加法结构，不限制横距比。对未给表示的一般输入仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

**定理 2。** 在 [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) 的有序严格凹表中，若任意给定的 $m^{4-o(1)}$ 个关联所用点有上述表示，则
$$
                     q^{113/46}\log(2qH)\ge m^{1-o(1)} .            \tag{2}
$$
若定理 1 不成立，对固定 $\delta$ 取一列需要 $R^{3/2-o(1)}$ 个网点的输入。[1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 在可用的不同原点上给 $m=R^{1/2+o(1)}$ 的表，和 (2) 矛盾。下面证明定理 2。

## 2　格子和起点同时保留

用二进对数，记
$$
       V=\lceil\log(32mqH)\rceil,\qquad n=m/V,\qquad
                   K=n/q^2,\qquad r=1/K.
$$
$V/\log(2qH)\ll\log(2m)$，故在违反 (2) 的子列上可设 $n\ge m^\eta q^{113/46}$，其中 $\eta>0$ 固定。于是 $K\ge m^\eta$ 且 $q\le m^{1/2-\eta/2}$。用 $\lessapprox$ 略去一致的 $m^{o(1)}$ 倍。

在 [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的后段按 $g(p)=\lfloor\log|d_p|/V\rfloor$ 分组。分母在共同仿射变换下不变。取 [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) 的二进分档和格内计数，用边长 $r$ 的格子。有 $b\ll q$ 个组和参数 $t$ 满足
$$
                  \sqrt b\lessapprox t\lessapprox b .
$$
保留 $m^{4-o(1)}$ 个指定关联，每行每组至多有 $\lessapprox m/t$ 个位置。每个组至多有 $\lessapprox m^3/b$ 个点，非空组格交各至少有 $\gtrapprox m^3/t^2$ 个不同点。

这里说明 $V$ 可能很大时的修改。不使用 1729 的矩估计。由 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 每个起点的未除分母面积读数分档仍至多 $O(q^2)$ 个，分母组至多 $O(q)$ 个。长 $O(V)$ 窗口内每点的对数高度次数至多 $m^{o(1)}V$，分成长 $O(\log m)$ 的窗口即可。故 1729 第 3 节每点标记至多 $m^{o(1)}V q^2$ 块。取该节前驱数 $\lfloor K/F\rfloor$，$F=m^{o(1)}$ 充分大，总标记至多
$$
              m^{3+o(1)} (K/F) V q^2=m^{4+o(1)}/F .
$$
仍有 $K\ge m^\eta$，余下秩覆盖、格内关联和删小交均原样适用。

对每个非空组格交取一个格心，标为组号。不同交的点不重用，故中心至多 $\lessapprox t^2$ 个，每个标号至多 $\lessapprox t^2/b$ 个。半径或半宽 $u\ge r$ 的球或带内的中心，按常数倍放大后包含相应点集。由 1726 的球、带计数除以单交点数下界，得到 [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) 对中心的两个局部上界。下文不再删改这份名单。

## 3　在许多起点建移位图

在保留的关联上重新用 [1722，第 3 节](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#main) 的前驱分块，此次前驱数取充分大的 $m^{o(1)}$，保留 $m^{4-o(1)}$ 个关联。可同时使余行长度 $a_i\ge m^{1-o(1)}$，每个半宽 $h_j/16$ 的仿射带至多收该行 $o(a_i)$ 个位置。具体地，可先令 $L_0=m^{o(1)}$ 充分大，使删去短于 $m/L_0$ 的行在损失 $O(\log m)$ 倍分档后仍可略，再选前驱数远大于 $L_0$ 乘历史损失因子，首批跳过的总量仍至多 $m^{3+o(1)}$。

在第一四分之一中取每个有同组后继 $u$ 仍在该四分之一内的起点 $p$，每行至少 $a_i/5$ 个。后半行去掉距 $pu$ 竖差至多 $h_j/16$ 的位置，再去单点组。至少 $a_i/3$ 个位置仍在，分属 $\gtrapprox t$ 个组。每组取 $v<v'$。由同行间距，$p$ 到 $v,v'$ 的横距至少 $m^{-o(1)}$。

有 $m^{3-o(1)}$ 个起点各可用 $m^{1-o(1)}$ 次，因总起点关联数为 $m^{4-o(1)}$ 而每点度数至多 $m^{1+o(1)}$。对每个这样的 $p$ 各自按模三和长 $20V$ 窗口跳过相邻块，每块同点出现至多前驱数次。每步跳过至多 $m^{o(1)}V$ 块。故都可选同样数目 $N\gtrapprox n$ 个分离块，每块一行，每行同样数目 $T_1\gtrapprox t$ 个后半行组。

对每个选定的行和组用 [1715，式 (8)](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 的共同外弦读数。具体地，移位 $Y=g(v)-g(p)$，用
$$
  B=\lfloor \log|\det((p,1),Tz_u,Tz_{v'})|/V\rfloor-2g(p),
                  \qquad C=B+Y,\qquad A=B-Y .
$$
$B,C$ 各有 $O(q^2)$ 种。由共同外弦上两内点的凹高比在 $[1/m,m]$ 内，且第一面积在 $[h_j/(16m),20H_j^*]$ 内，$VA$ 距该块对数高度区间至多 $10V$。故给定 $p,A$ 唯一确定行。不同选择的 $(B,C)$ 两两不同。这里的 $T$ 取变换后的共同矩阵。

## 4　同一对熵的上下界

均匀取上述起点 $p$，再在其 $NT_1$ 条边上均匀取 $(B,C)$。给定 $p,C$ 独立再取 $B'$，用 [1733](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) 的 $X,A'$ 定义。下文所有熵均已条件于 $p$。有
$$
 J\ge\log n+\log t-o(\log m),\quad H(A)\ge\log n-o(\log m),
 \qquad M=2\log q+O(1),\quad l=\log b .
$$
给 $(p,A)$ 指定通过 $p$ 且平行于该行中心线的直线。$Y+g(p)$ 的一个中心离此线至多 $O(r)$，且离 $p$ 至少 $m^{-o(1)}$，由第 3 节的横距、1726 的超多项式小残差和 $r\le m^{-\eta}$ 得到。$X+g(p)$ 对 $(p,A')$ 同理。两标号的差为 $(A'-A)/2$。因此对 $U=H(X,Y), L=H(Y\mid A,A')$ 可同时用 1733 和 1734。

写 $d=\log K=\log n-2\log q$。从 $c=M+l-J\le \log b-d-\log t+o(\log m)$ 得
$$
\begin{aligned}
  L+2U&\ge 6\log b-2\log q+4d
                   -40(\log b-d-\log t)-o(\log m),\\
  L+2U&\le 12\log t-\log b-2d+o(\log m).
\end{aligned}
$$
整理即
$$
           46d+28\log t\le 2\log q+33\log b+o(\log m) .
$$
因 $\sqrt b\lessapprox t$ 且 $b\ll q$，有 $46d\le21\log q+o(\log m)$，即 $n^{46}\lessapprox q^{113}$，矛盾。$\square$

<a id="english"></a>

# A dimension exponent of $23/113$ for weak nets on projective integer images

For a finitely supported planar probability $\mu$ and fixed $\delta>0$, after excluding mass at most $R^{-\delta}$ suppose the remaining points are represented by
$$
            (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
      z_p\in[-H,H]^q\cap\mathbb Z^q,\quad q\ge2,\quad H\ge1
$$
with a common real matrix $T$.

**Theorem 1.** If
$$
              q^{113/46}\log(2qH)\le R^{1/2-\delta},                \tag{1}
$$
a weak $1/R$-net for all convex sets of size $O_\delta(R^{3/2-c_\delta})$ exists for some $c_\delta>0$. With polynomial height it suffices that $q\le R^{23/113-\delta}$. This improves [1723](1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md#english) by $23/113-44/217=19/24521$. No spatial mixing, additive structure of the denominators or span ratio bound is assumed. For unrestricted input see [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).

**Theorem 2.** In the ordered strictly concave table of [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#english), if the points carrying any $m^{4-o(1)}$ designated flags have the above representation, then
$$
                     q^{113/46}\log(2qH)\ge m^{1-o(1)} .            \tag{2}
$$
If Theorem 1 failed for fixed $\delta$ some sequence would require $R^{3/2-o(1)}$ net points. By [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) the distinct available sites give such a table with $m=R^{1/2+o(1)}$, contradicting (2). We prove Theorem 2.

**Keeping the cells and the anchors.** Use binary logarithms and put
$$
        V=\lceil\log(32mqH)\rceil,\qquad n=m/V,\qquad
                 K=n/q^2,\qquad r=1/K.
$$
As $V/\log(2qH)\ll\log(2m)$, on a violating subsequence we may suppose $n\ge m^\eta q^{113/46}$ for fixed $\eta>0$. Thus $K\ge m^\eta$ and $q\le m^{1/2-\eta/2}$. Write $\lessapprox$ for uniform $m^{o(1)}$ losses.

Use the later stage of [1726](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) with groups $g(p)=\lfloor\log|d_p|/V\rfloor$. Denominators do not change under the common affine map. Use the dyadic sorting and cell counts of [1729](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#english) with cell side length $r$. There are $b\ll q$ groups and a parameter $t$ with $\sqrt b\lessapprox t\lessapprox b$. We keep $m^{4-o(1)}$ designated flags with at most $\lessapprox m/t$ entries per row and group. Each group has $\lessapprox m^3/b$ points and every occupied group and cell intersection has $\gtrapprox m^3/t^2$ distinct points.

Here are the modifications allowing large $V$. We do not need the moment estimate in 1729. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) the undivided area bins per anchor still number $O(q^2)$, and groups number $O(q)$. At one point the number of log heights in any window of length $O(V)$ is at most $m^{o(1)}V$ by splitting into windows of length $O(\log m)$. Thus the number of marked blocks per point in 1729 is at most $m^{o(1)}Vq^2$. Use $\lfloor K/F\rfloor$ predecessors for $F=m^{o(1)}$ sufficiently large. The marked count is at most
$$
         m^{3+o(1)}(K/F)V q^2=m^{4+o(1)}/F .
$$
We still have $K\ge m^\eta$ and the rank covering, cell incidence count and removal of small intersections work unchanged.

For each occupied group and cell intersection take the cell center labeled by its group. These intersections use disjoint point sets, so there are $\lessapprox t^2$ centers and $\lessapprox t^2/b$ per label. For balls or strips of radius or half-width $u\ge r$ containing centers, a constant enlargement includes the corresponding point sets. Divide the ball and strip counts of 1726 by the point lower bound per intersection to obtain both local center bounds of [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#english). Freeze this list.

**Shift graphs at many anchors.** Restart the predecessor blocking of [1722, Section 3](1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md#english) with the retained flags, using a sufficiently large subpower number of predecessors. We may retain $m^{4-o(1)}$ flags on rows of lengths $a_i\ge m^{1-o(1)}$ with any affine band of half-width $h_j/16$ containing at most $o(a_i)$ retained entries on its row. Indeed first choose $L_0=m^{o(1)}$ sufficiently large that dropping rows shorter than $m/L_0$ is negligible even after binning with a loss of $O(\log m)$. Then choose the predecessor count much larger than $L_0$ times the history loss. The initial skipped count is still at most $m^{3+o(1)}$.

Use each anchor $p$ in the first quarter with a later group mate $u$ still in the first quarter, giving at least $a_i/5$ choices. In the second half remove sites at vertical distance at most $h_j/16$ from $pu$ and then all singleton groups. At least $a_i/3$ entries remain, in at least $\gtrapprox t$ groups. Take $v<v'$ in each. Both abscissa gaps from $p$ are at least $m^{-o(1)}$ by the row gap bound.

There are $m^{3-o(1)}$ anchors each usable $m^{1-o(1)}$ times, since total anchor occurrences number $m^{4-o(1)}$ and degrees are at most $m^{1+o(1)}$. At each anchor use the residue modulo three and the $20V$ window skipping of 1722. There are at most the predecessor count many occurrences per block and at most $m^{o(1)}V$ skipped blocks per step. Thus we may choose a common number $N\gtrapprox n$ of separated blocks, a row per block and a common number $T_1\gtrapprox t$ of second-half groups per row.

For each chosen row and group use the common outer chord reading of [1715, equation (8)](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#english). With shift $Y=g(v)-g(p)$ take
$$
  B=\lfloor \log|\det((p,1),Tz_u,Tz_{v'})|/V\rfloor-2g(p),
                  \qquad C=B+Y,\qquad A=B-Y .
$$
Both $B,C$ have $O(q^2)$ values each. The two inner heights above the common outer chord have ratio in $[1/m,m]$, and the first area belongs to $[h_j/(16m),20H_j^*]$. Thus $VA$ is within $10V$ of the block log height interval. Given $p,A$ the row is determined. Distinct choices give distinct pairs $(B,C)$. The matrix $T$ is in the transformed chart.

**Comparing the entropies.** Take a uniform anchor $p$, then a uniform edge $(B,C)$ among its $NT_1$ edges. Resample $B'$ independently given $p,C$ and use $X,A'$ of [1733](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#english). All entropies below condition on $p$. We have
$$
 J\ge\log n+\log t-o(\log m),\quad H(A)\ge\log n-o(\log m),
 \qquad M=2\log q+O(1),\quad l=\log b .
$$
For $(p,A)$ prescribe the parallel through $p$ to the row center line. A center of label $Y+g(p)$ lies within $O(r)$ of it and at distance at least $m^{-o(1)}$ from $p$, by the abscissa gaps above, the superpolynomially small residual of 1726 and $r\le m^{-\eta}$. Likewise for $X+g(p)$ at $(p,A')$. The two labels have difference $(A'-A)/2$. Thus both 1733 and 1734 apply to $U=H(X,Y), L=H(Y\mid A,A')$.

Write $d=\log K=\log n-2\log q$. With $c=M+l-J\le\log b-d-\log t+o(\log m)$ we get
$$
\begin{aligned}
  L+2U&\ge 6\log b-2\log q+4d
                   -40(\log b-d-\log t)-o(\log m),\\
  L+2U&\le 12\log t-\log b-2d+o(\log m).
\end{aligned}
$$
Hence $46d+28\log t\le 2\log q+33\log b+o(\log m)$. Since $\sqrt b\lessapprox t$ and $b\ll q$, this gives $46d\le21\log q+o(\log m)$, or $n^{46}\lessapprox q^{113}$, a contradiction. $\square$
