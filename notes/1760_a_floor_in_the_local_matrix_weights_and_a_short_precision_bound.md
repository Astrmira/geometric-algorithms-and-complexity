# 1760　给局部矩阵权加下限，只用很短的精度指数控制小奇异值方向

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [原来的矩阵平衡](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) · [起步图](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) · [短轮数应用](1761_a_short_initial_subsystem_at_the_optimal_activation_depth.md#main) · [有限核验](../experiments/handbook_20261223/floored_edge_weights.py) · [English proof](#english)

<a id="main"></a>

设 $t$ 大于充分大的绝对常数。简单图有 $w$ 个顶点，最小度至少 $a=t^{99/100}$，并满足
$$
              e(U)\le t^{19/20}|U|\qquad (|U|\le w t^{-1/4}).
                                                                    \tag{1}
$$
每顶点有两个实或复变量。每条边 $e=ij$ 的微分为
$(Dx)_e=a_{ie}x_i+a_{je}x_j$，行范数至多 $B\ge2w$，同一端点任意两行的行列式模至少 $B^{-1}$。

**定理。** 对每个 $Y\ge1$，有绝对常数 $C$ 使得
$$
 \#\{\text{右奇异值}\le B^{-C(1+\log Y/\log t)}\}
       \le C\left(w^{1/8}t^{1/4}+w t^{-10}Y^{-2}\right).            \tag{2}
$$
计入核。允许固定部分变量。原来 [1706 式 (2)](1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) 所用阈值为 $B^{-n^K}$。这里付出第二个计数项，换成可随需要调节的阈值。

## 1　只给边权一个上限

在每个顶点任选 $\lceil a\rceil$ 条邻边，取其并。余图至多有 $w\lceil a\rceil$ 条边，最小度仍至少 $a$。把每个顶点的余边拆成每组 $\lceil a\rceil$ 至 $2\lceil a\rceil$ 条，分成相应副本。副本数 $N\le 2w$，度在 $[a,3a]$。边单射投回，故大小不超过 $w t^{-1/4}$ 的副本集仍有 (1)。复制变量使范数不减，残差范数不增。

置
$$
 \kappa=t^{1/1000}/a,\qquad
 L=\left\lceil2000(10+2\log Y/\log t)\right\rceil,\qquad
 \delta=B^{-12(L+1)} .
$$
对副本图上的 $y_e\le0$ 最小化
$$
       \sum_i\log\det G_i-\kappa\sum_e y_e,\qquad
       G_i=\delta\,{\rm Id}+\sum_{e\ni i}e^{y_e}a_{ie}^*a_{ie}.
$$
第一项有下界，故极小点存在。记 $q_{ie}=e^{y_e/2}a_{ie}G_i^{-1/2}$，$\lambda_{ie}=\|q_{ie}\|^2$。由一阶条件，
$$
 \lambda_{ie}+\lambda_{je}\le\kappa,\quad
 \lambda_{ie}+\lambda_{je}=\kappa\ \ (y_e<0),\qquad
 \sum_{e\ni i}q_{ie}^*q_{ie}={\rm Id}-\delta G_i^{-1}.              \tag{3}
$$
特别地每端的 $\lambda$ 和至多二。无需正则图。

## 2　小特征值只能出现在少数副本上

设 $W(u)=\{i:\lambda_{\min}(G_i)\le u\}$。对 $i\in W(u)$，至多一条邻边有 $e^{y_e}>B^6u$。否则用两行的行列式和范数下界估计，两行外积之和的最小特征值至少 $1/(2B^4)$，矛盾。若 $B^6u<1$，其余边在 (3) 中取等。至多 $4/\kappa$ 条边有 $\lambda_{ie}\ge\kappa/2$，故至少 $a/2$ 条边有
$$
       e^{y_e}\le B^6u,\qquad
       \kappa/2\le\lambda_{je}\le B^8u/\lambda_{\min}(G_j).
$$
每个 $j$ 至多接收 $4/\kappa$ 次，且 $2B^8/\kappa\le B^{10}$。于是
$$
           |W(u)|\le 8t^{-1/1000}|W(B^{10}u)|
                   \le t^{-1/2000}|W(B^{10}u)|.
$$
从 $2\delta$ 起可迭代 $L$ 次，得到
$$
                     |W(2\delta)|\le N t^{-10}Y^{-2}.                \tag{4}
$$

## 3　余下方向的能量传播

把 (2) 左侧对应的子空间复制到副本，令其在 $W(2\delta)$ 上为零，至多损失两倍 (4) 的维数。改用 $z_i=G_i^{1/2}x_i$。对新空间内任一单位向量，取 (2) 的 $C$ 足够大，有
$$
   |q_{ie}z_i+q_{je}z_j|\le \delta^{-1/2}B^{-C(1+\log Y/\log t)}
                              \le B^{-20}.
$$
写 $h_i=\|z_i\|^2$。若 $h_i\ge B^{-8}$，则 $i$ 不在例外集，故 $\sum |q_{ie}z_i|^2\ge h_i/2$。$h_j<h_i/(48a\kappa)$ 的邻居合计贡献至多
$3a(2\kappa h_i/(48a\kappa)+2B^{-40})<h_i/4$。单项至多 $\kappa h_i$，因此至少 $1/(4\kappa)$ 个邻居有 $h_j\ge t^{-1/500}h_i$。

从最大值 $h_*\ge1/N$ 起，每步将门槛乘 $t^{-1/500}$。若下一集合还不超过 $w t^{-1/4}$，按 (1) 其大小至少为当前的
$1/(8\kappa t^{19/20})\ge t^{3/100}$ 倍。因此至多 $1+\lceil(100/3)\log w/\log t\rceil$ 步就越过该规模。总门槛损失因子至多 $w^{1/8}$，由 $w>a$ 可见，全程门槛也都大于 $B^{-8}$。故
$$
                           h_*\le w^{1/8} t^{1/4}/w .
$$
各坐标投影在新空间上的秩至多二，算子范数平方至多右式。各投影的 Hilbert–Schmidt 范数平方相加等于空间维数。用 $N\le2w$，再加回两倍 (4)，即得 (2)。$\square$

<a id="english"></a>

## A floor in the local matrix weights gives a short precision bound

Let $t$ exceed a sufficiently large absolute constant. A simple graph on $w$ vertices has minimum degree at least $a=t^{99/100}$ and satisfies (1). Put two real or complex variables at every vertex and take the linear forms $(Dx)_e=a_{ie}x_i+a_{je}x_j$ for edges $e=ij$. Row norms are at most $B\ge2w$ and any two rows at a common endpoint have determinant of modulus at least $1/B$.

**Theorem.** For $Y\ge1$, the number of right singular values (including the kernel) at most $B^{-C(1+\log Y/\log t)}$ is bounded by
$$
                    C(w^{1/8}t^{1/4}+wt^{-10}Y^{-2}).
$$
Some variables may be fixed.

**Proof.** Retain the union of $\lceil a\rceil$ edges chosen at each vertex. Split every vertex into copies with between $\lceil a\rceil$ and $2\lceil a\rceil$ edges each. There are $N\le2w$ copies, their degrees are in $[a,3a]$ and the edges project injectively, so (1) still holds up to the same size. Copying variables cannot decrease their norm or increase the residual norm.

Use $\kappa=t^{1/1000}/a$, $L=\lceil2000(10+2\log Y/\log t)\rceil$, $\delta=B^{-12(L+1)}$. For $y_e\le0$ minimize
$$
 \sum_i\log\det G_i-\kappa\sum_e y_e,\qquad
 G_i=\delta\,{\rm Id}+\sum_{e\ni i}e^{y_e}a_{ie}^*a_{ie}.
$$
The first term is bounded below, so a minimum exists. For $q_{ie}=e^{y_e/2}a_{ie}G_i^{-1/2}$ and $\lambda_{ie}=\|q_{ie}\|^2$ the optimality conditions give (3). In particular each endpoint has total leverage at most two.

For $i\in W(u)=\{i:\lambda_{\min}(G_i)\le u\}$ at most one incident weight exceeds $B^6u$, since the sum of the outer products of two rows has least eigenvalue at least $1/(2B^4)$. When $B^6u<1$, all other edges attain equality in (3). At most $4/\kappa$ edges have $\lambda_{ie}\ge\kappa/2$. At least $a/2$ edges thus have weight at most $B^6u$ and $\kappa/2\le\lambda_{je}\le B^8u/\lambda_{\min}(G_j)$. Each destination receives at most $4/\kappa$ such edges. Hence $|W(u)|\le t^{-1/2000}|W(B^{10}u)|$. Starting at $2\delta$ and taking $L$ steps proves (4).

Impose zero values on $W(2\delta)$ in the copied small singular subspace, losing dimension at most twice (4). Pass to $z_i=G_i^{1/2}x_i$. For any unit vector in this image, the edge errors in (3) are bounded by $\delta^{-1/2}B^{-C(1+\log Y/\log t)}\le B^{-20}$. If $h_i=\|z_i\|^2\ge B^{-8}$ then $\sum|q_{ie}z_i|^2\ge h_i/2$. Neighbors with $h_j<h_i/(48a\kappa)$ account for at most $3a(2h_i/(48a)+2B^{-40})<h_i/4$. Each term is at most $\kappa h_i$, so at least $1/(4\kappa)$ neighbors have $h_j\ge t^{-1/500}h_i$.

Start at the maximum $h_*\ge1/N$ and lower the threshold by a factor $t^{1/500}$ each step. While the next set has size at most $w t^{-1/4}$, (1) forces a growth factor at least $1/(8\kappa t^{19/20})\ge t^{3/100}$. Within $1+\lceil(100/3)\log w/\log t\rceil$ steps the size exceeds this limit. The total loss is at most $w^{1/8}$ since $w>a$, keeping the threshold above $B^{-8}$. Summing energies gives $h_*\le w^{1/8} t^{1/4}/w$. Every vertex projection has rank at most two and squared norm bounded by this last expression. Sum their squared Hilbert–Schmidt norms, use $N\le2w$ and restore twice (4) to obtain the theorem. $\square$
