# 375　把平面弱网归约到固定横向窗口内的多点匹配

2026-12-17 · [English proof](#english) · [抽样](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main) · [公共距离](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) · [三点反例](376_a_quadratic_example_for_matchings_of_affine_errors.md#main)

<a id="main"></a>

## 1　一个只含实坐标和三点偏差的极值量

固定整数 $\ell\ge3$，常数 $0<\delta<1/10$。在至多 $n$ 个平面标号上，选择实数 $z_1<\cdots<z_\ell$。第 $j$ 个窗口为
$$
       |x-z_j|\le\delta \min_{k\ne j}|z_j-z_k|.
$$
选有限多个正闭区间 $[A_b,B_b]$，$A_{b+1}\ge2B_b$。在每个区间选若干 $\ell$ 元组，每组每窗口各一项，同区间内各元组的标号集两两不交。要求每个元组内

* 每三个按横序排列的点 $u,z,v$ 的竖直内插误差 $e_{uzv}$ 全在 $[A_b,B_b]$ 内，见 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)；
* 若元组的横向跨度为 $w'$，存在一个实数 $s$ 使元组所有点对的斜率与 $s$ 相差至多 $200B_b/w'$。

记所有区间中元组总数的最大值为 $Q_{\ell,\delta}(n)$。窗口位置自由，但各区间必须共用。区间内没有规定 $B_b/A_b$ 的上限。

**定理 1。** 若对某个固定的 $\ell,\delta$ 及 $0\le b<1/2$ 有
$$
                    Q_{\ell,\delta}(n)\le n^{1+b+o(1)},
$$
则一般平面凸集的弱 $1/R$ 网满足
$$
                           f_2(R)\le R^{1+b+o(1)} .                \tag{1}
$$
若这样的 $b$ 可以任意小，允许 $\ell,\delta$ 依赖 $b$，就有 $f_2(R)=R^{1+o(1)}$。这仍不确定对数因子。定理没有假定任何坐标可用少量实参数表示。

<a id="proof"></a>

## 2　证明

