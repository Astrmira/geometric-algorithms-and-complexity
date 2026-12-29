# 1868　从两端及其差抽取检验方向，四阶亏损的平均变成平方和

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [临界谱](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) · [四阶变分](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#variation) · [三次检验](1869_grouping_the_weights_in_the_third_moment_of_a_critical_pairing.md#main) · [有限核验](../experiments/handbook_20261223/paired_fourth_moments_and_exact_drawings.py) · [English proof](#english)

<a id="main"></a>

在 [1842](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#finite) 的有限图中，取临界负谱空间的任意 $d$ 维子空间及标准正交基。按**原全边概率**抽一面旗，令 $f,-g$ 是基在两端的取值列。两列均值零，协方差各为 $I$。设
$$
       \rho=\delta+F_0/\log m=o(1)
$$
为该篇的谱窗宽度与密度损失之和。所有界对所选维数、子空间一致。以下的实对称张量用有序指标的 Hilbert–Schmidt 范数。

## 1　选择一份概率，使第四矩有单边界

设 $Z$ 的概率为
$$
       \frac5{18}\mathcal L(f)+\frac5{18}\mathcal L(g)
                           +\frac49\mathcal L(f-g).
$$
这里 $\mathcal L$ 表示分布，最后一项的两端在同一面旗上取值。记 $M=\mathbb E Z^{\otimes4}$，$G$ 为标准高斯第四矩，$K=M-G$。则
$$
        \|\mathbb E ZZ^\top-I\|_{\rm op}\le C\rho,\qquad
                M[u,u,u,u]\le(3+C\sqrt\rho)|u|^4.                  \tag{1}
$$

**证明。** 对固定单位列 $u$，令 $X=u^\top f,Y=u^\top g$，
$m_4=(\mathbb E X^4+\mathbb E Y^4)/2,\ c=\mathbb E X^2Y^2$。由 [1842 第 3 节](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#finite)，各固定高阶矩一致有界，$\mathbb E[Y\mid\text{左}]=X/2+O_{L^2}(\rho)$，对偶同理。立即有协方差界和
$$
           \mathbb E(X-Y)^4=-2m_4+6c+O(\rho).
$$
由该篇式 (7) 取 $P(tX)=1+tX+t^2X^2/2$ 及右端的同式。对正负 $t$ 平均，把两范数指数换为 $3/2$，改变 $O(\rho t^2)$，因为两列中心化。右边减左边的二阶系数是 $1/2-\mathbb E XY=O(\rho)$，四阶系数由该篇式 (4) 是 $(m_4+9-8c)/32$。余项一致为 $O(t^6)$，因 $P\ge1/2$，可用固定高阶矩控制至六阶导数。取 $t=\rho^{1/4}$，连同该篇的 $O(\rho^{10})$ 误差得到 $8c-m_4\le9+O(\sqrt\rho)$。因此
$$
        M[u,u,u,u]=\frac{5m_4+4(-2m_4+6c)}9+O(\rho)
                          =\frac{8c-m_4}3+O(\rho).
$$
这也说明权重的来由。$\square$

<a id="square"></a>

## 2　用同一份概率检验自身

**定理。** 对任意半正定实矩阵 $A$，$\operatorname{tr} A^2\le1$，
$$
     \boxed{\quad \|(A^{1/2})^{\otimes4}K\|_{\rm HS}^2
                        \le C\sqrt\rho+6\operatorname{tr} A^4 .\quad}    \tag{2}
$$
若已知第四矩上界为 $(3+\eta)|u|^4$，协方差误差为 $\xi\le1$，右边可换成 $C(\eta+\xi)+6\operatorname{tr}A^4$，这里 $0\le\eta\le1$。只需这两项假设。

**证明。** 另抽一份独立的 $Z'$。记 $b=\operatorname{tr}A^2,\ R=\mathbb E|AZ|^4$。用 $AZ$ 作 (1) 的检验方向，
$$
 \begin{aligned}
  \langle M,A^{\otimes4}M\rangle
        &=\mathbb E\langle Z',AZ\rangle^4\le(3+\eta)R,\\
  \langle G,A^{\otimes4}M\rangle &=3R,\\
  \langle G,A^{\otimes4}G\rangle &=3b^2+6\operatorname{tr}A^4 .
 \end{aligned}
$$
相减得到平方和至多 $3b^2-(3-\eta)R+6\operatorname{tr}A^4$。而 $R\ge(\mathbb E|AZ|^2)^2\ge(1-\xi)^2b^2$。代入即得。$\square$

特别地，$A=I/\sqrt d$ 时 $\|K\|_{\rm HS}^2\le C\sqrt\rho\,d^2+6d$。只知道每个方向的上界也够用，因为**同一份混合概率**在第一个配对中能出现两次。估计并未断言每个方向的第四矩都接近三。

## 3　怎样把平方和用回单个端点

在 $A$ 的特征基中写 $a_i\ge0$ 为其特征值。取 $z=f$ 或 $g$，写 $w_z$ 为 $A^{1/2}(zz^\top-I)A^{1/2}$ 排成的列，在对称矩阵空间用迹内积。则存在同一个自伴矩阵 $R_A$ 使
$$
 \mathbb E w_z w_z^\top\preceq\frac{18}5(2A\otimes A+R_A),
      \qquad \|R_A\|_{\rm HS}\le C(\rho^{1/4}+\|A\|_{\rm op}).       \tag{3}
$$
右边的算子限制在对称矩阵上。事实上，去掉混合概率中的其他项只会减小半正定矩阵。完整的 $\mathbb E w_Z w_Z^\top$ 与高斯情形的差是 (2) 的张量按前后两指标排成矩阵，再减去
$$
      v b_A^\top+b_A v^\top,\qquad
          v=\operatorname{vec}(A^{1/2}(\mathbb E ZZ^\top-I)A^{1/2}),
       \qquad b_A=\operatorname{vec}(A).
$$
有 $\|v\|\le C\rho$。例如用 $2a_i a_j\le a_i^2+a_j^2$ 及协方差误差每行平方和至多 $C^2\rho^2$。高斯情形按三种配对只剩 $2A\otimes A$，又 $\operatorname{tr}A^4\le\|A\|_{\rm op}^2$。于是可取上述差为 $R_A$。

---

<a id="english"></a>

# Sampling a test direction from the two endpoints and their difference

For the finite graph in [1842](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#english), take an orthonormal basis of any $d$-dimensional subspace of the critical negative spectral window. Sample a flag from the **original full edge law**. Write $f,-g$ for the columns of basis values at the two ends. Both columns have mean zero and covariance $I$. Use the error $\rho=\delta+F_0/\log m=o(1)$ of that note. All constants are uniform in the dimension and the subspace. The Hilbert–Schmidt norm counts ordered indices.

## 1. A one-sided fourth moment bound

Choose a random column with law
$$
       \mathcal L(Z)=\tfrac5{18}\mathcal L(f)+\tfrac5{18}\mathcal L(g)
                           +\tfrac49\mathcal L(f-g).
$$
The last term uses both ends of the same flag. Put $M=\mathbb E Z^{\otimes4}$ and let $G$ be the standard Gaussian fourth moment. Write $K=M-G$. We have
$$
        \|\mathbb E ZZ^\top-I\|_{\rm op}\le C\rho,\qquad
                M[u,u,u,u]\le(3+C\sqrt\rho)|u|^4.                  \tag{1}
$$

**Proof.** For a fixed unit $u$ let $X=u^\top f,Y=u^\top g$, $m_4=(\mathbb E X^4+\mathbb E Y^4)/2,\ c=\mathbb E X^2Y^2$. By [1842, Section 3](1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#english), all fixed moments are bounded uniformly and $\mathbb E[Y\mid\text{left}]=X/2+O_{L^2}(\rho)$, with the dual statement as well. This gives the covariance estimate and
$$
           \mathbb E(X-Y)^4=-2m_4+6c+O(\rho).
$$
Use (7) of that note with $P(tX)=1+tX+t^2X^2/2$ and its counterpart on the right. Average over the two signs of $t$. Replacing the exponents by $3/2$ costs $O(\rho t^2)$ by centering. In the right side minus the left, the quadratic coefficient is $1/2-\mathbb E XY=O(\rho)$. Formula (4) there gives the fourth coefficient $(m_4+9-8c)/32$. The remainder is $O(t^6)$ since $P\ge1/2$ and fixed moments bound the derivatives through order six. Take $t=\rho^{1/4}$. Including the $O(\rho^{10})$ error gives $8c-m_4\le9+O(\sqrt\rho)$. The chosen weights yield
$$
        M[u,u,u,u]=\frac{5m_4+4(-2m_4+6c)}9+O(\rho)
                          =\frac{8c-m_4}3+O(\rho).
 \qquad\square
$$

## 2. Testing the law against itself

**Theorem.** For every real positive semidefinite $A$ with $\operatorname{tr}A^2\le1$,
$$
     \boxed{\quad \|(A^{1/2})^{\otimes4}K\|_{\rm HS}^2
                        \le C\sqrt\rho+6\operatorname{tr} A^4 .\quad}    \tag{2}
$$
More generally, a fourth moment upper bound of $(3+\eta)|u|^4$ and covariance error $\xi$ suffice for the bound $C(\eta+\xi)+6\operatorname{tr}A^4$, where $0\le\eta,\xi\le1$.

**Proof.** Take an independent copy $Z'$. Write $b=\operatorname{tr}A^2,\ R=\mathbb E|AZ|^4$. Test (1) in direction $AZ$. Then
$$
 \begin{aligned}
  \langle M,A^{\otimes4}M\rangle
        &=\mathbb E\langle Z',AZ\rangle^4\le(3+\eta)R,\\
  \langle G,A^{\otimes4}M\rangle &=3R,\\
  \langle G,A^{\otimes4}G\rangle &=3b^2+6\operatorname{tr}A^4 .
 \end{aligned}
$$
The squared norm is at most $3b^2-(3-\eta)R+6\operatorname{tr}A^4$. Now use $R\ge(\mathbb E|AZ|^2)^2\ge(1-\xi)^2b^2$. $\square$

In particular $A=I/\sqrt d$ gives $\|K\|_{\rm HS}^2\le C\sqrt\rho\,d^2+6d$. The same mixture occurs twice in the first pairing. This is why a one-sided bound suffices. Individual directions may have a substantial fourth moment deficit.

## 3. Returning to one endpoint

In an eigenbasis of $A$, write $a_i\ge0$ for its eigenvalues. Take $z=f$ or $g$ and let $w_z$ be the vectorization of $A^{1/2}(zz^\top-I)A^{1/2}$ with the trace inner product. One self-adjoint $R_A$ works for both ends in
$$
 \mathbb E w_z w_z^\top\preceq\frac{18}5(2A\otimes A+R_A),
      \qquad \|R_A\|_{\rm HS}\le C(\rho^{1/4}+\|A\|_{\rm op}).       \tag{3}
$$
Restrict to symmetric matrices. Dropping terms from the mixture only decreases the positive semidefinite second moment. For the whole mixture $\mathbb E w_Z w_Z^\top$, subtract its Gaussian counterpart. The difference is the tensor of (2) flattened in pairs of indices, minus
$$
      v b_A^\top+b_A v^\top,\qquad
          v=\operatorname{vec}(A^{1/2}(\mathbb E ZZ^\top-I)A^{1/2}),
       \qquad b_A=\operatorname{vec}(A).
$$
Here $\|v\|\le C\rho$ by $2a_i a_j\le a_i^2+a_j^2$ and the bound $C^2\rho^2$ on the squared norm of each row of the covariance error. The Gaussian pairings leave $2A\otimes A$. Take the difference as $R_A$ and use $\operatorname{tr} A^4\le\|A\|_{\rm op}^2$.
