# 1700　用高斯熵得到平面弱网下界，分母幂降至 1.9400752628

2026-12-26 UTC · 手册第 2 问 · [共用线性映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [有理核验](../experiments/handbook_20261223/gaussian_translation_entropy.py) · [上一步](1698_multiple_decompositions_of_one_sum_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

令 $\beta=1.9400752628$，$G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$。对充分大的 $R$，平面一般凸集的弱 $1/R$ 网满足
$$
                   \boxed{f_2(R)=\Omega(RG),\qquad
             F_2(R,b_*)=\Omega(R\min\{b_*,G\})\quad(b_*\ge C\log R).}
$$
两式均允许实刺点和无三点共线的样本。后式把样本限在 $[-2^{b_*},2^{b_*}]^2$ 的整点。相对 1698，前式增益为 $(\log_2\log_2 R)^{0.0115024892}$。

## 1　将连续分布用于离散判据

令 $X=(X_1,X_2,X_3)$ 为中心高斯向量，方差一，任意两项的相关系数均为 $\rho$。取独立中心高斯 $W$，方差 $z$，置
$$
       F=X_1+X_2+X_3,\qquad U=\alpha F+W,\qquad
       (\rho,\alpha,z)=(54089,24538,98869)/100000 .
$$
将 $(X,U)$ 乘正整数 $m$ 后逐分量下取整。以下所有离散读数都对这些整数作线性运算。

记 $K_m=\log_2 m+\tfrac12\log_2(2\pi e)$。对任一整数矩阵 $B$，若其 $k$ 行可补成整系数行列式为 $\pm1$ 的方阵，则
$$
 H(B\lfloor m(X,U)\rfloor)=kK_m+\tfrac12\log_2\det\operatorname{Cov}(B(X,U))+o(1).      \tag{1}
$$
给读数加独立有界整数噪声亦同。所需矩阵只有完整四元组、前三列以及 $X_i,U,F,X_i-U,2X_i-U$ 的单项，显然均满足条件。

为证 (1)，设四维密度为 $f$，补成方阵 $C$。把每个输出 $b$ 的概率乘 $m^k$，放在 $b/m+[0,1/m)^k$ 上成为密度 $g_m$。其值为对剩余 $4-k$ 个整坐标 $a$ 求和，每项为 $m^{-(4-k)}$ 乘以 $f$ 在 $C^{-1}(b,a)/m+[0,1/m)^4$ 的平均值。于是对每个固定实点，由黎曼和得到 $g_m$ 收敛到相应边缘密度。具体地，紧集上用一致连续性，集外由可逆性及高斯衰减可用 $C_1\exp(-c_1(|b|^2+|a|^2)/m^2)$ 控制平均值。故 $g_m(x)\le C_2\exp(-c_2|x|^2)$，加有界整数噪声只产生有限个趋零平移的混合。由 $|s\log s|\le C\sqrt s$ 在有界区间成立，可逐点取极限后积分。密度的微分熵为离散熵减 $k\log_2 m$，极限由高斯密度直接积分即得 (1)。

## 2　三个有理参数

写
$$
 \begin{aligned}
 \Delta&=(1-\rho)^2(1+2\rho), &w&=(1-\rho)^2/3,\\
 u&=z+3(1+2\rho)\alpha^2,& y&=1+u-2\alpha(1+2\rho),\\
 q&=4+u-4\alpha(1+2\rho).
 \end{aligned}
$$
$\Delta$ 为三列协方差行列式，$w=\Delta/\operatorname{Var}(F)$，而 $u,y,q$ 分别为 $U,X_i-U,2X_i-U$ 的方差。以下沿用 1699 的离散符号，由 (1) 有
$$
 \begin{aligned}
 E-H(X)&\to C_0=-\tfrac12\log_2\Delta,&
 d&=2K_m+\tfrac12\log_2 w+o(1),\\
 h'&\to h_0=\tfrac12\log_2 z-\tfrac14\log_2 w,&
 p'&\to p_0=\tfrac12\log_2 u-\tfrac14\log_2 w,\\
 v&\to v_0=2p_0/3-\tfrac12\log_2 y,&
 3+Y-Q&\to\tfrac32\log_2(4y/q).
 \end{aligned}
$$
特别地，公平比特不改变最末一个读数的渐近熵。因 $4y-q=256360280913161/125000000000000>0$，平方项条件有严格余量。下面是[分数核验](../experiments/handbook_20261223/gaussian_translation_entropy.py)的外界，单位 $10^{-11}$。
$$
\begin{array}{c|rr}
 &\text{下界}&\text{上界}\\ \hline
 C_0&59417943155&59417943156\\
 h_0&94957981728&94957981729\\
 p_0&118209268978&118209268979\\
 v_0&57529133999&57529134000\\
 C_0+2p_0&295836481111&295836481113\\
 h_0+v_0&152487115727&152487115728\\
 (C_0+2p_0)/(h_0+v_0)&194007526275&194007526277
\end{array}
$$
各正有理数分别对分子分母取二进对数。分出二的幂后在 $1\le x\le2$ 以 $t=(x-1)/(x+1)$ 展开 $\ln x$，保留 $2\sum_{i=0}^{15} t^{2i+1}/(2i+1)$，余项在 $[0,2t^{33}/(33(1-t^2))]$，同法夹住 $\ln2$ 后向外取至 $10^{-12}$。故
$$
                   \beta(h_0+v_0)> C_0+2p_0 .
$$

先固定充分大而有限的 $m$，两条严格不等式均保留。再把整数向量限制到逐渐增大的盒中并归一化。各读数熵收敛，因为全律熵有限，盒外概率乘盒外条件熵至多为该尾部的熵和，各读数满足同一上界，分盒与否相差至多一个趋零的二元熵。最后在固定有限支撑上作有理逼近。由 [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) 得 $SM^\beta>K^4$，所以[四列表指数](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy)满足 $\gamma<1.9400752628$。此表在 $R$ 变化前已取定，[1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) 和 [1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) 给出两种平面结论。$\square$

<a id="english"></a>

# Gaussian entropy and a smaller denominator in the planar weak net lower bound

For $\beta=1.9400752628$ and $G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$, the worst planar weak $1/R$ net size for all convex sets is $\Omega(RG)$. For integer inputs in $[-2^{b_*},2^{b_*}]^2$ it is $\Omega(R\min(b_*,G))$ when $b_*\ge C\log R$. Both statements allow unrestricted real piercing points and samples with no three collinear points.

**Proof.** Take a centered Gaussian triple $X$ of unit variances and common correlation $\rho$. Write $F=\sum X_i$ and $U=\alpha F+W$ with independent centered Gaussian noise of variance $z$, where $(\rho,\alpha,z)=(54089,24538,98869)/100000$. Round down the four entries of $m(X,U)$ before taking any readings.

Formula (1) holds whenever the $k$ rows of $B$ extend to a unimodular matrix $C$, including the full tuple, the triple and the individual readings $X_i,U,F,X_i-U,2X_i-U$. Indeed, put $m^k$ times each output probability at $b$ on the cube $b/m+[0,1/m)^k$. The resulting density is a Riemann sum over the remaining integer coordinates $a$. Each summand equals $m^{-(4-k)}$ times the average original density on $C^{-1}(b,a)/m+[0,1/m)^4$. On compact sets uniform continuity gives convergence to the marginal. Invertibility and Gaussian decay bound the averages by $C_1\exp(-c_1(|b|^2+|a|^2)/m^2)$, controlling both the tails of the sum and the resulting density by Gaussian bounds. Adding independent bounded integer noise merely mixes translates tending to zero. Dominated convergence applies to entropy by $|s\log s|\le C\sqrt s$ for bounded $s$. The differential entropy is the discrete entropy minus $k\log_2 m$. Integrating the limiting Gaussian density gives (1).

In Section 2, $\Delta$ is the triple covariance determinant, $w=\Delta/\operatorname{Var}(F)$ and $u,y,q$ are the variances of $U,X_i-U,2X_i-U$. Substitution into (1) gives exactly the displayed limits for $E-H(X),d,h',p',v,3+Y-Q$ in the notation of [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main). The fair bit contributes no asymptotic change to the rounded doubled reading. In particular $4y-q>0$, and the [rational bounds](../experiments/handbook_20261223/gaussian_translation_entropy.py) in units of $10^{-11}$ give
$$
        (C_0+2p_0)/(h_0+v_0)\le1.94007526277<\beta .
$$
For each integer logarithm remove powers of two, then on $[1,2]$ use the first sixteen terms of the series for twice the inverse hyperbolic tangent of $t=(x-1)/(x+1)$. The remainder is between zero and $2t^{33}/(33(1-t^2))$. Do the same at two and round binary logarithms outwards to $10^{-12}$.

Fix $m$ large enough for both strict inequalities. Restrict to a large finite box and renormalize. The entropy of the full integer tuple is finite. Each reading's entropy on the tail, weighted by the tail probability, is bounded by the tail entropy sum for the tuple including the extra bit. Conditioning on the box indicator costs at most its vanishing binary entropy. Thus all required entropies converge. Approximate by rationals on the resulting finite support. Now 1699 gives a fixed table with $SM^\beta>K^4$ before $R$ varies. Apply [1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) and [1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main). $\square$
