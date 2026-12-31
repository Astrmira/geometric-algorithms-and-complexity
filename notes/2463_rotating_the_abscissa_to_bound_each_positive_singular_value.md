# 2463　转动一次横坐标，除纯一元式外的每个小方向都有弦高幂次下界

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个横坐标能给多少个真零

假设一般平面弱网的上极限主幂为 $3/2$。取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 选出的早图 $G$。点与行仍是原来的标号。写
$$
 U_p(t)=y_p-t x_p,\qquad 3\le t\le4 .
$$
在 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 的逐行最佳平方残差矩阵中把横坐标换成 $U_p(t)$，记所得矩阵为 $A_d(t)$。每个输入只有一列点值。右奇异值从小到大数，包含全部零。记
$$
                  n_d=\binom{d+2}2,\qquad T_k=\binom{k+1}2 .
$$
取任意 $D=m^{o(1)}$。对充分大的表，除至多 $m^{o(1)}$ 个实数 $t$ 外，同时对 $1\le d\le D$ 有
$$
  \boxed{\qquad
      \ker A_d(t)=\langle 1,U(t),\ldots,U(t)^d\rangle .
       \qquad}                                                       \tag{1}
$$
在 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 数出的 $n_d$ 个小值中，这就保证了 $T_d$ 个严格正的小值。以 $d=2,3,4$ 为例，真核维数恰为 $3,4,5$。在未转动的原横坐标上，[2386](2386_half_square_bound_for_exact_polynomial_kernels.md#s1) 的上限是 $4,6,9$。这里允许换方向，尚未对每个指定方向得到 (1)。

若只求一个可选的方向，可以在 $m^{o(1)}$ 个等距候选中取。甚至任意预先固定的 $\alpha>0$，对充分大的 $m$，在 $[3,4]$ 内分母为 $\lceil m^\alpha\rceil$ 的候选中，几乎全部都能取到第 2 节的定量下界。

<a id="s2"></a>

## 2　同时检验前后两段

下面给一个有限表版本。早图满足 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的条件，取 $|x|,|y|,|s|,|b|\le 2$，$\tau\le e^{-m^\rho}$，$\rho>0$ 固定。早行也允许真正共线。可以先从其中选一张子图 $G_0$，仍满足同样的规模、度数和矩形条件，另选一批点 $P_0\subset P$，正是 $G_0$ 的点集。选法见 [2464](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s2)，还可先指定一批允许用的早旗，只要它们有 $m^{4-o(1)}$ 面。

给至多 $m^{O(1)}$ 条检测行，记作 $\mathcal J$。每行只取 $P_0$ 中 $m^{1+o(1)}$ 个点，同行横距至少 $m^{-C}$，以首末两点为端作弦 $L_i(X)=s_i X+b_i$，$|s_i|,|b_i|\le2$。要求

* 检测行的斜率与选取时使用的早行斜率相距至少 $m^{-C}$。这里还包括 [2464](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s2) 生成 $P_0$ 所用的行。
* 令 $R_i=\max_{p\sim i}|y_p-L_i(x_p)|$。有 $0<r\le R_i\le e^{-m^\rho}$，允许先减小固定的 $\rho$。
* 能在行参数 $(s_i,b_i)$ 上用次数 $m^{o(1)}$ 的多项式插值。确切地说，对每个这样的一致次数预算，有
$$
         \|f\|_{\rm coeff}\le \exp(m^{o(1)})\max_{i\in\mathcal J}|f(s_i,b_i)| .          \tag{2}
$$

将这些行的残差接在 $A_d(t)$ 之后得 $M_d(t)$。若检测行是早行的子列，直接用 $A_d(t)$ 即可。任给 $w=m^{o(1)}$，$w\ge\ln(2m)$。存在 $B=\exp(m^{o(1)})$，除去至多 $m^{o(1)}$ 个长 $2e^{-w}$ 的区间，同时对 $1\le k\le d\le D$ 有
$$
   \boxed{\qquad
       \sigma_{n_d-T_k+1}(M_d(t))\ \ge\ r^k/B .
       \qquad}                                                        \tag{3}
$$
特别地，取 $k=d$ 就从下标 $d+2$ 开始。估计没有给 $r$ 本身加下限。$r$ 即使比 $\tau$ 的任何固定次幂还小，也不必在 (3) 中减去 $O(\tau)$。第一档还可以结合 [2377](2377_selecting_independent_functionals_on_arbitrary_lines.md) 的多个行泛函，见 [2470](2470_subpower_many_exceptional_projection_directions.md#s3)。

<a id="s3"></a>

## 3　为什么是第 $k$ 次幂

设 (3) 在很多分开的方向失效。先用很少几个点的读数，沿行插值，生成足够多的点。由此在 $t$ 上只需对低次多项式作消元。可以同时延续一批读数，且保留它们的一份满秩子式。到检测行的斜率附近，早图仍能确定同一份平面多项式。

在检测行上写 $y=L_i(x)+R_i v$，取 $u=t-s_i$。沿行的横坐标去掉常数后为 $-u(x-R_i v/u)$。当 $u$ 趋于零，直接除以全部间距会失去太多精度。改在行列式里取 $u$ 的系数，便能以 $R_i^k$ 读到变换 $x\mapsto x+\lambda v$ 的前 $k$ 阶。[2466](2466_reading_chord_height_powers_in_a_rotating_determinant.md) 证明这一点。

对单行，若某个 $P(x)$ 能随这个变换继续作 $d$ 次多项式到第 $k$ 阶，就有关于 $P'(x)$ 的限制。[2467](2467_two_divisibility_tests_from_truncated_reversion.md) 和 [2468](2468_root_clusters_bound_the_number_of_surviving_derivatives.md) 证明这些导数只能占 $d-k$ 维。读回全表还须数一次两个变量中各次系数的个数。[2469](2469_a_triangular_loss_from_polynomial_minor_ratios.md) 给出的损失正是 $T_k$。[2470](2470_subpower_many_exceptional_projection_directions.md) 把检测行选回原题。
