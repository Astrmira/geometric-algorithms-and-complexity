# 2488　固定双次数插值，在分离图上只付次幂因子

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) · [1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md) · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md) · [有限核验](../experiments/handbook_20261223/rescaled_flag_boxes_and_central_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　保留大量旗即可

取 [2487](2487_two_sided_piecewise_readings_for_every_fixed_flag_derivative.md#s1) 的图，允许坐标界为 $m^{o(1)}$，两种间距下界为 $m^{-1-o(1)}$。用 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) 的 $\mathcal H_{a,b}$，双次数 $a,b$ 固定。给至多 $m^{o(1)}$ 组 $A_p,D_i$，每组各点、行只给一个，次数分别至多 $b,a$。设各组有统一的系数界 $M$ 与旗误差界 $\epsilon$，近似关联误差界为 $\tau=m^{-\omega(1)}$。

**引理。** 可保留 $m^{4-o(1)}$ 面旗，给每组各一份 $H\in\mathcal H_{a,b}$，使在保留旗的端点上
$$
 \begin{split}
     \|H\|&\le m^{o(1)}M,\\
     \|A_p(S)-H(x_p,y_p,S)\|,\quad
     \|D_i(X)-H(X,s_iX+b_i,s_i)\|
                           &\le m^{o(1)}(\epsilon+\tau M).
 \end{split}                                                       \tag{1}
$$
均用系数最大模。保留的旗可依赖于输入。这里要从 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) 原有的固定幂损失中省去两项，一项来自换图，一项来自最小边缘质量。

<a id="s2"></a>

## 2　让换图代价低于任何固定正幂

割线区间给出 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 的遗传界。取 [1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main) 的旗概率律，两端质量分别记为 $\mu,\nu$。任取固定 $0<c<1$，宽度 $m^{-4c}$ 的射影直带内点质量为 $O(m^{-c+o(1)})$。确实，用单位齐次代表计宽度。每条行若有两个带内邻点的横距至少 $m^{-c}$，则该行的射影坐标到带的法向距离至多 $m^{-3c+o(1)}$。用两点叉积即可，因为未归一的两点叉积模至少为横距，而两点都在实际行误差 $\tau$ 内。故这些行的斜率互差至多 $m^{-3c+o(1)}$。它们在每点只给至多 $1+m^{1-3c+o(1)}$ 面旗。其余行各只给至多 $1+m^{1-c+o(1)}$ 面带内旗。最后用总规模和单旗质量上界 $m^{-4+o(1)}$。

照 [1412](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) 使行列式一的矩阵 $T$ 在单位点列上的平均对数伸长最小。记最大奇异值为 $L\ge1$，最小者至少为 $L^{-2}$。除上述质量的直带外，伸长至少 $Lm^{-4c}$。由最小值至多为零，
$$
       (1-O(m^{-c+o(1)}))\ln L\le 4c\ln m .
$$
对任意固定 $c$ 都成立，故 $T,T^{-1}$ 的范数均为 $m^{o(1)}$。原齐次代表换图后的长度及其倒数也有此界。

<a id="s3"></a>

## 3　只取均方估计中的常规部分

用 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#gap) 式 (3) 的保留图与两条常数范数界。所用的图条件均成立。特别是该推导所需的平衡点律来自同一极小化，方向窗可在本图取 $m^{-2}$，误差小于每个固定负幂。对每组照 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#transfer) 投影到公共空间，再把所得多项式换回来。所有换图、限制及代入代价是上述范数的固定次幂。因此第一项系数界如 (1)，第二项先得到同右端的两侧加权均方根界。这里到均方根为止都不用除以单点质量。

取一个趋于无穷的 $K=m^{o(1)}$，足以控制各组的这些倍率与组数。去掉有一组残差超过 $K^3(\epsilon+\tau M)$ 的端点，两侧所损质量均为 $o(1)$，这由二次矩及求并得到。右端为零时只去掉零质量例外。按原来在两侧合计保留 $1-o(1)$ 的边缘质量及单旗质量上界，余旗至少为 $m^{4-o(1)}$。$\square$
