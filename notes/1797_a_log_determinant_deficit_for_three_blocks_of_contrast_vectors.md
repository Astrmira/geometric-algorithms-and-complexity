# 1797　三组向量的差分行列式与列权偏差

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [标量极值](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [任意维高斯](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [核验](../experiments/handbook_20261223/matrix_contrasts_and_vector_gaussian_bound.py) · [English proof](#english)

<a id="main"></a>

设 $U=[U_1\ U_2\ U_3]$，其中三块均为 $m\times m$ 实可逆矩阵，$UU^\top=I$。按 $a=(i,j)$ 编号列 $u_a=U_i e_j$。取
$$
     v_1=(1,0)^\top,\quad v_2=(0,1)^\top,\quad v_3=(-1,-1)^\top,
                      \qquad b_a=v_i\otimes u_a .
$$
用自然对数。对 $z\in\mathbb R^{3m}$ 写
$$
    P(z)=\ln\det\sum_a e^{z_a}u_a u_a^\top,\qquad
    Q(z)=\ln\det\sum_a e^{z_a}b_a b_a^\top .
$$

**引理。** 在任一点 $z$ 取 $t=\nabla Q(z)$，则 $0\le t_a\le1,\ \sum t_a=2m$。令
$$
                       C=\inf_x\{P(x)-\tfrac12 t\cdot x\}.
$$
有 $-\infty<C\le0$ 且
$$
 \boxed{\displaystyle
          Q(z)-t\cdot z\ \le\ 2C-m\ln3
                   -\tfrac38\sum_a(t_a-2/3)^2 .}                   \tag{1}
$$
特别地，对 $0<\tau<2k$ 及任意 $y$，
$$
 \begin{aligned}
     kQ(z)-\tau P(y)\le{}&
        k\,t\cdot z-\tfrac\tau2 t\cdot y-km\ln3
           -\tfrac{3k}{8}\sum_a(t_a-2/3)^2+(2k-\tau)C.             \tag{2}
 \end{aligned}
$$
三块可以有完全不同的奇异方向。最后的平方项在下一篇中吸收每个方向单独选择参数所产生的增益。

## 1　先在同一权下比较

任取 $x$。置 $S=\sum e^{x_a}u_a u_a^\top$，$\widehat u_a=e^{x_a/2}S^{-1/2}u_a$，按原分块组成 $\widehat U_i$，并记 $M_i=\widehat U_i\widehat U_i^\top$。这时 $\sum M_i=I$，且
$$
        Q(x)-2P(x)=\ln\det\sum_{i=1}^3 v_i v_i^\top\otimes M_i .
$$
取夹角 $2\pi/3$ 的三个单位向量，辐角为 $\theta_i=2\pi(i-1)/3$。把 $v_i$ 同时变为这三个向量的线性变换行列式为 $\sqrt3/2$。作这一变换并将矩阵乘二，所得为
$$
 I_{2m}+G,\qquad
 G=\begin{pmatrix}B&E\\E&-B\end{pmatrix},\quad
 B=\sum_i \cos(2\theta_i)M_i,\quad E=\sum_i \sin(2\theta_i)M_i.
$$
因此 $\ln\det(I_{2m}+G)=Q(x)-2P(x)+m\ln3$。分块旋转 $(s,t')\mapsto(-t',s)$ 与 $G$ 反交换，故特征值为 $\pm\sigma_j$，$0\le\sigma_j<1$。有
$$
 \begin{aligned}
 \ln\det(I_{2m}+G)
  &\le-\sum_j \sigma_j^2=-\mathrm{tr}(B^2+E^2)\\
  &=-\tfrac32\sum_i\|M_i-I/3\|_F^2\\
  &\le-\tfrac32\sum_a(\|\widehat u_a\|^2-1/3)^2.                  \tag{3}
 \end{aligned}
$$
第二行只用两种方向内积 $1,-1/2$。最后一行先把每块的 $\widehat U_i\widehat U_i^\top$ 换成具有相同谱的 $\widehat U_i^\top\widehat U_i$，再只取对角平方。此步用到三块都是方阵。由行列式求导，$\|\widehat u_a\|^2=\partial_a P(x)$。

## 2　把两组列权对齐

用 Cauchy–Binet 展开可知 $P,Q$ 都是非负系数指数和的对数，指数向量为大小 $m,2m$ 的子集指示向量。故二者凸，梯度是相应指示向量的均值。这给出 $t$ 的范围。$P$ 的 Hessian 是协方差矩阵，算子范数至多 $m$。

由凸性及 (3)，对任意 $x$ 有
$$
 \begin{aligned}
 Q(z)-t\cdot z&\le Q(x)-t\cdot x\\
  &\le 2(P(x)-t\cdot x/2)-m\ln3
                 -\tfrac32\sum_a(\partial_aP(x)-1/3)^2 .            \tag{4}
 \end{aligned}
$$
这就给出 $C>-\infty$，又 $P(0)=0$。取趋向下确界的序列 $x_s$。由于 Hessian 上界，沿负梯度走步长 $1/m$ 至少降低梯度模方的 $1/(2m)$ 倍，故 $\nabla P(x_s)\to t/2$。在 (4) 中取极限得 (1)。再用 $P(y)\ge C+t\cdot y/2$ 得 (2)。整个论证允许下确界无法在有限点达到。$\square$

---

<a id="english"></a>

# A log determinant deficit for three blocks of contrast vectors

Let $U=[U_1\ U_2\ U_3]$ consist of three invertible real $m\times m$ blocks, with $UU^\top=I$. Index the columns by $a=(i,j)$ and write $u_a=U_i e_j$. Put $v_1=(1,0)^\top$, $v_2=(0,1)^\top$, $v_3=(-1,-1)^\top$ and $b_a=v_i\otimes u_a$. Define
$$
 P(x)=\ln\det\sum_a e^{x_a}u_au_a^\top,\qquad
 Q(x)=\ln\det\sum_a e^{x_a}b_ab_a^\top .
$$
At any $z$ set $t=\nabla Q(z)$. Then $0\le t_a\le1$, $\sum t_a=2m$ and $C=\inf_x(P(x)-t\cdot x/2)$ is finite and nonpositive. We claim
$$
          Q(z)-t\cdot z\le 2C-m\ln3-\tfrac38\sum_a(t_a-2/3)^2 .
$$
In particular for $0<\tau<2k$,
$$
 kQ(z)-\tau P(y)\le k\,t\cdot z-\tfrac\tau2t\cdot y-km\ln3
                      -\tfrac{3k}8\sum_a(t_a-2/3)^2+(2k-\tau)C.
$$

Fix $x$ and normalize the columns by $\widehat u_a=e^{x_a/2}S^{-1/2}u_a$, where $S=\sum_a e^{x_a}u_au_a^\top$. For the resulting blocks let $M_i=\widehat U_i\widehat U_i^\top$. Their sum is the identity and
$$
       Q(x)-2P(x)=\ln\det\sum_i v_i v_i^\top\otimes M_i .
$$
Send the three $v_i$ to unit vectors at angles $\theta_i=2\pi(i-1)/3$ by a common linear map of determinant $\sqrt3/2$. After congruence and multiplication by two the matrix is $I_{2m}+G$ with
$$
 G=\begin{pmatrix}B&E\\E&-B\end{pmatrix},\qquad
 B=\sum_i\cos(2\theta_i)M_i,\qquad E=\sum_i\sin(2\theta_i)M_i .
$$
It follows that $\ln\det(I_{2m}+G)=Q(x)-2P(x)+m\ln3$. The quarter turn $(s,t')\mapsto(-t',s)$ anticommutes with $G$. Thus its eigenvalues occur in pairs $\pm\sigma_j$, with $0\le\sigma_j<1$. Consequently
$$
 \begin{aligned}
 Q(x)-2P(x)+m\ln3
    &\le-\sum_j\sigma_j^2=-\mathrm{tr}(B^2+E^2)\\
    &=-\tfrac32\sum_i\|M_i-I/3\|_F^2
     \le-\tfrac32\sum_a(\partial_a P(x)-1/3)^2 .
 \end{aligned}
$$
The three doubled directions have pairwise inner product $-1/2$. For the last step use the equal spectra of $\widehat U_i\widehat U_i^\top$ and $\widehat U_i^\top\widehat U_i$ and keep the squared diagonal entries of the centered latter matrices. Each diagonal entry before centering equals $\|\widehat u_a\|^2=\partial_a P(x)$.

Cauchy–Binet expresses $P,Q$ as logarithms of exponential sums with nonnegative coefficients. The exponent vectors indicate subsets of size $m$ and $2m$ respectively. The functions are convex, the gradients average these vectors and the Hessian of $P$ is a covariance matrix with norm at most $m$. In particular $t$ has the claimed range. For every $x$,
$$
 Q(z)-t\cdot z\le Q(x)-t\cdot x
 \le 2(P(x)-t\cdot x/2)-m\ln3-\tfrac32\sum_a(\partial_a P(x)-1/3)^2.
$$
This bounds $C$ below, while $P(0)=0$. On any minimizing sequence for $P(x)-t\cdot x/2$, the gradients of this function tend to zero, since a negative gradient step of length parameter $1/m$ decreases the value by at least the squared gradient norm divided by $2m$. Taking the limit gives the claim. The second bound follows from $P(y)\ge C+t\cdot y/2$. $\square$
