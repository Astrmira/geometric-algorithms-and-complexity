# 2311　少量二次条件的消元，两组变量只用到一块小矩形

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2092](2092_cubic_moments_and_the_number_of_two_by_two_blocks_in_a_local_obstruction.md) · [有限核验](../experiments/handbook_20261223/quadratic_stationarity_parametric_vertices_and_flag_predictions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只留乘子个数决定的坐标次数

这里给出一个直接的有理系数消元。少量二次式的算法背景可参见 [Grigoriev 与 Pasechnik](https://arxiv.org/abs/cs/0403008)。下文只用线性代数，列出用于误差界的矩阵大小和一个满秩取值。

令 $0\le j\le r$，$q_0,\ldots,q_j$ 是 $r$ 个仿射变量 $y$ 上的二次以下多项式，$\ell$ 是一个给定的仿射函数。考虑
$$
 q_i(y)=0\quad(1\le i\le j),\qquad
        \sum_{i=0}^j\lambda_i\nabla q_i(y)=0,\qquad T=\ell(y).
$$
$\lambda=(\lambda_0,\ldots,\lambda_j)\ne0$。给 $y$ 添齐次坐标 $y_0$，分别将二次条件、驻点条件和读数等式按两组变量齐次化到
$$
                   (2,0),\qquad (1,1),\qquad (1,0).
$$
梯度先在仿射坐标中求，再齐次化。用 $S_{a,b}$ 表示两组次数恰为 $a,b$ 的双齐次空间，次数为负时取零。

将每条方程乘遍补足到 $S_{j+1,r-j}$ 的所有单项式，取系数列组成矩阵。行数为
$$
               N(r,j)=\binom{r+j+1}{j+1}\binom rj .                 \tag{1}
$$
只要有解，全体极大阶即 $N(r,j)$ 阶子式都为零。在该解处取值就是一个消去所有列的非零行，因两组坐标各有一项非零。反过来，这些子式中至少有一个作为 $q_i$ 的系数及 $T$ 的多项式不恒为零。$\ell$ 可预先固定，甚至可为常数。

<a id="s2"></a>

## 2　构造一次列满张成

给 $a=1,\ldots,r$ 取两两不同的正整数 $t_a$，令
$$
              q_i(y)=\tfrac12\sum_{a=1}^r t_a^i y_a^2
                      \quad(0\le i\le j).
$$
梯度方程为 $y_a L_a(\lambda)=0$，其中 $L_a=\sum_{i=0}^j t_a^i\lambda_i$。取 $T\ne\ell(0)$，则读数方程可解出 $y_0$。只须在去掉 $y_0$ 后证明张成，因读数行的所有倍式恰给出这次代入的核。

$\lambda$ 次数 $r-j$ 的空间有如下基
$$
                    L_I=\prod_{a\in I}L_a,\qquad |I|=r-j .
$$
确实给定 $I$，取 $\sum_i\lambda_i X^i=\prod_{a\notin I}(X-t_a)$ 的系数，只有 $L_I$ 非零。这样的乘积数又恰为 $\binom rj$。故只须处理 $y$ 的 $j+1$ 次单项式乘 $L_I$。

若该单项式含有某个 $a\in I$ 的 $y_a$，已有 $y_a L_a$ 这个因子。剩下只用补集的 $j$ 个变量。二次条件在这些变量上的系数矩阵 $(t_a^i)_{1\le i\le j,\ a\notin I}$ 可逆，故模掉已处理项后，可分别得到每个 $y_a^2 L_I$ 再乘任一 $j-1$ 次单项式。$j+1$ 次单项式一定含平方，张成得证。$j=0$ 时第一种已经覆盖全部一次项，$j=r$ 时 $L_I=1$。$r=0$ 直接用读数方程。

<a id="s3"></a>

## 3　窗口代价

若全部齐次方程的各个系数是一组外参数上的整多项式，一范数至多 $e^H$，则上述非零子式的一范数至多
$$
                              N(r,j)!\, e^{N(r,j) H}.
$$
这是将行列式按排列展开。并且有绝对常数 $C$ 使
$$
          \ln N(r,j)\le C(j+1)\ln\frac{e(r+1)}{j+1}.               \tag{2}
$$
直接对 (1) 的两个组合数用 $\binom ab\le(ea/b)^b$ 即可。若 $r$ 很大而 $j$ 小，这比将所有变量按同一种次数消元节约很多。
