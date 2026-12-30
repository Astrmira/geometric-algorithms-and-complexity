# 2108　在任意平移格上逐点改变临界高斯质量，熵差仍严格为负的一个邻域

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md) · [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md) · [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md) · [2105](2105_conditional_normalization_and_shared_partitions_for_entropy_searches.md) · [2106](2106_a_sign_obstruction_for_shifted_lattice_samples_of_the_critical_gaussian.md) · [2107](2107_transferring_the_seven_projection_gap_to_moving_lattices.md) · [有限核验](../experiments/handbook_20261223/shifted_lattice_gaussians_and_paired_observations.py)

<a id="main"></a>

沿 [2106](2106_a_sign_obstruction_for_shifted_lattice_samples_of_the_critical_gaussian.md#main) 和 [2107](2107_transferring_the_seven_projection_gap_to_moving_lattices.md#main) 的记号。$G$ 为临界连续高斯，$Q$ 为给定四个陪集上的直接采样，$t=2\pi^2\min_{0\ne\lambda\in\Lambda^*}\|\lambda\|^2$，$\delta=1-\rho$。本篇的比较允许每个格点的权重单独改变，四个槽之间及各坐标之间均可相互依赖。

<a id="s1"></a>

## 1　结论

固定 $0<L\le1\le M<\infty$，要求
$$
                          M/L<c/r .
$$
在 $\beta_G$ 处 $c/r>1.084$，例如可取 $L=0.96,\ M=1.04$。设 $P$ 是同一乘积格上的概率，$g=P/Q-1$，$L\le1+g\le M$。采用 2107 的白化坐标及其刻画矩偏差的 $\mathcal M$，记 $h_F=1-R_F/Q_F$。

**定理。** 有正常数 $a,\tau,b,C$ 只依赖容许的 $L,M$，当 $t\ge\tau,\ m\le at$ 时
$$
 \boxed{\displaystyle
 \mathcal J(P)\le-b\big(e^{-2\delta t}+\|g\|_Q^2+\|h_F\|_Q^2\big)
                                      +C\mathcal M(g)^2.}            \tag{1}
$$
特别是 $\mathcal M(g)\le e^{-0.5t}$ 时，充分细的格上全部严格为负。可以要求 $P$ 的一次矩及带 $D$ 的二次矩与 $Q$ 一致，也可要求与连续 $G$ 一致，因为后两者的这些矩只差 $O(e^{-0.8t})$。把常数 $a$ 取小后，以上保证对格形状和四个偏移一致。

这里每个格点上的相对变化都可达固定比例，许可量不随格距缩小。不要求改变后的分布仍为高斯或坐标独立。归一化矩条件与连续情形一样用来处理平移及公共线性变换的方向。若不核对这些条件，应使用带误差项的 (1)。

<a id="s2"></a>

## 2　将总和的误差留在平方内

写 $\widehat D_A=D(P_A\Vert Q_A)$，$D_A=D(P_A\Vert R_A)$，$g_A=P_A^{\rm proj}g$ 为相对密度增量的条件期望。本节 $P_A$ 单独出现时指读数分布，$P_A^{\rm proj}$ 才指 2107 的投影。所有范数对 $Q$ 或相应边缘取。2106 式 (7) 给
$$
 D_A=\widehat D_A+O(e^{-0.6t}\|g\|+e^{-1.2t})
                           \qquad(A=X,O_1,\ldots,O_7).              \tag{2}
$$
事实上差额为 $D(Q_A\Vert R_A)+\mathbb E_{Q_A} g_A\ln(Q_A/R_A)$。常数项用二阶展开，线性项用 Cauchy 不等式。

令 $\phi(x)=x\ln x$。在 $[L,M]$ 内其二阶导数介于 $1/M,1/L$。对给定 $X$ 的两项 $1+g,1+g_X$ 作带余项的切线比较，一次项的条件均值为零。因此
$$
 \begin{aligned}
 \beta D_I-(\beta-c)\widehat D_X
 &=\beta(\widehat D_I-\widehat D_X)+c\widehat D_X\\
 &\ge (2M)^{-1}[\beta\|g-g_X\|^2+c\|g_X\|^2],\\
 \widehat D_{O_j}&\le (2L)^{-1}\|g_{O_j}\|^2 .
 \end{aligned}                                                       \tag{3}
$$
对总和不使用 (2)。相对于 $Q_F$，两种律的密度分别为 $1+g_F,1-h_F$。由同一切线公式，
$$
 D_F\ge [2(M+o(1))]^{-1}\|g_F+h_F\|^2 .                            \tag{4}
$$
这是因为 $1-h_F\le1+O(e^{-0.29t})$，而 $\phi(x)-\phi(y)-\phi'(y)(x-y)=x\ln(x/y)-x+y$。

记 $T,B$ 为 2107 的两个算子。置 $v=g+k h_F$，有
$$
 \begin{aligned}
 A_*&=\beta\|g-g_X\|^2+c\|g_X\|^2+k\|g_F+h_F\|^2\\
    &=\langle v,Tv\rangle+kc\|h_F\|^2 .                             \tag{5}
 \end{aligned}
$$
这里 $T h_F=h_F$ 且 $1-k=c$。因 $T\succeq c I$，上式控制 $\|g\|^2+\|h_F\|^2$ 至正常数倍。即使 $g_F$ 恰好抵消原总和偏差，也不能在前三项中同时免费。

<a id="s3"></a>

## 3　调用离散二次型界

用 2107 式 (2) 及单槽投影范数至多一，任意固定小 $\varepsilon>0$ 下，
$$
 \langle g,Bg\rangle
      \le(1+\varepsilon)\langle v,Bv\rangle+
                       o(1)\|h_F\|^2+O_\varepsilon(e^{-1.4t}).
$$
同时 $\mathcal M(v)^2\le 2\mathcal M(g)^2+O(e^{-1.14t})$。由 2107 式 (1)，
$$
 \langle g,Bg\rangle
 \le(1+\varepsilon)(r/c+\varepsilon)\langle v,Tv\rangle
       +o(1)\|h_F\|^2+C_\varepsilon(\mathcal M(g)^2+e^{-1.14t}).
$$
先使 $(1+\varepsilon)(r/c+\varepsilon)M/L<1$，再取 $a$ 足够小，$t$ 充分大。由 (2) 至 (5) 和 2106 式 (11)，有某个 $b_1>0$ 使
$$
 \mathcal J(P)\le\mathcal C(t)-b_1(\|g\|^2+\|h_F\|^2)
                                  +C\mathcal M(g)^2+O(e^{-1.14t}).
$$
其中 (2) 的一次项 $O(e^{-0.6t}\|g\|)$ 已用任意小的固定倍数的 $\|g\|^2$ 和 $O(e^{-1.2t})$ 吸收。取 2106 式 (13) 中的系数为 $b_1/2$，并用 $1.14>2\delta$，得到 (1)。证毕。

<a id="s4"></a>

## 4　对寻找反例的限制

[1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) 说明寻找一般熵反例时，可以在有限整数律和连续律之间切换。该归约本身不保证保持某个固定分布附近的误差符号。(1) 给出了上述格点邻域内的严格符号。如果另一个律有一次公共陪集拆分能逐份验证本定理，且满足 [2105](2105_conditional_normalization_and_shared_partitions_for_entropy_searches.md#s3) 的可读性条件，则原律也不能有正余量。

<a id="s5"></a>

## 5　有限支撑版本

白化后取任意有限点集 $E$，包含格点中全部 $\|z\|^2\le 8t$ 的点。记 $Q^E=Q(\cdot\mid E)$，$P^E$ 是 $E$ 上的概率律。假设
$$
  L\le P^E/Q^E\le M,\quad M/L<c/r,\qquad
 \mathcal M_E(P^E/Q^E-1)\le e^{-0.5t}.
$$
$\mathcal M_E$ 把原定义的期望改在 $Q^E$ 下计算。则对充分大的 $t$ 和充分小的维数系数 $a$ 有
$$
       \mathcal J(P^E)\le -b'\left[e^{-2\delta t}
                        +\|P^E/Q^E-1\|^2_{Q^E}+\|h_F\|^2_Q\right].
                                                                    \tag{6}
$$

令 $\epsilon=Q(E^c)$。由 2106 式 (4) 对两倍协方差求和，
$$
 \mathbb E_Q e^{\|z\|^2/4}\le 2^{2m+1},\qquad
                         \epsilon\le 2^{2m+1}e^{-2t}.
$$
缩小 $a$ 使右侧至多 $e^{-1.8t}$。用 $P=(1-\epsilon)P^E+\epsilon Q(\cdot\mid E^c)$ 补回集合外的尾部。此时 $g$ 在 $E$ 外为零，$\mathcal M(g)=(1-\epsilon)\mathcal M_E(P^E/Q^E-1)$，可用 (1)。

不能用格的基本体积给每一项离散熵误差作统一估计，因为它可以极小。改用 2106 式 (11)，它对 $P^E$ 同样成立。每一项 $P_A/R_A$ 均至多 $2M$，由 2106 式 (6)、(7) 及数据处理直接得到。两份混合分量相对于 $R_A$ 的密度分别至多 $2M/(1-\epsilon),2M/\epsilon$。按是否在 $E$ 内的指示分解相对熵，混合前后加权相对熵之差为该指示与读数的互信息，至多为二元熵。因此
$$
       |D(P_A\Vert R_A)-D(P^E_A\Vert R_A)|
                 \le C_M\epsilon(1+\ln(1/\epsilon))=o(e^{-2\delta t}).
$$
代入 (1) 即得 (6)。在一维临界偏移例子中，有限截断同样保持 2106 式 (3) 的首项。

此结论仍未处理远离临界高斯的分布以及总和外另有自由负号槽的五变量检验。
