# 1274　用协方差的互补宽度计数，任意大维数的下界指数达到 $\sqrt{2d}+O(1)$

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [四维证明](1273_rounding_lines_gives_a_quadratic_weak_epsilon_net_lower_bound_in_four_dimensions.md#main) · [统一上界](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理 1。** 对每个整数 $s\ge1$，置
$$
                 D_s=\frac{s^2+5s+2}{2}=\binom{s+3}{2}-2 .
$$
对每个固定 $d\ge D_s$，一般凸集的最坏弱 $1/R$ 网大小满足
$$
                               f_d(R)=\Omega_s(R^{s+1}).             \tag{1}
$$
所需样本数 $\Theta_s(R^{s+1})$，可取 $O_s(\log R)$ 位的非负整点。网点可在整个空间任取。

| 起始维数 $D_s$ | 4 | 8 | 13 | 19 | 26 | 34 |
|---|---:|---:|---:|---:|---:|---:|
| 下界指数 $s+1$ | 2 | 3 | 4 | 5 | 6 | 7 |

对于 $d\ge4$，可取的最大指数是
$$
             \left\lfloor\frac{\sqrt{8d+17}-3}{2}\right\rfloor
                              =\sqrt{2d}+O(1).
$$
这里先固定维数再令 $R$ 增长。作为维数的函数，下界指数的首项系数是 [Bhore、Browne 和 Zheng 定理 1](https://arxiv.org/pdf/2610.40982#page=3) 的两倍。三维沿用其 $\Omega(R^{3/2})$。这仍与 [统一上界](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) 有幂次差距。

<a id="grid"></a>

## 2　所有整数斜率编号都可用

取正偶数 $M$，记 $[M]_0=\{0,\ldots,M-1\}$。取全部
$$
          x\in[M]_0^s,\qquad y\in[(s+1)M]_0
$$
的 $(s+1)M^{s+1}$ 个样本，作如下单射提升。
$$
                     (x,y)\mapsto(x,y,(x_i x_j)_{i\le j},xy).       \tag{2}
$$
$xy$ 是向量，维数合计 $s+1+s(s+1)/2+s=D_s$。对所有 $a\in[M]_0^s$、$b\in[M]_0$ 取表
$$
                      y=\lfloor a\cdot x/M\rfloor+b .               \tag{3}
$$
右端始终在允许范围内。每张表的每个 $M^s/2$ 项子集取提升后的凸包作查询。每个查询至少有 $1/(2(s+1)M)$ 比例的样本。参数表共有 $M^{s+1}$ 张。

<a id="pair"></a>

## 3　同一组特征轴上的互补宽度

任取一个能刺中查询的点 $z$。每份对应的凸表示都给出一个概率分布。由 (2) 可读出共同的均值 $\mu=\mathbb EX,\nu=\mathbb EY$、协方差矩阵 $V=\operatorname{Cov}(X,X)$ 和向量 $D=\operatorname{Cov}(X,Y)$。在 (3) 上令 $e=Y-a\cdot X/M-b\in(-1,0]$。均值给出
$$
                     \nu-a\cdot\mu/M\le b<\nu-a\cdot\mu/M+1 ,
$$
所以每个 $a$ 至多有一个 $b$。

只对 $z$ 选一次 $V$ 的标准正交特征基 $u_j$，对应特征值 $\sigma_j^2\ge0$。各 $\sigma_j\le\sqrt{s} M$。由 Cauchy–Schwarz，
$$
    \left|u_j^\top D-\frac{\sigma_j^2}{M}u_j^\top a\right|
             =|\operatorname{Cov}(u_j^\top X,e)|\le \sigma_j/2 .      \tag{4}
$$
当 $\sigma_j>0$ 时，$u_j^\top a$ 落在长度 $M/\sigma_j$ 的区间内。每个方向还有来自原斜率盒的长度 $\sqrt{s}M$ 上界，包括方差为零的方向。故所有可用 $a$ 落在一只旋转盒中，各边长至多
$$
                      C_s M/(1+\sigma_j).
$$
一只边长 $l_j$ 的任意旋转盒内至多有 $\prod_j(l_j+\sqrt{s})$ 个整点。因为每个整点附加标准轴平行单位立方体，内部互不相交，沿任意单位方向的投影长度至多 $\sqrt{s}$。考虑所有加宽后的边即可。由 $\sigma_j\le\sqrt{s}M$，相关表数至多
$$
                         C_s\,\frac{M^s}{\prod_j(1+\sigma_j)}.       \tag{5}
$$

在每张相关表中标出所有满足
$$
                   |u_j^\top(x-\mu)|\le\sqrt{s}\,\sigma_j
                                    \quad (1\le j\le s)             \tag{6}
$$
的项。若 $\sigma_j=0$，该方向自动为零。在正特征值方向上，标准化平方坐标和的期望等于 $\operatorname{rank}V\le s$。所以每份表示至少有一项满足 (6)。上述旋转盒整点界给出每表至多
$$
                             C_s \prod_j(1+\sigma_j)
$$
项标记。与 (5) 相乘，一处刺点在所有表中的标记合计至多 $C'_s M^s$。这里不需要 $V$ 可逆，特征轴也不要求为有理方向。

<a id="count"></a>

## 4　计算横截数

对同一份刺点集，将各刺点的标记按参数表取并。若每个查询都被刺中，则每张表必须有超过 $M^s/2$ 个不同的标记，否则可取完全未被标记的半数子集。即使不同参数表有重合，也分别计算标记和需求。故横截数至少为
$$
                       \frac{M^{s+1}M^s/2}{C'_s M^s}
                              =\Omega_s(M^{s+1}).
$$
取不超过 $R/(2(s+1))$ 的最大偶数 $M$，并在需要时直接嵌入更高维，证毕。$\square$

取整保留的误差界独立于维数和斜率数量。以往要求所有标号精确落在图上，单个自变量的尺度和斜率数量都约为 $\sqrt R$。此处两者均可取到 $\Theta_s(R)$，且无需保留 $Y^2$。另一方面，取整后的表通常不再落在原来的低维仿射空间，不能直接沿用 [同时投影法](265_projecting_flat_queries_and_quadratic_moments.md#transfer) 再省去若干维。

<a id="english"></a>

## English proof

**Theorem.** For each fixed $s\ge1$, $d\ge D_s=(s^2+5s+2)/2$ and large $R$, some $\Theta_s(R^{s+1})$ points with $O_s(\log R)$-bit integer coordinates in $\mathbb R^d$ require $\Omega_s(R^{s+1})$ points in every weak $1/R$-net for convex sets. In dimensions starting at $4,8,13,19$ this gives exponents $2,3,4,5$. For $d\ge4$ the exponent is $\lfloor(\sqrt{8d+17}-3)/2\rfloor=\sqrt{2d}+O(1)$, twice the leading coefficient in the lower exponent of [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982). We fix $d$ before taking $R$ large.

Let $M$ be positive even and $[M]_0=\{0,\ldots,M-1\}$. Lift all $x\in[M]_0^s$, $y\in[(s+1)M]_0$ by (2), where $xy$ is a vector. There are $(s+1)M^{s+1}$ samples. For each $a\in[M]_0^s$, $b\in[M]_0$ take row (3). All its labels are present. Use the hulls of every half-subset of each row. Each has mass at least $1/(2(s+1)M)$.

At any piercing point, all convex representations give the same means $\mu,\nu$ of $X,Y$, covariance matrix $V$ of $X$ and vector $D=\operatorname{Cov}(X,Y)$. The error $e=Y-a\cdot X/M-b$ lies in $(-1,0]$. Thus $\nu-a\cdot\mu/M\le b<\nu-a\cdot\mu/M+1$ and every $a$ has at most one integral $b$.

Choose one orthonormal eigenbasis $u_j$ of $V$ with eigenvalues $\sigma_j^2$, $0\le\sigma_j\le\sqrt{s} M$. Cauchy–Schwarz gives (4) since the error has standard deviation at most $1/2$. For positive $\sigma_j$ this confines $u_j^\top a$ to an interval of length $M/\sigma_j$. All directions have the additional bound $\sqrt{s}M$ from the original slope box. Thus the slopes lie in a rotated box with side lengths at most $C_s M/(1+\sigma_j)$, including null directions. A rotated box of lengths $l_j$ contains at most $\prod_j(l_j+\sqrt{s})$ integer points: attach an ordinary axis-parallel unit cube to each integer point and use disjoint interiors and the projection width of a cube. As $\sigma_j\le\sqrt{s}M$, this gives (5).

In every relevant row mark all entries satisfying (6). Null directions vanish on every support. The expected sum of squared standardized components over the positive directions equals $\operatorname{rank}V\le s$. Thus each representation uses a marked entry. The same box count gives at most $C_s\prod_j(1+\sigma_j)$ marks per row. Multiplying by (5) gives at most $C'_s M^s$ marks across all rows for one piercing point, without an invertibility or rational orientation condition.

Every row needs more than $M^s/2$ different marks, or an unmarked half-subset remains. Count separately by parameters also for overlapping rows. With $M^{s+1}$ rows this forces $\Omega_s(M^{s+1})$ piercing points. Take the largest even $M\le R/(2(s+1))$ and embed in higher dimensions as needed. $\square$
