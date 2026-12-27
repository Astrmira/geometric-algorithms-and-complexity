# 1770　只固定四个内积读数，保留投影费用中的多项式因子

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [临界参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [完整内积窄层](1767_integer_gram_shells_and_one_common_projection.md#main) · [English proof](#english)

<a id="main"></a>

沿用 1766、1767 的 $K=n\sqrt{2\pi e_{\rm nat}}, L=Kw_0^{1/4}$。对所有充分大的 $n$，可取整数向量表 $(0,B,C,Z)$，使 $F=B+C+Z$ 区分记录，坐标绝对值为 $O(n^{3/2})$，记录数和每条记录的平移数分别为
$$
        S_*\asymp n^{-1/2}(K\sqrt{f_0})^n,\qquad
        M_*\asymp n^{-5/4}\exp(nH_0).                               \tag{1}
$$
各位置的值数上界如下，每格允许固定常数倍。$U$ 为平移。
$$
 \begin{array}{c|cc}
       &\text{原位}&\text{移后}\\\hline
 0     &1 & n^{1/4}\exp(nP_0)\\
 B,C   &n^{1/4}(K/L)^n&n^{1/4}(K\sqrt y/L)^n\\
 Z     &n^{-1/2}K^n&n^{-1/2}(K\sqrt y)^n
 \end{array}                                                         \tag{2}
$$
另外，遍历所有记录、平移及 $D\in\{0,1\}^n$，有
$$
            |\{2Z+D-U\}|\lesssim 2^n n^{-1/2}(K\sqrt y)^n .           \tag{3}
$$

## 1　内积矩阵的局部体积

固定 $j\le3$、非负整数 $s$ 和正定 $j$ 阶矩阵 $A$。取 $n-s$ 行互相独立、行协方差为 $A$ 的中心高斯矩阵 $Y$。对任一固定紧盒，充分大 $n$ 时，
$$
                         (Y^\top Y-nA)/\sqrt n
$$
在该盒上相对对称矩阵上三角元的密度有正常数上下界。右乘固定可逆矩阵后只需证 $A=I$。逐列正交化得到上三角因子 $R$，对角以上各元为独立标准正态，对角元为独立的 $\chi_{n-s-i+1}$，两组独立。这由每一步在此前各单位方向及其正交补上分解可见。由密度公式及 Stirling 公式，$R-\sqrt n I$ 在固定紧盒上有上述密度界。对 $T=R-\sqrt n I$，所需换元为
$$
                       T\mapsto T+T^\top+T^\top T/\sqrt n .
$$
逆像在固定紧盒内，由正对角三角分解在 $I$ 附近的光滑性即得。Jacobian 一致趋向可逆线性映射的行列式，故命题成立。

令 $X=[B,C,Z],\ X'=X/n,\ F'=F/n$，$\Sigma$ 为 1767 的等相关矩阵。现在只要求
$$
 \|X'_i\|^2=n+O(1),\quad\|F'\|^2=n f_0+O(1),\quad
                         X'^\top X'=n\Sigma+O(\sqrt n).              \tag{4}
$$
各宽度取固定的大常数倍。前四条是对称矩阵上的四个独立线性条件。在上述标准化盒内给出体积至少常数乘 $n^{-2}$ 的部分。又 $\Sigma^{-1}$ 是 $I$ 与全一矩阵的线性组合，故在此区域高斯密度为 $(2\pi e_{\rm nat})^{-3n/2}(\det\Sigma)^{-n/2}\exp(O(1))$。先取较小宽度，放大 $n$ 后舍入，和 1767 一样只引入 $O(1)$ 内积误差。由此至少有
$$
                     c_1 n^{-2}(K^3\sqrt{\det\Sigma})^n             \tag{5}
$$
个整数三元组。

## 2　沿给定的总和切片

固定 $F$。将 $(B-F/3,C-F/3)/n$ 的两列记为 $Y_1,Y_2$，写 $Y_3=-Y_1-Y_2$。前两列的内积矩阵为 $nA+O(\sqrt n)$，其中
$$
                 A=(1-\rho)\begin{pmatrix}2/3&-1/3\\-1/3&2/3\end{pmatrix}.
$$
考虑在整数对 $(B,C)$ 上加单位立方体后的连续区域，(4) 仍成立，允许加大固定常数。前两列沿 $F'$ 单位方向的分量为 $O(1)$，因为 $\langle Y_i,F'\rangle=O(\sqrt n)$。固定这两个分量，则三式 $\|Y_i+F'/3\|^2=n+O(1)$ 把正交补内两列的三个内积都限制到长 $O(1)$ 的区间，第三式给出交叉项。由第 1 节取 $s=1$，协方差 $A$ 的高斯测度至多 $O(n^{-3/2})$。这里沿指定方向和正交补的分量独立，可直接对前两分量积分。

另一方面
$$
 \operatorname{tr}(A^{-1}Y^\top Y)
  =(1-\rho)^{-1}\sum_{i=1}^3\|Y_i\|^2=2n+O(1),
 \qquad Y=[Y_1,Y_2].
$$
由密度下界转回体积，固定主码的记录数至多 $C_2n^{-3/2}L^{2n}$。对于秩一冲突，1767 式 (5) 的半径模方上界仅从 $n(1-\rho)/2+O(1)$ 增至 $n(1-\rho)/2+O(\sqrt n)$。多出 $\exp(O(\sqrt n))$ 仍被 $(\sqrt3/2)^{n/2}$ 吸收。

## 3　把平移中心沿三列的张成空间稍作调整

写 $R=U/n-\alpha F'$。要求
$$
 \|R\|^2=nz+O(1),\qquad
 \langle X'_i,R\rangle=-\alpha\!\left(\langle X'_i,F'\rangle-\|F'\|^2/3\right)+O(1).
$$
三个目标之和为零，各为 $O(\sqrt n)$。因为 $X'$ 的最小奇异值为 $\Omega(\sqrt n)$，在其张成空间中存在范数 $O(1)$ 的精确目标。以该点为中心，在此三维空间中给各正交坐标取宽 $n^{-1/2}$，并令正交余量的模方在 $[nz,nz+1]$。用 1767 的高斯体积和取整法，每条仍有至少 $c_3n^{-2}(K\sqrt z)^n$ 个 $U$。所得 $U/n$ 模方为 $nu+O(1)$，与每个 $X'_i$ 的内积为 $n\alpha f_0/3+O(1)$。

取素数 $p\asymp n^{-3/4}L^n$，比例常数充分大。用 1767 第 3 节的共同线性泛函和独立平移标签。上节的两个冲突上界分别除以 $p^2,p$ 后总和可任意小。把 (5) 除以常数乘 $p^2$，把可用平移数除以常数乘 $p$，得到 (1)，按需截断。各边缘球的计数用
$$
 \#\{x\in\mathbb Z^n:\|x/n\|^2\le n\sigma^2+O(1)\}
                      \lesssim n^{-1/2}(K\sigma)^n
$$
即可。它由加单位立方体、球体积公式及 Stirling 公式得到。将五个有标签的边缘用 1767 的期望和 Markov 估计，得到 (2)。最后 $(2Z+D-U)/n$ 的模方为 $n(4+u-4\alpha f_0/3)+O(1)$，因为 $\|D/n\|\le n^{-1/2}$。由 $4+u-4\alpha f_0/3<4y$ 及同一球估计得 (3)。$\square$

<a id="english"></a>

## Four thin Gram conditions and the polynomial cost of projection

[中文证明](#main) · [Original shell argument](1767_integer_gram_shells_and_one_common_projection.md#english)

With the parameters of 1766 and $K=n\sqrt{2\pi e_{\rm nat}}, L=Kw_0^{1/4}$ there are integer vector tables $(0,B,C,Z)$ satisfying (1)–(3). The sums $F=B+C+Z$ distinguish records. Each record has $M_*$ translations, and all coordinates have magnitude $O(n^{3/2})$.

**Proof.** For fixed $j\le3$, fixed nonnegative $s$ and an $(n-s)\times j$ matrix $Y$ with independent centered Gaussian rows of positive definite covariance $A$, the density of $(Y^\top Y-nA)/\sqrt n$ on each fixed compact box of symmetric matrices is bounded above and below by positive constants for large $n$. Reduce to $A=I$. In the triangular factor of column orthogonalization the entries above the diagonal are standard normal and the diagonal entries are $\chi_{n-s-i+1}$, all independent by successive orthogonal projections. After subtracting $\sqrt n I$ the required density bounds follow from Stirling's formula. The map from the centered factor $T$ to the normalized Gram matrix is $T+T^\top+T^\top T/\sqrt n$. Inverse images stay bounded by smoothness of Cholesky factorization near the identity and the Jacobian tends to that of an invertible linear map.

Use $X=[B,C,Z], X'=X/n,F'=F/n$ and the equicorrelation matrix $\Sigma$ in (4). Only four independent linear conditions on the Gram matrix have constant width. In the normalized box they occupy volume $\gtrsim n^{-2}$. Since $\Sigma^{-1}$ is a linear combination of the identity and the all-ones matrix, the log density differs from its value at the central Gram matrix by $O(1)$. Scale by $n$ and round as in 1767 to get (5).

At fixed $F$, put $Y_i=X'_i-F'/3$, so $Y_3=-Y_1-Y_2$. The first two columns have Gram matrix $nA+O(\sqrt n)$ with $A$ as in Section 2. The same bounds hold after adding unit cubes in the original integer coordinates with slightly larger tolerances. Their components along the unit vector of $F'$ are bounded. Fix these two components. The three constraints on $\|Y_i+F'/3\|^2$ specify all three residual Gram entries to constant width. The density bound with $s=1$ gives Gaussian probability $O(n^{-3/2})$ in the orthogonal complement. For $Y=[Y_1,Y_2]$ we have $\operatorname{tr}(A^{-1}Y^\top Y)=\sum_i\|Y_i\|^2/(1-\rho)=2n+O(1)$. Integration and the Gaussian density lower bound give $O(n^{-3/2} L^{2n})$ records per sum. The rank-one estimate in 1767 only acquires a factor $\exp(O(\sqrt n))$, absorbed by the strict exponential gap.

For $R=U/n-\alpha F'$ prescribe its three inner products as in Section 3. The targets sum to zero and are $O(\sqrt n)$, so the required component in the column span has bounded norm by the smallest singular value of $X'$. Use windows of width $n^{-1/2}$ around its three orthonormal coordinates and require residual squared length in $[nz,nz+1]$. Volume comparison and rounding leave $\gtrsim n^{-2}(K\sqrt z)^n$ choices. The squared norm of $U/n$ and its inner products with $X'_i$ equal $nu+O(1)$ and $n\alpha f_0/3+O(1)$ respectively.

Apply the common projection and independent translation label of 1767 with prime $p\asymp n^{-3/4}L^n$ and large constant. The two collision bounds divided by $p^2,p$ are small. Dividing (5) by a constant times $p^2$ and the translation count by a constant times $p$ gives (1). For (2) use the same marginal tests with the ball estimate in Section 3, including its $n^{-1/2}$ factor from Stirling's formula. Finally $(2Z+D-U)/n$ has squared norm $n(4+u-4\alpha f_0/3)+O(1)$, with the leading coefficient strictly less than $4y$. This proves (3). $\square$
