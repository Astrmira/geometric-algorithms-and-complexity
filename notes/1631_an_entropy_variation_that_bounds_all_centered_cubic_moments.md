# 1631　用熵的二阶变分同时控制所有中心三次矩

2026-12-25 UTC · 手册第 2 问的关联计数 · [原分组定理](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md) · [加权张量估计](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md) · [English proof](#english)

<a id="main"></a>
## 1　先在概率单纯形上换权

在有限实 Hilbert 空间单位球中取一份有标号的非空有限表，允许重复。给定严格正的参考概率 $u$ 和 $\kappa>0$。以 $b,\Sigma,M$ 表示新概率 $p$ 下的均值、协方差和中心三阶张量。取自然对数。

**定理。** 存在同一份 $p$ 满足
$$
  D(p\Vert u)+\kappa\operatorname{tr}\sqrt\Sigma
       \le \kappa\operatorname{tr}\sqrt{\Sigma_u},\qquad
 \sum_{ijk}\frac{M_{ijk}^2}{s_i s_j s_k}
       +4\operatorname{tr}\Sigma^{3/2}
       \le \frac{4\operatorname{tr}\Sigma}{\kappa},                 \tag{1}
$$
其中 $s_i^2$ 为 $\Sigma$ 的正特征值，在相应正交基中求和。零空间上中心化读数恒为零。

对实三线性型 $T$，记
$$
 W(T)^2=\sup_{A\succeq0,\ \|A\|_{\rm HS}=1}
                 \langle T,A^{\otimes3}T\rangle .
$$
于是同一份概率同时满足
$$
 |\mathbb E_p T(X-b,X-b,X-b)|
   \le 2 W(T)(\operatorname{tr}\Sigma)^{5/4}/\sqrt\kappa .            \tag{2}
$$
若 $T$ 是三个至 $L^3$ 的有界线性读数的乘积积分，则 $W(T)$ 至多为三个算子范数的积。

## 2　变分中的对称性

在全体概率上极小化 (1) 左边的前一个表达式。只在极小点的支撑内变分。把第 $i$ 个中心坐标记为 $Z_i$，给概率乘 $1+t Z_i$，总和不变。协方差的一阶项是矩阵 $(M_{ijk})_{jk}$，二阶项来自均值的移动。对矩阵平方根求两次导数，取迹后得到分母 $s_j s_k(s_j+s_k)$。把三个位置轮换相加，利用 $\sum_{\rm cyc}s_i/(s_j+s_k)\ge3/2$，正好给出 (1) 里的乘积分母。整个过程不选张量的优先方向，也不需要给协方差补一个人为的最小特征值。

<a id="english"></a>
# An entropy variation for simultaneous control of centered cubic moments

**Abstract.** We vary a probability on a finite list of vectors, penalizing the trace of the square root of its covariance. A second variation controls a weighted norm of its entire third centered moment. In dimension $d$ the relative entropy cost of making all normalized cubic tests small is $O(\sqrt d)$ at fixed accuracy. The same probability works for all tests.

## 1. A finite variational principle

Let $x_1,\ldots,x_N$ be a nonempty labelled list in a finite-dimensional real Hilbert space. Fix a strictly positive probability $u$ on the labels and $\kappa>0$. For a probability $p$ let $X$ have the corresponding law on the list and put
$$
 b=\mathbb E_p X,\qquad Z=X-b,\qquad
 \Sigma=\mathbb E_p ZZ^*,\qquad M=\mathbb E_p Z^{\otimes3}.
$$
Write $\Sigma_u$ for the reference covariance. Use natural logarithms and $D(p\Vert u)=\sum p_i\log(p_i/u_i)$ with the continuous convention at zero.

**Theorem 1.** Some $p$ satisfies both
$$
 D(p\Vert u)+\kappa\operatorname{tr}\sqrt\Sigma
                     \le \kappa\operatorname{tr}\sqrt{\Sigma_u}
$$
and
$$
 \sum_{ijk}\frac{M_{ijk}^2}{s_i s_j s_k}
       +4\operatorname{tr}\Sigma^{3/2}
       \le \frac{4\operatorname{tr}\Sigma}{\kappa}.                 \tag{1}
$$
Here $s_i^2$ are the positive eigenvalues of $\Sigma$ and we use an orthonormal eigenbasis on its range. The theorem allows repeated vectors and an arbitrary affine span.

*Proof.* Minimize $D(p\Vert u)+\kappa\operatorname{tr}\sqrt{\Sigma}$ on the compact simplex. Comparison with $u$ gives the first inequality. Restrict all variations to the support of the minimizer. On that face the span of the differences of the supported vectors is fixed in the relative interior. It is the range of $\Sigma$, and the covariance is positive definite there. If this space is zero, (1) holds.

Fix a real function $f$ on the support with mean zero. Multiply each probability by $1+tf$, using small $t$ of either sign. Put $a=\mathbb E_p f Z$ and $C=\mathbb E_p f ZZ^*$. The new mean is $b+ta$ and the new covariance is exactly
$$
                    \Sigma(t)=\Sigma+t C-t^2 aa^* .
$$
The second derivative of the relative entropy at zero is $\mathbb E_p f^2$. Write $S(t)=\sqrt{\Sigma(t)}$. Differentiating $S(t)^2=\Sigma(t)$ is justified by invertibility of $H\mapsto S(0)H+HS(0)$ on this space. In the indicated basis,
$$
 S'_{jk}(0)=\frac{C_{jk}}{s_j+s_k},\qquad
 s_j S''_{jj}(0)=-a_j^2-\sum_k S'_{jk}(0)^2 .
$$
Sum over $j$ and average the two orders of $j,k$. Nonnegativity of the second variation gives
$$
 \sum_j\frac{a_j^2}{s_j}
     +\frac12\sum_{jk}\frac{C_{jk}^2}{s_j s_k(s_j+s_k)}
                 \le \frac{\mathbb E_p f^2}{\kappa}.                \tag{2}
$$
This inequality holds for every such $f$ at the same minimizer.

Take $f=Z_i$ in turn and sum. The first sum becomes $\sum_i s_i^3$ and the right hand side becomes $\operatorname{tr}\Sigma/\kappa$. In the middle term $C_{jk}=M_{ijk}$. By symmetry we may replace $s_i/(s_j+s_k)$ in its numerator over $s_i s_j s_k$ by the average over the three cyclic choices. This average is at least $1/2$, since
$$
 \sum_{\rm cyc}\frac{s_i}{s_j+s_k}
   = (s_i+s_j+s_k)\sum_{\rm cyc}\frac1{s_j+s_k}-3
   \ge \frac32 .
$$
This proves (1), including repeated indices. $\square$

## 2. Cubic tests

For a trilinear form $T$ identified with its coefficient tensor define
$$
 W(T)^2=\sup_{A\succeq0,\ \|A\|_{\rm HS}=1}
                   \langle T,A^{\otimes3}T\rangle .
$$
We take $W=0$ in dimension zero. This is a norm in positive dimension by taking a scalar multiple of the identity and using the triangle inequality for each seminorm. Rank-one choices show that $|T(v,v,v)|\le W(T)\|v\|^3$.

**Corollary 2.** The probability in Theorem 1 satisfies simultaneously
$$
 |\mathbb E_p T(Z,Z,Z)|\le
                2W(T)(\operatorname{tr}\Sigma)^{5/4}/\sqrt\kappa .   \tag{3}
$$

Indeed for $\Sigma\ne0$ use $A=\sqrt\Sigma/\sqrt{\operatorname{tr}\Sigma}$ in the definition. Apply Cauchy--Schwarz with the reciprocal weights of (1). Components outside the range of $\Sigma$ vanish in $M$. In the unit ball $\operatorname{tr}\Sigma\le1$ and $\operatorname{tr}\sqrt{\Sigma_u}\le\sqrt d$ in dimension $d$.

For the applications let $J_1,J_2,J_3$ be bounded real linear maps to $L^3$ of a probability space. If
$$
                  T(v,w,z)=\int J_1v\,J_2w\,J_3z,
$$
then $W(T)\le\prod_l\|J_l\|$. In fact, diagonalize $A$ in an orthonormal basis $e_i$ with eigenvalues $\alpha_i$. For one such map $J$ the kernel
$$
                  K(s,t)=\sum_i\alpha_i Je_i(s)Je_i(t)
$$
has third norm at most $\|J\|^2\|\alpha\|_2$. First integrate in $t$ using the operator bound, then use the triangle inequality in $L^{3/2}$ for $\sum_i\alpha_i^2 |Je_i(s)|^2$. The weighted squared tensor norm is the integral of the product of the three kernels. Apply Hölder. The triangle inequality handles sums on different probability spaces. This is the weighted form of the [cubic kernel estimate](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md).

The minimizer may put zero probability on many original labels. The next step converts the entropy cost to a partition for the original law.
