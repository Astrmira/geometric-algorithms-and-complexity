# 2106　临界高斯取格点时，总和的三等分频率与归一化误差不能同时消失

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md) · [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md) · [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md) · [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md) · [2105](2105_conditional_normalization_and_shared_partitions_for_entropy_searches.md) · [2108](2108_strict_entropy_loss_for_reweighted_lattice_gaussians_and_finite_truncations.md) · [有限核验](../experiments/handbook_20261223/shifted_lattice_gaussians_and_paired_observations.py)

<a id="main"></a>

沿 [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main)、[1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) 检查三正号列的熵差。取同一个充分细的任意满秩格，各槽独立指定偏移，直接在格点上给临界高斯密度赋权。证明其熵差严格为负，并给出一致负量。维数可以随格的精度增长。这里讨论三列检验，四列的负号槽仍另计。

<a id="s1"></a>

## 1　归一化和结论

取 $\beta=\beta_G,\ \ell=\beta/3,\ r=1-\ell,\ c=2-5\beta/6,\ k=1-c$。读数为 $X=(X_1,X_2,X_3)$、$U$ 及 $F=\sum_i X_i$。七个单槽 $O_j$ 依次为三个 $X_i$、三个 $X_i-U$ 和 $U$，相应权 $w_j$ 依次为三个 $r$、三个 $\ell$ 和 $2r$。记 $I=(X,U)$ 为完整读数。考察
$$
 \mathcal J(P)=\beta H_P(I)+kH_P(F)-(\beta-c)H_P(X)-\sum_j w_jH_P(O_j).
$$
槽维为 $m$。在公共线性换元后用 1798 定理的中心高斯 $G$，每个标量协方差都张量乘 $I_m$。其三列协方差 $\Sigma$ 对角元为一、其余元为 $\rho$，
$$
 U=\alpha F+\sqrt{\nu}\,G_4,\qquad
 \delta=1-\rho,\quad f=\operatorname{Var}(F)=3(1+2\rho)
$$
（方差指单个坐标），$G_4$ 是独立标准高斯。写 $V$ 为四槽标量协方差。$\rho,\alpha,\nu$ 用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的 $\rho,\alpha,z$。后面只用
$$
 0.459<\delta<0.460,\quad 0.988<\nu<0.990,\quad
          0.245<\alpha<0.246,\qquad 6.24<f<6.25.                   \tag{1}
$$

给 $\mathbb R^m$ 的任意满秩格 $\Lambda$，基本体积记 $v$，对偶格为 $\Lambda^*=\{\lambda:\langle\lambda,x\rangle\in\mathbb Z,\ x\in\Lambda\}$。尺度记成
$$
 R=\min_{0\ne\lambda\in\Lambda^*}\|\lambda\|,\qquad
                              t=2\pi^2R^2.
$$
四槽依次取在 $\theta_i+\Lambda$ 和 $\theta_U+\Lambda$。把 $G$ 的密度在该乘积上逐点赋权后归一，记所得离散律为 $Q$。

**定理 1。** 有绝对正常数 $a,t_0,b$，当 $t\ge t_0,\ 1\le m\le a t$，任意格形状及任意四个偏移均满足
$$
                      \boxed{\mathcal J(Q)\le-b e^{-2\delta t}.}    \tag{2}
$$
此指数不能在一致结论中降低。实轴上取格距 $1/R$，三列偏移为 $0,1/(3R),2/(3R)$，平移偏移任取，则
$$
                 \mathcal J(Q)=-(3c+o(1))e^{-2\delta t}.           \tag{3}
$$

这里和后续证明中的常数 $a$ 可按固定次需要缩小，仍取一个与输入无关的正数。所有误差在指定的维数范围内一致。

<a id="s2"></a>

## 2　格点求和的误差尺度

对读数 $A$，用 $d_A$ 表示其槽数。$Q_A$ 是 $Q$ 推出的律。另取相应的**连续**高斯边缘密度 $\varphi_A$，在相同陪集上直接赋权得到 $R_A$，置
$$
 Z_A=v^{d_A}\sum_z\varphi_A(z),\qquad R_A(z)=v^{d_A}\varphi_A(z)/Z_A .
$$
特别 $Q=R_I$。单槽线性读数均可补成整系数幺模换元，故所称陪集确实是全格的平移。

**求和估计。** 在 $d$ 个槽上，协方差为固定正定阵 $M$ 张量 $I_m$，均值为 $\mu$。将高斯密度按平移格求和乘 $v^d$，有
$$
 \sum_{\lambda\in(\Lambda^*)^d}
  e^{-2\pi^2\,\lambda^\top(M\otimes I_m)\lambda}
                           e^{2\pi i\langle\lambda,\theta-\mu\rangle}. \tag{4}
$$
把密度按基本平行体周期化，对每个对偶格字符积分得到高斯 Fourier 变换，即为上式。系数绝对可和，故逐点成立。乘一个固定字符再求和时，相应地平移 Fourier 变换的自变量。

