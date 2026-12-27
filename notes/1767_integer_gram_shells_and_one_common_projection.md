# 1767　用整数内积窄层和一次共同投影保留高斯速率

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [极值参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [投影算例](../experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py) · [English proof](#english)

<a id="main"></a>

取 1766 式 (5) 在 $\beta_G$ 处的常数，仍用自然对数。写
$$
   K=n\sqrt{2\pi e_{\rm nat}},\qquad L=K w_0^{1/4},
$$
其中 $e_{\rm nat}$ 为自然对数的底。

**定理。** 对每个充分大的整数 $n$，有整数向量四列表 $(0,B,C,Z)$。主码 $F=B+C+Z$ 区分记录，记录数和每条可用的不同平移 $U$ 数至少分别为
$$
          c_1n^{-3}(K\sqrt{f_0})^n,\qquad c_1n^{-2}\exp(nH_0).          \tag{1}
$$
各坐标绝对值为 $O(n^{3/2})$。下表是原位和减 $U$ 后的值数上界，每格容许同一个绝对常数倍。
$$
\begin{array}{c|cc}
 &\text{原位}&\text{移后}\\\hline
 0&1&\exp(nP_0)\\
 B,C &(K/L)^n &(K\sqrt y/L)^n\\
 Z &K^n &(K\sqrt y)^n
\end{array}                                                          \tag{2}
$$
这里列数固定，字母范围随 $n$ 增长。损失的对数仍只有 $O(\ln n)$。

## 1　直接在整数向量上计数

令 $\Sigma=(1-\rho)I_3+\rho\mathbf1\mathbf1^\top$。对整数 $n\times3$ 矩阵 $X=[B,C,Z]$ 取集合
$$
     \mathcal X=\{X:X^\top X/n^2=n\Sigma+O(1)\}.                        \tag{3}
$$
这里和下文表示逐项取固定常数宽度，先取足够宽的 (3)，其余上界常数可以依赖此选择。

用到的体积估计如下。给定固定正定 $j$ 阶矩阵 $A$，整数 $n\times j$ 矩阵落在任意平移的
$$
                    \|XA^{-1/2}/n\|_F^2\le jn+O(1)
$$
内的数目至多 $O((K^j\sqrt{\det A})^n)$。以每个整数点为中心加单位立方体，左边只多 $O(1)$，因为缩放后的误差范数是 $O(n^{-1/2})$。在线性换元后的区域上标准高斯密度至少 $(2\pi e_{\rm nat})^{-jn/2}\exp(-O(1))$，积分即证。

另一方面
$$
             |\mathcal X|\gtrsim n^{-3}(K^3\sqrt{\det\Sigma})^n .        \tag{4}
$$
取三列独立标准高斯。依次要求新列沿前面各正交单位方向的分量绝对值至多 $n^{-1/2}$，余下投影的模方在 $[n,n+1]$。每个小分量概率 $\gtrsim n^{-1/2}$，每个模方条件也有此下界，由自由度 $n,n-1,n-2$ 的卡方密度及 Stirling 公式即得。共六个条件，内积矩阵为 $nI+O(1)$。按该区的高斯密度上界转回体积，右乘 $\Sigma^{1/2}$ 再乘 $n$，逐项取最近整数。每个原像体积至多一，内积在除以 $n^2$ 后只变 $O(1)$，故有 (4)。

给定 $X$，另取整数向量 $U$，令 $Y=(U-\alpha F)/n$，要求
$$
            \|Y\|^2=nz+O(1),\qquad X^\top Y/n=O(1).
$$
对方差 $z$ 的球对称高斯，沿 $X$ 的三个正交方向各限制在 $[-n^{-1/2},n^{-1/2}]$，正交余量的模方在 $[nz,nz+1]$。同样的体积及取整论证给出每个 $X$ 至少 $c_2n^{-2}(K\sqrt z)^n$ 个 $U$。因而 $U$ 与各 $X_i-U$ 除以 $n$ 后的模方分别是 $nu+O(1),ny+O(1)$。各向量的坐标界也随之成立。

## 2　同主码下的两种冲突

固定 $F$。$B-F/3,C-F/3$ 两列的内积矩阵除以 $n^2$ 后是
$$
 n(1-\rho)\begin{pmatrix}2/3&-1/3\\-1/3&2/3\end{pmatrix}+O(1).
$$
主矩阵行列式为 $w_0$，故同主码的记录至多 $C_3 L^{2n}$。

固定一条记录，只看与它同主码、不同且差矩阵秩一的记录。每条差写成 $v(a,b,-a-b)$，其中 $v$ 是整数列，$(a,b)$ 本原。只需 $n^{O(1)}$ 个方向，因为可约去任意非零差行的公因子。写 $j=(a,b,-a-b)^\top$，$m=j^\top j\ge2$。对 $X'=X+vj^\top$，由 (3)
$$
           \left\|\frac{X'j}{nm}\right\|^2
                =\frac{n(1-\rho)+O(1)}m\le n(1-\rho)/2+O(1).
$$
而 $X'j/m=Xj/m+v$。所以这类记录至多
$$
 n^{O(1)}(K\sqrt{(1-\rho)/2})^n
              =n^{O(1)}(\sqrt3/2)^{n/2} L^n=o(L^n).                  \tag{5}
$$
这里必须使用指定方向的内积，只有总模方界会损失这段间隔。

## 3　共同投影及边缘大小

取素数 $p\in[C_4L^n,2C_4L^n]$，$C_4$ 为大常数。均匀独立选择模 $p$ 的线性泛函 $\lambda$ 和标量 $t$。给每条记录贴上 $(\lambda B,\lambda C)$，只用 $\lambda U=t$ 的平移。模运算仅作选择，表的所有读数仍取整数向量。

固定记录。差行列式至多 $O(n^3)$，故模 $p$ 后差秩不变。同主码的另一条记录同标签的概率为 $p^{-1}$ 或 $p^{-2}$，分别对应秩一和秩二。由 (5) 和上一节的总数上界，出现冲突的概率至多 $o(1)+C_3/C_4^2$。又各个可用 $U$ 的入选指示两两独立，均值为 $1/p$，因为 $(U,-1)$ 的任意两条不同向量模 $p$ 线性无关。期望数至少为常数乘 $n^{-2}\exp(nH_0)$，故以 $1-o(1)$ 的概率保留至少期望的一半。

对这条记录分别检查五个球。对 $B,C$ 的半径约束，取与给定向量投影相同的整数向量，期望数至多 $1+O(K^n/p)$。对 $U$ 取投影 $t$，对 $B-U,C-U$ 取相应标签减 $t$，三个期望数分别至多 $O((K\sqrt u)^n/p)$ 和两次 $O((K\sqrt y)^n/p)$，因为 $t$ 独立均匀。各自放宽足够大的常数倍，由 Markov 不等式和并集界，有一组选择使至少一半记录通过全部检查且无冲突。保留其中最多的一个标签类。由 (4) 以及 $\det\Sigma=f_0w_0$，记录数满足 (1)。该类共享全部五个投影值，$Z,Z-U$ 直接用整球计数，得到 (2)。$\square$

<a id="english"></a>

## Integer Gram shells and one common projection

[中文证明](#main) · [Parameters](1766_the_optimal_gaussian_for_the_three_positive_columns.md#english)

Use the constants (5) in 1766 at $\beta_G$ and $K=n\sqrt{2\pi e_{\rm nat}}, L=K w_0^{1/4}$. For all sufficiently large $n$ there is a table of integer vector records $(0,B,C,Z)$ with distinct sums $F$ and at least the numbers (1) of records and translations per record. Their coordinate magnitudes are $O(n^{3/2})$. The two sizes in each row of (2) bound the unshifted and shifted alphabets up to an absolute factor.

**Proof.** Impose (3) with fixed sufficiently large entrywise tolerances, where $\Sigma$ has unit diagonal and off-diagonal $\rho$. For fixed positive definite $A$ of order $j$, any translate of $\|XA^{-1/2}/n\|_F^2\le jn+O(1)$ contains $O((K^j\sqrt{\det A})^n)$ integer matrices. Adding unit cubes changes the squared norm by $O(1)$ as the scaled error is $O(n^{-1/2})$ in norm. Change variables and integrate the standard Gaussian lower bound on that ball.

For (4), take three independent standard Gaussian columns. In order, require all components along previously constructed orthonormal directions to have magnitude at most $n^{-1/2}$ and each remaining squared norm to lie in $[n,n+1]$. Each of the six conditions has conditional probability $\gtrsim n^{-1/2}$ by the normal and chi-square densities and Stirling's formula. The Gram matrix is $nI+O(1)$. Convert probability to volume by the density upper bound, right multiply by $\Sigma^{1/2}$, scale by $n$ and round. Each rounded matrix accounts for at most one unit of scaled volume and the Gram conditions survive with bounded errors. Similarly for each fixed $X$ take $Y=(U-\alpha F)/n$ of squared norm $nz+O(1)$ with $X^\top Y/n=O(1)$. Before rounding, use a spherical Gaussian of variance $z$, requiring three small components along the span of $X$ and residual squared norm in $[nz,nz+1]$. This yields at least $c_2 n^{-2}(K\sqrt z)^n$ choices of $U$. After division by $n$, the squared norms of $U,X_i-U$ are $nu+O(1),ny+O(1)$.

At fixed $F$ the scaled Gram matrix of $B-F/3,C-F/3$ equals $n$ times the matrix in Section 2 plus bounded error. Its leading matrix has determinant $w_0$, so there are at most $C_3L^{2n}$ records with that sum. For rank-one differences from a fixed record write $X'=X+vj^\top$ with $j=(a,b,-a-b)^\top$ primitive and $v$ integral. There are polynomially many $j$ by the coordinate bound. Since $m=\|j\|^2\ge2$ and $j$ is orthogonal to the all-ones vector,
$$
 \|X'j/(nm)\|^2\le n(1-\rho)/2+O(1),\qquad X'j/m=Xj/m+v .
$$
The ball estimate gives at most $n^{O(1)}(\sqrt3/2)^{n/2}L^n=o(L^n)$ such records.

Choose a prime $p\in[C_4 L^n,2C_4 L^n]$ with $C_4$ large. Choose a uniform linear functional $\lambda$ modulo $p$ and an independent uniform scalar $t$. Assign the two labels $(\lambda B,\lambda C)$ and require $\lambda U=t$. All actual table operations are integral. For a fixed record the probability of a label collision at its own sum is at most $o(1)+C_3/C_4^2$, using the rank bounds and collision probabilities $p^{-1},p^{-2}$. The minors are polynomially bounded, so ranks persist. The indicators for distinct translations are pairwise independent since any two distinct $(U,-1)$ are linearly independent modulo $p$. Their sum has mean $\gtrsim n^{-2}\exp(nH_0)$, and with probability tending to one at least half the mean survives.

For balls containing $B,C$ the expected counts with the corresponding labels of this fixed record are each at most $1+O(K^n/p)$. The uniform $t$ gives bounds $O((K\sqrt u)^n/p)$ and $O((K\sqrt y)^n/p)$ for the balls and labels of $U$ and of each of $B-U,C-U$. Apply Markov's inequality with large constant factors to these five counts. Some choice retains at least half the records passing all tests without collisions. Keep the largest common label class. By (4) and $\det\Sigma=f_0w_0$ its size meets (1). The five labels are now common and ordinary ball counts suffice for $Z,Z-U$. This gives (2). $\square$
