# 1810　五变量标量高斯检验的精确临界值严格高于四位置构造现有指数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [交叉对](1790_a_sharp_two_parameter_region_for_translations_with_six_cross_pair_bounds.md#main) · [四列判据](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#main) · [几何平均](1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md#main) · [可独立复算的整数与分数证书](../experiments/handbook_20261223/five_variable_gaussian_threshold.py) · [English proof](#english)

<a id="main"></a>

**定理。** 在 1809 的 $J_\beta$ 中，五个变量均为标量，允许任意非退化联合高斯。存在唯一阈值
$$
 \boxed{1.96514165485732755198<\beta_{\rm full}<
                                1.96514165485732755199 .}             \tag{1}
$$
在 $3/2\le\beta\le\beta_{\rm full}$ 上，$\sup J_\beta=0$。在开区间内每个这样的高斯律都严格为负。在 $\beta_{\rm full}$ 取等时，三个正号槽可交换，除均值与共同伸缩外协方差唯一。在 $\beta_{\rm full}<\beta\le2$ 有正余量。

因此在 1808 的固定检验 $\beta=\beta_G$，单份非退化标量高斯无一能改进指数。这里的阈值沿 $w_0=2-2\beta/3,\ w_i=\beta/3$ 同步改变权。它不能替代四列指数 $\gamma_4$，也不排除高斯混合、退化离散支撑或一般向量槽。固定 $A=0$ 的 1766 用的是另一条件熵系数。

## 1　三个严格区域

以下对 (1) 两端间的闭区间同时核验，沿用 1809 的记号。写 $w=1-u,\ R(t)=wt/[wt+u(1-p)]$，$R_0=R(cz)$。将 1809 式 (2) 前两项分别上界为
$$
 \begin{aligned}
 I&=g_1(p)(wc)^{3-d} z^{2d} R_0^d,\\
 II&=g_0(p)S^2 u w^{2-d} c^{2-d} z^e R_0^{1+d}.
 \end{aligned}
$$
末项上界为 $27g_0(p)u w^{2-d} J$。可以用
$$
                 J=L z^{2d} R_0^d/c^d                              \tag{2}
$$
其中 $L$ 见 1809 式 (3)。在该篇第 3 节的端点比较中只用 $L=(3+c^3-4c^2z)/12$，不与另一项取小。

在 $c\le17/20$ 时还可按 $Q$ 所在的 $[v,t]$ 用
$$
 \begin{split}
 b&=f_*\left(\tfrac14+\tfrac1{12}\min\{c^{3a},c^3(z/v)^{3d}\}\right),\\
 J_{\rm alt}&=R(t)^d\min\{\sqrt{L b}\,z^{3d/2},b t^d\}.             \tag{3}
 \end{split}
$$
$v=0$ 时略去含 $v$ 的项。事实上 $Q\ge cz$ 给 $B_1\le b Q^{2d}$，再与 $L z^{3d}$ 取几何平均，使用 $Q^d w^d/T^d=R(Q)^d$ 即得。以 $0,3/5,4/5,1$ 为端点，跳过 $cz>t$ 的段。取可用段 (3) 的最大值和 (2) 的较小值。

证书对 $(u,p,c,z)$ 作闭盒二分，均从 $u,p,z\in[0,1]$ 开始。各上界有共同规则。除下述项以外，非负乘子各取最大端，分母各取最小端。$R$ 用最小 $u$、最大 $p$ 和最大自变量。$L$ 用最小 $z$，三次式只需比较 $c$ 两端，因为内部只有极小点。$g_j$ 和 $u w^{2-d}$ 的峰值点分别为 $(e+j)/(d+j)$ 和 $1/(3-d)$，先截入各自区间。$g_1$ 还可用一。若盒含 $c=0$，第一种区域可单用 (3)。

| 区域 | 核验内容 | 叶盒数 | 最大深度 |
|---|---|---:|---:|
| $0<c\le17/20$ | (2)、(3) 合用 | 16358 | 26 |
| $c=17/20$ | 端点比较所需的完整三次式 | 6781 | 21 |
| $c=1$ | 完整三次式，$S$ 取 $p$ | 436 | 16 |

