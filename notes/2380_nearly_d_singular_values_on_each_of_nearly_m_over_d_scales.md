# 2380　后段每次能同时抬起接近 d 个小奇异值，至少可连续抬起近 m/d 次

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2367](2367_the_positive_singular_value_tracking_late_chord_heights.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2377](2377_selecting_independent_functionals_on_arbitrary_lines.md) · [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [有限核验](../experiments/handbook_20261223/three_column_cancellation_and_late_polynomial_pivots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一组有序下标

一般平面弱网若达到 $3/2$，取 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s2) 的早图及 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的后段行。固定 $0<\delta<1$。给 $1\le d\le m^{1-\delta}$，写
$$
                    n=\binom{d+2}2,\qquad
              l=d-\left\lfloor d/\ln(2m)\right\rfloor .
$$
每加入一条行，都像早图一样使用关于横坐标的次数至多 $d$ 的最佳平方拟合残差。设 $D_j$ 是在早矩阵 $A_d$ 后依次追加前 $j$ 批得到的矩阵，仍在原点集上。记 $\sigma_k$ 为由小到大排的右奇异值，包括零值。

**结论。** 可按 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s3) 选 $J\ge m^{1-o(1)}/d$ 批。存在 $B=m^{o(1)}$，使每一批的弦高范围 $[r_j,R_j]$ 与同一组下标同时满足
$$
 \boxed{\quad
   r_j e^{-dB}\le \sigma_{n-l+1}(D_j)
           \le \sigma_n(D_j)\le R_j e^{dB},\qquad
                 r_{j+1} e^{-dB}\ge 2 R_j e^{dB}.
       \quad}                                                      \tag{1}
$$
对所有前缀仍有 $\sigma_{n+1}\ge e^{-dB}$。当 $d$ 固定时 $l=d$。每次只将本批单独加在早图上，也有同一个估计。批次按照实际弦高排列，未声称原行编号次序也能用同一组批次。

$d=1$ 对应 [2367](2367_the_positive_singular_value_tracking_late_chord_heights.md#s2) 的一个方向。这里当 $d=m^{\theta+o(1)}$，$0<\theta<1$，可以同时处理 $m^{\theta+o(1)}$ 个有序奇异值，各有至少 $m^{1-\theta-o(1)}$ 个倍增位置。不同矩阵之间比较的是排序下标，右奇异向量允许转动。

<a id="s2"></a>

## 2　在二元多项式空间中找出这些方向

先看任一批，大小至少 $4d(N+1)$，记本批行残差矩阵为 $M_j$。对每一行用 [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md#s1) 选取 $v_i,M_i,\lambda_i$，其中 $M_i$ 是该篇的正标量。由 [2377](2377_selecting_independent_functionals_on_arbitrary_lines.md#s1) 的小批次版本，取 $\xi=1/\ln(2m)$，有 $d$ 条行，使
$$
                          G\longmapsto
                  (\lambda_i(G(X,L_i(X))))_i
$$
在一个 $l$ 维的二元总次数至多 $d-1$ 的子空间上，最小伸缩至少 $e^{-O(d(\ln m)^2)}$。这里二元输入按系数欧氏范数计，选取右侧最大的 $l$ 个奇异方向。

写 $F_G$ 为 [2378](2378_a_nontrivial_derivative_test_on_every_late_row.md#s2) 对第二变量的原函数。该篇式 (2) 在所选 $d$ 条行上合起来只增加 $\sqrt d\,m^{O(d)}H_*$ 的算子误差。因 $H_*\le\exp(-m^{1-o(1)})$，这个误差可以吸收。再用每个标量 $M_i\ge m^{-O(d)}r_j$，有
$$
              \|M_j (F_G|_P)\|_2
                       \ge r_j e^{-O(d(\ln m)^2)}\|G\|_2 .
$$
$F_G|_P$ 的范数至多 $m^{O(d)}\|G\|_2$。故在 $U_d$ 内有一个 $l$ 维子空间 $S$，满足
$$
                   \|M_j u\|_2\ge r_j e^{-O(d(\ln m)^2)}\|u\|_2
                                   \qquad(u\in S).                \tag{2}
$$

<a id="s3"></a>

## 3　在整张矩阵上用极小极大原理

由 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 式 (3) 对 $A_d$ 的估计，取 $B_0=K^{503}+(\ln m)^4$，对 $z=u+v$，$u\in S,v\perp U_d$，有
$$
                  \|v\|_2\le e^{dB_0}(\|D_j z\|_2+\tau\|z\|_2).
$$
由 (2)，$\|M_j\|\le m^{O(1)}$，有
$$
     r_j e^{-O(d(\ln m)^2)}\|u\|_2
                        \le \|D_jz\|_2+m^{O(1)}\|v\|_2 .
$$
因 $r_j>h/16$，$\tau/h\le\exp(-m^{1-o(1)})$，代入上式可吸收 $\tau$ 项，得
$$
                    \|D_j z\|_2\ge r_j e^{-4dB_0}\|z\|_2 .
$$
$S+U_d^\perp$ 的余维为 $n-l$，即得下界。对整个 $U_d$，用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的逆界，在每行将实际纵坐标换成割线纵坐标，残差总范数至多 $m^{O(d)} R_j$ 乘输入范数。此处此前各批弦高也不超过 $R_j$，早图用 $O(\tau)$ 即可。得第 $n$ 个的上界。再由追加行不降低右奇异值，第 $n+1$ 个的界由早图保持。

取 $B=5 B_0$，用 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s3) 的 $g=3B$ 选批即可，估计的各常数与这次选批无关。由 (1)，加一批后的 $l$ 个指定小值都严格为正，且至多 $\exp(-m^{1-o(1)})$。这还没有给这类矩阵的正奇异值以足够强的算术下界，故未排除 $3/2$。
