# 1213　平面一般凸集的两层时刻表下界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [高位下界](1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md#main) · [低位压缩](1210_compressing_a_binary_marker_without_losing_the_common_shift.md#main) · [跨宽度计数](1211_one_low_clock_with_summable_cost_across_all_larger_widths.md#menu) · [共同位置表](1212_fitting_both_clock_scales_to_the_same_position_inventory.md#positions) · [English proof](#english)

<a id="main"></a>

## 1　定理

设 $R$ 充分大，$X=\log_2\log_2 R$，$T=\log_2 X$，$\ell=\lceil\log_2 T\rceil$，$\eta=\log_2 3-2/3$。对有限平面点集上所有凸集、允许刺点在点集之外的弱 $1/R$ 网，最坏大小满足
$$
 \boxed{\displaystyle
 f_2(R)=\Omega\!\left(
       \frac{R(\log_2 R)^4}{X^2\,T^{\eta}\,(\ell\log_2\ell)^{2/3}}
                       \right).}                                  \tag{1}
$$
同一下界适用于总分数刺穿价至多 $R$ 的有限凸多边形族的最坏普通刺穿价。这个结果与 [1209](1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) 相比又改进了 $\ell^{1/3}/(\log\ell)^{\eta+2/3}$ 倍，趋于无穷。本文不假定特定的位复杂度限制。

**证明。** 取 1212 的 $S$ 条记录和 $W=\lceil C W_z K\rceil$ 个普通位置，$C$ 足够大。低位层数仍记 $h$，为避免混淆用 $H_0=2^n$ 表示每个粗指标的选择数。在 $\lfloor X/2\rfloor\le n\le\lceil2X\rceil$ 中，取
$$
       p=4n+\lceil\log S\rceil,\qquad q=2^p,\qquad
       H=2^{C' B} .
$$
有 $X\le p\le12X$，$q/2<H_0^4 S\le q$。1212 §3 的双单射、$J\le0$ 和修正位置，§4 的区间和、间距和坏偏移估计，正是 [1209 §4](1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) 使用的条件。具体地，按 [686 §3](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) 每一方向保留正比例标号组成的整列。[687](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) 的两次粗筛与 [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge) 的余项计数使用 $C'$ 足够大，$O(B)$ 的指数跨度和最小间距使被弃方向各付至多一项。保留组内用逐尺度可更换记录的窗口比例，所有项共 $O(q)$。[681](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) 对任意实刺点成立。所有半列凸包的标记计数遂给普通刺穿下界 $\Omega(N(n))$，其中 $N(n)$ 是标号总数，分数价至多 $R_n=2N(n)/q$。

有 $\log R_n=1+C''H_0 W+p(S-1)$。因 $\log S,\log W=o(X)$，扫描端点夹住 $\log R$，相邻比至多二。取 $R_n\le R<R_{n+1}$，放 $\lfloor R/R_n\rfloor$ 个不交凸盒内的副本，得普通刺穿下界 $\Omega(Rq)$；每个测试含至少全部标号的 $1/R$，总分数价至多 $R$，且 $\log R\asymp H_0 W$。

由 1212 式 (1)、(4) 及 $\lambda\asymp W_z/W_0$，
$$
 \frac{q}{(\log R)^4}
 \gtrsim \frac{S}{W_z^4 K^4}
 \asymp \frac{S_0}{W_z W_0^3\,3^k A^2}
 \asymp \frac{S_0}{W_z W_0}
             \frac{L^2}{3^k X^2}.                               \tag{2}
$$
1211 式 (2) 与 $W_0=bD$ 给
$$
 \frac{S_0}{W_z W_0}\ge\frac{8}{b6^h},\qquad
 L^2\asymp (2^k 4^h/D)^{2/3}.
$$
代回 (2)，用 $b\asymp\log\ell$，$bD\asymp\ell$，$2^h=O(\log\ell)$，$2^k=O(T/\log\ell)$，得到
$$
 \frac{q}{(\log R)^4}
 \gtrsim
 \frac{(2^k)^{-\eta}(2^h)^{-\xi}}{X^2\ell^{2/3} b^{1/3}},
 \qquad \xi=\log_2 6-4/3 .
$$
由于 $\xi+1/3-\eta=2/3$，即得 (1)。$\square$

## 2　尚未回答的部分

这里的 $T^\eta$ 来自上层标记数、最后一组三个独立平移和初始段对每层跨度的支付。下层压缩使用一次二次矩筛选和一次跨宽度求和。没有证明这些成本是本问题的下界，也没有把 $X^2$ 分母消掉。[当前仓内平面上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) 仍与 (1) 有多项式差距。第 2 问原问仍开放。

<a id="english"></a>

## English proof

For weak nets for all planar convex sets, allowing arbitrary piercing points, (1) holds for all sufficiently large real $R$. The same lower bound holds for the integral piercing number of finite polygon families of fractional piercing number at most $R$.

Use $S$ records and $W=O(W_zK)$ positions from 1212. The two injective codes, rank-correction slots, separation, uniform interval sum and full-column coverage are precisely the inputs of 1209 §4. The projected columns of 681 and 686–688 give $q\asymp H_0^4S$ and a lower bound $\Omega(Rq)$ after interpolating by separated copies, with $\log R\asymp H_0W$. The fractional certificate assigns $2/q$ to each point in each copy. Formula (2) now follows from the record count and stopping rule in 1212.

The compressed low table gives $S_0/(W_z W_0)\ge8/(b6^h)$ and $L^2\asymp(2^k4^h/D)^{2/3}$. Thus the normalized lower bound is at least a constant times $(2^k)^{-\eta}(2^h)^{-\xi}/(X^2\ell^{2/3}b^{1/3})$. Substitute the two level counts and $\xi+1/3-\eta=2/3$. The planar tight order and the general handbook problem remain open.
