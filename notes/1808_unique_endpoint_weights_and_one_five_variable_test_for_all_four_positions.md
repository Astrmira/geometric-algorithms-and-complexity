# 1808　四位置临界权的唯一性、指数差的公式与一个固定的五变量检验

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [几何应用](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [补齐](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [拆法](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#main) · [临界参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [窄层表](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [三列的离散化](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) · [嵌套矩](1807_full_scaling_for_nested_translation_moments_at_the_unknown_optimal_exponent.md#main) · [核验](../experiments/handbook_20261223/nested_translation_and_endpoint_weights.py) · [English proof](#english)

<a id="main"></a>

沿用 1807 的 $X=(A,B,C,Z),F,Y_i,h,d$。记 $\beta=\beta_G$，$1.94007526274942999305<\beta<1.94007526274942999306$，$l=\beta/3,\ r=1-l$。这次允许负号位置 $A$ 任意变化。用自然对数。取**固定权**
$$
                    w_0=2r,\qquad w_1=w_2=w_3=l .
$$
记
$$
 \begin{aligned}
 E&=\sum_i H(X_i)-H(F),\qquad g_i=H(Y_i)-H(X_i),\\
 P&=g_0,\qquad B_*=(g_1+g_2+g_3-2P)/3,\\
 \Psi&=\beta h-E-2P-\beta B_*,\qquad
 \mathcal J=\Psi+r d=H(F)+rH(X\mid F)+\beta H(U\mid X)-C_w .
 \end{aligned}                                                       \tag{1}
$$

**定理。** 以下各项等价。

1. $\gamma_4=\beta_G$。
2. 每个有限支撑整数律有 $\Psi\le0$。
3. 每个有限支撑整数律有 $\mathcal J\le0$。
4. 每个五槽的绝对连续律在 (1) 所有读数的熵有限时都有 $\mathcal J\le0$，用微分熵。各槽可取同维向量。只检验标量槽也等价，甚至可只检验任一预先固定的非退化五维高斯核加独立的有限整数中心。
5. 对每个有界有限区间并 $D\subset\mathbb R$，写 $x=(a,b,c,f+a-b-c)$，
$m_D(x)=|\bigcap_i (x_i-D)|$，竖线表示 Lebesgue 测度。有
$$
 \boxed{\displaystyle
   \int_{\mathbb R}\left(\int_{\mathbb R^3}\mathbf1_{D^4}(x)
            m_D(x)^{\beta/r}\,da\,db\,dc\right)^r df\ \le |D|^4 .} \tag{2}
$$
   也可对任意有限测度可测集检验。

若任一项失败，$\gamma_4<\beta_G$，由 1742 可将平面下界分母中 $\log\log R$ 的幂严格降低。本文未断定检验的正负。

## 1　临界表迫使两个权重同时取端点

令 $H_0,P_0,V_0,D_0=H_0+V_0$ 为 1766 式 (5) 的正数。若 $3/2\le b_*\le\beta$，某组 $x,y\in[b_*,2]$ 对所有律满足
$$
                     b_* h\le E+yP+xB_* ,
$$
则有
$$
            (2-y)P_0+(x-b_*)V_0\le(\beta-b_*)D_0.                   \tag{3}
$$

确实，在 1770 上均匀取记录，每条记录再均匀取平移。输出熵及条件平移熵为记录数、每条平移数的对数。右端写成 $C_w-H(F)$，用该篇式 (2) 的八个值数上界代入，权全非负。除以 $n$，误差 $O(\log n/n)$。在这些**上界**中，负号差额为 $P_0$，三个正号差额均为 $\tfrac12\ln y_0$（$y_0$ 指 1766 的移后方差），故 $B_*=-V_0$。原位对数和减输出对数为 $-\tfrac12\ln(f_0 w_{\rm vol})$，$w_{\rm vol}$ 指 1766 的 $w_0$。由 1766 式 (6)，
$$
     b_*H_0\le-\tfrac12\ln(f_0 w_{\rm vol})+yP_0-xV_0
             =\beta D_0-(2-y)P_0-xV_0 .
$$
即 (3)。这里没有用各边缘实际达到其值数上界的假设。

由 1743 的固定权判据及同一张表有 $\gamma_4\le\beta$（若在更大参数有公共权，上述末式立即矛盾）。在临界参数，(3) 迫使 $x=\beta,y=2$。故 1 与 2 等价。此时 1751 第 2 节按三个正号列先行恢复，恰好增加 $r d$。这使 2 与 3 等价，也使 1807 中的 $p,q$ 可同时取 $r$。

## 2　任意严格反例能改进多少

置 $B'=B_*+d/3,\ m=\min(h,s,t)$，其中 $s=H(A\mid F),\ 2t=H(X\mid F,A)$。令
$$
     T=h-B'+D_0\max\{0,-P/P_0,(B'-m)/V_0\}.
$$
则 $T\ge0$，且有精确公式
$$
 \boxed{\displaystyle
   \beta_G-\gamma_4=\sup_{T>0}\frac{\max(\mathcal J,0)}T .}          \tag{4}
$$
上确界遍历有限支撑整数律。确实，$D_0>V_0$ 及 $h\ge m$ 给非负性。取 $b_*=\gamma_4$ 及对应权，记 $\delta=\beta_G-b_*$。1807 式 (3) 至少能在左边加上 $(1-x/3)d+(x-b_*)m$，因为其中 $b-r=(x-y)_+$ 且 $s\ge m$。故由 (3)，
$$
  \mathcal J\le \delta(h-B')-(2-y)P+(x-b_*)(B'-m)\le\delta T .
$$
即使 $T=0$ 也不能有正余量。反向取趋于 $\gamma_4$ 的四位置表，均匀取记录与各自的平移，此时 $d=0,\ h>0$。在 1743 式 (3) 中它们的商也趋于 $\gamma_4$，因为对该商 $b_0$，只要表的指数 $b_1$ 在 $[3/2,2]$ 内就有 $b_0\le b_1$。具体地，
$$
 2P_++2(B_*)_+-b_1(P_-+(B_*)_-)
 =\max_{x,y\in[b_1,2]}(yP+xB_*)\le\sum_i(g_i)_+,
 \qquad E+\sum_i(g_i)_+\le b_1 h .
$$
逐个用 1743 第 2 节的四个独立补充律将两差额补到零，按原律份数归一可任意逼近
$$
     (P_{\rm new},B_{*,{\rm new}},h_{\rm new},E_{\rm new})
       =(0,0,h+P_-+(B_*)_-,E+2P_++2(B_*)_+).
$$
其中 $u_\pm=\max(\pm u,0)$。所有补充律仍由输出确定原位，故 $d$ 保持为零，目标 $h_{\rm new}>0$，商可逼近 $\max(0,\beta_G-b_0)$。得 (4)。

## 3　五维高斯核和实数集合

从 3 到 4，按 1801 第 2 节先截断、光滑化，再将各分量乘整数 $N$ 后下取整。读数 $X,(X,U),F,X_i,Y_i$ 的矩阵各自都能补为整数幺模矩阵。每个 $j$ 行读数的离散熵为 $j\ln N$ 加原微分熵及 $o(1)$。一维槽的系数和是 $1+3r+\beta=4$，向量槽同乘维数，故差额收敛。反向若有离散正余量，先独立重复并用无进位整数编码放大，再整体乘大整数，最后加固定高斯核。对每个读数用最近点解码，输出熵趋于离散熵加该核读数的熵。固定核对 (1) 的总贡献有限，一开始重复足够多次即可压过。细节同 1801 第 1 节。

若 1 成立，1807 式 (2) 对整数集取 $p=q=r$。对实数有限区间并 $D$ 取格点 $D\cap N^{-1}\mathbb Z$，整体放大到整数，除以 $N^4$。每个交集的归一计数和长度一致相差 $O_D(1/N)$，因为区间个数有共同上界。内层三维求和变为积分，外层同理。具体可将 $f,a,b,c$ 各向下取格点值后在格上摊平，除有限个超平面以外指示函数逐点收敛，交集长度连续，所有函数有共同紧支撑及上界。用两次控制收敛及 $1+3r+\beta=4$ 得 (2)。任意有限测度可测集可从外用测度任意接近的开集覆盖，对开集用有限区间并递增逼近。

反向给非空有限整数集 $D_0$，令 $D=D_0+[-\epsilon,\epsilon]$，固定 $\epsilon=1/20$。每个整数输出处取半径 $\epsilon/10$ 的区间，三个内变量也各取对应区间。第四个原位移动至多 $4\epsilon/10$，每个原平移可扩为半径 $\epsilon/2$ 的区间。相异输出、固定输出内的相异记录盒、固定记录内的相异平移区间分别不交。代入 (2) 得 1807 式 (2) 的整数版，允许右端乘绝对常数。取任意次直积并用充分大整数底数线性编码，所有读数和相等关系逐分量保持，取根消去常数。于是 1 成立。若 1 失败，同样论证说明 (2) 两端之比无上界。$\square$

---

<a id="english"></a>

# Unique endpoint weights, the exponent gap, and a single five-variable test

Use $X=(A,B,C,Z)$, $F=B+C+Z-A$, $Y_i=X_i-U$, $h=H(U\mid X)$, $d=H(X\mid F)=s+2t$, $s=H(A\mid F)$. Set $\beta=\beta_G$, $l=\beta/3$, $r=1-l$, $w_0=2r$, $w_i=l$ for the positive slots. Use natural logarithms, (1), and $C_w=\sum_i[(1-w_i)H(X_i)+w_iH(Y_i)]$.

**Theorem.** The following are equivalent.

1. The four-position exponent $\gamma_4$ equals $\beta_G$.
2. Every finitely supported integer law has $\Psi\le0$.
3. Every such law has $\mathcal J\le0$.
4. The same bound on $\mathcal J$ holds for absolutely continuous laws with finite entropies, using differential entropy. Slots may be vectors of equal dimension. Scalar slots suffice, even finite mixtures of integer translates of any one prescribed nondegenerate five-dimensional Gaussian.
5. Inequality (2) holds for every bounded finite union of real intervals, or equivalently for all measurable sets of finite measure. Here $x=(a,b,c,f+a-b-c)$ and $m_D(x)$ is the length of $\bigcap_i(x_i-D)$.

Failure gives a strict improvement of the planar lower-bound exponent by [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english). The sign of the test remains open.

**Weights.** Use the positive rates $H_0,P_0,V_0,D_0=H_0+V_0$ from [1766, equation (5)](1766_the_optimal_gaussian_for_the_three_positive_columns.md#english). If $b_* h\le E+yP+xB_*$ holds universally, $x,y\in[b_*,2]$, $3/2\le b_*\le2$, then (3) holds. Indeed, draw a record uniformly in [1770](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#english) and a uniform allowed translation given that record. The output and conditional translation entropies are the logarithms of the two counts. On the right write the weighted marginal sum minus output entropy and insert the eight log-size bounds, all weights nonnegative. After dividing by $n$, errors are $O(\log n/n)$. In these budgets the negative difference is $P_0$, the three positive differences are each half the logarithm of the shifted variance, and hence $B_*=-V_0$. The original sum less the output costs $-\tfrac12\ln(f_0w_{\rm vol})$ with $w_{\rm vol}$ denoting the volume parameter of 1766. Equation (6) there gives
$$
 b_*H_0\le\beta D_0-(2-y)P_0-xV_0,
$$
which is (3). No saturation of individual size bounds is required.

By [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#english) this excludes $\gamma_4>\beta$ and forces $x=\beta,y=2$ at equality. Thus 1 and 2 are equivalent. Recovering the three positive slots first in [1751](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#english) adds exactly $r d$. This gives 3 and permits $p=q=r$ in [1807](1807_full_scaling_for_nested_translation_moments_at_the_unknown_optimal_exponent.md#english).

**Exact gain.** Put $m=\min(h,s,t)$, $B'=B_*+d/3$ and $T=h-B'+D_0\max(0,-P/P_0,(B'-m)/V_0)$. This is nonnegative since $D_0>V_0$ and $h\ge m$. Equation (4) gives the gap over finite integer laws. To prove it, use weights at $b_*=\gamma_4$. Equation (3) of 1807 adds at least $(1-x/3)d+(x-b_*)m$ on the left because its $b-r=(x-y)_+$ and $s\ge m$. Thus
$$
 \mathcal J\le(\beta-b_*)(h-B')-(2-y)P+(x-b_*)(B'-m)
                    \le(\beta-b_*)T
$$
by (3). For the reverse direction take tables approaching $\gamma_4$ with uniform records and uniform translations given the record. Then $d=0$, $h>0$, and the quotient $b_0$ of 1743, equation (3), approaches $\gamma_4$ as well. In fact for a table exponent $b_1\in[3/2,2]$ the maximum of $yP+xB_*$ over $x,y\in[b_1,2]$ is bounded by $\sum_i(g_i)_+$, and $E+\sum_i(g_i)_+\le b_1 h$, giving $b_0\le b_1$. Using the four independent supplements from 1743, the normalized pair of differences approaches zero while $h,E$ approach $h+P_-+(B_*)_-$ and $E+2P_++2(B_*)_+$ respectively. Each supplement keeps $d=0$. The new denominator approaches the positive corrected $h$, so the ratio approaches $\max(0,\beta-b_0)$.

**Continuous laws.** Follow [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#english). Truncate and smooth before multiplying by $N$ and rounding down. The matrices for $X,(X,U),F,X_i,Y_i$ individually extend to integer unimodular matrices. Each $j$-row reading gives discrete entropy $j\ln N$ plus its differential entropy up to $o(1)$. The logs cancel by $1+3r+\beta=4$, also for vector slots. Conversely, amplify any positive discrete excess by independent repetition with carry-free integer encoding. Scale the finite centers by an increasing integer and add the fixed Gaussian. Nearest-center decoding for each reading gives entropy tending to the discrete entropy plus the corresponding kernel entropy. The total kernel contribution is fixed and finite, so sufficiently many repetitions give a positive test.

**Real sets.** From 1 use 1807, equation (2), with $p=q=r$ on the integer dilate of $D\cap N^{-1}\mathbb Z$ and divide by $N^4$. For bounded finite unions of intervals each normalized intersection count differs from length by $O_D(1/N)$ uniformly. Round the four integration variables down to the lattice and spread values over cells. The indicators converge off finitely many hyperplanes, intersection length is continuous, and support and bounds are uniform. Apply dominated convergence twice and use $1+3r+\beta=4$. Approximate open sets increasingly by bounded finite interval unions, then take outer open covers of arbitrarily close measure.

For the converse thicken a finite integer set by intervals of radius $\epsilon=1/20$. Around each integer output and each of the three inner coordinates take intervals of radius $\epsilon/10$. The fourth coordinate changes by at most $4\epsilon/10$, so each discrete translation contributes an interval of radius $\epsilon/2$. The output intervals are disjoint, as are record boxes within an output and translation intervals within a record. This gives the discrete inequality up to an absolute factor. Take arbitrary direct powers with a common sufficiently large integer base preserving every sum and difference test, then take roots to remove that factor. This proves 1. If 1 fails, the ratio in (2) is unbounded. $\square$