为说明统一性，令 $\Gamma=\Lambda^*/R$，最短非零长度一。$\Gamma^d$ 的任一平移在半径 $s$ 球内至多有 $(1+2s)^{dm}$ 个元素，取互不相交的半径 $1/2$ 球可知。若某批项在归一化后的二次型上均至少为 $b_0>0$，则对任意固定 $\eta>0$，其绝对和至多
$$
                          C_\eta e^{-(b_0-\eta)t+C_\eta m}.         \tag{5}
$$
确实留下 $\eta/b_0$ 比例的二次型作衰减，按整数半径分层即可。若需 $b_0-\eta$ 为最终指数，先用 $\eta/2$ 再缩小 $a$。乘固定次多项式也如此，因可再留出任意小部分指数。对于固定个数的高斯矩，亦可直接对 (4) 的均值参数求导。此处不使用格基的条件数。

**条件化。** 先作幺模换元把 $A$ 排在前面，对余下槽的条件高斯使用 (4)，可得
$$
 \frac{Q_A(z)}{R_A(z)}
    =\frac{Z_A}{Z_I}\left[1+\text{条件格点和的非零频率部分}\right]. \tag{6}
$$
每一项的模与所给读数无关，条件均值只影响相位。式 (4) 至 (6) 也适用于任意固定幺模组合以及固定正定协方差。只要维数系数 $a$ 足够小，就有某一正指数的统一误差。

<a id="s3"></a>

## 3　哪些边缘需要保留

先给出所需的包围，
$$
 \begin{aligned}
 \left\|Q_A/R_A-1\right\|_\infty&=O(e^{-0.6t}) &&(A=X,O_j),\\
 \left\|Q_F/R_F-1\right\|_\infty&=O(e^{-0.29t}),\\
 |Z_F-1|+\sum_j |Z_{O_j}-1|&=O(e^{-0.96t}).
 \end{aligned}                                                       \tag{7}
$$
对 $X$，给定它以后只剩方差 $\nu$ 的噪声。对 $X_i$，任意含非零平移频率的条件二次型至少为 $\nu$。否则另两列的条件矩阵为 $\delta I+\rho\delta\mathbf1\mathbf1^\top$，一个非零频率时至少为 $1-\rho^2$，两个时至少 $2\delta$。对 $U$，三列的条件矩阵是 $\delta I+(\rho-\mu_1^2/u)\mathbf1\mathbf1^\top$，其中 $\mu_1=\alpha f/3,\ u=\nu+\alpha^2 f$，一个非零频率时至少为 $1-\mu_1^2/u>0.80$，更多时至少为 $2\delta$。

对 $X_1-U$，剩余三列的条件矩阵是
$$
           \Sigma-qq^\top/(1+u-2\mu_1),\qquad
 q=(1-\mu_1,\rho-\mu_1,\rho-\mu_1)^\top .
$$
最小特征值大于 $0.33$，各对角元大于 $0.80$，详见随文的有理区间核验。其余两个差读数由对称得到。各单槽自身方差均至少为一。

给定 $F$ 后，三列的频率可按加同一向量取商。取 $\lambda_3=0$ 作代表，平移残差与它们独立。条件二次型在 $\Gamma$ 上为
$$
       \frac\delta3\sum_{i<j}\|\lambda_i-\lambda_j\|^2+
                                                   \nu\|\lambda_U\|^2 .
$$
前三个频率不全相同时，至少有两项差非零，故最小非零值为 $2\delta/3$。结合下面对 $Z_I,Z_X$ 的包围，(5)、(6) 给出 (7)。

令
$$
 \mathcal S=\{\lambda\in\Lambda^*:1\le\|\lambda\|^2/R^2\le1.07\},
 \quad A_\lambda=\sum_{i=1}^3 e^{2\pi i\langle\lambda,\theta_i\rangle},
 \quad u_\lambda=\|\lambda\|^2/R^2 .
$$
全输入及三列的归一化均为
$$
 \ln Z_I,\ \ln Z_X
       =\frac12\sum_{\lambda\in\mathcal S} (|A_\lambda|^2-3)
                         e^{-2\delta t u_\lambda}+O(e^{-0.96t}).    \tag{8}
$$
两式右侧相同。确实，若平移频率非零，四槽二次型至少为 $\nu$。其余频率取归一化的 $v_i\in\Gamma$ 时，二次型为
$\delta\sum_i\|v_i\|^2+\rho\|\sum_i v_i\|^2$。总和非零时至少为一。总和为零且三个均非零时至少为 $3\delta$。剩余的只有一对相反频率，落在 $\mathcal S$ 外时二次型大于 $2\delta\cdot1.07$。对每个 $\lambda$，固定无序槽对并按槽号将 $\lambda,-\lambda$ 放入两槽。因 $\mathcal S$ 同时含正负频率，取实部后系数和为
$\sum_{i<j}\cos(2\pi\langle\lambda,\theta_i-\theta_j\rangle)=(|A_\lambda|^2-3)/2$。
由 (5)，$Z_I-1,Z_X-1$ 均为 $O(e^{-0.90t})$，故换成对数的二阶误差可吸收。这证明 (8)。

<a id="s4"></a>

## 4　总和的一个字符