三个区域都严格小于一。第三种在 $z\ge49/50$ 直接用 $g_1,g_2\le1,\ g_0\le K<2.574$，得上界
$$
        w^{2-d}\big(w+u+9Ku/50\big)<1
$$
因为 $0<u<1,\ 2-d>1,\ 9K/50<1$。其余每个叶盒均由上界和严格小于一结束。

复算时定点单位为 $1/(100\cdot2^{44})$。用 $34511<2^{16}d<34512$，底数在零一间的幂，求上界取小指数，求下界取大指数。将指数按二进展开，逐次开平方与相乘均向所需一侧取整，开方用整数平方根。大于一的幂底先取倒数或拆为整数次乘积。每次选择使两子盒上界和最小的轴，平局取靠前者。证书同时核对所有二分点都落在所用格上。三种区域的证明仅用这些整数比较。

## 2　对称分支的驻点

最后是 1809 式 (4) 的 $G$。当 $u\to0$，上极限至多一，由 $I\le1$ 和其余项的 $u$ 因子。当 $u\to1$、$p\to0,1$ 或 $z\to0$，上式各项一致趋零，用 $e>0$。$z=1$ 时 $G=g_1(p) w^3/(1-up)^{1+d}\le1$。所以若超过一，必有内点最大值。

对 $x=u,p,z$，在 $G$ 的对数导数上乘正分母，得三个多项式
$$
 D_x=A_x(N_x W-(1+d)W_x N)+B_x NW,\qquad
 (A_x,B_x)=(1-u,-2),\ (p(1-p),e-dp),\ (z,3d).
$$
次数逐变量至多 $(3,2,2,1)$，最后一位为 $d$。令
$$
 \begin{split}
 x_*={}&(0.239288791398937829,\,0.174797364070869723,\,0.418561896327817837),\\
 x_2={}&(0.1166,\,0.616,\,0.756).
 \end{split}
$$
一切内点公共根均落在 $x_*,x_2$ 周围最大范数半径 $1/2000,1/200$ 的两个开盒之一。第二盒用第 1 节的完整三次式并取 $S=\max(p,3-3z-p)$，全盒严格小于一。

具体按 $u,p,z$ 循环二分。在 $d$ 的两个精确端点上，由各轴等距节点值恢复 $(3,2,2)$ 次 Bernstein 系数，子盒系数用 de Casteljau 二分。任一 $D_x$ 的两组系数同为非负或同为非正，且两组在所有未落到全局端面的系数上均非零，就排除该盒。确实基函数非负，在全局内部即使落在二分面，也有至少一个这样的系数带正权。关于 $d$ 线性使判定对整段有效。系数判去 205 盒，另有 3 盒严格在第一开盒内、2 盒严格在第二开盒内，最大深度 36。

## 3　临界小盒和整个参数区间

记 $\mathcal L=\ln G$。在 $x_*$ 的闭盒内，分数区间计算给出
$$
 D^2\mathcal L\prec-I,\qquad
 \partial_d\mathcal L=\ln\frac{p^2 z^3 (1-d)(1+d)}
                          {4d^2(1-p)W}<0,\qquad
 \|\nabla\mathcal L(x_*)\|_\infty<10^{-15}.
$$
首式在 Hessian 的每行将对角上界加上其他项的绝对值上界，结果都小于 $-1$。在 (1) 左端 $\mathcal L(x_*)<-10^{-20}$，右端 $\mathcal L(x_*)>10^{-20}$。核对对数时对 $0<x\le1$ 取 $y=(1-x)/(1+x)$，以 $-2\sum_{j=0}^{99} y^{2j+1}/(2j+1)$ 及误差 $2y^{201}/(201(1-y^2))$ 夹住 $\ln x$，每项向下取整的误差另计。大于一的数用倒数。

所以盒内最大对数比中心高至多 $3\cdot10^{-30}/2$，且每个边界值都低于中心。最大值点唯一且在内部，最大对数随 $\beta$ 连续严格递增，给出 (1) 中的唯一零点。第 1、2 节排除了同一参数下的其余取等点。由 1809 末节，取等要求 $c=1$，于是 $\alpha_i=1/3$。若三个 $q_i$ 不同则 $Q>z$，降到 $W$ 时已严格放大。故正号精度均相同，1809 的最优协方差唯一性给定理的取等断言。反向同一组精度实现零值。

