# 1714　给同行横距和逐点高度重数选同一个对数单位

2026-12-26 UTC · 手册第 2 问 · [有序表](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [中段高度](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#main) · [粗窗口](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main) · [跨段传递](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一批出现上同时要求两个方向

用 [1713 第 1 节](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main) 的严格凹表条件，设有 $m^{4-o(1)}$ 旗。全篇对数以二为底。

**定理。** 从任意 $m^{4-o(1)}$ 条指定旗中能取出 $m^{4-o(1)}$ 条，并取整数
$$
                        (\log m)^4\le W\le\exp(m^{o(1)}),
$$
使得

* 每一行留下的不同点横距都大于 $2^{-W}$。
* 对每个标号，每个长 $W$ 的实区间内至多有 $m^{o(1)}$ 次留下的 $\log H_i$，计重复。

两个条件可同时用，横坐标不变。还可要求两侧每个活跃顶点的次数为 $m^{1+o(1)}$。特别地，每个留下的点有 $m^{1-o(1)}$ 个高度能按对数相隔 $100W$ 读出。这里只统计原高度，并未将窄带内的任意三个点都视作有大面积。

## 2　先把对数高度的跨度限制到可分档的范围

取指定旗，略去短行并截到平均长度的一半下整。以下每次这样截取都由 [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 保证行长 $m^{1+o(1)}$、两侧规模 $m^{3+o(1)}$，历史参数只多 $m^{o(1)}$ 因子。先取有 $m^{4-o(1)}$ 旗的连续中段，满足
$$
            G=\log(\max H_i/\min H_i)\le\exp(m^{o(1)}).             \tag{1}
$$
给出这一步的细节，以明确它也适用于任意指定旗。

如 [1311 第 3 节](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#bound)，用 [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds)、[954](954_simultaneous_power_spread_in_rows_and_pencils.md#main) 取 $E,B_1,W_0,W_1,B_2,F$，把 $W_0,W_1$ 都放在两次增长之间，取秩指数 $0.001,1$。取 954 的公共坐标，记早段误差上界为 $\tau$，$H_0=\min_{W_0}H_i$，$H^+=\max_{W_1}H_i$。写 $Q=8/w$ 为第一个秩给出的参数。每个早段活跃点在 $W_0,W_1,F$ 均有 $m^{1-o(1)}$ 次指定出现，指定项每行长 $w/2$ 的横窗至多有 $m^{0.001+o(1)}$ 项。

在 $F$ 上按点略去最早一半指定出现，保留这些历史。取一条尚有 $m^{1-o(1)}$ 项的行，用历史条件于其两端弦，必有一点偏差大于 $\min_F H_i/16$。因坐标模至多 $m^5$，有 $\min_F H_i\le m^{O(1)}$。由两次增长，
$$
             \log(H_0/\tau),\ \log(1/H^+)
                           \ge m^{0.001-o(1)}\log Q .              \tag{2}
$$
在早段用 [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) 清理两侧窗口，得同行、同束间距 $\xi$，$\log(1/\xi)=O(\log^2(2m)\log(2mQ))$，仍有 $m^{4-o(1)}$ 旗。因 $4\tau<\xi^2$，有两向割线表示。令 $M$ 为两侧规模较大者的立方根向上取整，密度 $\Delta=\min(1,|E_{\rm flags}|/M^4)=m^{-o(1)}$。用 [1656 定理 1](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main)，坐标参数 $\mathcal B=100m^6/\xi$，重数一，窗口半径 $\xi/4$。式 (2) 支配 $\log\mathcal B$ 的任意固定对数倍，故误差条件成立。

所得模型有 $m^{3-o(1)}$ 个点。仅用它们在 $W_0$ 的指定出现，仍逐点略去前半并取长行。该行的两端及一个偏离端弦大于 $H_0/16$ 的点给出原行列式绝对值
$$
                       w H_0/32\le D\le\max_{W_0}H_i/50 .
$$
模型点送回原图的误差至多 $\mathcal B^{O(1+\log\log m)}\tau$，见 [1658](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#main) 的换图计算。由 (2)，行列式误差为 $o(w H_0)$。在模型标架下按最大分量归一化，非零读数的模至多 $\mathcal B^{O(1)}\max_{W_0}H_i$，同时至少为 $\exp(-V)$，$V=\exp(m^{o(1)})$，用 1656 第二项。由 (2) 又有 $\log\mathcal B=o(\log(1/H^+))$，故 $\log(1/\max_{W_0}H_i)\le 2V/\ln 2$。最后取 $W_1$ 为 (1) 的中段，其最小高度不小于 $\max_{W_0}H_i$，最大高度小于一。此步只用了模型中非零读数的界。

## 3　让同一批点既有尺度下界又有尺度上界

在 (1) 的中段重新截齐行长为 $d=m^{1+o(1)}$。固定 $0<\eta<1/10$，用 953 引理 1 的两个秩
$$
                           0.001,\qquad 1-\eta .
$$
按该篇第 2 节，修剪高次数，每个标号只保留最常使用的一对数 $(r_0(p),r_1(p))$。在取距离分位数**之前**，取五个新段 $E,B_1,A,B_2,F$ 和 $m^{3-o(1)}$ 个共同标号 $U_0$。各点各段仍有 $m^{1-o(1)}$ 次指定出现。令
$$
                           b(p)=\log(64/r_1(p))\ge3 .
$$

先说明一个计数。对 $B\ge2$，只看 $b(p)\ge B$ 的这些出现。每行有至多 $m^{\eta+o(1)}$ 个第二秩的组。在一组内，这些出现都在长至多 $s=\min(8,64\cdot2^{-B})$ 的横区间内。用该行的方向过其中一点作线，或取整行带，得半宽 $H_i\min(10s,1/100)$ 的仿射带。按 $\log H_i$ 分宽 $B/16$ 的档。由于
$$
                 2^{B/16}\le \max(2,1/(160s)),
$$
同档的高度都至少为该半宽的十六倍。删掉同一标号同档已有至少 $k=\lceil m^{2\eta}\rceil$ 次先前指定出现的旗。按历史界，**每组**至多删 $m^{1-2\eta+o(1)}$ 条，全表至多删 $m^{4-\eta+o(1)}$ 条。每行只属于一档，每组只付一次。

取 $B=32(G+1)$，可将整段放在一档内。删后这批标号至多贡献 $m^{3+2\eta+o(1)}$ 条旗。由各点次数下界，$b(p)\ge32(G+1)$ 的点只占 $o(|U_0|)$。对其余 $b(p)$ 按二进区间分组，由 (1) 至多有 $m^{o(1)}$ 组。固定一组
$$
                      B\le b(p)<2B
$$
仍有 $m^{3-o(1)}$ 个点。现在 $r_1(p)\ge64\cdot2^{-2B}$ 用于横向分散，而 $r_1(p)\le64\cdot2^{-B}$ 用于高度计数，两者作用于**同一组**。

## 4　同步使用早段和中段

取所选组内 $r_0$ 的中位数 $s_0$，只保留 $r_0\ge s_0$ 的点作共同点。置
$$
              w_0=s_0/8,\qquad w_1=\max(w_0,8\cdot2^{-2B}).
$$
由 953 引理 1，每行跨度小于 $w_j$ 的指定项数至多四倍相应秩。两个过渡段上，用 $r_0\le s_0$ 的点对第一秩作 953 的高度计数，第二秩则用所选整组及 $s$。后者分档宽 $B/16$，按上节删除后各段仍有 $m^{4-o(1)}$ 旗。若只用上节的 $k$，得 $m^{1-2\eta-o(1)}$ 个非空档。为得到完整的 $1-\eta$ 指数，取 $k=m^{\eta+o(1)}$，其中次幂因子足够大，使各段删除不超过原量一半，正如 953 定理 2。因 $\log(8/w_1)\le2B$，两个过渡段对第二秩均有该定理所需的增长。

于是可对这些共同点和早段指定旗用 954 定理 1。照 [1713 第 2、3 节](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main)，先在第一秩的细窗口用 1660，再在第二秩的粗窗口用 1712，取 $\epsilon=\eta/2,\kappa=1/4$。有 $m^{3-o(1)}$ 个活跃点，辅助坐标中半径 $r$ 内少于 $m^{1/4}$ 个同侧点，且
$$
        \log(1/r)=O_\eta(\log^2(2m)(\log(2m)+B)).
$$
该处横向端点删除的估计现为 $m^{4-\eta/3+o(1)}$，因为粗窗口内全局点数至多 $m^{3-\eta+o(1)}$。取
$$
                          W=\lceil B\log^5(2m)\rceil .
$$
这足以替代该处的 $-\log w$，使 $(1+2m^5/v_1)2^{-W}<r$，其中 $v_1$ 为第二秩的粗窗口。故在 $A$ 内这些点的指定旗上，删去 $m^{4-\Omega_\eta(1)}$ 条旗后，同行横距均大于 $2^{-W}$。

再在 $A$ 内用第 3 节的同档删除，取 $k=\lceil m^{2\eta}\rceil$。仍有 $m^{4-o(1)}$ 旗，每点在任意长 $W$ 的对数区间内至多有 $(2+16W/B)k=m^{2\eta+o(1)}$ 次出现。先固定 $\eta$ 再令其缓慢趋零，得两个同时成立的断言。用关联界修剪高次数，再反复修剪两侧低次数，所余总量仍为 $m^{4-o(1)}$。对每点按高度贪心每次跳过 $100W$ 即得最后一项。$\square$

<a id="english"></a>

## A common logarithmic unit for horizontal gaps and repeated heights

Take the strictly concave ordered table of [1713 §1](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#english) with $m^{4-o(1)}$ flags. Logs below are binary.

**Theorem.** From any $m^{4-o(1)}$ designated flags one can select $m^{4-o(1)}$ flags and an integer $(\log m)^4\le W\le\exp(m^{o(1)})$ such that the surviving abscissae in each row have pairwise gaps greater than $2^{-W}$, while for each label any interval of length $W$ contains at most $m^{o(1)}$ of the surviving $\log H_i$, counted with repetitions. The abscissae are unchanged. One may require every active vertex on either side to have degree $m^{1+o(1)}$. Each surviving point therefore has $m^{1-o(1)}$ heights separated by at least $100W$ in logarithm. These are row heights, without an assertion on arbitrary triples.

**Bounding the range to be binned.** Restrict to the designated flags. Discard short rows and truncate to the floor of half the average length. Whenever used below this step yields length $m^{1+o(1)}$ and side sizes $m^{3+o(1)}$ by [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english). The change of history parameters costs a subpower. First take a middle interval carrying $m^{4-o(1)}$ flags with
$$
                       G=\log(\max H_i/\min H_i)\le\exp(m^{o(1)}).
$$
We detail the argument to allow arbitrary designated flags.

As in [1311 §3](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#english), use [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#english) and [954](954_simultaneous_power_spread_in_rows_and_pencils.md#english) with $E,B_1,W_0,W_1,B_2,F$ and exponents $0.001,1$. Both middle intervals lie between the two growth steps. In the common coordinates of 954 let $\tau$ bound the early error, $H_0=\min_{W_0}H_i$ and $H^+=\max_{W_1}H_i$. Put $Q=8/w$ for the parameter from the first rank. Every active early point has $m^{1-o(1)}$ designated occurrences in each of $W_0,W_1,F$, with at most $m^{0.001+o(1)}$ designated entries per horizontal window of length $w/2$ in a row.

In $F$, skip the first half of the designated occurrences of each point, counting them in the history. Take a row still having $m^{1-o(1)}$ entries. The history bound at the endpoint chord gives an entry at vertical distance greater than $\min_F H_i/16$. The coordinates are bounded by $m^5$, so $\min_F H_i\le m^{O(1)}$. By the growth steps
$$
                 \log(H_0/\tau),\ \log(1/H^+)
                            \ge m^{0.001-o(1)}\log Q .             \tag{3}
$$
Apply [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english) to the early table to get row and pencil gaps $\xi$ with $\log(1/\xi)=O(\log^2(2m)\log(2mQ))$, retaining $m^{4-o(1)}$ flags. Since $4\tau<\xi^2$ we have both secant representations. Round the cube root of the larger side up to $M$. With density $\Delta$ the remaining flag count divided by $M^4$ and capped at one, we have $\Delta=m^{-o(1)}$. Apply [1656, Theorem 1](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#english) with coordinate bound $\mathcal B=100m^6/\xi$, multiplicity one and window radius $\xi/4$. By (3) the tolerance condition holds even with any fixed polylogarithmic factor on $\log\mathcal B$.

The resulting model has $m^{3-o(1)}$ points. Restrict to their designated occurrences in $W_0$, again skipping the first half per point and taking a long row. Its endpoints and a point deviating from their chord by more than $H_0/16$ give an original absolute determinant $D$ between $wH_0/32$ and $\max_{W_0}H_i/50$. In the original chart the model point errors are at most $\mathcal B^{O(1+\log\log m)}\tau$ by the chart change in [1658](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#english). By (3) the determinant error is $o(wH_0)$. In the model frame after maximum-component normalization the nonzero determinant is at most $\mathcal B^{O(1)}\max_{W_0}H_i$ in magnitude and at least $\exp(-V)$ for $V=\exp(m^{o(1)})$ by 1656. Since $\log\mathcal B=o(\log(1/H^+))$, we have $\log(1/\max_{W_0}H_i)\le 2V/\ln 2$. Take $W_1$ as the desired interval, with minimum height at least $\max_{W_0}H_i$ and maximum below one. Only the bound for nonzero readings was needed.

**Upper and lower scale bounds on the same points.** Truncate again within this interval to common length $d=m^{1+o(1)}$. Fix $0<\eta<1/10$ and use the ranks with exponents $0.001,1-\eta$ in Lemma 1 of 953. As in its second section trim high degrees and retain only a most frequent pair $(r_0(p),r_1(p))$ per label. Before taking distance quantiles select five new intervals $E,B_1,A,B_2,F$ and $m^{3-o(1)}$ common labels $U_0$ with $m^{1-o(1)}$ designated occurrences per point per interval. Write $b(p)=\log(64/r_1(p))\ge3$.

For $B\ge2$ consider the designated occurrences with $b(p)\ge B$. Each row has at most $m^{\eta+o(1)}$ groups for the second rank. Within each group the occurrences in question lie in a horizontal interval of length at most $s=\min(8,64\cdot2^{-B})$. Use a line of the row direction through one entry or the entire row band to get a band of half-width $H_i\min(10s,1/100)$. Bin $\log H_i$ at width $B/16$. Since $2^{B/16}\le \max(2,1/(160s))$, all heights in this bin are at least sixteen times the half-width. Delete occurrences having at least $k=\lceil m^{2\eta}\rceil$ earlier designated occurrences of the label in the same bin. By the history bound each group loses at most $m^{1-2\eta+o(1)}$ flags, thus at most $m^{4-\eta+o(1)}$ in total. Each row belongs to one bin and each group pays once.

Take $B=32(G+1)$ so that the whole interval fits in one bin. These labels contribute at most $m^{3+2\eta+o(1)}$ flags after deletion. By their degree lower bound only $o(|U_0|)$ points have $b(p)\ge32(G+1)$. The other values $b(p)$ need only $m^{o(1)}$ dyadic bins by the bound on $G$. Fix one bin $B\le b(p)<2B$ still giving $m^{3-o(1)}$ points. On the same group $r_1(p)\ge64\cdot2^{-2B}$ supplies horizontal spread and $r_1(p)\le64\cdot2^{-B}$ supplies height counts.

**Simultaneous use.** Take a median $s_0$ of $r_0$ in that group, retaining points with $r_0\ge s_0$ as common labels. Put $w_0=s_0/8$, $w_1=\max(w_0,8\cdot2^{-2B})$. By 953 each span less than $w_j$ in a row contains at most four times the corresponding rank in designated entries. In both transition intervals use the points with $r_0\le s_0$ for the first height estimate of 953 and the entire chosen group with $s$ for the second. For the latter, bins of width $B/16$ and the deletion above give at least $m^{1-2\eta-o(1)}$ occupied bins. To get the full exponent $1-\eta$ take $k=m^{\eta+o(1)}$ with the subpower factor large enough that the loss in each interval is at most half, exactly as in 953, Theorem 2. Since $\log(8/w_1)\le2B$, both transitions have the required second growth estimate.

Apply 954, Theorem 1 to the common labels and designated early flags. As in [1713 §§2–3](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#english), use 1660 at the first rank and [1712](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#english) at the second, with $\epsilon=\eta/2,\kappa=1/4$. We get $m^{3-o(1)}$ active points with fewer than $m^{1/4}$ points in their auxiliary balls of radius $r$ and
$$
              \log(1/r)=O_\eta(\log^2(2m)(\log(2m)+B)).
$$
Endpoint deletion now costs $m^{4-\eta/3+o(1)}$ since a coarse horizontal window has at most $m^{3-\eta+o(1)}$ points globally. Set $W=\lceil B\log^5(2m)\rceil$. This gives $(1+2m^5/v_1)2^{-W}<r$ for the coarse window $v_1$. Thus the designated occurrences of these points in $A$ have row gaps greater than $2^{-W}$ after deletion of $m^{4-\Omega_\eta(1)}$ flags.

Use the same-bin deletion in $A$ with $k=\lceil m^{2\eta}\rceil$. There remain $m^{4-o(1)}$ flags and each point occurs at most $(2+16W/B)k=m^{2\eta+o(1)}$ times in any log interval of length $W$. Fix $\eta$ first, then let it tend to zero slowly. Trim high degrees by the incidence bound and iteratively trim low degrees on both sides, retaining $m^{4-o(1)}$ flags. Greedy selection skipping $100W$ per step at each point proves the last claim. $\square$
