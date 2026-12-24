# 1273　把直线逐点取整，四维已经需要 $\Omega(R^2)$ 个弱网点

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [由部分矩读斜率](1266_a_five_dimensional_weak_epsilon_net_lower_bound_from_a_staircase_covariance.md#main) · [English proof](#english)

<a id="main"></a>

## 1　每条直线允许有一个单位的误差

记 $f_d(R)$ 为有限点集对全部凸集的最坏弱 $1/R$ 网大小。取 $R=1/\varepsilon$。

**定理 1。** $f_4(R)=\Omega(R^2)$。所用样本数为 $\Theta(R^2)$，给定样本的坐标是 $O(\log R)$ 位整数。

沿用 [Bhore、Browne 和 Zheng](https://arxiv.org/abs/2610.40982) 的富行与半数子集方法。本篇允许每行上的样本只接近一条直线。行的斜率可以比整点直线稠密得多。关键在于给每份凸组合按其横向方差决定替换的标记数。

取正偶数 $M$，$[M]_0=\{0,\ldots,M-1\}$。把 $x\in[M]_0$，$y\in[2M]_0$ 的全部 $2M^2$ 个样本提升到
$$
                              (x,y,x^2,xy).
$$
对每个 $a,b\in[M]_0$ 取一张表
$$
                  y=\lfloor a x/M\rfloor+b,\qquad x\in[M]_0 .     \tag{1}
$$
其全部 $M$ 项均为样本。对每张表选取任意 $M/2$ 项的凸包作查询，所含比例至少为 $1/(4M)$。

<a id="cost"></a>

## 2　方差越大，可以通过的斜率越少

任取一个刺点 $z$。只考虑被它刺中的查询。将任一表示系数视为概率，记对应的随机坐标为 $X,Y$。四个坐标共同确定
$$
               \mu=\mathbb EX,\quad \nu=\mathbb EY,\quad
               \sigma^2=\operatorname{Var}X,\quad
               D=\operatorname{Cov}(X,Y).
$$
设 $e=Y-aX/M-b\in(-1,0]$。从均值得
$$
                     \nu-a\mu/M\le b<\nu-a\mu/M+1 .
$$
故每个 $a$ 至多对应一个整数 $b$，即使不同表在许多位置重合也成立。又
$$
             |D-(a/M)\sigma^2|=|\operatorname{Cov}(X,e)|
                           \le\sigma/2                              \tag{2}
$$
因为长度一的区间内方差至多 $1/4$。

当 $\sigma>0$，(2) 把所有允许的 $a$ 放入一个长 $M/\sigma$ 的区间。故至多有 $\min(M,1+M/\sigma)$ 张表。在每张这样的表上，只标记 $|x-\mu|\le\sigma$ 的项，至多 $1+2\sigma$ 个。任何给定表示必有至少一项被标记，否则平方偏差的平均严格超过 $\sigma^2$。当 $\sigma<1$，总费用至多 $3M$。当 $1\le\sigma\le M$，总费用至多 $6M$。若 $\sigma=0$，每个表示集中在同一 $x$，每张表只标一项，至多 $M$ 项。

**标记是按刺点一次确定的。** 对同一刺点命中的同一张表里所有查询都用同一份标记。刺中全部查询后，每张表必须标记超过 $M/2$ 项，否则剩下的项中有一个完整的半数子集。因此任意刺点集的大小至少为
$$
                    \frac{M^2\cdot M/2}{6M}=\frac{M^2}{12}.
$$
取最大偶数 $M\le R/4$ 即得结论。$\square$

<a id="scope"></a>

## 3　为什么相邻的低秩模型没有限制此例

(1) 中的相邻混合差分可正可负。例如 $M=8$，$a=3,4$ 在 $x=2,3$ 的函数差由一变成零。[1271](1271_a_sharp_weak_net_bound_for_translates_of_integer_rows_of_low_mixed_rank.md#main) 对同号低秩混合差分的上界不能用于这张表。取整后已经不要求行的提升像落在三维仿射子空间里，因而这里也没有用 [265 的同时投影](265_projecting_flat_queries_and_quadratic_moments.md#transfer) 降到三维。四维紧阶仍开放。

<a id="english"></a>

## English proof

**Theorem.** Weak $1/R$-nets for convex sets in four dimensions can require $\Omega(R^2)$ points, on samples of size $\Theta(R^2)$ with $O(\log R)$-bit integer coordinates. We use half-subset hulls as in [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982), allowing a bounded error along each row.

Take positive even $M$, $[M]_0=\{0,\ldots,M-1\}$. Lift all $x\in[M]_0$, $y\in[2M]_0$ to $(x,y,x^2,xy)$. For each $a,b\in[M]_0$ use (1) and take the hull of every $M/2$ entries of this row. Each query has mass at least $1/(4M)$.

At any piercing point interpret the coefficients of a convex representation as a probability distribution. The means $\mu,\nu$ of $X,Y$, variance $\sigma^2$ of $X$ and covariance $D$ are fixed by the point. With $e=Y-aX/M-b\in(-1,0]$, one has $\nu-a\mu/M\le b<\nu-a\mu/M+1$. Thus each $a$ permits at most one integral $b$. By Cauchy–Schwarz and variance at most $1/4$ for the error, (2) holds.

For $\sigma>0$ the possible $a$ lie in one interval of length $M/\sigma$, giving at most $\min(M,1+M/\sigma)$ rows. In each row mark all entries with $|x-\mu|\le\sigma$, at most $1+2\sigma$ of them. Every representation uses such an entry by the variance identity. The product is at most $3M$ for $\sigma<1$ and $6M$ for $1\le\sigma\le M$. If $\sigma=0$ there is only one possible abscissa per row at cost at most $M$ in total.

For each point and row the same marks work for all queries it pierces on that row. To hit every query, more than $M/2$ entries must eventually be marked per row. With $M^2$ parameter pairs this needs at least $M^2/12$ points, counting separately even for overlapping rows. Take the largest even $M\le R/4$. $\square$

At $M=8$ the difference between rows $a=4$ and $a=3$ drops from one to zero between $x=2$ and $x=3$. Thus the one-sign hypothesis of [1271](1271_a_sharp_weak_net_bound_for_translates_of_integer_rows_of_low_mixed_rank.md#main) is absent. The rounded rows also have no guaranteed three-dimensional affine support in the lift. This proof alone does not reach dimension three.