最后每个固定高斯律的 $J_\beta$ 关于 $\beta$ 仿射。在 $\beta=3/2$ 用 1790 式 (3) 的熵形式，将交叉对熵按两边缘之和上界，得 $J_{3/2}\le0$。对高斯的使用由 1808 第 3 节的离散化成立，因尺度仍相消。在 (1) 左端每个非退化律严格为负。在临界值及左端间由上文的严格单调判定，在更左侧由仿射插值得严格负值（不含 $3/2$ 端点）。临界取等律在临界值右侧给出严格正值。取 $A,U,B,C,Z$ 独立中心高斯，标准差依次为 $1/\epsilon,1,\epsilon,\epsilon,\epsilon$，令 $\epsilon\downarrow0$。以 $h(X\mid F)=h(X)-h(F)$ 代入得 $J_\beta\to0$，故非正区间的上确界恰为零。$\square$

---

<a id="english"></a>

# Exact threshold for the five-variable scalar Gaussian test

**Theorem.** For the functional $J_\beta$ in [1809](1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md#english), with $w_0=2-2\beta/3$ and the other weights $\beta/3$, the nondegenerate joint scalar Gaussian supremum is zero for $3/2\le\beta\le\beta_{\rm full}$ and positive for $\beta_{\rm full}<\beta\le2$. The unique threshold satisfies (1). Every individual value is strictly negative in the interior of the first interval. At the threshold the attaining covariance is unique up to common scaling and invariant under permutations of the positive slots.

In particular this excludes a single nondegenerate scalar Gaussian as an improvement in [1808](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#english) at $\beta_G$. The result leaves mixtures, discrete degeneracies and arbitrary vector slots open. Fixing $A=0$ in 1766 uses a different coefficient on conditional entropy.

**Three strict regions.** Work throughout the closed bracket in (1), with the notation of 1809. Put $w=1-u$, $R(t)=wt/(wt+u(1-p))$, $R_0=R(cz)$. The bound on the dual expression is
$$
 g_1(p)(wc)^{3-d} z^{2d} R_0^d+
 g_0(p)S^2 u w^{2-d} c^{2-d} z^e R_0^{1+d}
                  +27g_0(p)u w^{2-d} J.
$$
Use (2) with $L$ from 1809, equation (3). For endpoint comparison retain the untruncated cubic $L=(3+c^3-4c^2z)/12$.

For $c\le17/20$ another bound on $J$ is given by (3) when $Q\in[v,t]$. Drop the term containing $v$ when $v=0$. Indeed $Q\ge cz$ gives $B_1\le bQ^{2d}$. Also take the geometric mean with $L z^{3d}$ and use $Q^d w^d/T^d=R(Q)^d$. Split at $0,3/5,4/5,1$, skipping intervals with $cz>t$. Take the maximum of (3) over available intervals and the minimum with (2).

The [integer certificate](../experiments/handbook_20261223/five_variable_gaussian_threshold.py) bisects closed boxes in $(u,p,c,z)$, starting with unit ranges for $u,p,z$. For nonnegative factors use upper endpoints and for denominators lower endpoints unless specified otherwise. Evaluate $R$ with the smallest $u$, largest $p$ and largest argument. Use the smallest $z$ for $L$, checking both $c$ endpoints of the cubic since any internal extremum is a minimum. Clamp the peaks $(e+j)/(d+j)$ for $g_j$ and $1/(3-d)$ for $u w^{2-d}$ to their respective intervals. Also use $g_1\le1$. A box touching $c=0$ may use (3) alone.

The regions $c\le17/20$, the untruncated endpoint $c=17/20$, and $c=1$ with $S$ replaced by $p$ take respectively 16358, 6781 and 436 leaves with maximum depths 26, 21 and 16. In the third region when $z\ge49/50$, $g_1,g_2\le1$ and $g_0\le K<2.574$ give $w^{2-d}(w+u+9Ku/50)<1$. Every other leaf finishes with the computed bound strictly below one.

The fixed-point unit is $1/(100\cdot2^{44})$. Use $34511<2^{16}d<34512$. On the unit interval choose the smaller exponent for upper bounds and the larger for lower bounds. Binary expansion uses only directed products and directed integer square roots. Handle larger bases by inversion or integer products. Split the axis minimizing the sum of the two child bounds, taking the first in a tie. All midpoints are checked for exact representability.

**Stationary points of the symmetric branch.** It remains to bound $G$ from 1809, equation (4). At $u\to0$ the upper limit is at most one by the first term and the factors $u$ in the other two. At $u\to1$, $p\to0,1$ or $z\to0$ all terms tend uniformly to zero, since $e>0$. At $z=1$ the value is $g_1(p)w^3/(1-up)^{1+d}\le1$. Thus an excess forces an interior maximum.

Clear positive denominators in the logarithmic derivatives for $x=u,p,z$ to obtain the polynomials $D_x$ of Section 2 above. Their coordinate degrees are bounded by $(3,2,2,1)$ in $(u,p,z,d)$. Every interior common root lies in the open maximum-norm boxes of radii $1/2000,1/200$ around $x_*,x_2$ given there. The latter box has a bound strictly below one using the full cubic and $S=\max(p,3-3z-p)$.

To check this, bisect cyclically in $u,p,z$. At the two exact endpoints for $d$, recover degree $(3,2,2)$ Bernstein coefficients from equally spaced values along each axis. Subdivide by de Casteljau's rule. Discard a box when one polynomial has both coefficient arrays of the same weak sign with all coefficients away from global boundary faces nonzero. The basis is nonnegative and at any globally interior point, even on a splitting face, a coefficient of this latter type has positive weight. Linearity in $d$ covers the whole bracket. This eliminates 205 boxes. Three boxes lie strictly in the first neighborhood and two in the second, with maximum depth 36.

**Threshold.** Write $\mathcal L=\ln G$. On the first closed box, rational interval arithmetic gives $D^2\mathcal L\prec-I$, $\partial_d\mathcal L<0$ and $\|\nabla\mathcal L(x_*)\|_\infty<10^{-15}$. For the Hessian each diagonal upper bound plus the absolute upper bounds of the remaining row entries is below $-1$. The derivative in $d$ is the logarithm displayed in Section 3. The value at $x_*$ is below $-10^{-20}$ at the left endpoint of (1) and above $10^{-20}$ at the right endpoint. For $0<x\le1$ use $y=(1-x)/(1+x)$ and $-2\sum_{j=0}^{99}y^{2j+1}/(2j+1)$ with error at most $2y^{201}/(201(1-y^2))$ plus directed rounding errors. Invert arguments above one.

The log maximum exceeds the central value by at most $3\cdot10^{-30}/2$ and every boundary value is below the center. The unique maximizer is interior and the maximum is continuous and strictly increasing in $\beta$. This proves the bracket. The other regions exclude additional equality cases. By 1809 equality requires $c=1$ and hence $\alpha_i=1/3$. Unequal $q_i$ would give $Q>z$, making the replacement by $W$ strict. Thus the positive precisions coincide. Their common scaling is immaterial, and the covariance is unique by the triangular optimization. The symmetric dual value is realized.

Finally $J_\beta$ at every fixed Gaussian is affine in $\beta$. At $3/2$ use the entropy form of [1790, equation (3)](1790_a_sharp_two_parameter_region_for_translations_with_six_cross_pair_bounds.md#english) and bound each cross-pair entropy by the sum of its marginals. The discretization of 1808 applies by the same scaling identity. Strict negativity at the left end of (1) yields strict negativity between $3/2$ and that end by interpolation. Within the bracket the preceding argument applies. The attaining Gaussian at the threshold has a positive slope and therefore gives a positive value everywhere to the right. Independent centered Gaussians $A,U,B,C,Z$ of standard deviations $1/\epsilon,1,\epsilon,\epsilon,\epsilon$ give $J_\beta\to0$ by substituting $h(X\mid F)=h(X)-h(F)$. This proves the zero supremum throughout the nonpositive range. $\square$