对 $\lambda\in\mathcal S$ 读 $C_\lambda(F)=e^{2\pi i\langle\lambda,F\rangle/3}$。有
$$
 \mathbb E_Q C_\lambda(F)-\mathbb E_{R_F} C_\lambda(F)
       = e^{-(2\delta/3)t u_\lambda} A_\lambda+O(e^{-0.63t}).        \tag{9}
$$
给定这个字符后，在 (4) 中三个原位频率都减去 $\lambda/3$。若平移频率非零，仍有下界 $\nu$。否则写 $v=\lambda/R$，三原位的归一化频率为 $v_i\in\Gamma$。二次型为
$$
      \frac{\delta}{3}\sum_{i<j}\|v_i-v_j\|^2
                    +\frac f9\|\sum_i v_i-v\|^2.
$$
当 $\sum v_i\ne v$ 时至少 $f/9>0.69$。若 $\sum v_i=v$ 且至少两个非零，第一项是
$\delta(\sum_i\|v_i\|^2-\|v\|^2/3)\ge\delta(2-1.07/3)>0.75$。
剩余三种频率中只有一个 $v_i=v$，给出 (9) 的首项。$R_F$ 的同一字符在 (4) 中只有 $f\|w-v/3\|^2$，$w\in\Gamma$，其最小值至少为 $f/9$。用 (5)、(8) 处理余项即可。特别地，若某个 $|A_\lambda|\ge1$，则
$$
              \sum_z |Q_F(z)-R_F(z)|\ge \tfrac12 e^{-0.33t}.        \tag{10}
$$

<a id="s5"></a>

## 5　熵中的抵消与严格符号

设 $P$ 为相同陪集上任意二阶矩有限的联合律。令
$$
 \begin{aligned}
 \mathcal C(t)&=\beta\ln Z_I+k\ln Z_F-(\beta-c)\ln Z_X-\sum_j w_j\ln Z_{O_j},\\
 h_F&=1-R_F/Q_F .
 \end{aligned}
$$
第二个量是总和陪集上的实函数。用 $D_A=D(P_A\Vert R_A)$，则有精确等式
$$
      \mathcal J(P)=\mathcal C(t)
              -\beta D_I-kD_F+(\beta-c)D_X+\sum_j w_j D_{O_j}.      \tag{11}
$$
事实上任一 $H_P(A)$ 等于连续高斯的微分熵，减去 $d_A\ln v$，加 $\ln Z_A-D_A$，再加二次型期望相对高斯基准的变化量的一半。微分熵部分由 1798 和 $\beta_G$ 的定义抵消，格体积部分由维数恒等式抵消，二次型部分由 [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) 式 (1) 的驻点矩阵恒等式抵消。有限二阶矩使各离散熵有限，可与同一格上的高斯比较得到。

由 (7)、(8)，
$$
           \mathcal C(t)=\frac c2\sum_{\lambda\in\mathcal S}
                (|A_\lambda|^2-3)e^{-2\delta t u_\lambda}
                                    +O(e^{-0.96t}).                 \tag{12}
$$
对任意固定 $\epsilon>0$，都有
$$
            \mathcal C(t)-\epsilon\|h_F\|_{L^2(Q_F)}^2
                                  \le -c e^{-2\delta t}             \tag{13}
$$
（$t$ 足够大）。若所有 $|A_\lambda|<1$，最短频率至少有一对，(12) 给出至多 $-2c e^{-2\delta t}+O(e^{-0.96t})$。其余情况用 (10) 和 Cauchy 不等式可知 $\|h_F\|^2\ge e^{-0.66t}/4$，而 $|\mathcal C(t)|\lesssim e^{-0.90t}$。两者都给出 (13)。

取 $P=Q$。此时 $D_I=0$。由 (7) 及 $x\ln x$ 在一附近的二阶展开，$D_X+\sum_j D_{O_j}=O(e^{-1.2t})$，而 $D_F\ge\|h_F\|^2/3$。代入 (11)、(13) 即得 (2)。

最后证明 (3)。所给实轴偏移有 $A_R=A_{-R}=0$。在给定总和的条件格点和中，前三槽的频率按加同一整数取商，最短的六个非零类由一个 $\pm1$ 和两个零组成。每种符号下的三个相位之和为零，因为三列给定 $F$ 的均值都为 $F/3$。除去这六项，其余的非零条件二次型至少为 $\min(2\delta,\nu)$。确实对三个整数，若不全相同也不属于上述六类，则三对差的平方和至少为六。由 (6) 和 (8)，此时 $\|Q_F/R_F-1\|_\infty=O(e^{-0.90t})$。故 (11) 中的所有相对熵都是 $o(e^{-2\delta t})$。(12) 中只有 $\pm R$，给出 (3)。证毕。

<a id="s6"></a>

## 6　适用范围

定理是在共同格及固定临界协方差下的统一结论。由 [2105](2105_conditional_normalization_and_shared_partitions_for_entropy_searches.md#s3) 可在平移固定落入一个陪集时先按原位陪集拆分，仍须每份条件律满足所用假设。直接取格点高斯只能从负侧逼近零。后文将允许逐点重新赋权，所用的是 (11)、(13)，单独观察高斯密度的归一化常数无法保证符号。
