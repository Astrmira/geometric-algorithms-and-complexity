# 2376　一次的最小非仿射残差控制每个次数的最后一个小奇异值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2375](2375_three_columns_squaring_the_local_affine_error.md) · [有限核验](../experiments/handbook_20261223/three_column_cancellation_and_late_polynomial_pivots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先把一次残差降到它能达到的最低点

继续 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1)，保留 $A_d,n_d,V_d$，每个次数的右奇异值都从小到大排。记
$$
       s=\sigma_3(A_1),\qquad  s_d=\sigma_{n_d}(A_d).
$$
$A_d$ 只由指定的旗和横坐标决定。假设 $d\ge1$、$d\le m/K^{650}$、$\tau\le e^{-dK^{650}}$。则
$$
 \boxed{\quad e^{-d K^{540}}s\ \le\ s_d\ \le\
                              \exp(O_C(d\ln m))s .\quad}          \tag{1}
$$
特别地，精确核达到全部三角数，当且仅当一次有一个非仿射的真核方向。这个结论只用于已有足够精细近似点线坐标的表。

取 $A_1$ 在 $V_1^\perp$ 上的最小单位方向 $v$。由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1)，$y_0=y-\Pi_{V_1}y$ 的范数在 $m^{-O_C(1)}$ 与 $m^{O_C(1)}$ 之间。由 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 式 (2)，选取符号后
$$
              \|v-y_0/\|y_0\|_2\|_2\le e^{4 K^{500}}\tau .
$$
事实上两个三维空间共用 $V_1$，余下各一维。令
$$
                        z=\Pi_{V_1}y+\|y_0\|_2 v .
$$
则 $\|z-y\|_2\le e^{5 K^{500}}\tau$，$\|A_1z\|_2=\|y_0\|_2s$。为 $z$ 在各行取最佳平方拟合的仿射式，新关联残差至多 $m^{O_C(1)}s$。新斜率、截距与原来相差至多 $e^{6K^{500}}\tau$，比较任意两横距足够的点即可。这里用 $s\le m^{O_C(1)}\tau$。因此换成 $z$ 与新行以后，仍有 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的几何条件，允许将 $C$ 放大固定量。图、$K$ 及所有 $A_j$ 完全不动。

对这份更准确的坐标用 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 得到 (1) 的上界。若 $s=0$ 证明已完。$d=1$ 也已知。

<a id="s2"></a>

## 2　三列里至少有一列不能再改好

设 $s>0,d\ge2$。记
$$
                   E_0=e^{dK^{505}}s,\qquad
                   \eta=e^{-d K^{530}}s .
$$
不可能把 $z,x^{d-1}z,z^d$ 各自改动至多 $E_0$，使三份列都在每条行上次数至多 $d$ 的最佳一致拟合误差不超过 $\eta$。

否则对新坐标用 [2375](2375_three_columns_squaring_the_local_affine_error.md#s1)，因 $m^{O_C(1)}s\le E_0\le e^{-dK^{600}}$。得到 $z'$ 满足
$$
  \|z'-z\|_\infty\le e^{dK^{510}}E_0,\qquad
          \|A_1z'\|_2\le \sqrt{|E|}\,e^{dK^{510}}(\eta+E_0^2).
$$
第一式使 $\operatorname{dist}_2(z',V_1)\ge\|y_0\|_2/2$。第二式右边为 $o(s\|y_0\|_2)$，与 $s$ 的变分定义矛盾。

若 $s_d<e^{-dK^{540}}s$，将上述三列投到 $A_d$ 最小的 $n_d$ 个方向上。三列在新坐标的 $U_d$ 中，范数至多 $m^{O_C(d)}$。由 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s1) 式 (2)，改动量在欧氏范数下也至多 $m^{O_C(d)} e^{3dK^{500}}s<E_0$。新列的行残差总范数至多 $m^{O_C(d)}s_d<\eta$。这违反刚才的不可能性，得 (1)。

<a id="s3"></a>

## 3　放回一般平面

若一般平面达到 $3/2$，还是取 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的同一张早图。由该处的核结论 $s>0$。因此对任意固定 $0<\delta<1$，所有 $1\le d\le m^{1-\delta}$ 同时有
$$
    d+1\le \dim\ker A_d\le \binom{d+2}2-1,\qquad
          \left|\ln\frac{\sigma_{n_d}(A_d)}{\sigma_3(A_1)}\right|
                                     \le d\,m^{o(1)}.              \tag{2}
$$
这里的 $s_d$ 是前 $n_d$ 个小值中的**最大**值。除 $d=1$ 外，(1) 并没有确定最小正值，也没有说三角数中只有一个正值。所得反向估计使用了全图的增长次数插值，包括对两份差列以及式 (5) 中相消后的列作插值。
