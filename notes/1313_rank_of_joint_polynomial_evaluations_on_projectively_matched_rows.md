# 1313　两份点坐标逐行射影相容时的多项式求值秩

2026-12-24 UTC · 手册第 2 问 · [局部交比](1309_finite_projective_templates_cover_almost_all_extremal_point_line_flags.md#inverse) · [设计矩阵的秩方法](https://arxiv.org/abs/1610.08923) · [English proof](#english)

<a id="main"></a>

## 1　秩只需随次数线性增长

给 $N$ 个标号的两份复射影平面点坐标 $P_v,P'_v$。有 $J$ 行 $S_i$，任意两行共用至多一个标号。假定每一行中两份点列各自互异、各自共线，并且从一列到另一列的给定对应由这两条射影直线之间的某个射影同构实现。各行允许选不同的同构。记最小点度为 $k>0$，最短行长为 $l$。

**定理 1。** 取正整数 $r$，$b=2r+1<l$。在每个点任取非零向量代表。对两组三个齐次变量分别为 $r,r$ 次的全部双齐次多项式在 $(P_v,P'_v)$ 求值，所得复向量空间 $\mathcal V_r\subset\mathbb C^N$ 满足
$$
               \dim \mathcal V_r\le
                       \frac{Jb}{k^2(1-b/l)^2}.                  \tag{1}
$$
在两份仿射图中求值时，分别总次数不超过 $r$ 的多项式也适用。特别地，若只有 $J=O(am^2)$ 行，每点至少在 $c m$ 行中，每行至少有 $c a$ 项，则 $r=o(a)$ 时有 $\dim\mathcal V_r=O_c(ar)$，即使 $m/a$ 极大。

<a id="scale"></a>

## 2　同时调节所有行的权重

证明更一般的线性代数引理。对每行给一个 $b$ 维子空间 $V_i\subset\mathbb C^{S_i}$，在任取 $b$ 个坐标上投影都满秩。若 $V\subseteq\mathbb C^N$ 限制在第 $i$ 行落入 $V_i$，则同样有 (1)。

令 $A_i$ 为列张成 $V_i$ 的满列秩矩阵。对 $z\in\mathbb R^N$ 用正对角矩阵 $D=\operatorname{diag}(e^{z_v/2})$，局部限制记作 $D_i$。记 $P_i(z)$ 为投影到 $D_i V_i$ 的正交投影，按零扩到全体坐标。函数
$$
    \Phi(z)=\sum_i\left[
      \log\det(A_i^*D_i^2A_i)-\frac b{|S_i|}\sum_{v\in S_i} z_v
                     \right]
$$
有全局下界。事实上按 Cauchy–Binet，每一个行列式是
$$
         \sum_{\substack{B\subset S_i\\ |B|=b}}
                  |\det A_i[B]|^2 \exp\left(\sum_{v\in B}z_v\right).
$$
所有系数为正，取指数的平均值即得下界。直接求导，$\partial_v\Phi$ 是 $\sum_i(P_i)_{vv}$ 减去所有含 $v$ 行的 $b/|S_i|$ 之和。

对任意 $\zeta>0$，在 $\Phi(z)+\zeta\sqrt{1+\|z\|_2^2}$ 的极小点，$\|\nabla\Phi(z)\|_2\le\zeta$。极小点存在，因为增加项使函数在无穷远趋于正无穷。无需各局部投影分别达到均匀对角线，只用每个标号的对角线**总和**。

<a id="bound"></a>

## 3　核维数的估计

在上述 $z$，令 $M=\sum_i(I_{S_i}-P_i(z))$，其中 $I_{S_i}$ 为坐标投影。则 $M$ 消去 $DV$，每个对角元至少为 $k(1-b/l)-\zeta$。因每个不同下标对至多属于一行，各行的非对角项支撑互不重叠。故
$$
    \|M-\operatorname{diag}M\|_F^2\le\sum_i\|P_i\|_F^2=Jb .
$$
对 $DV$ 中任一单位向量，非对角部分的作用等于负对角部分，范数至少 $k(1-b/l)-\zeta$。在一组正交归一基上求和再令 $\zeta\downarrow0$，得到引理。

最后，在一条行的两份直线上用同一对齐次参数 $(s,t)$，把行间射影同构吸收到第二条线的参数化中。双齐次式限制为 $2r$ 次二元齐次式乘每个位置自己的非零常数。全部二元单项式都能这样写，且不同参数点的任意 $2r+1$ 个求值独立。故局部空间满足引理。$\square$

<a id="english"></a>

## English proof

Let $J$ rows on $N$ labels share at most one label per pair. On each row two configurations in the complex projective plane consist of distinct collinear points, matched by a projectivity of their supporting lines, allowed to vary with the row. Write $k>0$ for minimum label degree and $l$ for minimum row size. For $b=2r+1<l$, evaluation of all bihomogeneous polynomials of bidegree $(r,r)$ on the paired points has rank at most (1). Nonzero representative vectors may be chosen arbitrarily. In affine charts the same bound covers polynomials of degree at most $r$ separately in the two groups.

More generally suppose a subspace $V$ restricts on each $S_i$ to a subspace of a $b$-space $V_i$ whose projection to any $b$ coordinates has full rank. Choose a basis matrix $A_i$ with columns spanning $V_i$. For $D=\operatorname{diag}(e^{z_v/2})$, $z\in\mathbb R^N$, let $P_i$ project orthogonally onto $D_iV_i$, extended by zero. The function $\Phi$ of Section 2 is bounded below by Cauchy–Binet and the arithmetic-geometric mean inequality, since all maximal minors are nonzero. Its derivative in $z_v$ is the sum of the corresponding projection diagonals minus $\sum_{i:v\in S_i}b/|S_i|$. At a minimum of $\Phi(z)+\zeta\sqrt{1+\|z\|_2^2}$ the gradient of $\Phi$ has norm at most $\zeta$. The added term makes the function coercive. Only the sum of the local diagonal contributions needs to be controlled.

Thus $M=\sum_i(I_{S_i}-P_i)$ annihilates $DV$ and has diagonal entries at least $k(1-b/l)-\zeta$. Each off-diagonal position is used by at most one row. The squared Frobenius norm of the off-diagonal part is at most $\sum_i\|P_i\|_F^2=Jb$. Acting on any unit vector of $DV$, this part equals the negative diagonal action. Sum on an orthonormal basis and let $\zeta$ decrease to zero. This proves (1).

For the stated geometric application parametrize the two supporting lines by the same pair of homogeneous parameters, incorporating their projectivity into the second parametrization. Bidegree $(r,r)$ restricts to binary forms of degree $2r$ with fixed nonzero rescalings per label. Every degree-$2r$ monomial is available and arbitrary $2r+1$ distinct parameters give independent evaluations. $\square$
