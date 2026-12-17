# 372　任意平面输入的前半行高度恢复

2026-12-17 · [English proof](#english) · [公共尺度](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) · [三位置恢复](356_recovery_with_many_block_choices_at_each_position.md#main) · [已知短表示情形](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)

<a id="main"></a>

## 1　结论不再要求横坐标的算术条件

令 $\alpha$ 为 $x(1+x)^2=1-x$ 的正根。固定 $\alpha<a<1/2$、$p=1+a$、$0<\eta<1/10$，$L=\log(2R)$。给任意平面标号表，用 [370 命题 1](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 取 $M=\lceil R^{p+\eta}\rceil$。若已得到弱网，成本为 $O(R^{p+\eta}\log(2R))$。以下考虑得到行表的情形。用 [354 引理 1](354_density_selection_and_spread_over_recovery_blocks.md#main) 选子表。沿用 $N=rm$ 个标号、$J$ 行、行长 $m$、$D=J/r$、$T=K/m$。于是
$$
 r\le R^{1+o(1)},\qquad m\ge L^{20}r^a,\qquad
                    D/T\ge R^{\eta/2} r^a .                       \tag{1}
$$
沿用原先后次序，记 $\tau=H_{\lfloor J/2\rfloor}$。

**定理 1。** 存在固定 $c>0$ 和常数 $C_*$，用至多 $s$ 个标号的真实高度作种子，经固定深度的二点仿射插值或外推，可以对一批标号 $U$ 求出估计，满足
$$
     (s+1)T\le D R^{-c},\qquad
     |\widehat y_u-y_u|\le C_*\tau\quad(u\in U),\qquad
                   |U|/N\ge(1/2-o(1))^{1/p}.                     \tag{2}
$$
每个估计只涉及固定个数的种子和真实横坐标，横坐标不需短表示。常数可依赖 $a,\eta$。特别地，这是 [357 式 (3)](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main) 在任意平面输入上的对应结论。

<a id="proof"></a>

## 2　证明

首先，$r=N/m\le (n_0/K)(K/m)$ 本身不足以给出 (1) 的首项。实际由 $L^{20}r^a\le m\le K=\lceil L^{20}R_0^a\rceil$ 得到它。由 $n_0/K\le R_0=R^{1+o(1)}$ 和 354 式 (2) 得到末项。354 的密度界给出 [356 式 (2)](356_recovery_with_many_block_choices_at_each_position.md#main)，特别是对含至少 $(1-o(1))m$ 项在 $W$ 中的行，行数至多
$$
                         (1+o(1))J(|W|/N)^p .                     \tag{3}
$$
这里及以下 $o(1)$ 取统一上界。

若 $r<R^{\eta/4}$，在前半行中每当一行含至少 $m/L$ 个尚未估计标号，就取其中左右极端的两个真高度为种子，插值这些未估计标号。由带宽误差至多 $2\tau/100$，共至多 $2rL$ 个种子，故 (1) 留有固定幂次余量。结束时前半行每行都估计了至少 $(1-1/L)m$ 项。

以下 $r\ge R^{\eta/4}$，因此 $m\ge R^{a\eta/4}$，所有参数在 $r$ 的固定次幂内。用 [371 推论 2](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#triple)，其中 (1) 取 $G=p^2/a$，局部档数由 370 在删项后给出。除 $o(J)$ 行外，每个前半行有 $\Omega(m^3/\log^2(2r))$ 个横跨左右两端和中段的三元组，其三对横距档号都在同一份 $r^{o(1)}$ 长度的公共表中。

对这些三元组用 [300 第 2 节](300_two_horizontal_scales_for_stable_interpolation.md#patch)。具体地，按较近一对在左或右、该对横距档 $d$、全跨度档 $W$ 取一组，仍有 $m^3 r^{-o(1)}$ 种。该节对长度 $d/8$ 和 $W/16$ 的小盒计数只用这一组实际存在的三元组，故得到三个位置，每个至少有 $m r^{-o(1)}$ 个标号。前两个位置合起来直径至多 $4d$、互距至少 $d/2$，第三位置到前两者的距离在 $[W/4,4W]$ 内。中段跨度至多 $2W$，包括三位置在内的总跨度至多 $8W$。未入公共表的点对不再用来选择尺度。

按 $(d,W)$ 分组共 $r^{o(1)}$ 组。各行只留中段及三个位置的并，保持原来的 $J,m,N$ 作上界。每组分别用 [356 定理 1](356_recovery_with_many_block_choices_at_each_position.md#main)，因为三个位置不交、数目下界统一，删项和分组保留 354 的计数界。由 370，行内斜率误差至多 $5\tau/w_i$，$w_i$ 为该行原跨度，且 $w_i\ge W$。用 [300 第 3–4 节](300_two_horizontal_scales_for_stable_interpolation.md#precision) 的精度传递。位置一、二允许误差 $O(\tau d/W)$，第三位置和中段允许 $O(\tau)$。共用两标号的短路证明只输出普通精度。每个种子行用两个真高度。经过固定轮数，除 $O(Jr^{-\nu})$ 个例外行外，每组中的行都能估计中段，种子行数每组至多 $r^{a-\nu}$，其中 $\nu>0$ 一致。

总计种子高度数至多 $2r^{a-\nu+o(1)}$，例外行数 $o(J)$。由 (1) 得 (2) 的第一式。取所有已估计的中段标号的并，同一标号最终只选一份普通估计。两种 $r$ 的情形都得到前半行除 $o(J)$ 行外至少 $(1-o(1))m$ 项落在 $U$ 中，应用 (3) 即得最后一式。$\square$

此处的恢复是存在性结论。推导可以用到原表来选择种子和插值路径。它不限制横坐标在各次插值系数中携带的信息。把 (2) 变成一般平面弱网上界，仍要处理后半行。

<a id="english"></a>

## English proof

Let $\alpha>0$ solve $x(1+x)^2=1-x$, fix $\alpha<a<1/2$, $p=1+a$, $0<\eta<1/10$ and put $L=\log(2R)$. On arbitrary planar inputs use [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) with $M=\lceil R^{p+\eta}\rceil$. If it gives a net the cost is $O(R^{p+\eta}\log(2R))$. Otherwise apply [Lemma 1 of 354](354_density_selection_and_spread_over_recovery_blocks.md#main). On the selected table let $N=rm$, $J$ be the row count, $m$ the row length, $D=J/r$, $T=K/m$, and $\tau=H_{\lfloor J/2\rfloor}$ in the inherited order.

**Theorem 1.** With $s$ true ordinates as seeds, bounded-depth two-point affine interpolation or extrapolation using the actual abscissae yields estimates on a set $U$ satisfying
$$
      (s+1)T\le D R^{-c},\qquad
      |\widehat y_u-y_u|\le C_*\tau\quad(u\in U),\qquad
      |U|/N\ge(1/2-o(1))^{1/p}
$$
for constants $c>0,C_*$ depending only on $a,\eta$. Each estimate involves boundedly many seed ordinates and abscissae. No arithmetic restriction is imposed on the abscissae.

**Proof.** We have $r\le R^{1+o(1)}$ by $L^{20}r^a\le m\le K=\lceil L^{20}R_0^a\rceil$. Equation (2) of 354 and $n_0/K\le R_0=R^{1+o(1)}$ give $D/T\ge R^{\eta/2}r^a$. The density inequalities of 354 give [356, (2)](356_recovery_with_many_block_choices_at_each_position.md#main), in particular at most $(1+o(1))J(|W|/N)^p$ rows having at least $(1-o(1))m$ labels in any $W$, with uniform error terms.

If $r<R^{\eta/4}$, whenever a first-half row has at least $m/L$ unestimated labels, take the two extreme such abscissae and their true ordinates, and interpolate all these labels. The row band gives error at most $2\tau/100$. This costs at most $2rL$ seeds, with a fixed power to spare. On termination every first-half row has at least $(1-1/L)m$ estimated labels.

Otherwise $r\ge R^{\eta/4}$, hence $m\ge R^{a\eta/4}$ and the parameters are polynomially bounded in $r$. Apply [Corollary 2 of 371](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#triple), with $G=p^2/a$ and the local lists of 370 retained after deletions. Except for $o(J)$ rows, each first-half row has $\Omega(m^3/\log^2(2r))$ triples meeting the two ends and the middle and having all three horizontal distance bins in one list of length $r^{o(1)}$.

Use [300, Section 2](300_two_horizontal_scales_for_stable_interpolation.md#patch) on these triples. Group by which adjacent pair is closer, its dyadic distance scale $d$ and the total span scale $W$. Some group still has $m^3r^{-o(1)}$ choices. The small-box argument there, with lengths $d/8$ and $W/16$, uses only triples present in this group. This gives three roles of size at least $mr^{-o(1)}$ each. The first two have combined diameter at most $4d$ and separation at least $d/2$. Distances to the third lie in $[W/4,4W]$. The middle spans at most $2W$ and the union with the roles spans at most $8W$.

There are $r^{o(1)}$ groups of rows by $(d,W)$. In each keep only the middle and the roles, retaining the original $J,m,N$ as bounds. Apply [Theorem 1 of 356](356_recovery_with_many_block_choices_at_each_position.md#main) separately to each group. The roles are disjoint with uniform size bounds and the density bounds persist. Pair slopes have error at most $5\tau/w_i$ with original row span $w_i\ge W$. Apply the [precision transfer of 300](300_two_horizontal_scales_for_stable_interpolation.md#precision). The first two roles have error $O(\tau d/W)$ and the third and the middle have error $O(\tau)$. Short paths via two common labels provide ordinary precision only. Each seed row costs two true ordinates. Boundedly many rounds recover the middle except in $O(Jr^{-\nu})$ rows per group, at a cost of at most $r^{a-\nu}$ seed rows per group for uniform $\nu>0$.

Altogether this uses at most $2r^{a-\nu+o(1)}$ seed ordinates and has $o(J)$ exceptions, giving the first inequality by the bound on $D/T$. Take the union of the estimated middle labels and fix one ordinary estimate for each. In both cases all but $o(J)$ first-half rows have $(1-o(1))m$ labels in $U$. Apply the density inequality to obtain the claimed lower bound on $|U|$. $\square$

The seeds and paths may be chosen with knowledge of the original table. The argument places no restriction on the information carried by the real abscissae in interpolation coefficients. A general weak-net bound still requires a second-half argument.
