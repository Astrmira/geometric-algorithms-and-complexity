# 2022　三种前缀倍率的有理可行表与非均衡次数的末层费用

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [原下界](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [三种倍率](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) · [高斯常数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [有限核验](../experiments/handbook_20261223/bent_stiffness_banana_depth_and_schedule_uniqueness.py) · [English proof](#english)

<a id="main"></a>

## 1　可行性与下界

在 [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) 中使用下表。各格是精确有理数。每次都从最近一次成为特殊槽的列排到最旧的列，$l$ 为平方列 $c$ 的当前编号。

| $l$ | $\tau_l$ | $\kappa_l$ | $t_l$ | $a_{l0}$ | $a_{l1}$ | $a_{l2}$ | $v_l$ |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 2.282123587569 | 4.7469827355140 | 1.4695843074268 | 0.3538359124595 | 0.1227577513115 | 0.0010966175738 | 0.3732790132681 |
| 1 | 2.282205607647 | 4.7586878146063 | 1.4820884173884 | 0.3532445457345 | 0.1238360931256 | 0.0031044789391 | 0.3710227192413 |
| 2 | 2.282175294922 | 4.7586381978754 | 1.4820762907996 | 0.3532486902070 | 0.1238317843366 | 0.0031053052982 | 0.3710211842571 |

沿用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的 $\beta_G$。置 $r=1-\beta_G/3,\ \mathcal E=-r\ln r-(1-r)\ln(1-r)$，
$$
 C=\tau_0\tau_1\tau_2,\quad \bar\tau=C^{1/3},\qquad
 \xi=1+13\beta_G/12+3\mathcal E/\ln C.
$$
令 $X=\log_2\log_2 R,\ G=(\log_2 R)^4 X^{-\beta_G}(\ln X)^{-\xi}$。对充分大的 $R=1/\varepsilon$，一般平面凸集的弱网下界及样本限制在 $[-2^{b_*},2^{b_*}]^2$ 内整点时的下界分别满足
$$
  f_2(R)=\Omega(RG),\qquad F_2(R,b_*)=\Omega(R\min(b_*,G))
       \quad(b_*\ge C_*\log_2 R),\qquad
              3.8888650793441<\xi<3.8888650793443 .               \tag{1}
$$
这只改进三重对数的指数。没有证明该表最优、周期三唯一或其余周期较差。

**证明。** 用 [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) 的 $\Sigma,w_0$。在每个相位写 $\mu=\Sigma a_l,\ u=v_l+a_l^\top\mu,\ y_j=1+u-2\mu_j$，
$$
 P_l=\tfrac12\ln u-\tfrac14\ln w_0,\quad H_l=\tfrac12\ln v_l-\tfrac14\ln w_0,\quad
 d_{lj}=\frac{\prod_{k=1}^j\tau_{l-k}^{-1}}{1-C^{-1}},\quad D_l=\sum_{j=0}^2 d_{lj}.
$$
下标按三循环。取 $\gamma=10^{-12},\delta=10^{-10}$，记 $L_l=t_l+\kappa_l(H_l-3\gamma)$，$e=0.16(1-C^{-1})$。所附有理区间计算验证 $H_l>0.16$，且下列六个量逐相位都大于 $2\delta$，
$$
 \begin{gathered}
 D_l-\kappa_l(P_l+3\gamma),\qquad L_l-\tau_l,\qquad 3u-4\mu_l,\\
 D_l-d_{lj}-t_l-\kappa_l(\tfrac12\ln y_j+3\gamma)\quad(0\le j\le2).
 \end{gathered}
$$
还验证 $2.28<\tau_l<2.29,\ 0<t_l<2,\ 1<\kappa_l<12/2.29,\ 1.4<\tau_l\kappa_{l+1}/\kappa_l<3$。第零相位末接 $x_g=en$，有 $e<0.15,\ 0.69<e\kappa_0<0.70,\ 0.33<eL_0<0.34$。沿用原末点参数，$P_0^{\rm end}/3-ed_{00}>0.10,\ 0.24<P_0^{\rm end}/3-ed_{02}<0.25$。因此 [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) 各前缀及末层所用的严格不等式仍成立，平方限制仍只加在当前平方列。三相位仍按原顺序轮换，故 $g=\ln n/\ln\bar\tau+O(1)$，原来的记录计数、整数压缩和几何转移逐项适用，得到 (1)。$\square$

<a id="cost"></a>

## 2　非均衡时可消去的费用

在 [1794 第 2 节](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) 取 $\chi=\ln((1-r)/r)$，$P=nP_0+\tfrac14\ln n$。若各槽作特殊槽次数为 $g_j$，$\sum_jg_j=g$，把对应 $x_i$ 之和记为 $U_j$，故 $\sum_j U_j=\sum_i x_i$。末层取
$$
 m_{s,j}=\left\lceil\exp(P/3-U_j+(g_j-g/3)\chi)\right\rceil .
$$
假定三个指数均为正且前层取整的总对数误差有界。按该篇记号，包含前层的各槽尺寸积及总尺寸积满足
$$
 m(j)\asymp e^{P/3+(g_j-g/3)\chi},\qquad
 m=\prod_j m(j)\asymp e^P,\qquad
 m/m(j)\asymp e^{2P/3+g\chi/3-g_j\chi}.
$$
这由逐槽取对数后相加直接得到。所以原末层平移数仍满足 $T^{(s)} y^{n/2}e^{-g_j\chi}\asymp m/m(j)$，而记录费用中 $\prod_j m(j)$ 仍消成 $m$。这里只处理末层总量。改变排程会改变每个前缀的历史和、平方位置、切点间距以及末层最大盒大小，仍需逐项验证。

---

<a id="english"></a>

# A rational feasible three-rate table and the terminal cost with unequal counts

Use the exact rational table above in [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main), with the positive columns ranked by recency and $l$ the current rank of the squared column. Define $r,\mathcal E,C,\bar\tau,\xi,X,G$ as above with the Gaussian constant from [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main). Bound (1) holds for general planar weak nets and, in its second form, when sample points are restricted to the integer box of bit size $b_*$. The improvement concerns the exponent of the third logarithm only. No optimum or uniqueness among schedules is claimed.

With the covariance and normalization from [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main), set $\mu=\Sigma a_l$, $u=v_l+a_l^\top\mu$, $y_j=1+u-2\mu_j$. Use the displayed $P_l,H_l,d_{lj},D_l$ with cyclic indices and the indicated $\gamma,\delta,L_l,e$. The attached outward interval calculation gives $H_l>0.16$ and all six displayed slacks above $2\delta$ in each phase, including the square condition only at rank $l$. It also checks the rate, scale, free parameter, successive cut ratios and terminal inequalities stated above. These are precisely the strict inequalities used in the prefix and terminal arguments of [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main). The cyclic order is unchanged and $g=\ln n/\ln\bar\tau+O(1)$. Its record count, integer compression and geometric transfer therefore give (1), with the interval for $\xi$ verified using the same rational table.

For unequal counts $g_j$ totaling $g$, use $\chi=\ln((1-r)/r)$ and $P=nP_0+\tfrac14\ln n$ as in [1794](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main). Let $U_j$ be the sum of the $x_i$ for which column $j$ is special. Choose the displayed terminal sizes assuming positive exponents and bounded aggregate logarithmic rounding error in earlier layers. Adding logarithms of the earlier and terminal sizes gives $m(j)\asymp e^{P/3+(g_j-g/3)\chi}$ and $m=\prod_j m(j)\asymp e^P$. Hence the original terminal translation count still satisfies $T^{(s)} y^{n/2}e^{-g_j\chi}\asymp m/m(j)$. This calculation covers only the terminal accounting. Other schedules require their own prefix histories, square positions, cut ratios and terminal size checks.
