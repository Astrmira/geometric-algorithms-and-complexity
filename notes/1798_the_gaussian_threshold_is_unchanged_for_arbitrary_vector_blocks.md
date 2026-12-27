# 1798　允许任意维向量及跨坐标相关，三正号列高斯临界值不变

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [标量参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [行列式差额](1797_a_log_determinant_deficit_for_three_blocks_of_contrast_vectors.md#main) · [应用的下界](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [有理核验](../experiments/handbook_20261223/matrix_contrasts_and_vector_gaussian_bound.py) · [English proof](#english)

<a id="main"></a>

用自然对数，$h$ 表示微分熵。令 $m\ge1$，$X=(X_1,X_2,X_3)$ 和 $U$ 中每个槽取值于 $\mathbb R^m$。置
$$
 F=X_1+X_2+X_3,\quad l=\beta/3,\quad r=1-l,\quad
 c=2-5\beta/6,\quad k=1-c .
$$
考察 [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) 的连续目标
$$
 \mathcal J_\beta=h(F)+c\,h(X_1,X_2\mid F)+\beta h(U\mid X)
                -2r h(U)-\sum_{i=1}^3[r h(X_i)+l h(X_i-U)].
$$

**定理。** 在 $1.94007\le\beta\le1.94008$ 内，$4m$ 维非退化高斯律上 $\mathcal J_\beta$ 的最大值恰好为 [1766 式 (4)](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 对应标量最大值的 $m$ 倍。所有取等律除均值外的形式如下，$S_0$ 为任意 $m$ 阶正定矩阵，
$$
 \begin{gathered}
 \mathrm{Cov}(X_i)=S_0,\qquad
 \mathrm{Cov}(X_i,X_j)=\rho S_0\quad(i\ne j),\\
 U=\alpha F+Z,\qquad Z\ \text{与 }X\text{ 独立},\qquad
                         \mathrm{Cov}(Z)=z S_0 .
 \end{gathered}                                                       \tag{1}
$$
这里 $\rho,\alpha,z$ 取 1766 第 3 节中相应 $\beta$ 的参数。最优化中允许任意块间相关，未假定协方差块可以同时对角化。特别地，对
$$
        1.94007526274942999305<\beta_G<1.94007526274942999306
$$
有 $\max\mathcal J_{\beta_G}=0$。因此只靠增加高斯向量维数和改变相关性，无法把这条共用映射路线的临界值降到 $\beta_G$ 以下。这个结论不含任意非高斯律或一般四列的上界断言。

## 1　四个块的消元

写 $\mathcal L(M)=\ln\det M$。正项按 $(F,X_1,X_2,U)$ 的条件熵次序，权为 $(1,c,c,\beta)$。负项权为三个 $r$、三个 $l$ 和 $2r$，两边总权相等。在两倍目标中，对每个负项的协方差 $R$ 用
$$
 -w\mathcal L(R)=\max_{M>0}
      \{w\mathcal L(M)-mw\ln w-\mathrm{tr}(MR)+mw\}.
$$
七个矩阵记为 $A_i,B_i,D$，相应二次型为
$$
        \sum_i x_i^\top A_i x_i+\sum_i(x_i-u)^\top B_i(x_i-u)
                                      +u^\top D u .
$$
令 $K$ 为此型在 $(f,x_1,x_2,u)$ 次序下的矩阵，$x_3=f-x_1-x_2$。$K_1$ 为限在 $f=0$ 的尾块，$K_3=D+\sum B_i$ 为最后一块。

固定七个矩阵，先最大化高斯协方差。由末块向前配方，若某块的消元主元为 $H$、正项权为 $p$，则最优条件协方差是 $pH^{-1}$。具体地，用单位分块下三角变换把二次型化成这些主元的直和，变换保持逐块条件熵。每块边缘熵至少为相应条件熵，且在各新块独立时同时取等，故只需分别最大化 $p\mathcal L(R)-\mathrm{tr}(HR)$。这也说明给定七个矩阵时最优协方差唯一。

按行列式主元连乘，$2\sup\mathcal J_\beta$ 为下式的上确界，
$$
 \begin{aligned}
 m C_*+r\sum_i\mathcal L(A_i)+l\sum_i\mathcal L(B_i)+2r\mathcal L(D)
       -\mathcal L(K)+k\mathcal L(K_1)-(\beta-c)\mathcal L(K_3),        \tag{2}\\
 C_*=2c\ln c+\beta\ln\beta-3r\ln r-3l\ln l-2r\ln(2r).
 \end{aligned}
$$
对七个矩阵同时作可逆合同不改 (2)，故可设 $K_3=I$。

## 2　出现三组差分向量

令 $H_i=A_i+B_i,\ S=\sum_i B_i=I-D$。在 $(x_1,x_2,x_3,u)$ 次序下先消去前三块，坐标变换行列式绝对值为一，得
$$
     \mathcal L(K)=\sum_i\mathcal L(H_i)+\mathcal L(T),\qquad
     T=D+\sum_i(B_i-B_i H_i^{-1}B_i).
$$
在 $f=0$ 的型上先消去 $u$，从前两块组成的矩阵减去半正定矩阵。用 1797 的 $v_i$，
$$
             \mathcal L(K_1)\le
                \mathcal L\left(\sum_i v_i v_i^\top\otimes H_i\right).        \tag{3}
$$
等号恰需 $B_1=B_2=B_3$，因为与 $u$ 的交叉块为 $B_3-B_1,B_3-B_2$。

可写
$$
      B_i=S^{1/2}U_i U_i^\top S^{1/2},\qquad
      H_i=S^{1/2}U_i Q_i^{-1} U_i^\top S^{1/2},
$$
其中 $Q_i$ 是对角元 $q_a\in(0,1)$ 的对角矩阵。先取 $B_i$ 的平方根作因子，再在该因子坐标中正交对角化 $H_i$ 即得。三块 $U_i$ 满足 1797 的归一化。记该篇两个对数行列式为 $P,Q$，输入向量 $\zeta_a=-\ln q_a,\ y_a=\ln(1-q_a)$。于是 (3) 的右端为 $2\mathcal L(S)+Q(\zeta)$，且
$$
 T=D+S^{1/2}\left(\sum_a (1-q_a)u_a u_a^\top\right) S^{1/2}.
$$
取 1766 的根 $\tau\in[0.5414,0.5415]$。用权 $1-\tau,\tau$ 的对数行列式凹性，得
$$
 \mathcal L(T)\ge (1-\tau)\mathcal L(D)+\tau[\mathcal L(S)+P(y)]
               -m[(1-\tau)\ln(1-\tau)+\tau\ln\tau].
$$
代回 (2)，去掉常数 $m[C_*+(1-\tau)\ln(1-\tau)+\tau\ln\tau]$ 后，上界分成
$$
 \begin{aligned}
 &(2r-1+\tau)\mathcal L(D)+(2k-\tau)\mathcal L(I-D),                 \tag{4}\\
 &kQ(\zeta)-\tau P(y)+\sum_a[r\ln(1-q_a)+l\ln q_a].                 \tag{5}
 \end{aligned}
$$
(4) 逐特征值最大化，唯一最优 $D=d_*I$，$d_*=(2r-1+\tau)/(\beta-1)$。

## 3　平方损失压过方向间的增益

令 $t=\nabla Q(\zeta)$。由 1797 式 (2)，舍去其中非正的 $(2k-\tau)C$，(5) 至多为
$$
 -km\ln3+\sum_a\left[(r-\tfrac\tau2 t_a)\ln(1-q_a)
              +(l-k t_a)\ln q_a-\tfrac{3k}8(t_a-2/3)^2\right].
$$
写 $B(s)=r-\tau s/2,\ E(s)=l-ks$，在 $0\le s\le1$ 都为正。固定 $s$ 时两个对数项在 $q=E/(B+E)$ 处最大，最大值为
$$
      g(s)=B\ln B+E\ln E-(B+E)\ln(B+E),\qquad
      g''(s)=\frac{(kr-l\tau/2)^2}{BE(B+E)}.
$$
二阶导数递增。因此在 $s_0=2/3$ 处减去一次项后，余项除以 $(s-s_0)^2$ 的结果在 $s=1$ 最大，由带积分余项的 Taylor 公式即见。全参数区间有
$$
        9[g(1)-g(s_0)-g'(s_0)/3]<0.204,\qquad
                           3k/8>0.231 .                            \tag{6}
$$
[核验](../experiments/handbook_20261223/matrix_contrasts_and_vector_gaussian_bound.py)对 $\beta,\tau$ 的整个矩形作有理区间运算。因 $\sum t_a=2m$，一次项相加为零，(5) 至多为
$$
            -km\ln3+3m g(2/3)-0.027\sum_a(t_a-2/3)^2.               \tag{7}
$$
要取到前两项之和，必须所有 $t_a=2/3$ 且所有 $q_a=q_*=2r/(5r-\tau)$。

取 $D=d_*I,\ B_i=(1-d_*)I/3,\ H_i=B_i/q_*$。此时 (3) 取等，$t_a=2/3$，$C=0$，且 $\tau$ 的定义方程正是 $d_* /(1-\tau)=(1-d_*)(1-q_*)/\tau$。故对数行列式凹性也取等，(4)、(5) 同时取到所给上界。这组矩阵是标量最优解的直和。反向由 (3)、(4)、(7) 的取等条件，归一化后的七个矩阵必为这一组。第 1 节的唯一性及撤去公共合同变换给出 (1)。$\square$

---

<a id="english"></a>

# Arbitrary vector blocks preserve the three-positive-column Gaussian threshold

Let $X=(X_1,X_2,X_3)$, with each $X_i$ and $U$ taking values in $\mathbb R^m$, and put $F=X_1+X_2+X_3$. Use natural logarithms and differential entropy. For $l=\beta/3$, $r=1-l$, $c=2-5\beta/6$, $k=1-c$, consider
$$
 \mathcal J_\beta=h(F)+c\,h(X_1,X_2\mid F)+\beta h(U\mid X)
                  -2r h(U)-\sum_i[r h(X_i)+l h(X_i-U)] .
$$
For $1.94007\le\beta\le1.94008$ the maximum over all nondegenerate Gaussian laws in $4m$ dimensions is $m$ times the scalar maximum in [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#english). Up to translations, all maximizers have
$$
 \mathrm{Cov}(X_i)=S_0,\quad \mathrm{Cov}(X_i,X_j)=\rho S_0\ (i\ne j),
 \quad U=\alpha F+Z,\quad Z\text{ independent of }X,\quad
 \mathrm{Cov}(Z)=z S_0 ,
$$
for any positive definite $S_0$ and the scalar parameters of 1766. No simultaneous diagonalization of the input blocks is assumed. In particular $\max\mathcal J_{\beta_G}=0$ for every $m$, where $1.94007526274942999305<\beta_G<1.94007526274942999306$. This concerns the Gaussian objective for the common linear map. The non-Gaussian problem remains open.

## 1　Block elimination

Write $\mathcal L(M)=\ln\det M$. In twice the objective the conditional entropy terms in the order $(F,X_1,X_2,U)$ have weights $(1,c,c,\beta)$. The negative terms have weights $r,r,r,l,l,l,2r$, with the same sum. For each negative covariance term use
$$
 -w\mathcal L(R)=\max_{M>0}\{w\mathcal L(M)-mw\ln w-\mathrm{tr}(MR)+mw\}.
$$
Name the seven matrices $A_i,B_i,D$. Let $K$ be the matrix in $(f,x_1,x_2,u)$ of
$$
             \sum_i x_i^\top A_i x_i+\sum_i(x_i-u)^\top B_i(x_i-u)+u^\top D u ,
 \qquad x_3=f-x_1-x_2.
$$
Write $K_1$ for the trailing block at $f=0$ and $K_3=D+\sum B_i$ for the last block.

For fixed matrices, complete squares in reverse order. The unit block lower triangular change preserves all successive conditional entropies. For a pivot $H$ and weight $p$, the maximum of $p\mathcal L(R)-\mathrm{tr}(HR)$ occurs uniquely at $R=pH^{-1}$. The transformed blocks must be independent for the conditional entropies to reach the marginal ones. This gives the unique maximizing covariance for fixed dual matrices. Multiplying the pivot determinants, $2\sup\mathcal J_\beta$ is the supremum of
$$
 \begin{aligned}
 &mC_*+r\sum_i\mathcal L(A_i)+l\sum_i\mathcal L(B_i)+2r\mathcal L(D)
                -\mathcal L(K)+k\mathcal L(K_1)-(\beta-c)\mathcal L(K_3),\\
 &C_*=2c\ln c+\beta\ln\beta-3r\ln r-3l\ln l-2r\ln(2r).
 \end{aligned}
$$
By simultaneous congruence take $K_3=I$.

## 2　Reduction to contrasts

Set $H_i=A_i+B_i$ and $S=\sum B_i=I-D$. Eliminating the first three blocks in the original order $(x_1,x_2,x_3,u)$ gives
$$
     \mathcal L(K)=\sum_i\mathcal L(H_i)+\mathcal L(T),\qquad
     T=D+\sum_i (B_i-B_i H_i^{-1}B_i).
$$
The change of block coordinates has absolute determinant one. At $f=0$, eliminating $u$ subtracts a positive semidefinite term. With the three $v_i$ from [1797](1797_a_log_determinant_deficit_for_three_blocks_of_contrast_vectors.md#english),
$$
           \mathcal L(K_1)\le\mathcal L\left(\sum_i v_i v_i^\top\otimes H_i\right).
$$
Equality requires and suffices for $B_1=B_2=B_3$, since the two cross blocks are $B_3-B_1,B_3-B_2$.

Write $B_i=S^{1/2}U_iU_i^\top S^{1/2}$ and $H_i=S^{1/2}U_i Q_i^{-1} U_i^\top S^{1/2}$ with diagonal $Q_i$ having entries $q_a\in(0,1)$. This follows by factoring $B_i$ and orthogonally diagonalizing $H_i$ in the factor coordinates. The three blocks satisfy the normalization of 1797. Using its functions $P,Q$ and setting $\zeta_a=-\ln q_a$, $y_a=\ln(1-q_a)$, the last bound reads $2\mathcal L(S)+Q(\zeta)$. Also
$$
       T=D+S^{1/2}\Big(\sum_a(1-q_a)u_a u_a^\top\Big) S^{1/2}.
$$
Take the root $\tau\in[0.5414,0.5415]$ from 1766. Concavity of log determinant gives
$$
 \mathcal L(T)\ge(1-\tau)\mathcal L(D)+\tau[\mathcal L(S)+P(y)]
                 -m[(1-\tau)\ln(1-\tau)+\tau\ln\tau].
$$
Dropping the additive constant $m[C_*+(1-\tau)\ln(1-\tau)+\tau\ln\tau]$, the upper bound now consists of two parts
$$
 \begin{aligned}
 &(2r-1+\tau)\mathcal L(D)+(2k-\tau)\mathcal L(I-D),\\
 &kQ(\zeta)-\tau P(y)+\sum_a[r\ln(1-q_a)+l\ln q_a].
 \end{aligned}
$$
The first has unique maximum at $D=d_*I$, $d_*=(2r-1+\tau)/(\beta-1)$ by separate optimization of the eigenvalues.

## 3　The quadratic deficit

Set $t=\nabla Q(\zeta)$. Apply 1797 and discard $(2k-\tau)C\le0$. The second part is bounded above by
$$
 -km\ln3+\sum_a[(r-\tfrac\tau2 t_a)\ln(1-q_a)
                   +(l-k t_a)\ln q_a-\tfrac{3k}8(t_a-2/3)^2].
$$
For $0\le s\le1$ write $B=r-\tau s/2$ and $E=l-ks$, both positive. The logarithmic terms have maximum at $q=E/(B+E)$ with value
$$
 g(s)=B\ln B+E\ln E-(B+E)\ln(B+E),\qquad
 g''(s)=\frac{(kr-l\tau/2)^2}{BE(B+E)} .
$$
Since $g''$ increases, Taylor's formula with integral remainder at $s_0=2/3$ bounds the remainder divided by $(s-s_0)^2$ by its value at one. On the full parameter rectangle, [rational interval arithmetic](../experiments/handbook_20261223/matrix_contrasts_and_vector_gaussian_bound.py) gives
$$
       9[g(1)-g(s_0)-g'(s_0)/3]<0.204,\qquad 3k/8>0.231 .
$$
As $\sum t_a=2m$, the linear terms cancel. This gives the bound
$$
                 -km\ln3+3m g(2/3)-0.027\sum_a(t_a-2/3)^2 .
$$
Reaching the sum of the first two terms requires all $t_a=2/3$ and $q_a=q_*=2r/(5r-\tau)$.

Take $D=d_*I$, $B_i=(1-d_*)I/3$, $H_i=B_i/q_*$. The contrast bound is exact, $t_a=2/3$ and $C=0$. The equation for $\tau$ is precisely $d_* /(1-\tau)=(1-d_*)(1-q_*)/\tau$, so the log determinant concavity bound is also exact. This is the direct sum of the scalar optimizers. The equality conditions force these normalized dual matrices. Uniqueness in the first step and reversal of the common congruence give all maximizers as claimed. $\square$