固定 $b<a<1/2$，$p=1+a$，$0<\eta<1/10$，$M=\lceil R^{p+\eta}\rceil$。用 [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main)。若得到行表，用 [354](354_density_selection_and_spread_over_recovery_blocks.md#main) 选择 $N=rm$ 个标号上的 $J$ 行，$D=J/r$，$T=K/m$。如 [372 式 (1)](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)，
$$
             r\le R^{1+o(1)},\qquad m\ge L^{20}r^a,\qquad
                        D/T\ge R^{\eta/2}r^a
$$
其中 $L=\log(2R)$。这里只用密度选择，故允许 $a$ 小于 372 的恢复指数。

先对全体行和标号用 [373 定理 1](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)，取 $\tau=0$。因 370 式 (1) 以原来的 $K=Tm$ 保留，得到
$$
                         R^{\eta/2}r^a\le O(r^3 L^{13}).
$$
所以 $r\ge R^{\eta/8}$ 对充分大的 $R$ 成立，$m$ 也至少是 $R$ 的一个固定正次幂。

用 [371 引理 1](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)，密度界中的 $G=p^2/a$。取逼近因子 $E^{-1}$，$E=\exp(\sqrt L)$。除去 $o(J)$ 行，在每个余行排除至多 $m^2/E$ 个不合格点对，按无序对计。对剩余行应用 [374 定理 1](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main)，取 $U$ 为全表，$\tau=0$，行仍按原行号计。得到至多 $n'=\lceil16\ell r L^2\rceil$ 个标号上的多点匹配，总大小至少
$$
                \Omega_\ell(J/(TL^5))\ge
                          \Omega_\ell(r^{1+a}R^{\eta/2}/L^5).      \tag{2}
$$
每个元组已经满足两条误差及斜率要求。剪短行不会增大横向跨度。

对一个合格元组中第 $j$ 项，在元组内取离它最近的一项。用该点对的 371 式 (2)，从公共表中选一个横坐标 $z_j$，与第 $j$ 项横坐标之差至多为最近距离的 $E^{-1}$ 倍。任意两项间距因此被保留在 $1\pm2/E$ 的相对误差内，$z_j$ 仍严格递增，原项到 $z_j$ 的距离至多是新最近距离的 $1/(E-2)$ 倍。对充分大的 $R$ 落入指定窗口。公共表不必在抽样子表中，窗口中心只是实数。

至多有 $E^{O(\ell)}$ 份窗口选择。固定总匹配数最多的一份，保留的元组仍是同一组区间内的匹配。由 (2)，
$$
                    Q_{\ell,\delta}(n')\ge
                               r^{1+a}R^{\eta/2-o(1)}.
$$
但 $n'=r^{1+o(1)}$，和假设矛盾。故 370 必给出 $O(R^{p+\eta}\log(2R))$ 的网。先令 $\eta$ 趋零，再令 $a$ 下降到 $b$ 得 (1)。下界 $f_2(R)=\Omega(R)$ 由不交重集即知。$\square$

<a id="recovery"></a>

## 3　前半行恢复提供的额外要求

若只需 $a>\alpha$，其中 $\alpha(1+\alpha)^2=1-\alpha$，还可限制上述元组全部来自 [372](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main) 的集合 $U$。设 $q=2^{-1/p}>1/2$。由该篇结论 $|U|/N\ge q-o(1)$。在 354 的密度界中取 $W$ 为补集、门槛 $1-\beta$。对固定的充分小 $\beta>0$，至多
$$
                J(1-q+o(1))^p(1-\beta)^{-p^2/a}<
                                 (1/2-\gamma)J
$$
行有至少 $(1-\beta)m$ 项在补集中，某个固定 $\gamma>0$ 即可。故后半行中至少 $\gamma J$ 行有 $\beta m$ 项在 $U$ 内，丢掉 371 例外行仍有固定正比例。

对这些行用 374，门槛 $\tau=H_{\lfloor J/2\rfloor}$。上述所有三点误差还对同一份估计高度成立。估计由 $s$ 个真高度与固定深度仿射插值或外推得到，且
$$
                         s+1\le (D/T)R^{-c}
$$
对固定 $c>0$。每个估计所用的横坐标可在抽样子表外，因而不可自动把它们算入 $n'$ 项。斜率条件仍针对真高度。

若横坐标有 [357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main) 中的短表示，估计的三点误差只占 $(s+1)R^{o(1)}$ 个二进档，每一档只能碰到一个区间中的误差。每区间至多 $n'/\ell$ 个元组，这和 (2) 即使再损失 $E^{O(\ell)}$ 也矛盾。对任意横坐标，这一档数界还没有证明。

<a id="english"></a>

## English proof

Fix $\ell\ge3$ and $0<\delta<1/10$. On at most $n$ planar labels choose centers $z_1<\cdots<z_\ell$. The $j$-th window is $|x-z_j|\le\delta\min_{k\ne j}|z_j-z_k|$. Use finite positive closed intervals $[A_b,B_b]$ with $A_{b+1}\ge2B_b$. In each interval take a matching of tuples with one label in each window. Within each tuple require every triple in horizontal order to have vertical interpolation error in $[A_b,B_b]$. Also require all pair slopes to be within $200 B_b/w'$ of some one number for tuple span $w'$. Let $Q_{\ell,\delta}(n)$ be the largest sum of matching sizes. Windows are common to all intervals and no upper bound is placed on $B_b/A_b$.

**Theorem 1.** If $Q_{\ell,\delta}(n)\le n^{1+b+o(1)}$ for some fixed $\ell,\delta$ and $0\le b<1/2$, the general planar weak-net function satisfies $f_2(R)\le R^{1+b+o(1)}$. If $b$ can be arbitrarily small, allowing $\ell,\delta$ to depend on $b$, then $f_2(R)=R^{1+o(1)}$. This leaves logarithmic factors undetermined.

**Proof.** Fix $b<a<1/2$, $p=1+a$, $0<\eta<1/10$ and $M=\lceil R^{p+\eta}\rceil$. Use [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main). If it yields a table, use [354](354_density_selection_and_spread_over_recovery_blocks.md#main) to select $J$ rows of size $m$ on $N=rm$ labels, $D=J/r$, $T=K/m$. As in [372, (1)](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main),
$$
                r\le R^{1+o(1)},\quad m\ge L^{20}r^a,\quad
                D/T\ge R^{\eta/2}r^a,\qquad L=\log(2R).
$$
Only density selection is used here, allowing $a$ below the recovery exponent of 372.

First apply [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) to all rows and labels with $\tau=0$. Since (1) of 370 persists with $K=Tm$, we get $R^{\eta/2}r^a\le O(r^3 L^{13})$, hence $r\ge R^{\eta/8}$ for large $R$. The row length also grows at least as a fixed positive power of $R$.

Use [Lemma 1 of 371](371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main) with $G=p^2/a$ and approximation factor $1/E$ where $E=\exp(\sqrt L)$. Omit $o(J)$ rows and forbid at most $m^2/E$ unordered pairs in each remaining row. Apply [374](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main) with all labels, $\tau=0$, using the remaining rows with their original times. We obtain matchings on at most $n'=\lceil16\ell r L^2\rceil$ labels with total size
$$
                \Omega_\ell(J/(TL^5))
                         \ge\Omega_\ell(r^{1+a}R^{\eta/2}/L^5).
$$
They satisfy the error and slope properties, since trimming can only decrease row span.

For each tuple entry choose its nearest fellow entry. By 371 a common list supplies a center $z_j$ approximating this entry within $1/E$ times that nearest distance. Every pair distance changes by a relative error of at most $2/E$. The centers are therefore in order and each entry is within $1/(E-2)$ times the new nearest distance of its center. This suffices for the fixed windows. The centers are real parameters and need not appear in the sample.

Among $E^{O(\ell)}$ possible lists of centers retain the one giving the largest total matching size. This yields $Q_{\ell,\delta}(n')\ge r^{1+a}R^{\eta/2-o(1)}$, contradicting the hypothesis since $n'=r^{1+o(1)}$. Hence 370 gives a net of size $O(R^{p+\eta}\log(2R))$. Let $\eta$ decrease to zero and $a$ decrease to $b$. Disjoint heavy sets give the elementary linear lower bound. $\square$

**Extra condition from recovery.** When $a>\alpha$ with $\alpha(1+\alpha)^2=1-\alpha$, all tuples can be taken in the recovered set $U$ of [372](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main). Put $q=2^{-1/p}>1/2$, so $|U|/N\ge q-o(1)$. For sufficiently small fixed $\beta>0$, the density inequality of 354 bounds the number of rows having at least $(1-\beta)m$ labels in the complement by
$$
                J(1-q+o(1))^p(1-\beta)^{-p^2/a}
                            <(1/2-\gamma)J
$$
for some fixed $\gamma>0$. Thus a positive fraction of all rows are in the second half, meet $U$ in at least $\beta m$ labels and avoid the exceptional rows of 371.

Use 374 on these rows with $\tau=H_{\lfloor J/2\rfloor}$. All the triple errors work simultaneously for heights estimated from $s$ true ordinates by bounded-depth affine interpolation or extrapolation, with $s+1\le(D/T)R^{-c}$ for fixed $c>0$. The abscissae in those expressions may be outside the smaller sample. The slope condition applies to true heights.

For abscissae with the short descriptions of [357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main), estimated errors occupy at most $(s+1)R^{o(1)}$ dyadic bins. Each bin can witness only one interval. Each interval contributes at most $n'/\ell$ tuples, a contradiction even after the loss $E^{O(\ell)}$. That bin bound has not been proved for arbitrary abscissae.
