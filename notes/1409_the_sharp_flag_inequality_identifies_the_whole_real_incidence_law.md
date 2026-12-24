# 1409　临界实点线测度的完整分布

2026-12-24 UTC · 手册第 2 问 · [实关联的绝对连续性](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md) · [Christ 定理 1.1–1.2](https://arxiv.org/pdf/1106.0719#page=2) · [English proof](#english)

<a id="main"></a>

## 1　从绝对连续到唯一分布

在实射影平面上用单位列 $x,y$ 表示点与线的法向，各自忽略正负号。令 $\sigma$ 是旋转不变的点概率测度，也用于对偶平面。记
$$
 \mathcal F=\{(x,y):x^\top y=0\},\qquad
 \lambda_0=\text{在 }\mathcal F\text{ 上旋转不变的概率测度}.
$$
也就是先取均匀的 $x$，再取 $x^\perp$ 中均匀的射影方向 $y$。

**定理 1。** 概率测度 $\lambda$ 支承在 $\mathcal F$ 上，点线边缘 $\mu,\nu$ 均无原子。若对任意非负有界可测函数
$$
              \int f(x)g(y)\,d\lambda
                    \le \|f\|_{L^{3/2}(\mu)}\|g\|_{L^{3/2}(\nu)},       \tag{1}
$$
则 $\lambda$ 是 $\lambda_0$ 在一次共同射影变换下的像，点变换为 $A$ 时线变换为 $A^{-\top}$。若还满足 $\int xx^\top d\mu=I/3$，则 $\lambda=\lambda_0$。这些分布全都满足 (1)。

只假设有常数的集合矩形估计时，[974 推论 2](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md) 给出绝对连续性。本篇要用常数为一的**函数**估计。在有限表上取得逼近 (1) 的权重是另一步。采用这一指数的动机见 [Tidor 链接的证明稿，第 1–2 节](https://hexagonmath.org/2612.06239v1)。这里不调用其中的结构定理。

<a id="radon"></a>

## 2　均匀分布下的锐不等式

用 $x=[z:1]$，$y=[n:-t]$，其中 $z\in\mathbb R^2$，$n=(\cos\theta,\sin\theta)$，$0\le\theta<\pi$。关联时写 $z=tn+s n^\perp$。两边缘和联合分布的坐标式分别为
$$
 \frac{dz}{2\pi(1+|z|^2)^{3/2}},\quad
 \frac{d\theta\,dt}{2\pi(1+t^2)^{3/2}},\quad
 \frac{d\theta\,dt\,ds}{2\pi^2(1+t^2)(1+|z|^2)} .
$$
最后一式由给定直线时的均匀角度换元得到。于是 (1) 在 $\lambda_0$ 下正是二维 Radon 端点不等式，对应平面函数为 $f([z:1])/(1+|z|^2)$，直线函数为 $g([n:-t])/(1+t^2)$。由 [Christ 定理 1.1 和 1.2](https://arxiv.org/pdf/1106.0719#page=2)，$f=1$ 达到最优算子范数，其条件平均为常数一，故此概率归一化下最佳常数是一。对非零非负取等对，第一函数必为正定二次型在单位球上之倒数的常数倍。确实仿射图中分母为 $1+|\phi(z)|^2$，$\phi$ 为可逆仿射变换。第二函数由 Hölder 取等唯一确定至常数倍。

对正定矩阵 $S$ 记
$$
 F_S(x)=\frac{(\det S)^{1/3}}{x^\top Sx},\quad
 G_S(y)=F_{S^{-1}}(y),\quad
 P_S=F_S^{3/2}.
$$
归一到各自范数为一的非负取等对恰为 $F_S,G_S$。验证存在性时令 $S=A^\top A$。变换 $(x,y)\mapsto([Ax],[A^{-\top}y])$ 对 $\lambda_0$ 的雅可比为
$$
                     |Ax|^{-2}|A^{-\top}y|^{-2}=F_S(x)G_S(y).         \tag{2}
$$
点的面积雅可比为 $|\det A|/|Ax|^3=P_S(x)$。线法向限制在 $x^\perp$ 上，二维面积因子为 $|Ax|/|\det A|$，再除以 $|A^{-\top}y|^2$ 就是角度雅可比。相乘即 (2)。故 (2) 的密度对应逆变换作用于均匀分布，两边缘密度为 $P_S,P_{S^{-1}}$。

<a id="localize"></a>

## 3　用各向异性的等号函数测量一个关联

由 (1) 的示性函数版本和 974 得 $d\lambda=r\,d\lambda_0$，写 $d\mu=p\,d\sigma,\ d\nu=q\,d\sigma$。取 $A_\delta=\operatorname{diag}(\delta,1,\delta^{-1})$，$S_\delta=A_\delta^\top A_\delta$。按 (2)，$F_{S_\delta}G_{S_\delta}\lambda_0$ 在 $\delta\downarrow0$ 时集中到 $(e_1,e_3)$，两边缘相应集中。事实上对几乎所有原始关联，施加逆变换后有这个极限。

将这组三个概率核同时转动 $U\in SO(3)$。对任意 $L^1$ 密度，与转动核的积分在 $U$ 的 Haar 概率下 $L^1$ 收敛到该密度在转动中心处的值。连续函数由紧性一致收敛，一般函数由连续逼近，因为对旋转平均后核恢复原均匀测度。这避免要求任意偏心率小邻域都有逐点微分定理。

对每个 $U$ 将转动后的 $F,G$ 代入 (1)。取一条让三个积分同时几乎处处收敛的子列，得到 $r(x,y)\le p(x)^{2/3}q(y)^{2/3}$，$\lambda_0$ 几乎处处成立。现在
$$
 1=\int r\,d\lambda_0\le\int p^{2/3}q^{2/3}\,d\lambda_0\le1 ,
$$
末项用第 2 节，必要时单调截断。两步均取等，故 $r=F_SG_S$。反过来，均匀律下的不等式在可逆射影换元下保持。

最后若点二阶矩等于 $I/3$，在 $S$ 的特征基中，若 $\lambda_i(S)>\lambda_j(S)$，则交换两个坐标配对积分可见 $\int(x_i^2-x_j^2)P_S\,d\sigma<0$。所以各特征值相等。$\square$

<a id="english"></a>

## English proof

On real projective flags $x^\top y=0$ use unit representatives modulo sign, with $y$ the line normal. Denote the rotationally invariant probability by $\lambda_0$ and its two marginals by $\sigma$. If a flag probability with nonatomic marginals satisfies (1) with constant one, it is a common projective image of $\lambda_0$. In point isotropic coordinates it equals $\lambda_0$.

In the chart $x=[z:1]$, $y=[n:-t]$ with $n$ a unit normal of angle in $[0,\pi)$, the joint density with $z=tn+s n^\perp$ is the third formula of Section 2. Thus the uniform inequality is the plane Radon endpoint bound, with function $f([z:1])/(1+|z|^2)$ on the plane and $g([n:-t])/(1+t^2)$ on lines. Christ's Theorems 1.1 and 1.2 give optimality of the constant function on projective space and uniqueness up to a reciprocal positive definite quadratic form and a scalar. The constant function has constant average one. For $S=A^\top A$, the point Jacobian of $A$ is $P_S$. On the pencil the normal map of $A^{-\top}$ has angular Jacobian $|Ax|/(|\det A||A^{-\top}y|^2)$. Their product is $F_S G_S$. Both functions have unit norm and attain equality. The second is uniquely determined by the first by equality in Hölder.

By the indicator estimate and Note 974 the law has density $r$ with marginal densities $p,q$. For $A=\operatorname{diag}(\delta,1,\delta^{-1})$ the probability $F_S G_S\lambda_0$ concentrates at $(e_1,e_3)$ as $\delta$ tends to zero, by applying the inverse projectivity to a random flag. Its marginals concentrate as well. Rotate all three kernels by the same Haar rotation. Integrals against any integrable density converge in mean over rotations to evaluation at the rotated center. This follows by continuous approximation since averaging the rotated probability kernels recovers the invariant measure. Apply (1) to the two rotated functions and pass to a common almost everywhere convergent subsequence. This gives $r\le p^{2/3}q^{2/3}$. Integrating and using the uniform sharp bound forces equality throughout. The law has density $F_S G_S$ for a single positive definite $S$. Unequal eigenvalues give oppositely ordered unequal second moments by swapping coordinates under the integral. This proves the balanced assertion.
